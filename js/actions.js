(function () {
  "use strict";

  // 动作卡使用青衣原图。以腰为轴分开上身和裙摆，跌坐时裙摆向前铺开。
  function prepareQingyi(demo, action) {
    var figure = demo.querySelector(".joint-figure");
    if (!figure) return;
    var torso = figure.querySelector(".jpart-torso");
    var left = figure.querySelector(".jpart-armL");
    var upper = document.createElement("div");
    upper.className = "greeting-upper";
    var skirt = torso.cloneNode();
    skirt.className = "jpart greeting-skirt";
    torso.classList.add("greeting-chest");
    upper.append(...figure.children);
    figure.append(skirt, upper);
    if (["act-wave", "act-sway"].includes(action)) {
      // 沿袖口上缘分出前臂，两个裁剪区在肘部重叠，旋转时保持连接。
      var shoulder = document.createElement("div");
      shoulder.className = "greeting-shoulder";
      var forearm = left.cloneNode();
      forearm.className = "jpart greeting-forearm";
      forearm.style.removeProperty("transform-origin");
      left.replaceWith(shoulder);
      shoulder.append(left, forearm);
    }
    demo.classList.add("greeting");
  }

  // 坐标均按原抠图等比缩放到 300 高度标定。臂链依次为肩、肘、手。
  // body 保留服饰轮廓，手持道具随所在图层运动。
  var rigs = {
    "role-xiaosheng": {
      width:202, right:true, waist:[84,168], neck:[96,89], face:[110,62],
      body:"64,88 103,88 108,126 98,163 151,300 0,300 0,246 60,207",
      head:"0,0 134,0 134,94 0,94",
      arms:[
        [[95,109,144,122,153,56],"88,101 135,110 150,44 201,55 201,138 98,132"],
        [[84,103,116,155,183,145],"75,92 90,97 124,145 201,135 201,198 118,176 77,119"]
      ]
    },
    "role-huadan": {
      width:150, waist:[75,151], neck:[83,83], face:[70,54],
      body:"58,93 102,76 91,119 150,210 150,300 0,300 38,200 29,122",
      head:"50,0 150,0 150,76 82,91 55,83",
      arms:[
        [[68,107,21,118,22,79],"0,27 50,27 51,85 76,110 32,119 0,144"],
        [[90,89,69,124,32,130],"86,84 101,79 83,125 48,164 34,142 7,143 34,118 55,111"]
      ]
    },
    "role-chuanfu": {
      width:224, waist:[79,164], neck:[85,84], face:[68,58],
      body:"68,82 109,80 117,155 133,300 0,300 50,164",
      head:"40,0 110,0 110,88 57,88",
      arms:[
        [[78,100,61,133,23,104],"17,94 58,118 73,90 86,109 67,147 25,123"],
        [[105,94,84,124,47,89],"36,88 51,82 81,108 99,83 116,100 93,141 54,125"]
      ]
    },
    "role-hualian": {
      width:153, waist:[68,151], neck:[64,83], face:[51,55],
      body:"48,79 83,78 99,150 146,300 0,300 30,151 47,113",
      head:"34,0 119,0 107,106 84,84 36,94",
      arms:[
        [[53,91,23,101,14,52],"0,32 33,32 29,76 58,85 50,112 0,116"],
        [[80,95,119,140,141,177],"71,83 99,105 153,130 153,198 105,158 79,121"]
      ]
    },
    "role-sunwukong": {
      width:288, right:true, waist:[147,128], neck:[145,63], face:[164,39],
      body:"129,59 165,66 171,125 191,166 228,300 84,300 119,164",
      head:"107,0 190,0 190,65 110,65",
      arms:[
        [[138,79,108,120,90,169],"126,78 143,91 117,131 98,181 83,177 98,112"],
        [[146,72,183,104,246,117],"134,74 148,60 187,94 263,113 260,131 175,110"]
      ]
    },
    "role-tangseng": {
      width:285, right:true, waist:[149,142], neck:[146,72], face:[156,43],
      body:"131,69 159,72 171,132 212,300 95,300 118,158",
      head:"110,0 180,0 180,81 124,65",
      arms:[
        [[140,74,100,117,92,153],"61,119 135,64 157,84 127,130 90,165 63,151"],
        [[143,77,185,115,236,121],"133,86 146,65 224,110 243,110 243,134 213,168 180,151"]
      ]
    },
    // 合照中三人均朝左，坐标与各自透明裁片的像素一致。
    "role-liubei": {
      width:140, waist:[75,169], neck:[63,96], face:[49,76],
      head:"0,0 140,0 140,93 78,93 56,103 0,99",
      body:"58,94 82,94 97,152 99,196 140,300 0,300 36,200 48,152",
      arms:[
        [[73,110,105,144,119,189],"62,104 83,99 121,135 140,164 140,200 100,198 90,144"],
        [[57,112,42,148,10,192],"54,94 76,105 62,166 46,204 0,206 0,162 32,133"]
      ]
    },
    "role-guanyu": {
      width:126, waist:[62,163], neck:[54,101], face:[34,73],
      head:"0,0 98,0 85,70 60,79 68,104 0,108",
      body:"43,103 59,74 126,67 126,191 95,186 126,300 0,300 0,217 39,190 42,142",
      arms:[
        [[63,118,84,145,63,176],"60,116 70,110 91,141 89,153 66,182 58,172 79,145"],
        [[51,122,44,161,13,185],"37,109 61,117 56,167 37,184 0,199 0,166 32,150"]
      ]
    },
    "role-zhangfei": {
      width:126, waist:[61,163], neck:[52,96], face:[34,70],
      head:"0,0 100,0 72,70 54,83 57,103 0,120",
      body:"39,100 54,70 126,78 126,158 92,143 71,171 126,225 126,300 0,300 0,216 36,158",
      arms:[
        [[46,111,36,155,10,194],"37,102 55,111 49,158 22,198 0,203 0,177 33,140"],
        [[77,117,91,145,64,174],"70,111 84,109 99,146 68,180 58,171 86,144"]
      ]
    },
    "role-zhugeliang": {
      width:144, waist:[88,179], neck:[82,89], face:[66,66],
      body:"66,86 99,85 113,183 144,300 14,300 66,182",
      head:"28,0 127,0 127,87 53,91",
      arms:[
        [[85,105,119,142,95,155],"80,97 96,89 134,146 96,177 86,144 103,137"],
        [[79,108,64,145,16,158],"0,153 56,139 72,96 96,115 78,164 41,193 21,166 0,166"]
      ]
    }
  };

  function prepareRole(el, id, action, rig) {
    var uri = window.YX_IMAGES && YX_IMAGES["cut-" + id];
    if (!uri) return;
    var direction = rig.right ? -1 : 1;
    var figure = document.createElement("div");
    figure.className = "joint-figure";
    figure.style.aspectRatio = rig.width + "/300";
    el.replaceChildren(figure);
    el.classList.add("role-motion");
    var duration = action === "act-sit" ? 2000 : action === "act-wave" ? 2800 : 3200;

    function point(x, y) { return (100*x/rig.width) + "% " + (y/3) + "%"; }
    function layer(parent, pivot, outline) {
      var node = document.createElement(outline ? "img" : "div");
      node.className = "motion-body";
      node.style.transformOrigin = point(...pivot);
      if (outline) {
        node.src = uri;
        node.alt = "";
        node.style.clipPath = "polygon(" + outline.split(" ").map(function (pair) {
          return point(...pair.split(","));
        }).join(",") + ")";
      }
      parent.append(node);
      return node;
    }
    function animate(node, times, transforms) {
      node.animate(times.map(function (offset, i) {
        return { offset:offset, transform:transforms[i], easing:"ease-in-out" };
      }), {duration:duration, fill:"both", iterations:action === "act-sit" ? 1 : Infinity});
    }
    function turn(node, times, degrees) {
      animate(node, times, degrees.map(function (a) { return "rotate(" + a*direction + "deg)"; }));
    }
    var root = layer(figure, rig.waist);
    var lower = layer(root, rig.waist);
    var upper = layer(root, rig.waist);
    lower.style.clipPath = "inset(" + (rig.waist[1]-9)/3 + "% 0 0)";
    var garment = layer(lower, rig.waist, rig.body);
    var chest = layer(upper, rig.waist);
    chest.style.clipPath = "inset(0 0 " + (300-rig.waist[1]-9)/3 + "%)";
    layer(chest, rig.waist, rig.body);
    var head = layer(upper, rig.neck, rig.head);
    if (id === "role-sunwukong") {
      // 杆穿过衣摆，取相邻的衣料覆盖露出的短截。
      garment.style.clipPath = "polygon(46% 40%,59% 40%,67% 56%,79% 100%,29% 100%,41% 55%)";
      var patch = layer(lower, rig.waist, "122,138 170,122 174,133 120,151");
      patch.style.transform = "translateY(4%)";
    }
    var bow = action === "act-bow", wave = action === "act-wave", sit = action === "act-sit";
    if (bow) {
      turn(upper,[0,.22,.44,.56,.78,1],[0,0,-29,-29,0,0]);
      turn(head,[0,.22,.44,.56,.78,1],[0,0,-10,-10,0,0]);
    } else if (sit) {
      // 旋转后最低点由原图腿部横向跨度决定，不能按整张图片宽度估算。
      var footDepth = {
        "role-xiaosheng":88, "role-huadan":89, "role-hualian":84,
        "role-chuanfu":60, "role-sunwukong":75, "role-tangseng":67,
        "role-liubei":76, "role-guanyu":76, "role-zhangfei":66, "role-zhugeliang":64
      };
      var drop = 300-rig.waist[1]-footDepth[id];
      var times = [0,.12,.25,.49,.57,.68,1];
      animate(root,times,[0,0,.08,1,.92,.98,.98].map(function (f) {
        return "translate(" + direction*42*f/rig.width*100 + "%," + f*drop/3 + "%)";
      }));
      turn(lower,times,[0,0,8,80,78,80,80]);
      turn(upper,[0,.12,.39,.55,.75,1],[0,0,22,-12,5,5]);
      turn(head,[0,.12,.34,.55,.78,1],[0,0,13,-20,-8,-8]);
    } else if (!wave) {
      turn(upper,[0,.28,.74,1],[0,-7,-7,0]);
      turn(head,[0,.26,.38,.50,.62,.74,1],[0,-17,-4,-17,-4,-17,0]);
    }
    // 在肘部切分手臂，保留少量重叠。以肩、腕连线的法向为切线。
    rig.arms.forEach(function (arm, i) {
      var [sx,sy,ex,ey,hx,hy] = arm[0];
      var shoulder = layer(upper,[sx,sy]);
      var elbow = layer(shoulder,[ex,ey]);
      var len = Math.hypot(hx-sx,hy-sy);
      var dx = (hx-sx)/len, dy = (hy-sy)/len;
      function piece(parent, side) {
        var mask = layer(parent,[ex,ey]);
        mask.style.clipPath = "polygon(" + [[-6,400],[400,400],[400,-400],[-6,-400]].map(function (p) {
          return point(ex+side*p[0]*dx-p[1]*dy,ey+side*p[0]*dy+p[1]*dx);
        }).join(",") + ")";
        layer(mask,[ex,ey],arm[1]);
      }
      piece(elbow,1);
      piece(shoulder,-1);
      if (sit) {
        turn(shoulder,[0,.12,.38,.66,1],i ? [0,0,-36,-12,-12] : [0,0,60,12,12]);
        return;
      }
      if (!bow && !i) return;
      // 由目标手位反求肩肘角。允许纸影袖段适当伸缩，让不同臂长的角色在同一位置合掌。
      var angle = (x,y) => Math.atan2(y,x*direction)*180/Math.PI;
      var start = angle(ex-sx,ey-sy), end = angle(hx-ex,hy-ey);
      var wrap = a => ((a+540)%360)-180;
      var tx = bow ? rig.waist[0]-direction*52 : rig.face[0]-direction*(wave ? 45 : 3);
      var ty = bow ? rig.neck[1]+31 : rig.face[1]+(wave ? -11 : 3);
      var mx = wave ? tx+direction*10 : tx+direction*(bow ? (i ? 46 : 22) : 4);
      var my = ty+(wave ? 54 : bow ? (i ? 28 : 45) : 53);
      var a = wrap(angle(mx-sx,my-sy)-start);
      var b = wrap(angle(tx-mx,ty-my)-end-a);
      var times = wave ? [0,.20,.32,.44,.56,.68,.80,1] : [0,bow ? .21 : .26,bow ? .79 : .76,1];
      var first = Math.hypot(mx-sx,my-sy)/Math.hypot(ex-sx,ey-sy);
      var second = Math.hypot(tx-mx,ty-my)/Math.hypot(hx-ex,hy-ey);
      function pose(deg, scale) { return "rotate(" + direction*deg + "deg) scale(" + scale + ")"; }
      animate(shoulder,times,times.map(t => t === 0 || t === 1 ? "none" : pose(a,first)));
      animate(elbow,times,times.map(function (t,k) {
        return t === 0 || t === 1 ? "none" : pose(b+(wave ? (k%2 ? -18 : 18) : 0),second/first);
      }));
    });
  }

  // 新绘制的影人有独立前臂，直接绕肩肘转动，不拉伸衣袖。
  function apply(el, id, action) {
    if (!["act-wave","act-bow","act-sway","act-sit"].includes(action)) return;
    if (id === "role-qingyi") {
      prepareQingyi(el, action);
      var figure = el.querySelector(".joint-figure");
      if (!figure) return;
      var body = document.createElement("div");
      body.className = "motion-body";
      body.append(...figure.children);
      figure.append(body);
    } else if (rigs[id]) {
      prepareRole(el, id, action, rigs[id]);
    }
  }

  function face(el, item) {
    // 抠图原始朝向不同。自动模式沿用旧作品按站位镜像的规则。
    var nativeRight = !!(rigs[item.roleId] && rigs[item.roleId].right);
    var manual = item.facing === "right" || item.facing === "left";
    var flip = manual ? (item.facing === "right") !== nativeRight : item.position === "right";
    // 手动指定的是转身结束后的方向，转身动画本身会镜像一次。
    if (manual && item.actionId === "act-turn") flip = !flip;
    el.classList.toggle("flip", flip);
  }

  function renderStage(stage, segment) {
    Puppets.renderStage(stage, segment);
    const oath = segment.id === "seg-taoyuan-oath";
    stage.classList.toggle("peach-oath", oath);
    if (oath && segment.sceneId === "scene-huating") {
      stage.querySelector(".scene-bg").insertAdjacentHTML("beforeend",
        '<div class="peach-boughs" aria-hidden="true"></div>');
    }
    stage.querySelectorAll(".actor").forEach(function (el, index) {
      var item = segment.actors[index];
      apply(el, item.roleId, item.actionId);
      face(el, item);
      if (oath && item.actionId === "act-bow") {
        el.getAnimations({subtree:true}).forEach(function (motion) {
          motion.effect.updateTiming({iterations:1, delay:2400});
        });
      }
    });
  }

  window.PuppetActions = { apply:apply, face:face, renderStage:renderStage };
})();
