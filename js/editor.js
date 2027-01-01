/* editor.js —— 剧本编排逻辑。
   契约：草稿 work 存 Store.saveDraft（yx_draft），每次变更自动保存；
   已选素材读 Store.getSelectedAssets；模板来自 YXData.templates；
   入口参数 ?new=1 新建空白 / ?template=模板id 直接载入模板 */
(function () {
  "use strict";
  Store.renderTopbar(3);
  var params = new URLSearchParams(location.search);

  function blankWork() {
    return { id: Store.newId("work"), title: "《未命名剧本》", cover: "",
      intro: "", status: "draft", updatedAt: "",
      roleVoices: { narrator: "voice-yunyang", "role-qingyi": "voice-xiaoxiao" },
      segments: [blankSegment("片段一")] };
  }
  function blankSegment(title) {
    return { id: Store.newId("seg"), title: title || "新片段",
      sceneId: "scene-duanqiao", soundId: "snd-strings", duration: 6,
      actors: [{ roleId: "role-qingyi", actionId: "act-enter", position: "left" }],
      dialogue: "" };
  }
  function fromTemplate(tpl) {
    return { id: Store.newId("work"),
      title: tpl.workTitle ||
        ("《" + tpl.name.replace(/^模板 · /, "").replace(/（.*$/, "") + "》"),
      cover: "", intro: tpl.desc, status: "draft", updatedAt: "",
      roleVoices: JSON.parse(JSON.stringify(tpl.roleVoices || {})),
      segments: JSON.parse(JSON.stringify(tpl.segments)) };
  }

  var work;
  if (params.get("new")) {
    // 新建默认载入完整一幕《白蛇传·断桥》模板，可直接改对白续编；
    // 想从零开始可用上方模板下拉切换或删片段
    work = fromTemplate(YXData.templates[0]);
  }
  else if (params.get("template")) {
    var tpl = YXData.templates.find(function (t) { return t.id === params.get("template"); });
    work = tpl ? fromTemplate(tpl) : (Store.getDraft() || blankWork());
  } else work = Store.getDraft() || fromTemplate(YXData.templates[0]);
  YXData.normalizeRoleVoices(work); // 旧草稿无 roleVoices 时补默认值
  var cur = 0; // 从第 1 片段开始编
  if (cur < 0) cur = 0;

  var titleInput = document.getElementById("workTitle");
  titleInput.value = work.title;
  titleInput.addEventListener("input", function () {
    work.title = titleInput.value; save();
  });

  function save() {
    YXData.normalizeRoleVoices(work); // 角色增删后同步音色设置
    Store.saveDraft(work);
    Store.setSaveState("已自动保存 " + Store.nowTime() + " · 刷新不丢");
  }
  function seg() { return work.segments[cur]; }
  function options(type, value, clearLabel) {
    var head = clearLabel ? '<option value=""' + (!value ? " selected" : "") +
      ">" + clearLabel + "</option>" : "";
    return head + YXData.assets.filter(function (a) { return a.type === type; })
      .map(function (a) {
        return '<option value="' + a.id + '"' +
          (a.id === value ? " selected" : "") + ">" + a.name + "</option>";
      }).join("");
  }
  /* 与素材库同一形象：角色矢量 / 场景剪影（完善点 6） */
  function art(asset) {
    if (asset.type === "role") return Puppets.svgForAsset(asset);
    if (asset.type === "scene") return Puppets.sceneSvg(asset.id);
    var glyph = { action: "动", sound: "♪" }[asset.type] || "影";
    return '<span class="glyph">' + glyph + "</span>";
  }

  /* ---- 左：素材抽屉（已选素材优先，不足时补全部角色/场景/音效） ---- */
  function renderDrawer() {
    var ids = Store.getSelectedAssets();
    var list = ids.map(YXData.assetById).filter(Boolean);
    if (!list.length) {
      list = YXData.assets.filter(function (a) { return a.type !== "action"; });
    }
    document.getElementById("drawerList").innerHTML = list.map(function (a) {
      var inSeg = seg().actors.some(function (x) { return x.roleId === a.id; }) ||
        seg().sceneId === a.id || seg().soundId === a.id;
      return '<div class="drawer-row"><span class="thumb">' + art(a) + "</span>" +
        '<span class="meta">' + a.name + "<span>" +
        { role: "角色", action: "动作", scene: "场景", sound: "音效" }[a.type] +
        "</span></span>" +
        (inSeg ? '<button class="leave" data-id="' + a.id + '" title="移出当前片段">移出</button>'
               : '<button class="join" data-id="' + a.id + '">加入</button>') +
        "</div>";
    }).join("");
    document.querySelectorAll(".leave").forEach(function (b) {
      b.onclick = function () {
        var a = YXData.assetById(b.dataset.id);
        if (a.type === "role") seg().actors = seg().actors.filter(function (x) { return x.roleId !== a.id; });
        else if (a.type === "scene") seg().sceneId = "";
        else if (a.type === "sound") seg().soundId = "";
        save(); render();
      };
    });
    document.querySelectorAll(".join").forEach(function (b) {
      b.onclick = function () {
        var a = YXData.assetById(b.dataset.id);
        if (a.type === "role") {
          var pos = seg().actors.length === 0 ? "left"
            : (seg().actors.length === 1 ? "right" : "center");
          seg().actors.push({ roleId: a.id, actionId: "act-enter", position: pos });
        } else if (a.type === "scene") seg().sceneId = a.id;
        else if (a.type === "sound") seg().soundId = a.id;
        save(); render();
      };
    });
  }

  /* ---- 中：舞台预览 ---- */
  function renderStage() {
    Puppets.renderStage(document.getElementById("editorStage"), seg());
    var total = work.segments.reduce(function (s, x) { return s + (+x.duration || 0); }, 0);
    document.getElementById("stageCaption").textContent =
      "片段 " + (cur + 1) + " · " + seg().title + " · 舞台预览（全剧约 " +
      Math.floor(total / 60) + " 分 " + (total % 60) + " 秒）";
  }

  /* ---- 右：片段属性 ---- */
  function renderProps() {
    var s = seg();
    var actorRows = s.actors.map(function (a, i) {
      return '<div class="actor-row">' +
        '<select data-actor="' + i + '" data-field="roleId">' + options("role", a.roleId) + "</select>" +
        '<select data-actor="' + i + '" data-field="actionId">' + options("action", a.actionId, "无动作") + "</select>" +
        '<button class="actor-del" data-del="' + i + '" title="移除该角色">移除</button>' +
        "</div>";
    }).join("");
    document.getElementById("propsForm").innerHTML =
      "<label>片段标题</label>" +
      '<input id="pTitle" value="' + Puppets.escapeHtml(s.title) + '">' +
      "<label>出场角色与动作</label>" + (actorRows || '<p class="empty-note">本片段暂无角色，可从左侧素材抽屉加入</p>') +
      '<button class="btn btn-ghost btn-sm" id="addActor">＋ 加一位角色</button>' +
      '<label>对白 <button class="mini-clear" id="clearDialogue">清空</button></label>' +
      '<textarea id="pDialogue" placeholder="写一句对白或旁白…">' +
        Puppets.escapeHtml(s.dialogue) + "</textarea>" +
      "<label>背景场景</label>" +
      '<select id="pScene">' + options("scene", s.sceneId, "无背景（素幕）") + "</select>" +
      "<label>音效 / 配乐</label>" +
      '<select id="pSound">' + options("sound", s.soundId, "无音效") + "</select>" +
      "<label>片段时长（秒）</label>" +
      '<input id="pDuration" type="number" min="2" max="30" value="' + s.duration + '">';

    document.getElementById("pTitle").addEventListener("input", function () {
      s.title = this.value; save(); renderTimeline(); renderStage();
    });
    document.getElementById("pDialogue").addEventListener("input", function () {
      s.dialogue = this.value; save(); renderStage(); renderVoiceSettings();
    });
    document.getElementById("pScene").onchange = function () {
      s.sceneId = this.value; save(); render();
    };
    document.getElementById("pSound").onchange = function () {
      s.soundId = this.value; save(); renderDrawer();
    };
    document.getElementById("pDuration").addEventListener("input", function () {
      s.duration = Math.max(2, +this.value || 2); save();
      renderTimeline(); renderStage();
    });
    document.querySelectorAll("[data-actor]").forEach(function (sel) {
      sel.onchange = function () {
        s.actors[+sel.dataset.actor][sel.dataset.field] = sel.value;
        save(); render();
      };
    });
    document.querySelectorAll("[data-del]").forEach(function (b) {
      b.onclick = function () { s.actors.splice(+b.dataset.del, 1); save(); render(); };
    });
    document.getElementById("clearDialogue").onclick = function () {
      s.dialogue = ""; save(); render();
    };
    document.getElementById("addActor").onclick = function () {
      var pos = s.actors.length === 0 ? "left"
        : (s.actors.length === 1 ? "right" : "center");
      s.actors.push({ roleId: "role-xiaosheng", actionId: "act-enter", position: pos });
      save(); render();
    };
  }


  /* ---- 右下：角色音色（全剧按角色固定，旁白亦可设置） ---- */
  function voiceRoleLabel(key) {
    if (key === "narrator") return { title: "旁白", sub: "全剧旁白" };
    var asset = YXData.assetById(key);
    var alias = YXData.speakerNames[key];
    return { title: asset ? asset.name : key,
             sub: alias ? "台词中称「" + alias + "」" : "出场角色" };
  }
  function systemVoiceFor(profile) {
    if (!window.speechSynthesis) return null;
    var vs = speechSynthesis.getVoices().filter(function (v) {
      return v.lang && v.lang.toLowerCase().indexOf("zh") === 0;
    });
    var i, hit;
    for (i = 0; i < profile.browserNames.length; i++) {
      hit = vs.find(function (v) {
        return v.name.toLowerCase().indexOf(profile.browserNames[i].toLowerCase()) >= 0;
      });
      if (hit) return hit;
    }
    var female = ["Xiaoxiao", "Xiaoyi", "Xiaochen", "晓晓", "晓伊", "晓辰"];
    var male = ["Yunxi", "Yunjian", "Yunyang", "云希", "云健", "云扬"];
    var pref = profile.browserNames.some(function (n) { return female.indexOf(n) >= 0; })
      ? female.concat(["Natural", "Google", "Microsoft"])
      : male.concat(["Natural", "Microsoft", "Google"]);
    for (i = 0; i < pref.length; i++) {
      hit = vs.find(function (v) {
        return v.name.toLowerCase().indexOf(pref[i].toLowerCase()) >= 0;
      });
      if (hit) return hit;
    }
    return vs[0] || null;
  }
  function auditionVoice(key) {
    if (!window.speechSynthesis) { alert("当前浏览器不支持语音合成试听"); return; }
    var profile = YXData.voiceProfileById(work.roleVoices[key]) ||
      YXData.voiceProfileById(YXData.defaultVoiceForRole(key));
    speechSynthesis.cancel();
    var label = voiceRoleLabel(key);
    var u = new SpeechSynthesisUtterance(
      "你好，我是" + (key === "narrator" ? "旁白" : (YXData.speakerNames[key] || label.title)) +
      "，这是" + profile.name + "。");
    u.lang = "zh-CN"; u.pitch = profile.pitch; u.rate = profile.rate;
    var voice = systemVoiceFor(profile);
    if (voice) u.voice = voice;
    speechSynthesis.speak(u);
  }
  function renderVoiceSettings() {
    YXData.normalizeRoleVoices(work);
    var keys = YXData.collectVoiceRoleKeys(work);
    document.getElementById("voiceSettings").innerHTML = keys.map(function (key) {
      var label = voiceRoleLabel(key);
      var opts = YXData.voiceProfiles.map(function (profile) {
        return '<option value="' + profile.id + '"' +
          (work.roleVoices[key] === profile.id ? " selected" : "") + ">" +
          profile.name + "</option>";
      }).join("");
      return '<div class="voice-row"><div class="voice-role">' +
        Puppets.escapeHtml(label.title) + "<span>" +
        Puppets.escapeHtml(label.sub) + "</span></div>" +
        '<div class="voice-controls"><select data-voice-role="' + key +
        '" aria-label="' + Puppets.escapeHtml(label.title) + '音色">' + opts +
        '</select><button class="voice-audition" data-audition="' + key +
        '">试听</button></div></div>';
    }).join("");
    document.querySelectorAll("[data-voice-role]").forEach(function (sel) {
      sel.onchange = function () {
        work.roleVoices[sel.dataset.voiceRole] = sel.value;
        save();
      };
    });
    document.querySelectorAll("[data-audition]").forEach(function (b) {
      b.onclick = function () { auditionVoice(b.dataset.audition); };
    });
  }

  /* ---- 上：片段横条（只显示序号+标题，横向滚动切换） ---- */
  function renderTimeline() {
    var html = work.segments.map(function (s, i) {
      return '<div class="seg-chip' + (i === cur ? " on" : "") + '" data-i="' + i +
        '" title="' + Puppets.escapeHtml(s.title) + '">' +
        '<button class="seg-chip-main" data-i="' + i + '">' +
        '<span class="seg-chip-no">' + (i + 1) + "</span>" +
        '<span class="seg-chip-title">' + Puppets.escapeHtml(s.title) + "</span></button>" +
        '<span class="seg-chip-ops">' +
        '<button data-op="up" data-i="' + i + '" title="前移" aria-label="前移">←</button>' +
        '<button data-op="down" data-i="' + i + '" title="后移" aria-label="后移">→</button>' +
        '<button data-op="del" data-i="' + i + '" title="删除片段" aria-label="删除片段">×</button>' +
        "</span></div>";
    }).join("");
    html += '<button class="add-seg" id="addSeg" title="添加片段">＋ 添加片段</button>';
    var strip = document.getElementById("timeline");
    strip.innerHTML = html;
    strip.querySelectorAll(".seg-chip-main").forEach(function (b) {
      b.onclick = function () { cur = +b.dataset.i; render(); };
    });
    strip.querySelectorAll("[data-op]").forEach(function (b) {
      b.onclick = function () {
        var i = +b.dataset.i, op = b.dataset.op;
        if (op === "up" && i > 0) {
          var t = work.segments[i - 1];
          work.segments[i - 1] = work.segments[i]; work.segments[i] = t;
          if (cur === i) cur = i - 1; else if (cur === i - 1) cur = i;
        } else if (op === "down" && i < work.segments.length - 1) {
          var t2 = work.segments[i + 1];
          work.segments[i + 1] = work.segments[i]; work.segments[i] = t2;
          if (cur === i) cur = i + 1; else if (cur === i + 1) cur = i;
        } else if (op === "del" && work.segments.length > 1) {
          work.segments.splice(i, 1);
          if (cur >= work.segments.length) cur = work.segments.length - 1;
        }
        save(); render();
      };
    });
    document.getElementById("addSeg").onclick = function () {
      work.segments.push(blankSegment("新片段"));
      cur = work.segments.length - 1;
      save(); render();
    };
    var on = strip.querySelector(".seg-chip.on");
    if (on) on.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }

  function render() {
    renderDrawer(); renderStage(); renderProps(); renderVoiceSettings(); renderTimeline();
  }

  /* ---- 双入口切换与模板载入 ---- */
  var modeT = document.getElementById("modeTemplate");
  var modeC = document.getElementById("modeCard");
  modeT.onclick = function () {
    modeT.classList.add("on"); modeC.classList.remove("on");
  };
  modeC.onclick = function () {
    modeC.classList.add("on"); modeT.classList.remove("on");
  };
  var tplSelect = document.getElementById("templateSelect");
  tplSelect.innerHTML = YXData.templates.map(function (t) {
    return '<option value="' + t.id + '">' + t.name + "</option>";
  }).join("");
  document.getElementById("loadTemplate").onclick = function () {
    var tpl = YXData.templates.find(function (t) { return t.id === tplSelect.value; });
    if (!tpl) return;
    work = fromTemplate(tpl);
    titleInput.value = work.title;
    cur = 0; save(); render();
  };

  save(); render();
})();
