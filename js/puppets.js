/* ============================================================
   puppets.js —— 全组共享文件（接口约定 v1）
   皮影 SVG 剪影生成：生/旦/净/丑四种造型（源自 v2 设计稿），
   以及把一个 segment 渲染进舞台容器的共用函数。
   改动需先与全组沟通；造型细化在此文件内完成，各页不要自画。
   用法：
     Puppets.svg("dan")            -> 剪影 SVG 字符串
     Puppets.renderStage(el, seg)  -> 把片段画进 .stage 容器
   预设动作类名（base.css 定义）：act-enter / act-walk /
   act-wave / act-pose / act-sway
   ============================================================ */
(function (global) {
  "use strict";

  var SHAPES = {
    dan:
      '<path d="M118 96 L168 148 L186 196 L164 204 L132 156 L122 118 Z" fill="#9a4a3e"/>' +
      '<path d="M96 92 C84 130 78 176 72 236 L58 306 L150 306 L138 232 C132 182 126 132 118 96 Z" fill="#b65a4a"/>' +
      '<path d="M96 92 C84 130 78 176 72 236 L66 282 L142 282 L138 232 C132 182 126 132 118 96 Z" fill="#c2a878" opacity=".45"/>' +
      '<path d="M88 104 L44 158 L26 206 L48 214 L78 164 L96 126 Z" fill="#9a4a3e"/>' +
      '<path d="M104 40 C92 40 84 52 85 66 L84 78 L96 86 L112 84 C122 78 126 66 122 54 C118 45 112 40 104 40 Z" fill="#33383b"/>' +
      '<path d="M86 58 L74 64 L86 70 Z" fill="#33383b"/>' +
      '<circle cx="88" cy="36" r="13" fill="#33383b"/>' +
      '<circle cx="76" cy="26" r="5" fill="#c2a878"/><circle cx="92" cy="20" r="4" fill="#b65a4a"/>' +
      '<path d="M84 30 Q60 8 44 22" stroke="#c2a878" stroke-width="3.4" fill="none" stroke-linecap="round"/>' +
      '<circle cx="42" cy="23" r="5" fill="#c2a878"/>' +
      '<circle cx="104" cy="98" r="5.5" fill="#f4f6f4"/><circle cx="80" cy="160" r="5" fill="#f4f6f4"/>' +
      '<circle cx="130" cy="152" r="5" fill="#f4f6f4"/>' +
      '<path d="M40 210 L30 312 M170 200 L182 312" stroke="#6d6a63" stroke-width="3.4" stroke-linecap="round"/>' +
      '<path d="M58 306 L150 306 L146 318 L62 318 Z" fill="#33383b"/>',
    sheng:
      '<path d="M116 98 L158 138 L196 128 L200 150 L156 166 L124 128 Z" fill="#6d8a9c"/>' +
      '<path d="M94 94 C86 140 82 200 80 306 L140 306 C136 210 128 140 116 98 Z" fill="#6d8a9c"/>' +
      '<path d="M94 94 C86 140 82 200 80 306 L104 306 C102 220 100 150 102 96 Z" fill="#f4f6f4" opacity=".22"/>' +
      '<path d="M90 108 L52 150 L40 196 L62 202 L88 156 L98 128 Z" fill="#57707f"/>' +
      '<path d="M104 42 C93 42 85 53 86 67 L85 80 L98 88 L113 85 C122 79 126 67 122 55 C118 47 112 42 104 42 Z" fill="#33383b"/>' +
      '<path d="M87 60 L75 66 L87 72 Z" fill="#33383b"/>' +
      '<path d="M82 48 L126 48 L120 30 L88 30 Z" fill="#33383b"/>' +
      '<path d="M88 34 Q58 18 40 34 M120 34 Q148 16 164 32" stroke="#33383b" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<path d="M196 128 L226 92 L238 104 L206 146 Z" fill="#f4f6f4" stroke="#c2a878" stroke-width="2.4"/>' +
      '<circle cx="104" cy="100" r="5.5" fill="#f4f6f4"/><circle cx="76" cy="152" r="5" fill="#f4f6f4"/>' +
      '<path d="M48 198 L38 312" stroke="#6d6a63" stroke-width="3.4" stroke-linecap="round"/>' +
      '<path d="M80 306 L140 306 L144 318 L76 318 Z" fill="#33383b"/>',
    jing:
      '<path d="M70 70 L34 30 L52 18 L88 58 Z M140 70 L176 30 L158 18 L122 58 Z" fill="#c2a878"/>' +
      '<path d="M118 100 L166 132 L196 176 L176 190 L136 142 L122 120 Z" fill="#6d6a63"/>' +
      '<path d="M92 96 C82 146 76 216 74 306 L146 306 C142 216 134 146 120 100 Z" fill="#5b5850"/>' +
      '<path d="M92 96 C82 146 76 216 74 306 L98 306 C96 224 94 152 98 98 Z" fill="#b65a4a" opacity=".55"/>' +
      '<path d="M88 110 L46 146 L32 192 L55 198 L84 154 L96 130 Z" fill="#4a4842"/>' +
      '<path d="M104 40 C92 40 84 52 85 66 L84 80 L97 88 L113 85 C123 79 127 66 122 53 C118 45 112 40 104 40 Z" fill="#33383b"/>' +
      '<path d="M86 58 L73 65 L86 72 Z" fill="#33383b"/>' +
      '<path d="M92 82 Q104 128 116 82 L110 150 Q104 160 98 150 Z" fill="#33383b"/>' +
      '<path d="M82 44 L128 44 L122 24 L88 24 Z" fill="#b65a4a"/>' +
      '<circle cx="105" cy="102" r="5.5" fill="#f4f6f4"/><circle cx="72" cy="150" r="5" fill="#f4f6f4"/>' +
      '<path d="M40 194 L30 312 M184 186 L196 312" stroke="#6d6a63" stroke-width="3.4" stroke-linecap="round"/>' +
      '<path d="M74 306 L146 306 L150 318 L70 318 Z" fill="#33383b"/>',
    chou:
      '<path d="M114 100 L152 124 L186 108 L194 128 L154 152 L122 126 Z" fill="#c2a878"/>' +
      '<path d="M92 96 C84 140 80 190 82 238 L76 306 L106 306 L110 252 L118 306 L146 306 L138 232 C132 182 126 132 116 100 Z" fill="#9a8f6d"/>' +
      '<path d="M88 110 L50 140 L34 182 L56 190 L84 150 L96 128 Z" fill="#857a5c"/>' +
      '<path d="M103 42 C92 42 84 53 85 67 L84 79 L97 87 L112 84 C121 78 125 66 121 54 C117 46 111 42 103 42 Z" fill="#33383b"/>' +
      '<path d="M86 59 L72 66 L86 72 Z" fill="#33383b"/>' +
      '<ellipse cx="104" cy="38" rx="24" ry="10" fill="#33383b"/>' +
      '<circle cx="104" cy="26" r="6" fill="#b65a4a"/>' +
      '<circle cx="103" cy="102" r="5.5" fill="#f4f6f4"/><circle cx="72" cy="146" r="5" fill="#f4f6f4"/>' +
      '<path d="M42 186 L32 312" stroke="#6d6a63" stroke-width="3.4" stroke-linecap="round"/>' +
      '<path d="M76 306 L106 306 L108 318 L72 318 Z M118 306 L146 306 L150 318 L116 318 Z" fill="#33383b"/>'
  };

  var HILLS =
    '<svg class="hills" viewBox="0 0 1600 190" preserveAspectRatio="none">' +
    '<path d="M0 120 L120 44 L240 96 L360 30 L500 92 L640 40 L800 100 L960 46 L1120 104 L1600 60 L1600 190 L0 190 Z" fill="#6d8a9c" opacity=".30"/>' +
    '<path d="M0 150 L200 92 L420 138 L660 84 L920 140 L1200 92 L1600 138 L1600 190 L0 190 Z" fill="#33383b" opacity=".42"/></svg>';

  function svg(role) {
    return '<svg viewBox="0 0 240 330" aria-hidden="true">' +
      (SHAPES[role] || SHAPES.dan) + "</svg>";
  }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* 把一个 segment 渲染进舞台容器 el（需带 .stage 类）。
     依赖 YXData.assetById 查角色造型与动作动画类名。 */
  function renderStage(el, segment) {
    if (!el) return;
    var actors = (segment && segment.actors) || [];
    var html = '<div class="moon"></div>' + HILLS;
    actors.forEach(function (a) {
      var roleAsset = global.YXData ? global.YXData.assetById(a.roleId) : null;
      var actAsset = global.YXData ? global.YXData.assetById(a.actionId) : null;
      var role = roleAsset && roleAsset.role ? roleAsset.role : "dan";
      var anim = actAsset && actAsset.anim ? actAsset.anim : "";
      var pos = a.position || "center";
      var flip = pos === "right" ? " flip" : "";
      html += '<div class="actor pos-' + pos + flip + " " + anim + '">' +
        svg(role) + "</div>";
    });
    if (segment && segment.dialogue) {
      html += '<div class="subtitle">' + escapeHtml(segment.dialogue) + "</div>";
    }
    el.innerHTML = html;
  }

  global.Puppets = { svg: svg, renderStage: renderStage, escapeHtml: escapeHtml };
})(window);
