/* login.js —— 登录页逻辑。契约：Store.setUser 写 yx_user 后跳 home.html */
(function () {
  "use strict";
  // 影窗舞台：旦/生剪影缓动（act-sway，CSS 动画见 base.css）
  Puppets.renderStage(document.getElementById("loginStage"), {
    actors: [
      { roleId: "role-qingyi", actionId: "act-sway", position: "left" },
      { roleId: "role-xiaosheng", actionId: "act-sway", position: "right" }
    ],
    dialogue: ""
  });
  // act-sway 不在素材表里（登录页专用缓动），renderStage 查不到 anim 时手动补类
  document.querySelectorAll("#loginStage .actor").forEach(function (el, i) {
    el.classList.add("act-sway");
    el.style.animationDelay = (i * 1.6) + "s";
  });

  function enter(name, guest) {
    Store.setUser({ name: name || "游客", guest: !!guest });
    location.href = "home.html";
  }
  document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var account = document.getElementById("account").value.trim();
    enter(account || "游客", !account);
  });
  document.getElementById("guestBtn").addEventListener("click", function () {
    enter("游客", true);
  });
})();
