/* library.js —— 素材库逻辑。
   契约：YXData.assets；已选写 Store.setSelectedAssets（yx_selectedAssets）；
   入口参数 ?role=角色id 高亮；按场景推荐 = 已选场景的 compatibleWith */
(function () {
  "use strict";
  Store.renderTopbar(2);
  var TYPES = [
    { id: "role", label: "角色" }, { id: "action", label: "动作" },
    { id: "scene", label: "场景" }, { id: "sound", label: "音效" }
  ];
  var type = "role", style = "", sceneTag = "", keyword = "";
  var selected = Store.getSelectedAssets();
  var highlightId = new URLSearchParams(location.search).get("role") || "";
  if (highlightId) {
    var hl = YXData.assetById(highlightId);
    if (hl) {
      document.getElementById("libSub").textContent =
        "已从介绍页带入「" + hl.name + "」，为你高亮显示 · 素材均标注来源";
    }
  }

  /* 角色 = 关节分层矢量（完整全身）；场景 = 程序化上色剪影；
     动作 = 人物小图演示；音效 = 字形 + 试听按钮 */
  function art(asset) {
    if (asset.type === "role") return Puppets.svgForAsset(asset);
    if (asset.type === "scene") return Puppets.sceneSvg(asset.id);
    if (asset.type === "action") {
      var demoRole = asset.id === "act-fight" ? "jing" : "dan";
      return '<div class="action-demo ' + asset.anim + '" data-anim="' + asset.anim +
        '">' + Puppets.svg(demoRole) + "</div>";
    }
    return '<span class="glyph">♪</span>';
  }
  function extraBtn(a) {
    if (a.type === "role")
      return '<button class="btn btn-ghost btn-sm extra-btn pose-btn" data-id="' +
        a.id + '">关节摆姿势（拖动预览）</button>';
    if (a.type === "action")
      return '<button class="btn btn-ghost btn-sm extra-btn replay-btn" data-id="' +
        a.id + '">▶ 预览动作</button>' +
        '<p class="source">适用行当：' + (a.roles || "通用") +
        " · 建议时长 " + (a.duration || 3) + " 秒</p>";
    if (a.type === "sound") {
      var playing = window.YXAudio && YXAudio.current() === a.id;
      return '<button class="btn btn-ghost btn-sm extra-btn audition-btn" data-id="' +
        a.id + '">' + (playing ? "⏸ 停止试听" : "▶ 试听（合成音效）") + "</button>" +
        '<p class="source">' + (a.loop ? "可循环" : "单次") + " · WebAudio 合成，离线可播</p>";
    }
    if (a.type === "scene")
      return '<p class="source">上色剪影场景 · AI/程序生成，人物站位区留空</p>';
    return "";
  }
  function recommendedIds() {
    var ids = [];
    selected.forEach(function (id) {
      var a = YXData.assetById(id);
      if (a && a.type === "scene") ids = ids.concat(a.compatibleWith);
    });
    return ids;
  }
  function save() { Store.setSelectedAssets(selected); }

  function renderTabs() {
    document.getElementById("typeTabs").innerHTML = TYPES.map(function (t) {
      return '<button class="tab' + (t.id === type ? " on" : "") +
        '" data-type="' + t.id + '">' + t.label + "</button>";
    }).join("");
    document.querySelectorAll("#typeTabs .tab").forEach(function (b) {
      b.onclick = function () { type = b.dataset.type; render(); };
    });
  }
  function renderChips() {
    function chips(elId, values, current, set) {
      document.getElementById(elId).innerHTML = values.map(function (v) {
        return '<button class="chip' + (v === current ? " on" : "") +
          '" data-v="' + v + '">' + (v || "全部") + "</button>";
      }).join("");
      document.querySelectorAll("#" + elId + " .chip").forEach(function (b) {
        b.onclick = function () { set(b.dataset.v); render(); };
      });
    }
    chips("styleChips", ["", "传统", "清新"], style, function (v) { style = v; });
    chips("sceneChips", ["", "湖边", "庭院", "山林", "街市"], sceneTag,
      function (v) { sceneTag = v; });
  }
  function renderRecommend() {
    var scene = selected.map(YXData.assetById)
      .find(function (a) { return a && a.type === "scene"; });
    var box = document.getElementById("recommend");
    if (scene) {
      var names = scene.compatibleWith.map(function (id) {
        var a = YXData.assetById(id);
        return a ? a.name : id;
      }).join("、");
      box.innerHTML = "<b>按场景推荐</b><br>你已选场景「" + scene.name +
        "」，推荐搭配：" + names + "。推荐素材卡上有赭金徽标。";
    } else {
      box.innerHTML = "<b>按场景推荐</b><br>先在「场景」页签选一个场景，" +
        "这里会推荐与之适配的角色与音效。";
    }
  }
  function renderGrid() {
    var rec = recommendedIds();
    var list = YXData.assets.filter(function (a) {
      if (a.type !== type) return false;
      if (style && a.tags.indexOf(style) < 0) return false;
      if (sceneTag && a.tags.indexOf(sceneTag) < 0) return false;
      if (keyword && (a.name + a.tags.join("")).indexOf(keyword) < 0) return false;
      return true;
    });
    document.getElementById("assetGrid").className =
      "asset-grid" + (type === "action" ? " actions" : "");
    document.getElementById("assetGrid").innerHTML = list.map(function (a) {
      var isSel = selected.indexOf(a.id) >= 0;
      var badge = isSel ? '<span class="badge">已加入剧本</span>'
        : (rec.indexOf(a.id) >= 0 ? '<span class="badge rec">场景推荐</span>' : "");
      return '<article class="panel asset-card' + (isSel ? " selected" : "") +
        (a.id === highlightId ? " highlight" : "") + '">' + badge +
        '<div class="asset-art">' + art(a) + "</div>" +
        "<h3>" + a.name + "</h3>" +
        '<div class="tags">' + a.tags.map(function (t) {
          return '<span class="tag">' + t + "</span>";
        }).join("") + "</div><p>" + a.desc + "</p>" +
        '<p class="source">' + (a.sourceUrl ? '<a href="' + a.sourceUrl +
        '" target="_blank" rel="noopener">' + a.source + "</a>" : a.source) + "</p>" +
        extraBtn(a) +
        '<button class="btn btn-sm ' + (isSel ? "btn-ghost" : "btn-primary") +
        ' add-btn" data-id="' + a.id + '">' +
        (isSel ? "移出已选" : "加入剧本") + "</button></article>";
    }).join("") || '<div class="panel empty">没有符合条件的素材，换个筛选试试</div>';
    document.querySelectorAll(".add-btn").forEach(function (b) {
      b.onclick = function () { toggle(b.dataset.id); };
    });
    document.querySelectorAll(".audition-btn").forEach(function (b) {
      b.onclick = function () {
        if (YXAudio.current() === b.dataset.id) YXAudio.stop();
        else YXAudio.play(b.dataset.id);
        renderGrid();
      };
    });
    document.querySelectorAll(".replay-btn").forEach(function (b) {
      b.onclick = function () {
        var demo = b.closest(".asset-card").querySelector(".action-demo");
        if (!demo) return;
        var anim = demo.dataset.anim;
        demo.classList.remove(anim);
        void demo.offsetWidth; /* 重启动画 */
        demo.classList.add(anim);
      };
    });
    document.querySelectorAll(".pose-btn").forEach(function (b) {
      b.onclick = function () { openPose(YXData.assetById(b.dataset.id)); };
    });
  }
  function renderSelected() {
    document.getElementById("selectedTitle").textContent =
      "已选素材 · " + selected.length + " 件";
    var box = document.getElementById("selectedList");
    box.innerHTML = selected.length ? selected.map(function (id) {
      var a = YXData.assetById(id);
      if (!a) return "";
      return '<div class="sel-row"><span class="thumb">' + art(a) + "</span>" +
        '<span class="meta">' + a.name + "<span>" +
        { role: "角色", action: "动作", scene: "场景", sound: "音效" }[a.type] +
        " · " + a.tags.join(" / ") + "</span></span>" +
        '<button class="remove" data-id="' + a.id + '">移除</button></div>';
    }).join("") : '<div class="empty">还没有选素材</div>';
    box.querySelectorAll(".remove").forEach(function (b) {
      b.onclick = function () { toggle(b.dataset.id); };
    });
    document.getElementById("toEditor").textContent =
      "带着 " + selected.length + " 件素材去编故事 →";
    // 不适配提醒：已选角色与已选场景互不在 compatibleWith 中
    var warn = document.getElementById("warnBox");
    var scenes = selected.map(YXData.assetById)
      .filter(function (a) { return a && a.type === "scene"; });
    var bad = [];
    selected.map(YXData.assetById).forEach(function (a) {
      if (!a || a.type !== "role" || !scenes.length) return;
      var ok = scenes.some(function (s) {
        return s.compatibleWith.indexOf(a.id) >= 0 ||
               a.compatibleWith.indexOf(s.id) >= 0;
      });
      if (!ok) bad.push(a.name);
    });
    if (bad.length) {
      warn.hidden = false;
      warn.textContent = "适配提醒：" + bad.join("、") +
        "与已选场景风格不适配，加入舞台后效果可能突兀，建议更换场景或角色。";
    } else { warn.hidden = true; }
  }
  /* ---- 角色关节拖动预览（完善点 2） ---- */
  var poseAngles = {};
  function openPose(asset) {
    if (!asset) return;
    poseAngles = {};
    document.getElementById("poseTitle").textContent = asset.name + " · 关节摆姿势";
    var stage = document.getElementById("poseStage");
    stage.innerHTML = Puppets.svgForAsset(asset, { interactive: true });
    document.getElementById("poseMask").hidden = false;
    var svgEl = stage.querySelector("svg");
    svgEl.querySelectorAll(".joint-handle").forEach(function (h) {
      h.addEventListener("pointerdown", function (e) {
        e.preventDefault();
        var joint = h.dataset.joint;
        var pivot = h.dataset.pivot.split(",").map(Number);
        var part = svgEl.querySelector(".part-" + joint);
        var rect = svgEl.getBoundingClientRect();
        var scale = 330 / rect.height;
        var cx = rect.left + pivot[0] / 240 * rect.width;
        var cy = rect.top + pivot[1] * scale;
        var startAng = Math.atan2(e.clientY - cy, e.clientX - cx);
        var base = poseAngles[joint] || 0;
        function move(ev) {
          var ang = Math.atan2(ev.clientY - cy, ev.clientX - cx);
          var deg = base + (ang - startAng) * 180 / Math.PI;
          deg = Math.max(-130, Math.min(130, deg));
          poseAngles[joint] = deg;
          part.setAttribute("transform",
            "rotate(" + deg.toFixed(1) + " " + pivot[0] + " " + pivot[1] + ")");
          h.setAttribute("transform",
            "rotate(" + deg.toFixed(1) + " " + pivot[0] + " " + pivot[1] + ")");
        }
        function up() {
          window.removeEventListener("pointermove", move);
          window.removeEventListener("pointerup", up);
        }
        window.addEventListener("pointermove", move);
        window.addEventListener("pointerup", up);
      });
    });
  }
  document.getElementById("poseReset").onclick = function () {
    var title = document.getElementById("poseTitle").textContent;
    var asset = YXData.assets.find(function (a) {
      return title.indexOf(a.name) === 0;
    });
    if (asset) openPose(asset);
  };
  document.getElementById("poseClose").onclick = function () {
    document.getElementById("poseMask").hidden = true;
  };
  document.getElementById("poseMask").addEventListener("click", function (e) {
    if (e.target === this) this.hidden = true;
  });
  window.addEventListener("beforeunload", function () {
    if (window.YXAudio) YXAudio.stop();
  });

  function toggle(id) {
    var i = selected.indexOf(id);
    if (i >= 0) selected.splice(i, 1); else selected.push(id);
    save(); render();
  }
  function render() {
    renderTabs(); renderChips(); renderRecommend(); renderGrid(); renderSelected();
  }
  document.getElementById("search").addEventListener("input", function () {
    keyword = this.value.trim(); renderGrid();
  });
  render();
})();
