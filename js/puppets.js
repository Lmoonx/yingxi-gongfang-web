/* ============================================================
   puppets.js —— 全组共享文件（接口约定 v1.2）
   皮影角色矢量（完整全身、关节分层）+ 程序化上色剪影场景
   + 舞台渲染。素材库 / 编排 / 预览共用同一渲染函数，
   同一角色在三处形象一致（完善方向说明第 2、3、6 点）。
   用法：
     Puppets.svg("dan")              -> 按行当的剪影 SVG
     Puppets.svgForAsset(asset)      -> 按角色素材 id 的矢量 SVG
     Puppets.svgForAsset(asset,{interactive:true}) -> 带关节拖动手柄
     Puppets.sceneSvg("scene-duanqiao") -> 上色剪影场景 SVG
     Puppets.renderStage(el, seg)    -> 把片段画进 .stage 容器
   关节部件类名：part-head / part-torso / part-arm-front /
   part-forearm-front / part-arm-back / part-forearm-back /
   part-leg-l / part-leg-r；动作动画在 css/base.css，
   类名 act-enter/walk/wave/bow/sway/pose/turn/sit/fight/curtain。
   ============================================================ */
(function (global) {
  "use strict";

  /* 五个角色素材的造型配置（与 data.js 角色 id 一一对应） */
  var VARIANTS = {
    "role-qingyi":   { role: "dan",   robe: "#b65a4a", robe2: "#9a4a3e", trim: "#c2a878", hair: "bun",   sleeve: "water" },
    "role-huadan":   { role: "dan",   robe: "#7d9683", robe2: "#5f7a66", trim: "#d9a7b0", hair: "double",sleeve: "water" },
    "role-xiaosheng":{ role: "sheng", robe: "#6d8a9c", robe2: "#57707f", trim: "#c2a878", hair: "wings", sleeve: "fan" },
    "role-hualian":  { role: "jing",  robe: "#5b5850", robe2: "#b65a4a", trim: "#c2a878", hair: "beard", sleeve: "wide" },
    "role-chuanfu":  { role: "chou",  robe: "#9a8f6d", robe2: "#857a5c", trim: "#b65a4a", hair: "cap",   sleeve: "short" }
  };
  var ROLE_DEFAULT = { dan: "role-qingyi", sheng: "role-xiaosheng",
                       jing: "role-hualian", chou: "role-chuanfu" };

  function headSvg(v) {
    var s = "";
    if (v.hair === "beard") { /* 靠旗 */
      s += '<path d="M78 74 L30 26 L48 12 L92 56 Z" fill="' + v.trim + '"/>' +
           '<path d="M134 74 L182 26 L164 12 L120 56 Z" fill="' + v.trim + '"/>' +
           '<circle cx="42" cy="24" r="7" fill="#b65a4a"/><circle cx="170" cy="24" r="7" fill="#b65a4a"/>';
    }
    /* 脸（侧影） */
    s += '<path d="M106 38 C94 38 86 50 87 64 L86 78 L99 87 L115 84 C125 78 129 65 124 52 C120 43 114 38 106 38 Z" fill="#33383b"/>' +
         '<path d="M88 58 L75 65 L88 71 Z" fill="#33383b"/>' +          /* 鼻 */
         '<circle cx="99" cy="58" r="2.6" fill="#f4f6f4"/>';            /* 眼 */
    if (v.hair === "bun") {
      s += '<circle cx="112" cy="32" r="13" fill="#33383b"/>' +
           '<circle cx="100" cy="22" r="5" fill="' + v.trim + '"/><circle cx="118" cy="16" r="4" fill="#b65a4a"/>' +
           '<path d="M108 26 Q84 4 66 18" stroke="' + v.trim + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>' +
           '<circle cx="64" cy="19" r="5" fill="' + v.trim + '"/>';
    } else if (v.hair === "double") {
      s += '<circle cx="96" cy="30" r="10" fill="#33383b"/><circle cx="122" cy="30" r="10" fill="#33383b"/>' +
           '<circle cx="96" cy="24" r="4" fill="#d9a7b0"/><circle cx="122" cy="24" r="4" fill="#d9a7b0"/>' +
           '<path d="M92 36 Q70 44 64 66" stroke="#33383b" stroke-width="4" fill="none" stroke-linecap="round"/>';
    } else if (v.hair === "wings") {
      s += '<path d="M84 46 L128 46 L122 26 L90 26 Z" fill="#33383b"/>' +
           '<path d="M90 32 Q60 14 42 32 M122 32 Q152 14 170 32" stroke="#33383b" stroke-width="5" fill="none" stroke-linecap="round"/>';
    } else if (v.hair === "beard") {
      s += '<path d="M84 42 L130 42 L124 20 L90 20 Z" fill="#b65a4a"/>' +
           '<path d="M94 80 Q106 132 118 80 L112 156 Q106 166 100 156 Z" fill="#33383b"/>'; /* 髯口 */
    } else if (v.hair === "cap") {
      s += '<ellipse cx="106" cy="36" rx="25" ry="10" fill="#33383b"/>' +
           '<circle cx="106" cy="23" r="6" fill="#b65a4a"/>' +
           '<circle cx="88" cy="62" r="4.5" fill="#f4f6f4"/>';          /* 丑角白鼻梁 */
    }
    return s;
  }

  function armSvg(v, front) {
    /* 肩→肘→手；front 臂在躯干前，back 臂在躯干后 */
    var sh = front ? [124, 110] : [94, 108];
    var el = front ? [158, 146] : [64, 148];
    var ha = front ? [190, 188] : [42, 196];
    var col = front ? v.robe2 : v.robe;
    var fore = "";
    if (front && v.sleeve === "fan") {
      fore = '<path d="M' + ha[0] + ' ' + ha[1] + ' L226 140 L240 154 L202 200 Z" fill="#f4f6f4" stroke="' + v.trim + '" stroke-width="2.4"/>';
    } else if (v.sleeve === "water") {
      fore = '<path d="M' + (ha[0] - 6) + ' ' + (ha[1] - 8) + ' L' + (ha[0] + 16) + ' ' + (ha[1] + 44) +
             ' L' + (ha[0] - 16) + ' ' + (ha[1] + 40) + ' Z" fill="#f4f6f4" opacity=".85"/>';
    }
    return '<g class="part part-arm-' + (front ? "front" : "back") +
      '" style="transform-origin:' + sh[0] + "px " + sh[1] + 'px">' +
      '<path d="M' + sh[0] + ' ' + sh[1] + ' L' + el[0] + ' ' + el[1] +
      ' L' + (el[0] + (front ? -14 : 14)) + ' ' + (el[1] + 16) +
      ' L' + (sh[0] + (front ? -16 : 14)) + ' ' + (sh[1] + 18) + ' Z" fill="' + col + '"/>' +
      '<g class="part part-forearm-' + (front ? "front" : "back") +
      '" style="transform-origin:' + el[0] + "px " + el[1] + 'px">' +
      '<path d="M' + el[0] + ' ' + el[1] + ' L' + ha[0] + ' ' + ha[1] +
      ' L' + (ha[0] + (front ? -18 : 16)) + ' ' + (ha[1] + 12) +
      ' L' + (el[0] + (front ? -14 : 14)) + ' ' + (el[1] + 16) + ' Z" fill="' + col + '"/>' +
      fore +
      '<circle cx="' + ha[0] + '" cy="' + ha[1] + '" r="6" fill="#33383b"/>' +
      '<path d="M' + ha[0] + ' ' + (ha[1] + 4) + ' L' + (ha[0] + (front ? 8 : -8)) +
      ' 318" stroke="#6d6a63" stroke-width="3" stroke-linecap="round"/>' + /* 操纵杆 */
      "</g></g>";
  }

  function puppetSvg(v, interactive) {
    var handles = interactive
      ? [[106, 90, "head"], [124, 110, "arm-front"], [158, 146, "forearm-front"],
         [94, 108, "arm-back"], [64, 148, "forearm-back"]]
        .map(function (h) {
          return '<circle class="joint-handle" data-joint="' + h[2] +
            '" data-pivot="' + h[0] + "," + h[1] + '" cx="' + h[0] + '" cy="' + h[1] +
            '" r="11" fill="rgba(182,90,74,.18)" stroke="#b65a4a" stroke-width="2"/>';
        }).join("")
      : "";
    return '<svg class="puppet-svg" viewBox="0 0 240 330" aria-hidden="true">' +
      armSvg(v, false) +
      /* 腿（髋关节分开） */
      '<g class="part part-leg-l" style="transform-origin:100px 238px">' +
      '<path d="M88 232 L84 306 L110 306 L108 238 Z" fill="' + v.robe2 + '"/>' +
      '<path d="M82 306 L112 306 L114 318 L80 318 Z" fill="#33383b"/></g>' +
      '<g class="part part-leg-r" style="transform-origin:122px 238px">' +
      '<path d="M114 238 L122 306 L148 306 L136 232 Z" fill="' + v.robe2 + '" opacity=".88"/>' +
      '<path d="M120 306 L150 306 L152 318 L118 318 Z" fill="#33383b"/></g>' +
      /* 躯干长袍 + 镂刻纹样 */
      '<g class="part part-torso" style="transform-origin:110px 240px">' +
      '<path d="M94 92 C84 140 78 196 72 252 L152 252 C146 196 134 138 122 94 ' +
      'C112 86 102 86 94 92 Z" fill="' + v.robe + '"/>' +
      '<path d="M94 92 C84 140 78 196 74 240 L100 240 C98 190 98 140 102 94 Z" fill="#f4f6f4" opacity=".20"/>' +
      '<path d="M96 92 L112 118 L126 94 L118 88 L110 102 L102 87 Z" fill="' + v.trim + '"/>' + /* 衣领 */
      '<rect x="78" y="168" width="68" height="9" rx="4" fill="' + v.trim + '" opacity=".85"/>' + /* 腰带 */
      '<circle cx="96" cy="140" r="5" fill="none" stroke="' + v.trim + '" stroke-width="2"/>' +
      '<circle cx="122" cy="206" r="6" fill="none" stroke="' + v.trim + '" stroke-width="2"/>' +
      '<circle cx="94" cy="220" r="4" fill="none" stroke="' + v.trim + '" stroke-width="2"/>' +
      '<path d="M72 252 L152 252 L148 264 L76 264 Z" fill="' + v.robe2 + '"/></g>' +
      /* 头（颈关节） */
      '<g class="part part-head" style="transform-origin:106px 90px">' + headSvg(v) + "</g>" +
      armSvg(v, true) +
      /* 关节缀点（皮影缀结标志） */
      '<circle cx="106" cy="90" r="4.5" fill="#f4f6f4"/><circle cx="124" cy="110" r="4.5" fill="#f4f6f4"/>' +
      '<circle cx="94" cy="108" r="4" fill="#f4f6f4"/><circle cx="158" cy="146" r="4" fill="#f4f6f4"/>' +
      '<circle cx="64" cy="148" r="4" fill="#f4f6f4"/>' +
      handles + "</svg>";
  }


  /* 关节图层（2027-01-02）：《断桥》四角色整图抠图拆层
     head/torso/armL/armR/legL/legR，pivot 为转轴相对坐标，
     图层键 joint-<roleId>-<part> 在 images.js；无拆层角色回退整图。 */
  var JOINTS = {"role-qingyi": {"w": 495, "h": 800, "parts": {"armL": {"z": 3, "px": 0.365, "py": 0.315}, "torso": {"z": 4, "px": 0.47, "py": 0.42}, "armR": {"z": 5, "px": 0.575, "py": 0.285}, "head": {"z": 6, "px": 0.465, "py": 0.215}}}, "role-xiaosheng": {"w": 538, "h": 800, "parts": {"legL": {"z": 1, "px": 0.36, "py": 0.635}, "legR": {"z": 2, "px": 0.47, "py": 0.635}, "armL": {"z": 3, "px": 0.53, "py": 0.3}, "torso": {"z": 4, "px": 0.43, "py": 0.5}, "armR": {"z": 5, "px": 0.445, "py": 0.295}, "head": {"z": 6, "px": 0.455, "py": 0.245}}}, "role-huadan": {"w": 401, "h": 800, "parts": {"legL": {"z": 1, "px": 0.335, "py": 0.625}, "legR": {"z": 2, "px": 0.57, "py": 0.625}, "armL": {"z": 3, "px": 0.39, "py": 0.3}, "torso": {"z": 4, "px": 0.55, "py": 0.45}, "armR": {"z": 5, "px": 0.4, "py": 0.375}, "head": {"z": 6, "px": 0.575, "py": 0.225}}}, "role-chuanfu": {"w": 597, "h": 800, "parts": {"legL": {"z": 1, "px": 0.32, "py": 0.645}, "legR": {"z": 2, "px": 0.48, "py": 0.645}, "armL": {"z": 3, "px": 0.29, "py": 0.365}, "torso": {"z": 4, "px": 0.4, "py": 0.48}, "armR": {"z": 5, "px": 0.5, "py": 0.315}, "head": {"z": 6, "px": 0.41, "py": 0.255}}}};
  function jointFigure(asset) {
    var cfg = asset && JOINTS[asset.id];
    if (!cfg || !global.YX_IMAGES) return null;
    var parts = Object.keys(cfg.parts).sort(function (a, b) {
      return cfg.parts[a].z - cfg.parts[b].z;
    });
    var html = '<div class="joint-figure" style="aspect-ratio:' + cfg.w + "/" + cfg.h + '">';
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i], uri = YX_IMAGES["joint-" + asset.id + "-" + part];
      if (!uri) return null;
      var pc = cfg.parts[part];
      html += '<img class="jpart jpart-' + part + '" src="' + uri + '" alt="" style="z-index:' +
        pc.z + ";transform-origin:" + (pc.px * 100) + "% " + (pc.py * 100) + '%">';
    }
    return html + "</div>";
  }

  function svg(role) {
    return puppetSvg(VARIANTS[ROLE_DEFAULT[role] || "role-qingyi"], false);
  }
  function svgForAsset(asset, opts) {
    /* 真实皮影抠图优先（透明 PNG，素材库/编排/预览同一形象）；
       无抠图时回退关节矢量。opts.interactive 时仍给矢量关节版 */
    if (!(opts && opts.interactive)) {
      var jf = jointFigure(asset);
      if (jf) return jf;
    }
    var cut = asset && global.YX_IMAGES && YX_IMAGES["cut-" + asset.id];
    if (cut && !(opts && opts.interactive)) {
      return '<img class="cutout" src="' + cut + '" alt="' +
        escapeHtml(asset.name || "") + '">';
    }
    var v = (asset && VARIANTS[asset.id]) ||
      VARIANTS[ROLE_DEFAULT[asset && asset.role] || "role-qingyi"];
    return puppetSvg(v, !!(opts && opts.interactive));
  }

  /* ---------- 程序化上色剪影场景（AI/程序生成，统一风格） ----------
     16:9、透光幕布底、远山淡影、人物站位区（中下部）留空。 */
  function sceneBase(inner) {
    return '<svg class="scene-svg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<rect width="800" height="450" fill="#e9f0ec"/>' +
      '<rect width="800" height="270" fill="#eef4f1"/>' +
      '<circle cx="668" cy="76" r="42" fill="#ffffff" opacity=".92"/>' +
      '<path d="M0 210 L110 128 L220 186 L340 110 L470 182 L600 122 L800 196 L800 450 L0 450 Z" fill="#6d8a9c" opacity=".26"/>' +
      inner +
      '<ellipse cx="400" cy="408" rx="330" ry="34" fill="#ffffff" opacity=".35"/>' +
      "</svg>";
  }
  var SCENES = {
    "scene-duanqiao": function () { /* 湖边断桥 */
      return sceneBase(
        '<rect y="300" width="800" height="150" fill="#9db8c2" opacity=".55"/>' +
        '<path d="M60 330 Q400 300 740 330 M40 372 Q400 344 760 372" stroke="#ffffff" stroke-width="4" fill="none" opacity=".5"/>' +
        '<path d="M120 318 Q300 238 480 318 L452 318 Q300 262 148 318 Z" fill="#33383b" opacity=".72"/>' + /* 拱桥 */
        '<path d="M170 292 L170 262 M240 272 L240 242 M310 264 L310 234 M380 272 L380 242 M440 292 L440 262" stroke="#33383b" stroke-width="7" opacity=".72"/>' +
        '<path d="M150 258 Q300 214 450 258" stroke="#33383b" stroke-width="7" fill="none" opacity=".72"/>' + /* 桥栏 */
        '<path d="M96 318 L104 210" stroke="#5b5850" stroke-width="9"/>' + /* 柳树 */
        '<path d="M104 214 Q60 268 52 330 M104 214 Q104 286 92 344 M104 214 Q150 262 158 326" stroke="#7d9683" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/>' +
        '<path d="M640 318 L700 318 L692 252 L648 252 Z M632 252 L708 252 L670 214 Z" fill="#33383b" opacity=".62"/>' + /* 湖亭 */
        '<path d="M0 450 L0 396 Q400 372 800 396 L800 450 Z" fill="#33383b" opacity=".30"/>');
    },
    "scene-huating": function () { /* 中式庭院 */
      return sceneBase(
        '<path d="M250 330 L250 210 L550 210 L550 330 L516 330 L516 244 L284 244 L284 330 Z" fill="#33383b" opacity=".58"/>' + /* 亭 */
        '<path d="M214 216 L400 138 L586 216 L552 216 L400 162 L248 216 Z" fill="#9a4a3e" opacity=".78"/>' + /* 亭顶 */
        '<circle cx="400" cy="150" r="9" fill="#c2a878"/>' +
        '<path d="M120 360 L128 238 M128 252 Q84 216 58 226 M128 238 Q168 200 204 208" stroke="#5b5850" stroke-width="8" fill="none" stroke-linecap="round"/>' + /* 梅树 */
        '<circle cx="62" cy="222" r="13" fill="#d9a7b0" opacity=".9"/><circle cx="110" cy="196" r="15" fill="#d9a7b0" opacity=".9"/>' +
        '<circle cx="168" cy="200" r="12" fill="#d9a7b0" opacity=".9"/><circle cx="208" cy="214" r="10" fill="#d9a7b0" opacity=".9"/>' +
        '<path d="M640 360 L648 250 M648 262 Q700 226 736 240" stroke="#5b5850" stroke-width="8" fill="none" stroke-linecap="round"/>' +
        '<circle cx="700" cy="224" r="22" fill="#7d9683" opacity=".8"/><circle cx="744" cy="246" r="16" fill="#7d9683" opacity=".8"/>' +
        '<circle cx="316" cy="252" r="11" fill="#b65a4a"/><circle cx="484" cy="252" r="11" fill="#b65a4a"/>' + /* 灯笼 */
        '<path d="M0 450 L0 384 Q400 362 800 384 L800 450 Z" fill="#7d9683" opacity=".42"/>' +
        '<path d="M300 450 L370 386 L430 386 L500 450 Z" fill="#ffffff" opacity=".4"/>'); /* 石径 */
    },
    "scene-shanlin": function () { /* 山林古道 */
      return sceneBase(
        '<path d="M0 330 L160 190 L300 300 L450 168 L620 306 L800 210 L800 450 L0 450 Z" fill="#57707f" opacity=".5"/>' +
        '<path d="M0 392 L220 286 L420 380 L640 292 L800 372 L800 450 L0 450 Z" fill="#33383b" opacity=".45"/>' +
        [120, 210, 640, 716].map(function (x, i) { /* 松树 */
          var h = 118 + (i % 2) * 26;
          return '<path d="M' + x + ' 392 L' + (x + 6) + ' ' + (392 - h) + '" stroke="#33383b" stroke-width="8"/>' +
            '<path d="M' + (x - 44) + ' ' + (392 - h + 34) + ' Q' + x + ' ' + (392 - h - 12) + ' ' + (x + 52) + ' ' + (392 - h + 30) +
            ' Q' + x + ' ' + (392 - h + 52) + ' ' + (x - 44) + ' ' + (392 - h + 34) + ' Z" fill="#5f7a66" opacity=".9"/>';
        }).join("") +
        '<path d="M330 450 Q400 392 470 450 Z" fill="#ffffff" opacity=".45"/>'); /* 古道 */
    },
    "scene-jieshi": function () { /* 古街市 */
      function house(x, w, h, c) {
        return '<rect x="' + x + '" y="' + (360 - h) + '" width="' + w + '" height="' + h + '" fill="' + c + '" opacity=".66"/>' +
          '<path d="M' + (x - 12) + ' ' + (360 - h) + ' L' + (x + w / 2) + ' ' + (322 - h) + ' L' + (x + w + 12) + ' ' + (360 - h) + ' Z" fill="#33383b" opacity=".72"/>' +
          '<rect x="' + (x + w / 2 - 13) + '" y="' + (330 - h / 2) + '" width="26" height="34" fill="#f2d492" opacity=".95"/>';
      }
      return sceneBase(
        house(36, 118, 150, "#6d8a9c") + house(168, 96, 112, "#9a8f6d") +
        house(536, 96, 118, "#7d9683") + house(646, 118, 156, "#6d8a9c") +
        '<path d="M120 150 Q400 214 680 150" stroke="#33383b" stroke-width="3" fill="none" opacity=".55"/>' +
        [190, 290, 400, 510, 610].map(function (x, i) { /* 灯笼串 */
          var y = 176 + Math.sin(i / 4 * Math.PI) * 16;
          return '<circle cx="' + x + '" cy="' + y + '" r="15" fill="#b65a4a" opacity=".92"/>' +
            '<rect x="' + (x - 5) + '" y="' + (y - 21) + '" width="10" height="7" fill="#c2a878"/>';
        }).join("") +
        '<path d="M250 450 L356 362 L444 362 L550 450 Z" fill="#ffffff" opacity=".42"/>' + /* 街道 */
        '<path d="M0 450 L0 398 Q400 378 800 398 L800 450 Z" fill="#33383b" opacity=".3"/>');
    }
  };
  function sceneSvg(sceneId) {
    if (!sceneId) return '<div class="scene-plain"></div>'; /* 素幕 */
    var ai = global.YX_IMAGES && YX_IMAGES[sceneId + "-ai"];
    if (ai) return '<img class="scene-img" src="' + ai + '" alt="">';
    return (SCENES[sceneId] || SCENES["scene-duanqiao"])();
  }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* 把一个 segment 渲染进舞台容器 el（需带 .stage 类）。
     背景 = 程序化剪影场景；人物 = 角色矢量（与素材库同一形象）。 */
  function renderStage(el, segment) {
    if (!el) return;
    var actors = (segment && segment.actors) || [];
    var html = '<div class="scene-bg">' + sceneSvg(segment && segment.sceneId) + "</div>";
    actors.forEach(function (a) {
      var roleAsset = global.YXData ? global.YXData.assetById(a.roleId) : null;
      var actAsset = global.YXData ? global.YXData.assetById(a.actionId) : null;
      var anim = actAsset && actAsset.anim ? actAsset.anim : "";
      var pos = a.position || "center";
      var flip = pos === "right" ? " flip" : "";
      html += '<div class="actor pos-' + pos + flip + " " + anim + '">' +
        svgForAsset(roleAsset) + "</div>";
    });
    if (segment && segment.dialogue) {
      html += '<div class="subtitle">' + escapeHtml(segment.dialogue) + "</div>";
    }
    el.innerHTML = html;
  }

  global.Puppets = { svg: svg, svgForAsset: svgForAsset, sceneSvg: sceneSvg,
                     renderStage: renderStage, escapeHtml: escapeHtml, JOINTS: JOINTS };
})(window);
