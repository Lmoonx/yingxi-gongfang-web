/* ============================================================
   data.js —— 全组共享契约文件（接口约定 v1）
   共享示例数据：素材 assets / 文化条目 culture / 剧本模板
   templates / 示例作品 sampleWork。介绍、素材库、编排、预览
   共用同一份，禁止各页各写一份。
   字段结构见 docs/接口约定.md；改字段需先与全组沟通。
   注意：source 为示例出处，正式素材从互联网获取后逐条替换。
   ============================================================ */
(function (global) {
  "use strict";

  /* 素材 asset：{id,type,name,role?,tags,compatibleWith,source,desc}
     type: role 角色 / action 动作 / scene 场景 / sound 音效
     role（仅角色）：dan 旦 / sheng 生 / jing 净 / chou 丑，决定剪影造型
     compatibleWith：与之适配的素材 id（场景推荐与不适配提醒用） */
  var assets = [
    /* ---- 角色 ---- */
    { id: "role-qingyi", type: "role", role: "dan", name: "旦角 · 青衣",
      tags: ["旦", "传统", "湖边"], compatibleWith: ["scene-duanqiao", "scene-huating"],
      source: "来源：中国非物质文化遗产网（示例，待替换）",
      desc: "端庄正旦，发髻珠花、水袖长裙，掩面与回眸最见功力。" },
    { id: "role-huadan", type: "role", role: "dan", name: "旦角 · 花旦",
      tags: ["旦", "清新", "庭院"], compatibleWith: ["scene-huating", "scene-jieshi"],
      source: "来源：AI 生成配图 · 已标识（示例，待替换）",
      desc: "活泼俏丽，衣纹繁复，动作灵动，多用于欢快场面。" },
    { id: "role-xiaosheng", type: "role", role: "sheng", name: "生角 · 小生",
      tags: ["生", "传统", "湖边"], compatibleWith: ["scene-duanqiao", "scene-huating"],
      source: "来源：中国非物质文化遗产网（示例，待替换）",
      desc: "男性角色，巾帽折扇，多为书生与青年才俊，动作儒雅克制。" },
    { id: "role-hualian", type: "role", role: "jing", name: "净角 · 花脸",
      tags: ["净", "传统", "山林"], compatibleWith: ["scene-shanlin", "scene-jieshi"],
      source: "来源：陕西省非遗保护中心（示例，待替换）",
      desc: "性格粗犷或刚正的男性角色，髯口与靠旗是标志，出场气势先声夺人。" },
    { id: "role-chuanfu", type: "role", role: "chou", name: "丑角 · 船夫",
      tags: ["丑", "清新", "湖边"], compatibleWith: ["scene-duanqiao"],
      source: "来源：中国非物质文化遗产网（示例，待替换）",
      desc: "诙谐滑稽的角色，小帽短打，动作夸张跳脱，常负责打趣与转场。" },
    /* ---- 动作 ---- */
    { id: "act-enter", type: "action", name: "缓步入场", anim: "act-enter",
      tags: ["入场"], compatibleWith: [], source: "来源：小组自制预设动作",
      desc: "自幕侧缓步走入舞台中央。" },
    { id: "act-walk", type: "action", name: "行走", anim: "act-walk",
      tags: ["移动"], compatibleWith: [], source: "来源：小组自制预设动作",
      desc: "小步行进，身体随步伐轻晃。" },
    { id: "act-wave", type: "action", name: "挥手招呼", anim: "act-wave",
      tags: ["互动"], compatibleWith: [], source: "来源：小组自制预设动作",
      desc: "侧身挥手，向对方致意或招呼。" },
    { id: "act-pose", type: "action", name: "亮相定格", anim: "act-pose",
      tags: ["定格"], compatibleWith: [], source: "来源：小组自制预设动作",
      desc: "收势亮相，短暂停顿强调情绪。" },
    { id: "act-sway", type: "action", name: "掩面轻摇", anim: "act-sway",
      tags: ["抒情"], compatibleWith: [], source: "来源：小组自制预设动作",
      desc: "低头掩面，身体缓缓摇动，表羞怯或悲伤。" },
    /* ---- 场景 ---- */
    { id: "scene-duanqiao", type: "scene", name: "场景 · 断桥湖畔",
      tags: ["湖边", "传统"], compatibleWith: ["role-qingyi", "role-xiaosheng", "role-chuanfu", "snd-rain"],
      source: "来源：小组自制场景图（示例，待替换）",
      desc: "湖畔断桥、远山圆月，适合相遇与重逢。" },
    { id: "scene-huating", type: "scene", name: "场景 · 花亭庭院",
      tags: ["庭院", "清新"], compatibleWith: ["role-qingyi", "role-huadan", "role-xiaosheng"],
      source: "来源：小组自制场景图（示例，待替换）",
      desc: "亭台花木，适合抒情与日常场面。" },
    { id: "scene-shanlin", type: "scene", name: "场景 · 山林古道",
      tags: ["山林", "传统"], compatibleWith: ["role-hualian"],
      source: "来源：小组自制场景图（示例，待替换）",
      desc: "层峦古道，适合行旅与打斗前奏。" },
    { id: "scene-jieshi", type: "scene", name: "场景 · 街市灯会",
      tags: ["街市", "清新"], compatibleWith: ["role-huadan", "role-hualian"],
      source: "来源：小组自制场景图（示例，待替换）",
      desc: "灯火街市，适合热闹群戏。" },
    /* ---- 音效 ---- */
    { id: "snd-rain", type: "sound", name: "湖畔雨声",
      tags: ["环境", "湖边"], compatibleWith: ["scene-duanqiao"],
      source: "来源：小组自制音效（示例，待替换）", desc: "细雨落在湖面的环境声，循环播放。" },
    { id: "snd-strings", type: "sound", name: "弦乐慢板",
      tags: ["配乐", "抒情"], compatibleWith: [],
      source: "来源：小组自制音效（示例，待替换）", desc: "缓慢弦乐，托住抒情对白。" },
    { id: "snd-gong", type: "sound", name: "锣鼓点",
      tags: ["配乐", "热闹"], compatibleWith: ["scene-jieshi", "scene-shanlin"],
      source: "来源：小组自制音效（示例，待替换）", desc: "传统锣鼓节奏，适合出场与转场。" },
    { id: "snd-bird", type: "sound", name: "清晨鸟鸣",
      tags: ["环境", "庭院"], compatibleWith: ["scene-huating"],
      source: "来源：小组自制音效（示例，待替换）", desc: "清晨庭院的鸟鸣环境声。" }
  ];

  /* 文化条目 culture：{id,cat,title,summary,detail,tags,source,roleId?}
     cat: history 历史源流 / role 行当角色 / craft 制作工艺 / opera 经典剧目
     roleId：可「用这个角色创作」时指向素材库角色 id */
  var culture = [
    { id: "cul-history", cat: "history", title: "皮影戏的源流",
      summary: "源于汉代、兴于唐宋的民间戏剧，以兽皮或纸板剪影在灯光下演绎故事。",
      detail: "皮影戏又称影子戏、灯影戏，艺人操纵镂刻彩绘的影人，借灯光投影于幕布，配以唱腔与锣鼓。2006 年列入第一批国家级非物质文化遗产名录，2011 年入选联合国教科文组织人类非物质文化遗产代表作名录。",
      tags: ["历史"], source: "来源：中国非物质文化遗产网（示例，待替换）" },
    { id: "cul-dan", cat: "role", title: "旦角 · 青衣", roleId: "role-qingyi",
      summary: "皮影中的女性角色统称，青衣为端庄正旦。",
      detail: "旦角是皮影戏中的女性角色统称。青衣为端庄的正旦形象：发髻珠花、水袖长裙，操纵时以细腻的腕部动作表现行走、掩面与回眸。素材库中已有青衣角色与配套动作，可直接带进自己的剧本。",
      tags: ["行当", "旦"], source: "来源：中国非物质文化遗产网 · 皮影戏条目（示例，待替换）" },
    { id: "cul-sheng", cat: "role", title: "生角 · 小生", roleId: "role-xiaosheng",
      summary: "男性角色，巾帽折扇，多为书生与青年才俊。",
      detail: "生角为男性角色，小生多为青年书生：头戴巾帽、手持折扇，动作儒雅克制，步伐讲究稳重，与旦角对戏时一收一放。",
      tags: ["行当", "生"], source: "来源：中国非物质文化遗产网（示例，待替换）" },
    { id: "cul-jing", cat: "role", title: "净角 · 花脸", roleId: "role-hualian",
      summary: "性格粗犷或刚正的男性角色，髯口与靠旗是标志。",
      detail: "净角俗称花脸，面部彩绘夸张，配髯口与靠旗，出场气势先声夺人，多扮演性格鲜明的将领或豪杰。",
      tags: ["行当", "净"], source: "来源：陕西省非遗保护中心（示例，待替换）" },
    { id: "cul-chou", cat: "role", title: "丑角 · 小丑", roleId: "role-chuanfu",
      summary: "诙谐滑稽的角色，小帽短打，动作夸张跳脱。",
      detail: "丑角负责插科打诨与转场，造型小巧、动作跳脱，常以夸张的步伐和手势逗笑观众，是剧中节奏的调节者。",
      tags: ["行当", "丑"], source: "来源：中国非物质文化遗产网（示例，待替换）" },
    { id: "cul-craft", cat: "craft", title: "影人与幕布",
      summary: "皮影在灯光下成像，影窗大小与光源决定影子的清晰度。",
      detail: "传统影人以牛皮经刮、磨、洗、刻、敷彩等工序制成，关节以线连缀，艺人手持操纵杆在幕后表演。幕布（影窗）的大小与灯光位置决定影子的大小与清晰程度，本系统的统一舞台规范即由此而来。",
      tags: ["制作工艺"], source: "来源：《中国皮影艺术》图录（示例，待替换）" },
    { id: "cul-baishe", cat: "opera", title: "经典剧目《白蛇传》",
      summary: "断桥重逢是皮影常演桥段：雨幕、湖畔、两人对望。",
      detail: "《白蛇传》断桥一折：白娘子与许仙在断桥重逢，雨声渐起、伞下对望。相遇、定情、重逢的段落结构清晰，适合作为第一次创作的模板——示例作品《白蛇·断桥》即取材于此。",
      tags: ["经典剧目"], source: "来源：华县皮影剧目整理本（示例，待替换）" }
  ];

  /* 剧本模板 templates：编排页「模板填空」入口载入，
     segments 结构与 work.segments 相同（见接口约定） */
  var templates = [
    { id: "tpl-baishe", name: "模板 · 湖畔相遇（5 片段）",
      desc: "相遇—定情—重逢—互诉—携手，适合双人抒情短剧。",
      segments: [
        { id: "seg-t1", title: "湖边相遇", sceneId: "scene-duanqiao", soundId: "snd-rain", duration: 6,
          actors: [{ roleId: "role-qingyi", actionId: "act-enter", position: "left" },
                   { roleId: "role-xiaosheng", actionId: "act-walk", position: "right" }],
          dialogue: "青衣入场，小生撑伞而至。" },
        { id: "seg-t2", title: "借伞定情", sceneId: "scene-duanqiao", soundId: "snd-strings", duration: 7,
          actors: [{ roleId: "role-qingyi", actionId: "act-wave", position: "left" },
                   { roleId: "role-xiaosheng", actionId: "act-pose", position: "right" }],
          dialogue: "船夫打趣，两人同乘一舟。" },
        { id: "seg-t3", title: "断桥重逢", sceneId: "scene-duanqiao", soundId: "snd-rain", duration: 8,
          actors: [{ roleId: "role-qingyi", actionId: "act-sway", position: "left" },
                   { roleId: "role-xiaosheng", actionId: "act-enter", position: "right" }],
          dialogue: "白娘子：官人，你看这断桥残雪，可是当年模样？" },
        { id: "seg-t4", title: "互诉衷肠", sceneId: "scene-duanqiao", soundId: "snd-strings", duration: 6,
          actors: [{ roleId: "role-qingyi", actionId: "act-pose", position: "left" },
                   { roleId: "role-xiaosheng", actionId: "act-wave", position: "right" }],
          dialogue: "弦乐渐起，灯影摇曳。" },
        { id: "seg-t5", title: "携手归去", sceneId: "scene-duanqiao", soundId: "snd-strings", duration: 5,
          actors: [{ roleId: "role-qingyi", actionId: "act-walk", position: "left" },
                   { roleId: "role-xiaosheng", actionId: "act-walk", position: "right" }],
          dialogue: "两人并肩下场，幕落。" }
      ] },
    { id: "tpl-denghui", name: "模板 · 灯会夜游（4 片段）",
      desc: "入场—观灯—相遇—亮相，适合热闹场面。",
      segments: [
        { id: "seg-d1", title: "灯会入场", sceneId: "scene-jieshi", soundId: "snd-gong", duration: 5,
          actors: [{ roleId: "role-huadan", actionId: "act-enter", position: "left" }],
          dialogue: "花旦提灯入场。" },
        { id: "seg-d2", title: "街市观灯", sceneId: "scene-jieshi", soundId: "snd-gong", duration: 6,
          actors: [{ roleId: "role-huadan", actionId: "act-walk", position: "left" },
                   { roleId: "role-chuanfu", actionId: "act-wave", position: "right" }],
          dialogue: "船夫招呼：姑娘，看灯这边请！" },
        { id: "seg-d3", title: "花脸登场", sceneId: "scene-jieshi", soundId: "snd-gong", duration: 5,
          actors: [{ roleId: "role-hualian", actionId: "act-pose", position: "center" }],
          dialogue: "花脸亮相，锣鼓点起。" },
        { id: "seg-d4", title: "同游收尾", sceneId: "scene-jieshi", soundId: "snd-strings", duration: 5,
          actors: [{ roleId: "role-huadan", actionId: "act-wave", position: "left" },
                   { roleId: "role-hualian", actionId: "act-pose", position: "right" }],
          dialogue: "众人同游，灯火渐远。" }
      ] }
  ];

  /* 示例作品：主页「示例剧目」载入，主页/预览演示用 */
  var sampleWork = {
    id: "work-sample-baishe",
    title: "《白蛇·断桥》",
    cover: "",
    intro: "断桥残雪，雨幕重逢。示例作品，可照着模仿编排。",
    status: "done",
    updatedAt: "2027-01-01T12:00:00.000Z",
    segments: JSON.parse(JSON.stringify(templates[0].segments))
  };

  function assetById(id) {
    return assets.find(function (a) { return a.id === id; }) || null;
  }

  global.YXData = {
    assets: assets,
    culture: culture,
    templates: templates,
    sampleWork: sampleWork,
    assetById: assetById
  };
})(window);
