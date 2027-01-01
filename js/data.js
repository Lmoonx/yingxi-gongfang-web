/* ============================================================
   data.js —— 全组共享契约文件（接口约定 v1.1）
   共享示例数据：素材 assets / 文化条目 culture / 剧本模板
   templates / 示例作品 sampleWork。介绍、素材库、编排、预览
   共用同一份，禁止各页各写一份。
   字段结构见 docs/接口约定.md；改字段需先与全组沟通。
   2027-01-01 已接入真实素材：image 为 js/images.js 的 YX_IMAGES 键，
   source 为来源站名、sourceUrl 为来源页面，清单见 assets/SOURCES.md。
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
      image: "role-qingyi", source: "来源：知乎图片",
      sourceUrl: "https://pic1.zhimg.com/v2-a048f69128cb0591c5bc64cf262a0315_480w.jpg",
      desc: "端庄正旦，发髻珠花、水袖长裙，掩面与回眸最见功力。本幕饰白娘子。" },
    { id: "role-huadan", type: "role", role: "dan", name: "旦角 · 花旦",
      tags: ["旦", "清新", "庭院"], compatibleWith: ["scene-huating", "scene-jieshi", "scene-duanqiao"],
      image: "role-huadan", source: "来源：Christen 摄影图库",
      sourceUrl: "https://assets.christen.cn/picture.php?/260/categories/posted-monthly-list-2023",
      desc: "活泼俏丽，衣纹繁复，动作灵动，多用于欢快场面。本幕饰小青。" },
    { id: "role-xiaosheng", type: "role", role: "sheng", name: "生角 · 小生",
      tags: ["生", "传统", "湖边"], compatibleWith: ["scene-duanqiao", "scene-huating"],
      image: "role-xiaosheng", source: "来源：中国故事网",
      sourceUrl: "https://www.chinastory.cn/PCywdbk/english/v1/detail/20190723/1012700000042741563855154207406031_1.html",
      desc: "男性角色，巾帽折扇，多为书生与青年才俊，动作儒雅克制。本幕饰许仙。" },
    { id: "role-hualian", type: "role", role: "jing", name: "净角 · 花脸",
      tags: ["净", "传统", "山林"], compatibleWith: ["scene-shanlin", "scene-jieshi"],
      image: "role-hualian", source: "来源：中国故事网",
      sourceUrl: "https://www.chinastory.cn/PCywdbk/english/v1/detail/20190723/1012700000042741563855154207406031_1.html",
      desc: "性格粗犷或刚正的男性角色，髯口与靠旗是标志，出场气势先声夺人。" },
    { id: "role-chuanfu", type: "role", role: "chou", name: "丑角 · 船夫",
      tags: ["丑", "清新", "湖边"], compatibleWith: ["scene-duanqiao"],
      image: "role-chuanfu", source: "来源：红动中国",
      sourceUrl: "https://so.redocn.com/ren/c2bfcdb7c8cb.htm",
      desc: "诙谐滑稽的角色，小帽短打，动作夸张跳脱，常负责打趣与转场。本幕饰船夫。" },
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
      tags: ["湖边", "传统"], compatibleWith: ["role-qingyi", "role-xiaosheng", "role-huadan", "role-chuanfu", "snd-rain", "snd-strings"],
      image: "scene-duanqiao", source: "来源：蜂鸟摄影论坛",
      sourceUrl: "https://dz.pop-photo.com.cn:443/forum.php?mod=viewthread&tid=4892525",
      desc: "湖畔断桥、远山圆月，适合相遇与重逢。" },
    { id: "scene-huating", type: "scene", name: "场景 · 花亭庭院",
      tags: ["庭院", "清新"], compatibleWith: ["role-qingyi", "role-huadan", "role-xiaosheng"],
      image: "scene-huating", source: "来源：Muzeul Pielii 博物馆",
      sourceUrl: "https://www.eugeniusro.com/muzeul-pielii/",
      desc: "亭台花木，适合抒情与日常场面。" },
    { id: "scene-shanlin", type: "scene", name: "场景 · 山林古道",
      tags: ["山林", "传统"], compatibleWith: ["role-hualian"],
      image: "scene-shanlin", source: "来源：蜂鸟摄影论坛",
      sourceUrl: "https://dz.pop-photo.com.cn:443/forum.php?mod=viewthread&tid=4546511&extra=&ordertype=2",
      desc: "层峦古道，适合行旅与打斗前奏。" },
    { id: "scene-jieshi", type: "scene", name: "场景 · 街市灯会",
      tags: ["街市", "清新"], compatibleWith: ["role-huadan", "role-hualian"],
      image: "scene-jieshi", source: "来源：延世文化",
      sourceUrl: "https://www.yanseyc.cn/ich-tour/spot-11",
      desc: "灯火街市，适合热闹群戏。" },
    /* ---- 音效 ---- */
    { id: "snd-rain", type: "sound", name: "湖畔雨声",
      tags: ["环境", "湖边"], compatibleWith: ["scene-duanqiao"],
      source: "来源：小组自制音效（示例，待替换）", desc: "细雨落在湖面的环境声，循环播放。" },
    { id: "snd-strings", type: "sound", name: "弦乐慢板",
      tags: ["配乐", "抒情"], compatibleWith: ["scene-duanqiao", "scene-huating"],
      source: "来源：小组自制音效（示例，待替换）", desc: "缓慢弦乐，托住抒情对白。" },
    { id: "snd-gong", type: "sound", name: "锣鼓点",
      tags: ["配乐", "热闹"], compatibleWith: ["scene-jieshi", "scene-shanlin"],
      source: "来源：小组自制音效（示例，待替换）", desc: "传统锣鼓节奏，适合出场与转场。" },
    { id: "snd-bird", type: "sound", name: "清晨鸟鸣",
      tags: ["环境", "庭院"], compatibleWith: ["scene-huating"],
      source: "来源：小组自制音效（示例，待替换）", desc: "清晨庭院的鸟鸣环境声。" }
  ];

  /* 文化条目 culture：{id,cat,title,summary,detail,tags,image,source,sourceUrl,roleId?}
     cat: history 历史源流 / role 行当角色 / craft 制作工艺 / opera 经典剧目
     roleId：可「用这个角色创作」时指向素材库角色 id */
  var culture = [
    /* ---- 历史源流 ---- */
    { id: "cul-history", cat: "history", title: "皮影戏的源流", image: "img-perf-outdoor",
      summary: "兽皮剪影借灯光演故事，宋代已有明确文字记载。",
      detail: "皮影戏又称影子戏、灯影戏，艺人在幕后操纵镂刻彩绘的影人，借灯光把影子投到幕布上，配唱腔与锣鼓讲述故事。民间有汉武帝思念李夫人的传说，但有文字记载的影戏最早见于宋代，北宋汴梁已有影戏演出；明清以后各地形成带地方特色的流派。",
      tags: ["历史"], source: "来源：中国非物质文化遗产网",
      sourceUrl: "https://www.ihchina.cn/news_1_details/11504.html" },
    { id: "cul-unesco", cat: "history", title: "列入人类非遗名录", image: "img-perf-indoor",
      summary: "2011 年入选联合国教科文组织人类非遗代表作名录。",
      detail: "2006 年起，多地皮影戏陆续列入国家级非物质文化遗产代表性项目名录，全国已有 37 个相关项目、49 位国家级代表性传承人。2011 年，中国皮影戏整体入选联合国教科文组织人类非物质文化遗产代表作名录，成为世界共同守护的活态遗产。",
      tags: ["历史", "非遗"], source: "来源：UNESCO 非物质文化遗产",
      sourceUrl: "https://ich.unesco.org/en/RL/chineseshadowpuppetry-00421" },
    { id: "cul-shaanxi", cat: "history", title: "陕西皮影与华县影戏", image: "img-dan-figure",
      summary: "牛皮镂刻细密，华县皮影是陕西流派的代表。",
      detail: "陕西是皮影重要发源地之一，当地有“皮影戏始于汉，兴于唐，盛于宋”的说法。陕西影人多用牛皮制作，镂刻细密、色彩鲜艳，擅长表现宏大场面；华县皮影戏、华阴老腔等均已列入国家级非遗名录，唱腔与雕刻各成一派。",
      tags: ["历史", "流派"], source: "来源：中国非物质文化遗产网",
      sourceUrl: "https://www.ihchina.cn/news_1_details/26209.html" },
    { id: "cul-tangshan", cat: "history", title: "唐山皮影（滦州影）", image: "img-tangshan",
      summary: "驴皮镂刻、通天鼻梁，唱腔长于抒情。",
      detail: "唐山皮影又叫滦州影、乐亭影，影人多用驴皮镂刻着色，故也称驴皮影。它初创于明末、盛行于清末民初，影人高额、通天鼻梁、小口，雕镂精细；唱腔分男女声腔，女腔清脆婉转，剧目多达五百余出，影响遍及华北与东北。",
      tags: ["历史", "流派"], source: "来源：汉程艺术 · 戏曲百科",
      sourceUrl: "https://www.okhttp.com/baike/yishu/xiju_tangshanpiying.shtml" },
    { id: "cul-chengdu", cat: "history", title: "成都中国皮影博物馆", image: "img-museum-cd",
      summary: "馆藏皮影二十余万件，为世界同类收藏之首。",
      detail: "成都博物馆五楼的中国皮影博物馆，是全国唯一经批复冠名“中国”的皮影专题博物馆，藏有来自全国各地的皮影二十余万件、木偶近万件，年代自明代中期至近现代。展厅里河北驴皮影、陕西牛皮影、成都大皮影等各派精品同场陈列。",
      tags: ["历史", "博物馆"], source: "来源：成都博物馆",
      sourceUrl: "https://www.cdmuseum.com/xinwen/202011/1471.html" },
    /* ---- 行当角色 ---- */
    { id: "cul-dan", cat: "role", title: "旦角 · 青衣", roleId: "role-qingyi", image: "img-dan-silhouette",
      summary: "女性角色统称，青衣为端庄正旦。",
      detail: "旦角是皮影戏中的女性角色。青衣为端庄的正旦：发髻珠花、水袖长裙，脸庞素净，操纵时靠腕部细腻动作表现行走、掩面与回眸；花旦则头饰繁复、动作灵动。素材库中已有青衣角色，可直接带进自己的剧本。",
      tags: ["行当", "旦"], source: "来源：西安皮影故事",
      sourceUrl: "https://xianpiying.com/blog/piying-sheng-dan-jing-chou-zenme-ren" },
    { id: "cul-sheng", cat: "role", title: "生角 · 小生", roleId: "role-xiaosheng", image: "img-five-figures",
      summary: "正面男性角色，文生持扇、武生披甲。",
      detail: "生角是正面的男性角色，面孔干净不画花脸。文生戴书生帽、持折扇，多为书生才俊；武生戴盔插翎、背靠旗，动作矫健；老生则蓄长髯。看头帽与手持之物，就能分辨他是读书人还是将领。",
      tags: ["行当", "生"], source: "来源：西安皮影故事",
      sourceUrl: "https://xianpiying.com/blog/piying-sheng-dan-jing-chou-zenme-ren" },
    { id: "cul-jing", cat: "role", title: "净角 · 花脸", roleId: "role-hualian", image: "img-puppet-pair",
      summary: "大花脸隔幕可辨，红忠黑直白奸。",
      detail: "净角俗称花脸，面部以大块色彩与纹样勾勒，灯光一打隔幕可辨。传统上红脸多表忠厚义气、黑脸多表直爽勇猛、白脸常画心机深沉之人；再配髯口、靠旗与宽厚身形，出场气势先声夺人。",
      tags: ["行当", "净"], source: "来源：西安皮影故事",
      sourceUrl: "https://xianpiying.com/blog/piying-sheng-dan-jing-chou-zenme-ren" },
    { id: "cul-chou", cat: "role", title: "丑角 · 小花脸", roleId: "role-chuanfu", image: "img-three-puppets",
      summary: "鼻梁一点白，插科打诨、调节节奏。",
      detail: "丑角又叫小花脸，标志是鼻梁附近点一小块白，与素脸的生旦、大花脸的净一眼可分。他多是书童、店家、船夫一类机灵热心的人物，动作夸张跳脱，靠俏皮话与小动作把戏带热，是剧中节奏的调节者。",
      tags: ["行当", "丑"], source: "来源：西安皮影故事",
      sourceUrl: "https://xianpiying.com/blog/piying-sheng-dan-jing-chou-zenme-ren" },
    /* ---- 制作工艺 ---- */
    { id: "cul-craft", cat: "craft", title: "影人与影窗", image: "img-perf-two",
      summary: "三根操纵杆牵动影人，影窗俗称“亮子”。",
      detail: "影人均为侧影，分头、身、四肢等部分，关节以线连缀；演出时把头插上身段，颈部与两手共装三根操纵杆，艺人凭手腕功夫让影人行走、翻袖、舞刀。影窗俗称亮子，以白纸作幕，灯光位置决定影子的大小与清晰度。",
      tags: ["制作工艺"], source: "来源：中国非物质文化遗产网",
      sourceUrl: "https://www.ihchina.cn/news_1_details/26209.html" },
    { id: "cul-carving", cat: "craft", title: "八道工序 · 镂刻三千刀", image: "img-carving",
      summary: "选皮、制皮、画稿、过稿、镂刻、敷彩、熨平、缀结。",
      detail: "一件影人通常要经过选皮、制皮、画稿、过稿、镂刻、敷彩、发汗熨平、缀结合成八道工序，手工雕刻三千余刀。华县皮影更讲究二十四道工序：牛皮浸泡刮薄至半透明，再以十余把刀具推皮走刀，纹样虚实相生。",
      tags: ["制作工艺"], source: "来源：陕西省非物质文化遗产（华州区）",
      sourceUrl: "http://www.chinaquhua.cn/culture/47/huaxianpiyingzhizuojiyi.html" },
    { id: "cul-color", cat: "craft", title: "敷彩与缀结", image: "img-carving-dragon",
      summary: "透明色平涂烘染，关节缀线决定动作灵活性。",
      detail: "雕刻好的影人推平打光后上色，多用透明颜料以牛皮胶调制，平涂与烘染并用，颜色互不串染，透光时才鲜亮。最后把头、身、四肢以线缀结，颈与双腕装操纵签，缀点位置差半分，影人动作就会发滞。",
      tags: ["制作工艺"], source: "来源：陕西省非物质文化遗产（华州区）",
      sourceUrl: "http://www.chinaquhua.cn/culture/47/huaxianpiyingzhizuojiyi.html" },
    /* ---- 经典剧目 ---- */
    { id: "cul-baishe", cat: "opera", title: "经典剧目《白蛇传》", image: "role-qingyi",
      roleId: "role-qingyi", templateId: "tpl-baishe",
      summary: "断桥重逢是常演桥段，唐山皮影代表剧目之一。",
      detail: "《白蛇传》是多地皮影的保留剧目，唐山皮影的代表剧目中就有它。断桥一折里白娘子与许仙雨幕重逢，相遇、定情、重逢的段落结构清晰，本站已编成完整一幕《白蛇传·断桥》（9 片段、约 3 分钟）：点下方可直接观看示例演出，或照着模板自己编一幕。",
      tags: ["经典剧目"], source: "来源：汉程艺术 · 戏曲百科",
      sourceUrl: "https://www.okhttp.com/baike/yishu/xiju_tangshanpiying.shtml" },
    { id: "cul-xiyou", cat: "opera", title: "经典剧目《三打白骨精》", image: "img-xiyou-case",
      summary: "西游题材武打戏，影人翻腾最见操纵功夫。",
      detail: "取材《西游记》的《三打白骨精》《火焰山》《盘丝洞》等是唐山皮影可考传统剧目中的常演之作。神怪题材里影人要腾云、打斗、变形，关节缀结与操纵杆的配合最见功力，也最受小观众欢迎。",
      tags: ["经典剧目"], source: "来源：汉同文艺术 · 戏曲百科",
      sourceUrl: "https://m.hantongwen.com/baike/yishu/xiqu/tangshanpiying.shtml" },
    { id: "cul-yangjia", cat: "opera", title: "经典剧目《杨家将》", image: "img-puppet-pair",
      summary: "历史演义连台本戏，可连演数十个晚上。",
      detail: "皮影剧本俗称影卷，有连演数十晚的连台本戏，也有单出小戏。《杨家将》《五锋会》《二度梅》是唐山皮影的代表剧目，题材多取历史故事与民间传说，歌颂忠勇、惩恶扬善，是乡间庙会与农闲演出的重头戏。",
      tags: ["经典剧目"], source: "来源：汉程艺术 · 戏曲百科",
      sourceUrl: "https://www.okhttp.com/baike/yishu/xiju_tangshanpiying.shtml" }
  ];

  /* 一幕完整剧《白蛇传·断桥》：9 片段、合计 180 秒。
     角色对应：青衣=白娘子 / 小生=许仙 / 花旦=小青 / 丑角船夫=船夫。
     示例作品用完整对白；模板为同幕填空版（关键对白留空位提示）。
     完整文字稿见 docs/剧本-白蛇传断桥.md，三处须同步修改。 */
  var baisheSegments = [
    { id: "seg-b1", title: "定场 · 西湖春晓", sceneId: "scene-duanqiao", soundId: "snd-bird", duration: 18,
      actors: [{ roleId: "role-qingyi", actionId: "act-enter", position: "left" },
               { roleId: "role-huadan", actionId: "act-walk", position: "center" }],
      dialogue: "旁白：西湖三月，桃红柳绿。白娘子与小青化作人形，来人间走一走。小青：姐姐你看，断桥边的桃花开得正好！" },
    { id: "seg-b2", title: "相遇 · 桥头避雨", sceneId: "scene-duanqiao", soundId: "snd-rain", duration: 20,
      actors: [{ roleId: "role-qingyi", actionId: "act-sway", position: "left" },
               { roleId: "role-xiaosheng", actionId: "act-enter", position: "right" }],
      dialogue: "旁白：天色忽变，细雨如丝。许仙：姑娘，雨下大了，这把伞先借与你们遮一遮。" },
    { id: "seg-b3", title: "借伞 · 一见倾心", sceneId: "scene-duanqiao", soundId: "snd-strings", duration: 20,
      actors: [{ roleId: "role-qingyi", actionId: "act-wave", position: "left" },
               { roleId: "role-xiaosheng", actionId: "act-pose", position: "right" }],
      dialogue: "白娘子：多谢公子。敢问公子高姓，家住何方？许仙：小生许仙，就住在清波门双茶坊巷。" },
    { id: "seg-b4", title: "同舟 · 船夫打趣", sceneId: "scene-duanqiao", soundId: "snd-rain", duration: 22,
      actors: [{ roleId: "role-qingyi", actionId: "act-pose", position: "left" },
               { roleId: "role-chuanfu", actionId: "act-wave", position: "center" },
               { roleId: "role-xiaosheng", actionId: "act-sway", position: "right" }],
      dialogue: "船夫：二位客官，伞下同舟，可是天大的缘分哟！小青（幕后）：船家好一张巧嘴，快些摇你的船吧。" },
    { id: "seg-b5", title: "定情 · 伞下之约", sceneId: "scene-huating", soundId: "snd-strings", duration: 20,
      actors: [{ roleId: "role-qingyi", actionId: "act-pose", position: "left" },
               { roleId: "role-xiaosheng", actionId: "act-wave", position: "right" }],
      dialogue: "白娘子：明日我备下酒菜，答谢公子借伞之情。许仙：姑娘盛情，许仙一定准时赴约。" },
    { id: "seg-b6", title: "风波 · 别后相思", sceneId: "scene-duanqiao", soundId: "snd-rain", duration: 18,
      actors: [{ roleId: "role-qingyi", actionId: "act-sway", position: "left" },
               { roleId: "role-huadan", actionId: "act-enter", position: "center" }],
      dialogue: "旁白：数月之后，许仙远行，白娘子日日登桥远望。小青：姐姐，雨又下了，他会不会回来？" },
    { id: "seg-b7", title: "重逢 · 断桥残雪", sceneId: "scene-duanqiao", soundId: "snd-rain", duration: 24,
      actors: [{ roleId: "role-qingyi", actionId: "act-sway", position: "left" },
               { roleId: "role-huadan", actionId: "act-wave", position: "center" },
               { roleId: "role-xiaosheng", actionId: "act-enter", position: "right" }],
      dialogue: "白娘子：官人，你看这断桥残雪，可是当年模样？许仙：娘子，是我糊涂，让你受苦了。" },
    { id: "seg-b8", title: "互诉 · 雨过天青", sceneId: "scene-duanqiao", soundId: "snd-strings", duration: 22,
      actors: [{ roleId: "role-qingyi", actionId: "act-pose", position: "left" },
               { roleId: "role-xiaosheng", actionId: "act-wave", position: "right" }],
      dialogue: "白娘子：往事不必再提，你我夫妻同心，便胜过千言万语。许仙：从今往后，再不与你分离。" },
    { id: "seg-b9", title: "携手 · 同归", sceneId: "scene-huating", soundId: "snd-bird", duration: 16,
      actors: [{ roleId: "role-qingyi", actionId: "act-walk", position: "left" },
               { roleId: "role-xiaosheng", actionId: "act-walk", position: "center" },
               { roleId: "role-huadan", actionId: "act-wave", position: "right" }],
      dialogue: "旁白：雨过天青，湖光如镜。三人携手同归，断桥边又传来笑语声声。（幕落）" }
  ];

  /* 模板填空版：同幕结构，关键对白留空位，其余完整 */
  var baisheTemplateSegments = JSON.parse(JSON.stringify(baisheSegments));
  var baisheBlanks = {
    "seg-b2": "旁白：天色忽变，细雨如丝。许仙：【填：许仙借伞时说的话】",
    "seg-b3": "白娘子：【填：白娘子道谢，并问许仙姓名住处】许仙：小生许仙，就住在清波门双茶坊巷。",
    "seg-b4": "船夫：【填：船夫打趣二人的话】小青（幕后）：船家好一张巧嘴，快些摇你的船吧。",
    "seg-b7": "白娘子：官人，你看这断桥残雪，可是当年模样？许仙：【填：许仙重逢时认错的话】",
    "seg-b8": "白娘子：【填：白娘子宽慰许仙的话】许仙：从今往后，再不与你分离。"
  };
  baisheTemplateSegments.forEach(function (seg) {
    seg.id = seg.id.replace("seg-b", "seg-t");
    if (baisheBlanks["seg-b" + seg.id.slice(5)]) {
      seg.dialogue = baisheBlanks["seg-b" + seg.id.slice(5)];
    }
  });

  /* 剧本模板 templates：编排页「模板填空」入口载入，
     segments 结构与 work.segments 相同（见接口约定） */
  var templates = [
    { id: "tpl-baishe", name: "模板 · 白蛇传·断桥（完整一幕 · 9 片段）",
      workTitle: "《白蛇传·断桥》",
      desc: "定场—相遇—借伞定情—断桥重逢—互诉—携手同归，约 3 分钟，关键对白留空待填。",
      segments: baisheTemplateSegments },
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

  /* 示例作品：完整一幕，主页「示例剧目」点开直接播放 */
  var sampleWork = {
    id: "work-sample-baishe",
    title: "《白蛇传·断桥》",
    cover: "",
    intro: "西湖借伞定情，断桥雨幕重逢。完整一幕 9 个片段，约 3 分钟，可照着模板自己编。",
    status: "done",
    updatedAt: "2027-01-01T12:00:00.000Z",
    segments: JSON.parse(JSON.stringify(baisheSegments))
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
