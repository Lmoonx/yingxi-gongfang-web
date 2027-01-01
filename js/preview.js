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
  var voiceDone = true, voicePending = false, voiceGap = 0.6, ttsLines = [], ttsIdx = 0;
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
    if (voiceIdx >= voiceLines.length) { voiceDone = true; return; }
    highlightLine(voiceIdx);
    var line = voiceLines[voiceIdx];
    voiceAudio = new Audio(line.src);
    var advanced = false;
    var advance = function () {
      if (advanced) return; advanced = true;
      voiceIdx++;
      if (voiceIdx >= voiceLines.length) { voiceDone = true; return; }
      voicePending = true;
      voiceTimer = setTimeout(playNextLine, voiceGap * 1000);
    };
    voiceAudio.onended = advance;
    voiceAudio.onerror = advance; // 单句加载失败也不卡死后续句
    var pr = voiceAudio.play();
    if (pr && pr.catch) pr.catch(function () {
      // 播放被浏览器拦截/打断时重试一次，仍失败才跳过本句
      setTimeout(function () {
        if (!playing || muted) { voicePending = true; return; }
        var pr2 = voiceAudio.play();
        if (pr2 && pr2.catch) pr2.catch(advance);
      }, 400);
    });
  }
  function speakTtsLine() {
    voicePending = false;
    if (!playing || muted) { voicePending = ttsIdx < ttsLines.length; return; }
    if (ttsIdx >= ttsLines.length) { voiceDone = true; return; }
    var seg = work.segments[cur];
    var chars = ttsLines.reduce(function (n, l) { return n + l.text.length; }, 0);
    var fit = Math.max(0.85, Math.min(1.45, chars / ((+seg.duration || 10) * 4.4)));
    var l = ttsLines[ttsIdx], v = VOICES[l.who] || VOICES["旁白"];
    var u = new SpeechSynthesisUtterance(l.text);
    u.lang = "zh-CN"; u.pitch = v.pitch; u.rate = v.rate * fit;
    var zh = naturalVoice(); if (zh) u.voice = zh;
    var advanced = false;
    var advance = function () {
      if (advanced) return; advanced = true;
      ttsIdx++;
      if (ttsIdx >= ttsLines.length) { voiceDone = true; return; }
      voicePending = true;
      voiceTimer = setTimeout(speakTtsLine, 350);
    };
    u.onstart = function () { highlightLine(ttsIdx); };
    u.onend = advance; u.onerror = advance;
    speechSynthesis.speak(u); // 逐句入队，避免整段排队被浏览器丢句
  }
  function speakSegment() {
    stopVoice();
    var seg = work.segments[cur], pre = pregenLines(seg);
    voiceDone = false;
    if (muted) { voiceDone = true; return; }
    if (pre) {
      voiceLines = pre; voiceIdx = 0; ttsLines = [];
      var total = pre.reduce(function (n, l) { return n + l.duration; }, 0);
      // 句间停顿压缩到 0.35–1.2 秒，不再把停顿摊满片段（摊满易被片段切换截断）
      voiceGap = Math.max(0.35, Math.min(1.2,
        ((+seg.duration || 10) - total) / (pre.length + 1)));
      voicePending = true;
      voiceTimer = setTimeout(playNextLine, 500);
      return;
    }
    if (!window.speechSynthesis) { voiceDone = true; return; }
    speechSynthesis.cancel(); speechPaused = false;
    ttsLines = linesOf(seg); ttsIdx = 0; voiceLines = [];
    if (!ttsLines.length) { voiceDone = true; return; }
    voicePending = true;
    voiceTimer = setTimeout(speakTtsLine, 300);
  }
  function stopVoice() {
    if (voiceTimer) { clearTimeout(voiceTimer); voiceTimer = null; }
    if (voiceAudio) { voiceAudio.pause(); voiceAudio = null; }
    if (window.speechSynthesis) speechSynthesis.cancel();
    speechPaused = false; voicePending = false; voiceDone = true;
  }
  function startSegmentAudio() {
    var seg = work.segments[cur];
    if (window.YXAudio && seg.soundId) YXAudio.play(seg.soundId);
    speakSegment();
  }
  function stopSegmentAudio() {
    if (window.YXAudio) YXAudio.stop();
    stopVoice();
  }

  var playBtn = document.getElementById("playBtn");
  document.getElementById("coverTitle").value = work.title;
  document.getElementById("coverIntro").value = work.intro || "";
  Store.setSaveState("已自动保存 " + ((work.updatedAt || "").slice(11, 16) || Store.nowTime()));

  function totalDuration() {
    return work.segments.reduce(function (s, x) { return s + (+x.duration || 0); }, 0);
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
      "（WebAudio 合成）· 旁白/对白为神经音色预生成配音（五音色） · 统一舞台规范 16:9";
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
        ? Math.min(100, elapsedInSeg / (+x.duration || 1) * 100) : 0);
      return '<div class="seg' + (i === cur ? " now" : "") +
        '" data-i="' + i + '" style="flex:' + (+x.duration || 1) + '">' +
        '<i style="width:' + pct + '%"></i></div>';
    }).join("");
    document.querySelectorAll(".progress .seg").forEach(function (el) {
      el.onclick = function () { jump(+el.dataset.i); };
    });
    var before = work.segments.slice(0, cur)
      .reduce(function (sum, x) { return sum + (+x.duration || 0); }, 0);
    document.getElementById("timeLabel").textContent =
      "片段 " + (cur + 1) + " · " + fmt(before + elapsedInSeg) +
      " / " + fmt(totalDuration());
    document.getElementById("segList").innerHTML = work.segments.map(function (x, i) {
      return '<button class="seg-row' + (i < cur ? " done" : "") +
        (i === cur ? " now" : "") + '" data-i="' + i + '">' +
        '<span class="no">' + (i < cur ? "✓" : i + 1) + "</span>" +
        Puppets.escapeHtml(x.title) +
        '<span class="dur">' + x.duration + " 秒" +
        (i === cur ? " · 播放中" : "") + "</span></button>";
    }).join("");
    document.querySelectorAll(".seg-row").forEach(function (el) {
      el.onclick = function () { jump(+el.dataset.i); };
    });
    var ended = !playing && cur === work.segments.length - 1 &&
      elapsedInSeg >= (+work.segments[cur].duration || 1);
    playBtn.textContent = playing ? "⏸" : (ended ? "↺" : "▶");
    playBtn.title = ended ? "重新播放整幕" : "播放 / 暂停";
  }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
  function tick() {
    elapsedInSeg += 0.25;
    // 配音未读完不切片段：片段顺延到本段台词全部读完，绝不截断丢句
    if (elapsedInSeg >= (+work.segments[cur].duration || 1) && !voiceDone && !muted) {
      elapsedInSeg = +work.segments[cur].duration || 0;
      return;
    }
    if (elapsedInSeg >= (+work.segments[cur].duration || 1)) {
      if (cur < work.segments.length - 1) {
        cur++; elapsedInSeg = 0; render(); startSegmentAudio(); return;
      }
      elapsedInSeg = +work.segments[cur].duration || 0;
      playing = false; stopTimer(); stopSegmentAudio(); render(); return;
    }
    // 片段内只更新进度条与时间标签，舞台动画不重启
    var segEl = document.querySelectorAll(".progress .seg")[cur];
    if (segEl) segEl.firstChild.style.width =
      Math.min(100, elapsedInSeg / (+work.segments[cur].duration || 1) * 100) + "%";
    var before = work.segments.slice(0, cur)
      .reduce(function (sum, x) { return sum + (+x.duration || 0); }, 0);
    document.getElementById("timeLabel").textContent =
      "片段 " + (cur + 1) + " · " + fmt(before + elapsedInSeg) +
      " / " + fmt(totalDuration());
  }
  function play() {
    var restart = cur === work.segments.length - 1 &&
      elapsedInSeg >= (+work.segments[cur].duration || 1);
    if (restart) { cur = 0; elapsedInSeg = 0; }
    playing = true; stopTimer();
    timer = setInterval(tick, 250); render();
    if (speechPaused && !muted) {
      if (voicePending) {
        // 暂停时正处句间停顿：从下一句继续，不重播整段
        voiceTimer = setTimeout(voiceLines.length ? playNextLine : speakTtsLine, 300);
      } else if (voiceAudio && voiceAudio.paused && !voiceAudio.ended) voiceAudio.play();
      else if (window.speechSynthesis && speechSynthesis.paused) speechSynthesis.resume();
      speechPaused = false;
      if (window.YXAudio && work.segments[cur].soundId)
        YXAudio.play(work.segments[cur].soundId);
    } else startSegmentAudio();
  }
  function pause() {
    playing = false; stopTimer();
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
    elapsedInSeg = 0; stopSegmentAudio(); render();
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
    if (muted) stopVoice();
    else if (playing) speakSegment();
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
