/* login.js —— 登录页逻辑。契约：Store.setUser 写 yx_user 后跳 home.html */
(function () {
  "use strict";
  var stage = document.getElementById("loginStage");
  PuppetActions.renderStage(stage, {
    actors: [
      { roleId: "role-qingyi", actionId: "act-wave", position: "left", facing: "left" },
      { roleId: "role-huadan", actionId: "", position: "right", facing: "right" }
    ],
    dialogue: ""
  });
  // 小青的团扇与手臂在同一图层，直接围绕肩部挥动。
  stage.querySelector(".pos-right .jpart-armL").animate(
    [0, 18, -6, 16, -4, 0].map(angle => ({
      transform: "rotate(" + angle + "deg)", easing: "ease-in-out"
    })), { duration: 2800, iterations: Infinity }
  );
  // 错开招手节奏，减少动态效果时停在抬手姿势。
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  stage.querySelectorAll(".actor").forEach(function (actor, i) {
    actor.getAnimations({subtree:true}).forEach(function (motion) {
      motion.currentTime = 850 + i * 350;
      if (still) motion.pause();
    });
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
