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

  function art(asset) {
    var uri = asset.image && window.YX_IMAGES && YX_IMAGES[asset.image];
    if (uri) return '<img class="asset-img" src="' + uri + '" alt="' + asset.name +
      '" onerror="this.remove()">'; // data URI 不会加载失败；无图时回退剪影/字形
    if (asset.type === "role") return Puppets.svg(asset.role);
    var glyph = { action: "动", scene: "景", sound: "♪" }[asset.type] || "影";
    return '<span class="glyph">' + glyph + "</span>";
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
        '<button class="btn btn-sm ' + (isSel ? "btn-ghost" : "btn-primary") +
        ' add-btn" data-id="' + a.id + '">' +
        (isSel ? "移出已选" : "加入剧本") + "</button></article>";
    }).join("") || '<div class="panel empty">没有符合条件的素材，换个筛选试试</div>';
    document.querySelectorAll(".add-btn").forEach(function (b) {
      b.onclick = function () { toggle(b.dataset.id); };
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
