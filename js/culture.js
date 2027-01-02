/* culture.js —— 介绍页逻辑（完善点 1：体系总览 + 有声讲解）。
   契约：YXData.culture / cultureSystems；输出 library.html?role= */
(function () {
  "use strict";
  Store.renderTopbar(1);
  var CATS = [
    { id: "all", label: "全部" },
    { id: "history", label: "历史源流" },
    { id: "role", label: "行当角色" },
    { id: "craft", label: "制作工艺" },
    { id: "opera", label: "经典剧目" }
  ];
  var cat = "role";
  var current = YXData.culture.find(function (c) { return c.id === "cul-dan"; });

  /* ---- 有声讲解：预生成神经音色优先（js/voice.js），
     无预生成时 speechSynthesis 优选自然音色分句朗读 ---- */
  var speaking = false, paused = false, narrateAudio = null;
  function narrateBtn(text) {
    var b = document.getElementById("narrateBtn");
    if (b) b.textContent = text;
  }
  function stopNarrate() {
    if (narrateAudio) { narrateAudio.pause(); narrateAudio = null; }
    if (window.speechSynthesis) speechSynthesis.cancel();
    speaking = false; paused = false;
    narrateBtn("▶ 有声讲解");
  }
  function naturalVoice() {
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
  var voiceLoading = null;
  function loadVoice() {
    if (window.YX_VOICE) return Promise.resolve();
    if (!voiceLoading) voiceLoading = new Promise(function (res) {
      var sc = document.createElement("script");
      sc.src = "js/voice.js"; sc.onload = res; sc.onerror = res;
      document.head.appendChild(sc);
    });
    return voiceLoading;
  }
  function toggleNarrate() {
    if (speaking && !paused) {
      if (narrateAudio) narrateAudio.pause();
      else if (window.speechSynthesis) speechSynthesis.pause();
      paused = true; narrateBtn("▶ 继续讲解"); return;
    }
    if (speaking && paused) {
      if (narrateAudio) narrateAudio.play();
      else if (window.speechSynthesis) speechSynthesis.resume();
      paused = false; narrateBtn("⏸ 暂停讲解"); return;
    }
    if (!window.YX_VOICE) {
      narrateBtn("讲解加载中…");
      loadVoice().then(function () { toggleNarrate(); });
      return;
    }
    var pre = window.YX_VOICE && YX_VOICE.culture[current.id];
    speaking = true; paused = false; narrateBtn("⏸ 暂停讲解");
    if (pre) {
      narrateAudio = new Audio(pre.src);
      narrateAudio.onended = narrateAudio.onerror = stopNarrate;
      narrateAudio.play();
      return;
    }
    if (!window.speechSynthesis) { alert("当前浏览器不支持语音合成"); stopNarrate(); return; }
    speechSynthesis.cancel();
    var text = current.title + "。" + (current.sections ? current.sections.map(function(x){return x.heading+"。"+x.text;}).join("") : (current.bodyLong || current.detail));
    var zh = naturalVoice();
    text.split(/(?<=[。！？；])/).filter(Boolean).forEach(function (sent) {
      var u = new SpeechSynthesisUtterance(sent);
      u.lang = "zh-CN"; u.rate = 0.95; u.pitch = 1.0;
      if (zh) u.voice = zh;
      u.onend = function () {
        if (!speechSynthesis.speaking && !speechSynthesis.pending) stopNarrate();
      };
      speechSynthesis.speak(u);
    });
  }

  function imgOf(item, cls) {
    var uri = item.image && window.YX_IMAGES && YX_IMAGES[item.image];
    return uri ? '<img class="' + cls + '" src="' + uri + '" alt="' + item.title +
      '" onerror="this.remove()">' : "";
  }
  function sourceHtml(item) {
    return item.sourceUrl ? '<a class="source" href="' + item.sourceUrl +
      '" target="_blank" rel="noopener">' + item.source + "</a>"
      : '<span class="source">' + item.source + "</span>";
  }
  function roleOf(item) {
    var a = item.roleId ? YXData.assetById(item.roleId) : null;
    return a && a.role ? a.role : "dan";
  }
  function systemOf(c) { return YXData.cultureSystems[c]; }
  function nodeLabel(item) {
    var sys = systemOf(item.cat);
    if (!sys) return "";
    var n = sys.nodes.find(function (x) { return x.id === item.section; });
    return sys.label + (n ? " · " + n.label : "");
  }

  function renderTabs() {
    document.getElementById("catTabs").innerHTML = CATS.map(function (c) {
      return '<button class="tab' + (c.id === cat ? " on" : "") +
        '" data-cat="' + c.id + '">' + c.label + "</button>";
    }).join("");
    document.querySelectorAll("#catTabs .tab").forEach(function (b) {
      b.onclick = function () {
        stopNarrate();
        cat = b.dataset.cat;
        var first = YXData.culture.filter(function (c) {
          return cat === "all" || c.cat === cat;
        }).sort(function (a, b2) { return (a.order || 99) - (b2.order || 99); })[0];
        if (first) current = first;
        render();
      };
    });
  }

  /* 体系总览：时间线/流程带箭头，归组并列；点节点定位到该节点首条 */
  function renderOverview() {
    var box = document.getElementById("systemOverview");
    if (cat === "all") {
      box.innerHTML = "<h3>知识体系总览</h3>" +
        '<p class="sys-intro">皮影知识分四个方面：历史源流看时间线，行当角色看生旦净丑，' +
        "制作工艺看八道工序，经典剧目按题材分类。点上方页签进入每个方面的体系。</p>" +
        '<div class="sys-nodes">' + CATS.slice(1).map(function (c) {
          var sys = systemOf(c.id);
          var n = YXData.culture.filter(function (x) { return x.cat === c.id; }).length;
          return '<button class="sys-node" data-cat="' + c.id + '"><b>' + c.label +
            '</b><span>' + sys.intro + '</span><span class="sys-count">' + n + " 条</span></button>";
        }).join("") + "</div>";
      box.querySelectorAll(".sys-node").forEach(function (b) {
        b.onclick = function () {
          stopNarrate(); cat = b.dataset.cat;
          current = YXData.culture.filter(function (c) { return c.cat === cat; })
            .sort(function (a, b2) { return (a.order || 99) - (b2.order || 99); })[0] || current;
          render();
        };
      });
      return;
    }
    var sys = systemOf(cat);
    var arrow = (sys.kind === "timeline" || sys.kind === "flow")
      ? '<span class="sys-arrow">→</span>' : "";
    box.innerHTML = "<h3>" + sys.label + " · 体系总览</h3>" +
      '<p class="sys-intro">' + sys.intro + "</p>" +
      '<div class="sys-nodes">' + sys.nodes.map(function (n, i) {
        var items = YXData.culture.filter(function (c) {
          return c.cat === cat && c.section === n.id;
        });
        return (i ? arrow : "") +
          '<button class="sys-node' + (current.section === n.id ? " on" : "") +
          '" data-node="' + n.id + '"><b>' + n.label + "</b><span>" + n.desc +
          '</span><span class="sys-count">' + items.length + " 条</span></button>";
      }).join("") + "</div>";
    box.querySelectorAll(".sys-node").forEach(function (b) {
      b.onclick = function () {
        var first = YXData.culture.filter(function (c) {
          return c.cat === cat && c.section === b.dataset.node;
        }).sort(function (a, b2) { return (a.order || 99) - (b2.order || 99); })[0];
        if (first) { stopNarrate(); current = first; render(); }
      };
    });
  }

  /* 小标题结构：sections 分段渲染，无 sections 回退 bodyLong 整段 */
  function sectionsHtml(item) {
    if (item.sections && item.sections.length) {
      return item.sections.map(function (sec) {
        return '<div class="cul-section"><h3>' + sec.heading + "</h3><p>" +
          sec.text + "</p></div>";
      }).join("");
    }
    return "<p>" + (item.bodyLong || item.detail) + "</p>";
  }
  function renderDetail() {
    document.getElementById("detail").innerHTML =
      '<span class="now-tag">当前条目</span>' +
      '<div class="detail-art">' + (imgOf(current, "detail-img") || Puppets.svg(roleOf(current))) + "</div>" +
      '<p class="sys-path">' + nodeLabel(current) + "</p>" +
      "<h2>" + current.title + "</h2>" + sectionsHtml(current) +
      '<div class="narrate-row">' +
      '<button class="btn btn-ghost btn-sm" id="narrateBtn">▶ 有声讲解</button>' +
      '<span class="narrate-note">神经音色预生成讲解（合成语音），切条目自动停</span></div>' +
      '<div class="tags">' + current.tags.map(function (t) {
        return '<span class="tag">' + t + "</span>";
      }).join("") + "</div>" +
      "<p>" + sourceHtml(current) + "</p>" +
      (current.templateId
        ? '<div class="detail-links">' +
          '<a class="btn btn-ghost btn-sm" href="preview.html?sample=1">▶ 观看示例演出《白蛇传·断桥》</a>' +
          '<a class="btn btn-ghost btn-sm" href="library.html?role=' +
            encodeURIComponent(current.roleId || "role-qingyi") + '">去素材库选本幕角色 →</a></div>'
        : "");
    document.getElementById("narrateBtn").onclick = toggleNarrate;
    var btn = document.getElementById("createBtn");
    if (current.templateId) {
      btn.textContent = "照着这出剧编一幕 →";
      btn.disabled = false;
      btn.onclick = function () {
        stopNarrate();
        location.href = "editor.html?template=" + encodeURIComponent(current.templateId);
      };
    } else if (current.roleId) {
      btn.textContent = "用" + current.title.split("·")[1].trim() + "这个角色创作 →";
      btn.disabled = false;
      btn.onclick = function () {
        stopNarrate();
        location.href = "library.html?role=" + encodeURIComponent(current.roleId);
      };
    } else {
      btn.textContent = "去素材库选角色 →";
      btn.onclick = function () { stopNarrate(); location.href = "library.html"; };
    }
  }
  function renderCards() {
    var list = YXData.culture.filter(function (c) {
      return cat === "all" || c.cat === cat;
    }).sort(function (a, b) {
      return a.cat === b.cat ? (a.order || 99) - (b.order || 99) : 0;
    });
    document.getElementById("cardGrid").innerHTML = list.map(function (c) {
      return '<button class="panel cul-card' + (c.id === current.id ? " on" : "") +
        '" data-id="' + c.id + '">' +
        '<span class="thumb">' + (imgOf(c, "thumb-img") || Puppets.svg(roleOf(c))) + "</span>" +
        "<span><h3>" + c.title + "</h3><p>" + c.summary + "</p>" +
        '<span class="tags">' + c.tags.map(function (t) {
          return '<span class="tag">' + t + "</span>";
        }).join("") + "</span>" +
        sourceHtml(c) + "</span></button>";
    }).join("") || '<div class="panel empty">该分类暂无条目</div>';
    document.querySelectorAll(".cul-card").forEach(function (b) {
      b.onclick = function () {
        stopNarrate();
        current = YXData.culture.find(function (c) { return c.id === b.dataset.id; });
        render();
      };
    });
  }
  function render() { renderTabs(); renderOverview(); renderDetail(); renderCards(); }
  document.getElementById("favBtn").onclick = function () {
    this.textContent = "已收藏 ✓";
  };
  window.addEventListener("beforeunload", stopNarrate);
  render();
  /* 图片包较大：先渲染文字，图片异步加载后补图，避免页面长时间空白 */
  (function () {
    var sc = document.createElement("script");
    sc.src = "js/images.js";
    sc.onload = function () { render(); };
    document.head.appendChild(sc);
  })();
})();
