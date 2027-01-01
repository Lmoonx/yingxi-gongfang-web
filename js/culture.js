/* culture.js —— 介绍页逻辑。契约：YXData.culture；输出 library.html?role= */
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

  function imgOf(item, cls) {
    var uri = item.image && window.YX_IMAGES && YX_IMAGES[item.image];
    return uri ? '<img class="' + cls + '" src="' + uri + '" alt="' + item.title +
      '" onerror="this.remove()">' : ""; // data URI 不会加载失败；无图时回退剪影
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
  function renderTabs() {
    document.getElementById("catTabs").innerHTML = CATS.map(function (c) {
      return '<button class="tab' + (c.id === cat ? " on" : "") +
        '" data-cat="' + c.id + '">' + c.label + "</button>";
    }).join("");
    document.querySelectorAll("#catTabs .tab").forEach(function (b) {
      b.onclick = function () { cat = b.dataset.cat; render(); };
    });
  }
  function renderDetail() {
    document.getElementById("detail").innerHTML =
      '<span class="now-tag">当前条目</span>' +
      '<div class="detail-art">' + (imgOf(current, "detail-img") || Puppets.svg(roleOf(current))) + "</div>" +
      "<h2>" + current.title + "</h2><p>" + current.detail + "</p>" +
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
    var btn = document.getElementById("createBtn");
    if (current.templateId) {
      btn.textContent = "照着这出剧编一幕 →";
      btn.disabled = false;
      btn.onclick = function () {
        location.href = "editor.html?template=" + encodeURIComponent(current.templateId);
      };
    } else if (current.roleId) {
      btn.textContent = "用" + current.title.split("·")[1].trim() + "这个角色创作 →";
      btn.disabled = false;
      btn.onclick = function () {
        location.href = "library.html?role=" + encodeURIComponent(current.roleId);
      };
    } else {
      btn.textContent = "去素材库选角色 →";
      btn.onclick = function () { location.href = "library.html"; };
    }
  }
  function renderCards() {
    var list = YXData.culture.filter(function (c) {
      return cat === "all" || c.cat === cat;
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
        current = YXData.culture.find(function (c) { return c.id === b.dataset.id; });
        render();
      };
    });
  }
  function render() { renderTabs(); renderDetail(); renderCards(); }
  document.getElementById("favBtn").onclick = function () {
    this.textContent = "已收藏 ✓";
  };
  render();
})();
