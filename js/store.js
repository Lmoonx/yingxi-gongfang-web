/* ============================================================
   store.js —— 全组共享契约文件（接口约定 v1）
   localStorage 封装。键名固定：yx_user / yx_draft / yx_works /
   yx_selectedAssets。改动需先与全组沟通，并同步 docs/接口约定.md。
   ============================================================ */
(function (global) {
  "use strict";
  var KEYS = {
    user: "yx_user",
    draft: "yx_draft",
    works: "yx_works",
    selectedAssets: "yx_selectedAssets"
  };

  function get(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) { return fallback; }
  }
  function set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (e) { return false; }
  }
  function nowTime() {
    var d = new Date();
    function p(n) { return (n < 10 ? "0" : "") + n; }
    return p(d.getHours()) + ":" + p(d.getMinutes());
  }

  var Store = {
    KEYS: KEYS,
    get: get,
    set: set,

    /* ---- 用户 ---- */
    getUser: function () { return get(KEYS.user, null); },
    setUser: function (user) { return set(KEYS.user, user); },
    clearUser: function () { try { localStorage.removeItem(KEYS.user); } catch (e) {} },

    /* ---- 已选素材（id 数组） ---- */
    getSelectedAssets: function () { return get(KEYS.selectedAssets, []); },
    setSelectedAssets: function (ids) { return set(KEYS.selectedAssets, ids); },

    /* ---- 草稿（当前编辑中的 work，status="draft"） ---- */
    getDraft: function () { return get(KEYS.draft, null); },
    saveDraft: function (work) {
      work.status = "draft";
      work.updatedAt = new Date().toISOString();
      set(KEYS.draft, work);
      return work.updatedAt;
    },
    clearDraft: function () { try { localStorage.removeItem(KEYS.draft); } catch (e) {} },

    /* ---- 作品列表（status="done" 的 work 数组） ---- */
    getWorks: function () { return get(KEYS.works, []); },
    saveWork: function (work) {
      var works = Store.getWorks();
      work.status = "done";
      work.updatedAt = new Date().toISOString();
      var i = works.findIndex(function (w) { return w.id === work.id; });
      if (i >= 0) works[i] = work; else works.unshift(work);
      set(KEYS.works, works);
      return work;
    },
    getWorkById: function (id) {
      return Store.getWorks().find(function (w) { return w.id === id; }) || null;
    },

    /* ---- 工具 ---- */
    newId: function (prefix) {
      return prefix + "-" + Date.now().toString(36) +
        Math.random().toString(36).slice(2, 6);
    },
    nowTime: nowTime,
    /* 顶部导航右侧渲染：用户名 + 退出。step: 1..4 当前步，0 表示主页不高亮 */
    renderTopbar: function (step) {
      var user = Store.getUser();
      var name = user ? user.name : "游客";
      var steps = [
        { n: 1, label: "看文化", href: "culture.html" },
        { n: 2, label: "选素材", href: "library.html" },
        { n: 3, label: "编故事", href: "editor.html" },
        { n: 4, label: "演皮影", href: "preview.html" }
      ];
      var stepsHtml = steps.map(function (s, i) {
        var cls = s.n < step ? "step done" : (s.n === step ? "step now" : "step");
        var mark = s.n < step ? "✓" : s.n;
        var line = i < steps.length - 1 ? '<span class="step-line"></span>' : "";
        return '<a class="' + cls + '" href="' + s.href + '">' +
          '<span class="no">' + mark + "</span>" + s.label + "</a>" + line;
      }).join("");
      var el = document.getElementById("topbar");
      if (!el) return;
      el.innerHTML =
        '<a class="brand" href="home.html"><span class="seal">影</span>' +
        '<span><span class="name">影戏工坊</span><br>' +
        '<span class="sub">皮影戏非遗展演系统</span></span></a>' +
        '<nav class="steps">' + stepsHtml + "</nav>" +
        '<div class="top-right"><span class="save-state" id="topSave"></span>' +
        '<span class="avatar">' + name.slice(0, 1) + "</span><span>" + name + "</span>" +
        '<button class="logout" id="logoutBtn">退出</button></div>';
      document.getElementById("logoutBtn").onclick = function () {
        Store.clearUser();
        location.href = "index.html";
      };
    },
    setSaveState: function (text) {
      ["topSave", "pageSave"].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.textContent = text;
      });
    }
  };

  global.Store = Store;
})(window);
