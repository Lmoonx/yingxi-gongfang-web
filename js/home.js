/* home.js —— 主页逻辑。契约：读 yx_user/yx_draft/yx_works/yx_selectedAssets */
(function () {
  "use strict";
  Store.renderTopbar(0);
  var user = Store.getUser();
  var draft = Store.getDraft();
  var works = Store.getWorks();
  var selected = Store.getSelectedAssets();
  var hour = new Date().getHours();
  var hello = hour < 12 ? "上午好" : (hour < 18 ? "下午好" : "晚上好");
  document.getElementById("greeting").textContent =
    hello + "，" + (user ? user.name : "游客");
  if (draft && draft.segments && draft.segments.length) {
    document.getElementById("greetingSub").textContent =
      "上次编到" + draft.title + "第 " + draft.segments.length +
      " 个片段，接着来，还是先去看看新素材？";
    Store.setSaveState("已保存 " + (draft.updatedAt || "").slice(11, 16));
  }

  var entries = [
    { tag: "第一步", title: "皮影介绍", href: "culture.html", roles: ["role-qingyi"],
      desc: "历史源流、行当角色、制作工艺与经典剧目，先看懂再动手。",
      state: "已浏览 " + YXData.culture.length + " 个条目 · 角色条目可直接创作" },
    { tag: "第二步", title: "创作素材库", href: "library.html", roles: ["role-huadan", "role-chuanfu"],
      desc: "角色、动作、场景、音效四类素材，按场景推荐适配组合。",
      state: "已选 " + selected.length + " 件素材" },
    { tag: "第三步", title: "剧本编排", href: "editor.html", roles: ["role-xiaosheng"],
      desc: "模板填空快速成剧，或卡片拖拽自由编排，双入口同一编辑器。",
      state: draft ? "草稿" + draft.title + "已编 " + draft.segments.length + " 个片段"
                   : "暂无草稿，点「开始新创作」" },
    { tag: "第四步", title: "作品预览", href: "preview.html", roles: ["role-qingyi", "role-xiaosheng"],
      desc: "在统一舞台规范的影窗里完整播放，检查对白、动作与配乐。",
      state: "已有 " + works.length + " 部完成作品可播放" }
  ];
  document.getElementById("entryGrid").innerHTML = entries.map(function (e) {
    return '<a class="panel entry-card" href="' + e.href + '">' +
      '<span class="step-tag">' + e.tag + "</span>" +
      '<div class="entry-art">' + e.roles.map(id => Puppets.svgForAsset(YXData.assetById(id))).join("") + "</div>" +
      "<h3>" + e.title + "</h3><p>" + e.desc + "</p>" +
      '<div class="state">' + e.state + "</div></a>";
  }).join("");

  var draftBox = document.getElementById("draftBox");
  if (draft && draft.segments && draft.segments.length) {
    draftBox.innerHTML =
      '<div class="draft-card"><div class="draft-thumb"><div class="stage" id="draftStage"></div></div>' +
      "<div><p style='font-size:17px;margin-bottom:8px'>" + Puppets.escapeHtml(draft.title) + "</p>" +
      "<p class='source'>已编 " + draft.segments.length + " 个片段 · 自动保存于 " +
      (draft.updatedAt || "").slice(0, 10) + " " + (draft.updatedAt || "").slice(11, 16) +
      "<br>关掉重开也能接着编，作品不丢。</p>" +
      '<p style="margin-top:14px"><a class="btn btn-primary btn-sm" href="editor.html">继续编排 →</a></p>' +
      "</div></div>";
    Puppets.renderStage(document.getElementById("draftStage"), draft.segments[0]);
  } else {
    draftBox.innerHTML = '<div class="empty">还没有草稿<br>' +
      '<a href="editor.html?new=1" style="color:var(--accent-deep)">开始第一部作品 →</a></div>';
  }

  var worksBox = document.getElementById("worksBox");
  if (works.length) {
    worksBox.innerHTML = '<div class="work-row">' + works.slice(0, 3).map(function (w, i) {
      return '<a class="work-card" href="preview.html?work=' + encodeURIComponent(w.id) + '">' +
        '<div class="stage" id="workStage' + i + '"></div>' +
        '<div class="t">' + Puppets.escapeHtml(w.title) + "</div>" +
        w.segments.length + " 个片段 · 已完成</a>";
    }).join("") + "</div>";
    works.slice(0, 3).forEach(function (w, i) {
      Puppets.renderStage(document.getElementById("workStage" + i), w.segments[0]);
    });
  } else {
    worksBox.innerHTML = '<div class="empty">完成并保存的作品会出现在这里</div>';
  }

  var sampleTotal = YXData.sampleWork.segments
    .reduce(function (sum, x) { return sum + (+x.duration || 0); }, 0);
  document.getElementById("sampleBox").innerHTML =
    '<div class="sample-row"><a href="preview.html?sample=1">《白蛇传·断桥》</a>' +
    "<span>完整一幕 · " + YXData.sampleWork.segments.length + " 片段 · 约 " +
    Math.round(sampleTotal / 60 * 10) / 10 + " 分钟 · 直接播放</span></div>" +
    YXData.templates.map(function (t) {
      return '<div class="sample-row"><a href="editor.html?template=' + t.id + '">' +
        (t.workTitle || t.name) + "</a><span>模板填空 · " +
        t.segments.length + " 片段</span></div>";
    }).join("");

  document.getElementById("sampleBtn").onclick = function () {
    location.href = "preview.html?sample=1";
  };
})();
