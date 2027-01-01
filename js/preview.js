/* preview.js —— 作品预览逻辑。
   契约：无参读 yx_draft；?work=id 读 yx_works；?sample=1 读示例作品；
   完成保存写 Store.saveWork（yx_works）；导出为 JSON 文件下载 */
(function () {
  "use strict";
  Store.renderTopbar(4);
  var params = new URLSearchParams(location.search);
  var work;
  if (params.get("sample")) work = JSON.parse(JSON.stringify(YXData.sampleWork));
  else if (params.get("work")) work = Store.getWorkById(params.get("work"));
  else work = Store.getDraft();
  if (!work || !work.segments || !work.segments.length) {
    work = JSON.parse(JSON.stringify(YXData.sampleWork));
  }

  var cur = 0; // 完整一幕从第 1 片段播起
  var playing = false, timer = null, elapsedInSeg = 0;
  var muted = false, speechPaused = false;

  /* ---- 旁白/对白配音（speechSynthesis 合成，音高语速区分角色） ---- */
  var VOICES = {
    "旁白": { pitch: 0.95, rate: 0.95 }, "白娘子": { pitch: 1.35, rate: 0.92 },
    "小青": { pitch: 1.55, rate: 1.05 }, "许仙": { pitch: 0.82, rate: 0.95 },
    "船夫": { pitch: 0.68, rate: 1.02 }
  };
  function linesOf(seg) {
    var text = seg.dialogue || "";
    var re = /(旁白|白娘子|小青(?:（幕后）)?|许仙|船夫)[:：]/g;
    var marks = [], m;
    while ((m = re.exec(text))) marks.push({ who: m[1], at: m.index, end: re.lastIndex });
    if (!marks.length) return text ? [{ who: "旁白", text: text }] : [];
    return marks.map(function (mk, i) {
      var end = i + 1 < marks.length ? marks[i + 1].at : text.length;
      return { who: mk.who.replace("（幕后）", ""),
               text: text.slice(mk.end, end).trim(),
               raw: text.slice(mk.at, end).trim() };
    }).filter(function (l) { return l.text; });
  }
  function highlightLine(i) {
    document.querySelectorAll(".subtitle .line").forEach(function (el, j) {
      el.classList.toggle("on", i === j);
    });
  }
  /* 预生成神经音色配音（js/voice.js，五音色）优先；
     用户改过的对白与预生成文本不一致时，退回 speechSynthesis
     优选自然音色 + 角色音高语速。 */
  var voiceAudio = null, voiceTimer = null, voiceIdx = 0, voiceLines = [];
  var voiceDone = true, voicePending = false, voiceGap = 0.45, ttsLines = [], ttsIdx = 0;
  /* 顺序播放调度（声道互斥）：背景音引入 → 淡出中止 → 逐句旁白/台词
     → 台词念完后低音量背景音收尾。同一时刻只有一路主要声音。 */
  var INTRO_MS = 1800, FADE_MS = 450, BG_VOL = 0.55, TAIL_VOL = 0.16;
  var TAIL_MS = 1000; /* 台词念完稍等 1 秒即切下一片段，不拖满预设时长 */
  var endedAll = false;
  var phase = "idle"; /* intro | fade | voice | tail | bgonly | idle */
  var seqTimer = null, seqToken = 0, phaseEndsAt = 0, phaseRemaining = 0;
  var pausedPhase = null;
  function clearSeq() { if (seqTimer) { clearTimeout(seqTimer); seqTimer = null; } }
  function scheduleSeq(ms, fn) {
    clearSeq();
    var tok = seqToken;
    phaseEndsAt = Date.now() + ms;
    seqTimer = setTimeout(function () {
      seqTimer = null;
      if (tok === seqToken && playing && !muted) fn();
    }, ms);
  }
  /* 片段实际时长估算：背景音引入 + 逐句配音 + 1 秒收尾。
     预生成配音用真实句时长；浏览器合成按字数估；无台词为引入+1秒。 */
  function estSegDuration(seg) {
    var lines = linesOf(seg), intro = 0, voice = 0;
    if (seg.soundId && window.YXAudio) intro = INTRO_MS / 1000 + (lines.length ? FADE_MS / 1000 : 0);
    if (lines.length) {
      var pre = pregenLines(seg);
      if (pre) voice = pre.reduce(function (n, l) { return n + (+l.duration || 0); }, 0)
        + 0.45 * Math.max(0, pre.length - 1) + 0.12;
      else voice = lines.reduce(function (n, l) { return n + l.text.length / 4.2; }, 0)
        + 0.35 * Math.max(0, lines.length - 1) + 0.12;
    }
    return Math.max(1.2, intro + voice + TAIL_MS / 1000);
  }
  function advanceSegment() {
    if (cur < work.segments.length - 1) {
      cur++; elapsedInSeg = 0; render(); startSegmentAudio();
    } else {
      elapsedInSeg = estSegDuration(work.segments[cur]);
      playing = false; endedAll = true;
      stopTimer(); stopSegmentAudio(); render();
    }
  }
  function finishVoice() {
    voiceDone = true; voicePending = false;
    highlightLine(-1);
    var seg = work.segments[cur];
    phase = "tail";
    if (playing && !muted && window.YXAudio && seg.soundId)
      YXAudio.play(seg.soundId, TAIL_VOL); /* 低音量背景音只在收尾 1 秒内 */
    if (playing && !muted) scheduleSeq(TAIL_MS, advanceSegment);
  }
  function naturalVoice() {
    if (!window.speechSynthesis) return null;
    var vs = speechSynthesis.getVoices().filter(function (v) {
      return v.lang && v.lang.indexOf("zh") === 0;
    });
    var pref = ["Natural", "Xiaoxiao", "Yunxi", "Xiaoyi", "Google", "Microsoft"];
    for (var i = 0; i < pref.length; i++) {
      var hit = vs.find(function (v) { return v.name.indexOf(pref[i]) >= 0; });
      if (hit) return hit;
    }
    return vs[0] || null;
  }
  function pregenLines(seg) {
    var pre = window.YX_VOICE && YX_VOICE.lines[seg.id];
    if (!pre || !pre.length) return null;
    var lines = linesOf(seg);
    if (lines.length !== pre.length) return null;
    for (var i = 0; i < pre.length; i++) {
      if (lines[i].who !== pre[i].who ||
          lines[i].text.replace(/[（(].*?[）)]/g, "") !==
            pre[i].text.replace(/[（(].*?[）)]/g, "")) return null;
    }
    return pre;
  }
  function playNextLine() {
    voicePending = false;
    if (!playing || muted) { voicePending = voiceIdx < voiceLines.length; return; }
    if (voiceIdx >= voiceLines.length) { finishVoice(); return; }
    var idx = voiceIdx, tok = seqToken;
    var line = voiceLines[idx];
    var audio = new Audio(line.src);
    voiceAudio = audio;
    var advanced = false;
    var advance = function () {
      if (advanced || tok !== seqToken) return; advanced = true;
      voiceIdx = idx + 1;
      if (voiceIdx >= voiceLines.length) { finishVoice(); return; }
      voicePending = true;
      voiceTimer = setTimeout(playNextLine, voiceGap * 1000);
    };
    audio.onended = advance;
    audio.onerror = advance; /* 单句加载失败也不卡死后续句 */
    audio.onplaying = function () { if (tok === seqToken) highlightLine(idx); };
    var pr = audio.play();
    if (pr && pr.catch) pr.catch(function () {
      /* 被暂停/静音/切片段打断（AbortError）：不跳句，续播时从本句继续 */
      if (tok !== seqToken || !playing || muted) { voicePending = true; return; }
      setTimeout(function () {
        if (tok !== seqToken || !playing || muted) { voicePending = true; return; }
        var pr2 = audio.play();
        if (pr2 && pr2.catch) pr2.catch(advance);
      }, 400);
    });
  }
  function speakTtsLine() {
    voicePending = false;
    if (!playing || muted) { voicePending = ttsIdx < ttsLines.length; return; }
    if (ttsIdx >= ttsLines.length) { finishVoice(); return; }
    var l = ttsLines[ttsIdx], v = VOICES[l.who] || VOICES["旁白"];
    var u = new SpeechSynthesisUtterance(l.text);
    u.lang = "zh-CN"; u.pitch = v.pitch; u.rate = v.rate;
    var zh = naturalVoice(); if (zh) u.voice = zh;
    var advanced = false;
    var advance = function () {
      if (advanced) return; advanced = true;
      ttsIdx++;
      if (ttsIdx >= ttsLines.length) { finishVoice(); return; }
      voicePending = true;
      voiceTimer = setTimeout(speakTtsLine, 350);
    };
    u.onstart = function () { highlightLine(ttsIdx); };
    u.onend = advance; u.onerror = advance;
    speechSynthesis.speak(u); // 逐句入队，避免整段排队被浏览器丢句
  }
  function speakSegment(startIdx) {
    stopVoice();
    phase = "voice";
    var seg = work.segments[cur], pre = pregenLines(seg);
    voiceDone = false;
    if (muted) { voiceDone = true; phase = "idle"; return; }
    if (pre) {
      voiceLines = pre; voiceIdx = startIdx || 0; ttsLines = [];
      voiceGap = 0.45; /* 句间短停顿，背景音已停，不再摊满片段 */
      voicePending = true;
      voiceTimer = setTimeout(playNextLine, 120);
      return;
    }
    if (!window.speechSynthesis) { finishVoice(); return; }
    speechSynthesis.cancel(); speechPaused = false;
    ttsLines = linesOf(seg); ttsIdx = startIdx || 0; voiceLines = [];
    if (!ttsLines.length) { finishVoice(); return; }
    voicePending = true;
    voiceTimer = setTimeout(speakTtsLine, 120);
  }
  function stopVoice() {
    seqToken++; /* 作废旧配音回调/重试，防止切片段后串音 */
    if (voiceTimer) { clearTimeout(voiceTimer); voiceTimer = null; }
    if (voiceAudio) { voiceAudio.pause(); voiceAudio = null; }
    if (window.speechSynthesis) speechSynthesis.cancel();
    speechPaused = false; voicePending = false; voiceDone = true;
  }
  function introDone() {
    var seg = work.segments[cur];
    if (!linesOf(seg).length) { /* 无台词：引入后等 1 秒结束，不拖满预设时长 */
      phase = "tail";
      if (window.YXAudio && seg.soundId) YXAudio.play(seg.soundId, TAIL_VOL);
      scheduleSeq(TAIL_MS, advanceSegment);
      return;
    }
    if (window.YXAudio) YXAudio.stop(); /* 背景音淡出中止，再念台词 */
    phase = "fade";
    scheduleSeq(FADE_MS, function () { speakSegment(0); });
  }
  function startSegmentAudio() {
    seqToken++; clearSeq(); stopVoice();
    if (window.YXAudio) YXAudio.stop();
    pausedPhase = null;
    var seg = work.segments[cur];
    highlightLine(-1);
    if (muted) { voiceDone = true; phase = "idle"; return; }
    var hasLines = linesOf(seg).length > 0;
    if (seg.soundId && hasLines && window.YXAudio) {
      phase = "intro"; voiceDone = false;
      YXAudio.play(seg.soundId, BG_VOL);
      scheduleSeq(INTRO_MS, introDone);
    } else if (seg.soundId && !hasLines && window.YXAudio) {
      phase = "intro"; voiceDone = true;
      YXAudio.play(seg.soundId, BG_VOL);
      scheduleSeq(INTRO_MS, introDone);
    } else if (!hasLines) {
      phase = "tail"; voiceDone = true;
      scheduleSeq(TAIL_MS, advanceSegment);
    } else {
      speakSegment(0); /* 无背景音：直接逐句念 */
    }
  }
  function stopSegmentAudio() {
    seqToken++; clearSeq();
    if (window.YXAudio) YXAudio.stop();
    stopVoice();
    phase = "idle"; pausedPhase = null;
  }

  var playBtn = document.getElementById("playBtn");
  document.getElementById("coverTitle").value = work.title;
  document.getElementById("coverIntro").value = work.intro || "";
  Store.setSaveState("已自动保存 " + ((work.updatedAt || "").slice(11, 16) || Store.nowTime()));

  function totalDuration() { /* 按实际播放节奏估算，非预设时长合计 */
    return work.segments.reduce(function (s, x) { return s + estSegDuration(x); }, 0);
  }
  function fmt(sec) {
    sec = Math.max(0, Math.round(sec));
    var m = Math.floor(sec / 60), r = sec % 60;
    return m + ":" + (r < 10 ? "0" : "") + r;
  }
  function render() {
    var s = work.segments[cur];
    Puppets.renderStage(document.getElementById("previewStage"), s);
    var sound = YXData.assetById(s.soundId);
    document.getElementById("soundNote").textContent =
      "当前片段音效：" + (sound ? sound.name : "无") +
      "（WebAudio 合成，先引入后停）· 逐句播放旁白/对白配音（五音色）· 台词念完 1 秒切下一片段（预设时长仅编排参考）· 统一舞台规范 16:9";
    var sub = document.querySelector("#previewStage .subtitle");
    if (sub) {
      var lines = linesOf(s);
      if (lines.length) sub.innerHTML = lines.map(function (l, i) {
        return '<span class="line" data-i="' + i + '">' +
          Puppets.escapeHtml(l.raw) + "</span>";
      }).join("");
    }
    document.getElementById("progress").innerHTML = work.segments.map(function (x, i) {
      var pct = i < cur ? 100 : (i === cur
        ? Math.min(100, elapsedInSeg / estSegDuration(x) * 100) : 0);
      return '<div class="seg' + (i === cur ? " now" : "") +
        '" data-i="' + i + '" style="flex:' + estSegDuration(x) + '">' +
        '<i style="width:' + pct + '%"></i></div>';
    }).join("");
    document.querySelectorAll(".progress .seg").forEach(function (el) {
      el.onclick = function () { jump(+el.dataset.i); };
    });
    var before = work.segments.slice(0, cur)
      .reduce(function (sum, x) { return sum + estSegDuration(x); }, 0);
    document.getElementById("timeLabel").textContent =
      "片段 " + (cur + 1) + " · " + fmt(before + elapsedInSeg) +
      " / " + fmt(totalDuration());
    document.getElementById("segList").innerHTML = work.segments.map(function (x, i) {
      return '<button class="seg-row' + (i < cur ? " done" : "") +
        (i === cur ? " now" : "") + '" data-i="' + i + '">' +
        '<span class="no">' + (i < cur ? "✓" : i + 1) + "</span>" +
        Puppets.escapeHtml(x.title) +
        '<span class="dur">约 ' + Math.round(estSegDuration(x)) + " 秒" +
        (i === cur ? " · 播放中" : "") + "</span></button>";
    }).join("");
    document.querySelectorAll(".seg-row").forEach(function (el) {
      el.onclick = function () { jump(+el.dataset.i); };
    });
    var ended = endedAll && !playing;
    playBtn.textContent = playing ? "⏸" : (ended ? "↺" : "▶");
    playBtn.title = ended ? "重新播放整幕" : "播放 / 暂停";
  }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
  function tick() {
    elapsedInSeg += 0.25;
    var est = estSegDuration(work.segments[cur]);
    if (muted && elapsedInSeg >= est) { advanceSegment(); return; }
    /* 安全兜底：配音异常卡住时不无限等待 */
    if (!muted && elapsedInSeg >= Math.max(est * 1.8, est + 20)) {
      advanceSegment(); return;
    }
    var segEl = document.querySelectorAll(".progress .seg")[cur];
    if (segEl) segEl.firstChild.style.width =
      Math.min(100, elapsedInSeg / est * 100) + "%";
    var before = work.segments.slice(0, cur)
      .reduce(function (sum, x) { return sum + estSegDuration(x); }, 0);
    document.getElementById("timeLabel").textContent =
      "片段 " + (cur + 1) + " · " + fmt(before + elapsedInSeg) +
      " / " + fmt(totalDuration());
  }
  function play() {
    if (endedAll) {
      cur = 0; elapsedInSeg = 0; endedAll = false;
      speechPaused = false; pausedPhase = null; phase = "idle";
    }
    playing = true; stopTimer();
    timer = setInterval(tick, 250); render();
    var seg = work.segments[cur];
    if (!muted && pausedPhase === "intro") {
      phase = "intro";
      if (window.YXAudio && seg.soundId) YXAudio.play(seg.soundId, BG_VOL);
      scheduleSeq(phaseRemaining || INTRO_MS, introDone);
    } else if (!muted && pausedPhase === "fade") {
      phase = "fade";
      scheduleSeq(phaseRemaining || FADE_MS, function () { speakSegment(0); });
    } else if (!muted && pausedPhase === "tail") {
      phase = "tail";
      if (window.YXAudio && seg.soundId) YXAudio.play(seg.soundId, TAIL_VOL);
      scheduleSeq(phaseRemaining || TAIL_MS, advanceSegment);
    } else if (speechPaused && !muted) {
      /* 配音阶段续播：只恢复配音，绝不重启背景音（声道互斥） */
      phase = "voice";
      if (voicePending) {
        voiceTimer = setTimeout(voiceLines.length ? playNextLine : speakTtsLine, 200);
      } else if (voiceAudio && voiceAudio.paused && !voiceAudio.ended) {
        var pr = voiceAudio.play();
        if (pr && pr.catch) pr.catch(function () {});
      } else if (window.speechSynthesis && speechSynthesis.paused) speechSynthesis.resume();
      speechPaused = false;
    } else if (pausedPhase === "tail" || (pausedPhase === "idle" && voiceDone && elapsedInSeg > 0)) {
      /* 本段台词已念完：等 1 秒切段，不重播 */
      phase = "tail";
      if (!muted) scheduleSeq(phaseRemaining || TAIL_MS, advanceSegment);
    } else startSegmentAudio();
    pausedPhase = null;
  }
  function pause() {
    playing = false; stopTimer();
    pausedPhase = phase;
    if (seqTimer) {
      phaseRemaining = Math.max(0, phaseEndsAt - Date.now());
      clearSeq();
    }
    if (voiceAudio && !voiceAudio.paused) {
      voiceAudio.pause(); speechPaused = true;
    } else if (window.speechSynthesis && speechSynthesis.speaking) {
      speechSynthesis.pause(); speechPaused = true;
    }
    if (voiceTimer) { clearTimeout(voiceTimer); voiceTimer = null; speechPaused = true; }
    if (window.YXAudio) YXAudio.stop();
    render();
  }
  function jump(i) {
    cur = Math.max(0, Math.min(work.segments.length - 1, i));
    elapsedInSeg = 0; endedAll = false; stopSegmentAudio(); render();
    if (playing) startSegmentAudio();
  }
  playBtn.onclick = function () { playing ? pause() : play(); };
  document.getElementById("prevBtn").onclick = function () { jump(cur - 1); };
  document.getElementById("nextBtn").onclick = function () { jump(cur + 1); };
  document.getElementById("fullBtn").onclick = function () {
    var stage = document.getElementById("previewStage");
    if (stage.requestFullscreen) stage.requestFullscreen();
  };
  document.getElementById("soundBtn").onclick = function () {
    muted = !muted;
    this.textContent = muted ? "已静音" : "音量";
    if (window.YXAudio) YXAudio.setMuted(muted);
    if (muted) {
      seqToken++; clearSeq();
      if (window.YXAudio) YXAudio.stop();
      stopVoice(); voiceDone = true;
      phase = "idle"; pausedPhase = null; speechPaused = false;
      highlightLine(-1);
    } else if (playing) { elapsedInSeg = 0; render(); startSegmentAudio(); } /* 取消静音：本段从头按顺序调度 */
    else { pausedPhase = null; speechPaused = false; }
  };
  window.addEventListener("beforeunload", stopSegmentAudio);
  document.getElementById("exportBtn").onclick = function () {
    work.title = document.getElementById("coverTitle").value;
    work.intro = document.getElementById("coverIntro").value;
    var blob = new Blob([JSON.stringify(work, null, 2)],
      { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = work.title.replace(/[《》]/g, "") + ".json";
    a.click();
    URL.revokeObjectURL(a.href);
  };
  document.getElementById("finishBtn").onclick = function () {
    work.title = document.getElementById("coverTitle").value;
    work.intro = document.getElementById("coverIntro").value;
    if (work.id === YXData.sampleWork.id) work.id = Store.newId("work");
    Store.saveWork(work);
    Store.setSaveState("已保存到我的作品 " + Store.nowTime());
    this.textContent = "已保存 ✓ 回主页查看";
    var btn = this;
    setTimeout(function () { location.href = "home.html"; }, 700);
    btn.disabled = true;
  };
  render();
})();
