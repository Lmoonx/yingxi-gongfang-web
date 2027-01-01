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
      "（骨架版为文字提示，真实播放待素材接入）· 统一舞台规范 16:9";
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
    if (elapsedInSeg >= (+work.segments[cur].duration || 1)) {
      if (cur < work.segments.length - 1) { cur++; elapsedInSeg = 0; render(); return; }
      pause(); elapsedInSeg = +work.segments[cur].duration || 0; render(); return;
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
    if (cur === work.segments.length - 1 &&
        elapsedInSeg >= (+work.segments[cur].duration || 1)) {
      cur = 0; elapsedInSeg = 0;
    }
    playing = true; stopTimer();
    timer = setInterval(tick, 250); render();
  }
  function pause() { playing = false; stopTimer(); render(); }
  function jump(i) {
    cur = Math.max(0, Math.min(work.segments.length - 1, i));
    elapsedInSeg = 0; render();
  }
  playBtn.onclick = function () { playing ? pause() : play(); };
  document.getElementById("prevBtn").onclick = function () { jump(cur - 1); };
  document.getElementById("nextBtn").onclick = function () { jump(cur + 1); };
  document.getElementById("fullBtn").onclick = function () {
    var stage = document.getElementById("previewStage");
    if (stage.requestFullscreen) stage.requestFullscreen();
  };
  document.getElementById("soundBtn").onclick = function () {
    this.textContent = this.textContent === "音量" ? "静音" : "音量";
  };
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
