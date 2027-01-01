/* ============================================================
   audio.js —— 共享音效引擎（完善方向说明第 5、7 点）
   WebAudio 程序化合成音效：不依赖外部音频文件，离线可播。
   雨声/风声/湖水 = 滤波噪声；鸟鸣 = 啁啾合成；锣鼓/更鼓/幕落锣
   = 打击合成；弦乐 = 拨弦合成。页面与素材卡均标注「合成音效」。
   用法：
     YXAudio.play("snd-rain", 0.55) 播放（同时只播一条，可指定音量，自动淡入）
     YXAudio.stop()             淡出停止
     YXAudio.setMuted(true)     静音开关
     YXAudio.current()          当前播放的音效 id 或 null
   浏览器自动播放限制：首次 play 须由用户点击触发。
   ============================================================ */
(function (global) {
  "use strict";
  var ctx = null, master = null, currentId = null, currentOut = null, nodes = [], timers = [];
  var muted = false;

  function ensure() {
    if (!ctx) {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 0.85;
      master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") { var rp = ctx.resume(); if (rp && rp.catch) rp.catch(function () {}); }
    return true;
  }
  function track(n) { nodes.push(n); return n; }
  function noiseBuffer() {
    var len = ctx.sampleRate * 2;
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0), last = 0;
    for (var i = 0; i < len; i++) {           /* 粉红噪声近似，听感柔和 */
      var w = Math.random() * 2 - 1;
      last = (last + 0.02 * w) / 1.02;
      d[i] = last * 3.2;
    }
    return buf;
  }
  function noiseSrc() {
    var s = ctx.createBufferSource();
    s.buffer = noiseBuffer(); s.loop = true;
    return track(s);
  }
  function gain(v) { var g = ctx.createGain(); g.gain.value = v; return track(g); }
  function filter(type, freq, q) {
    var f = ctx.createBiquadFilter();
    f.type = type; f.frequency.value = freq; f.Q.value = q || 0.7;
    return track(f);
  }
  function lfo(freq, depth, target) {
    var o = track(ctx.createOscillator()), g = gain(depth);
    o.frequency.value = freq; o.connect(g); g.connect(target); o.start();
    return o;
  }
  function every(ms, fn) { fn(); timers.push(setInterval(fn, ms)); }

  /* ---- 各音效合成器：返回输出节点（已接 master 前的增益） ---- */
  var SYNTH = {
    "snd-rain": function (out) {           /* 湖畔雨声 */
      var s = noiseSrc(), hp = filter("highpass", 900), lp = filter("lowpass", 5200);
      s.connect(hp); hp.connect(lp); lp.connect(out); s.start();
      lfo(0.13, 700, lp.frequency);
    },
    "snd-wind": function (out) {           /* 风声 */
      var s = noiseSrc(), bp = filter("bandpass", 480, 1.4), g = gain(0.7);
      s.connect(bp); bp.connect(g); g.connect(out); s.start();
      lfo(0.07, 260, bp.frequency); lfo(0.11, 0.35, g.gain);
    },
    "snd-water": function (out) {          /* 湖水轻拍 */
      var s = noiseSrc(), lp = filter("lowpass", 640), g = gain(0.55);
      s.connect(lp); lp.connect(g); g.connect(out); s.start();
      lfo(0.16, 0.4, g.gain); lfo(0.05, 180, lp.frequency);
    },
    "snd-bird": function (out) {           /* 清晨鸟鸣 */
      every(1700, function () {
        if (!ctx) return;
        var t = ctx.currentTime + Math.random() * 0.5;
        for (var i = 0; i < 3; i++) {
          var o = track(ctx.createOscillator()), g = gain(0);
          var f0 = 2600 + Math.random() * 1400;
          o.type = "sine";
          o.frequency.setValueAtTime(f0, t + i * 0.16);
          o.frequency.exponentialRampToValueAtTime(f0 * 1.35, t + i * 0.16 + 0.07);
          o.frequency.exponentialRampToValueAtTime(f0 * 0.9, t + i * 0.16 + 0.13);
          g.gain.setValueAtTime(0, t + i * 0.16);
          g.gain.linearRampToValueAtTime(0.16, t + i * 0.16 + 0.03);
          g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.16 + 0.15);
          o.connect(g); g.connect(out);
          o.start(t + i * 0.16); o.stop(t + i * 0.16 + 0.2);
        }
      });
    },
    "snd-gong": function (out) {           /* 锣鼓点 */
      every(1200, function () { hit(out, 0); hit(out, 0.42); drum(out, 0.84, 0.5); });
    },
    "snd-drum": function (out) {           /* 更鼓 */
      every(1600, function () { drum(out, 0, 0.8); drum(out, 0.55, 0.45); });
    },
    "snd-curtain": function (out) {        /* 幕落锣 */
      every(3400, function () {
        for (var i = 0; i < 5; i++) drum(out, i * 0.13, 0.35 + i * 0.1);
        hit(out, 0.72); hit(out, 1.5);
      });
    },
    "snd-strings": function (out) { pluckSeq(out, [392, 440, 523, 587, 523, 440], 620); },
    "snd-strings-fast": function (out) { pluckSeq(out, [523, 587, 659, 784, 659, 587], 300); }
  };
  function hit(out, delay) {               /* 小锣：金属泛音衰减 */
    if (!ctx) return;
    var t = ctx.currentTime + delay;
    [1180, 1560, 2090, 2630].forEach(function (f, i) {
      var o = track(ctx.createOscillator()), g = gain(0);
      o.type = "sine"; o.frequency.value = f * (1 + Math.random() * 0.01);
      g.gain.setValueAtTime(0.14 / (i + 1), t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.85);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.9);
    });
  }
  function drum(out, delay, vol) {         /* 鼓：低频下坠 + 噪声皮 */
    if (!ctx) return;
    var t = ctx.currentTime + delay;
    var o = track(ctx.createOscillator()), g = gain(0);
    o.type = "sine";
    o.frequency.setValueAtTime(168, t);
    o.frequency.exponentialRampToValueAtTime(72, t + 0.22);
    g.gain.setValueAtTime(vol * 0.7, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.36);
  }
  function pluckSeq(out, notes, stepMs) {  /* 弦乐拨弦 */
    var i = 0;
    every(stepMs, function () {
      if (!ctx) return;
      var t = ctx.currentTime, f = notes[i++ % notes.length];
      [1, 2, 3].forEach(function (h) {
        var o = track(ctx.createOscillator()), g = gain(0);
        o.type = h === 1 ? "triangle" : "sine";
        o.frequency.value = f * h;
        g.gain.setValueAtTime(0.2 / h, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 1.1);
        o.connect(g); g.connect(out); o.start(t); o.stop(t + 1.15);
      });
    });
  }

  function stop(fadeSec) {
    timers.forEach(clearInterval); timers = [];
    var old = nodes; nodes = []; currentId = null; currentOut = null;
    if (!ctx || !old.length) return;
    var t = ctx.currentTime, fade = fadeSec == null ? 0.35 : fadeSec;
    old.forEach(function (n) {
      try {
        if (n.gain && n.gain.setTargetAtTime) n.gain.setTargetAtTime(0, t, fade / 3);
      } catch (e) {}
    });
    setTimeout(function () {
      old.forEach(function (n) {
        try { if (n.stop) n.stop(); } catch (e) {}
        try { n.disconnect(); } catch (e) {}
      });
    }, fade * 1000 + 120);
  }
  function play(id, volume) {
    if (!SYNTH[id]) return false;
    var vol = volume == null ? 0.9 : Math.max(0, Math.min(1, volume));
    if (!ensure()) return false;
    if (currentId === id && currentOut) {
      currentOut.gain.cancelScheduledValues(ctx.currentTime);
      currentOut.gain.setTargetAtTime(vol, ctx.currentTime, 0.15);
      return true;
    }
    stop(0.25);
    var out = gain(0);
    out.connect(master);
    out.gain.setValueAtTime(0, ctx.currentTime);
    out.gain.linearRampToValueAtTime(vol, ctx.currentTime + 0.6); /* 淡入 */
    currentId = id; currentOut = out;
    SYNTH[id](out);
    return true;
  }
  global.YXAudio = {
    play: play,
    stop: function () { stop(0.35); },
    current: function () { return currentId; },
    setMuted: function (m) {
      muted = !!m;
      if (master) master.gain.setTargetAtTime(muted ? 0 : 0.85, ctx.currentTime, 0.08);
    },
    isMuted: function () { return muted; },
    has: function (id) { return !!SYNTH[id]; }
  };
})(window);
