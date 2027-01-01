/* ============================================================
   data.js —— 全组共享契约文件（接口约定 v1.4）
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
      image: "role-qingyi", source: "来源：万图壁纸 (imgs.wantubizhi.com)（真实影人抠图）",
      sourceUrl: "https://imgs.wantubizhi.com/img/A1A61BAA66193547F3A6DD7D8EE527E9B35E6AAAFD63AF42EC9030693BEF8E5BE274D47981B6D6842E8C5F5757832B168902A3D2CCBBAB42FB41E0CFE7E6383B3C5991C38A26B0303D485F858D9CBDF8D8E77A82B0EB24E0CC90A2C0C095F4D2",
      desc: "端庄正旦，发髻珠花、水袖长裙，掩面与回眸最见功力。本幕饰白娘子。" },
    { id: "role-huadan", type: "role", role: "dan", name: "旦角 · 花旦",
      tags: ["旦", "清新", "庭院"], compatibleWith: ["scene-huating", "scene-jieshi", "scene-duanqiao"],
      image: "role-huadan", source: "来源：Objetos Chinos (objetoschinos.es)（真实影人抠图）",
      sourceUrl: "https://www.objetoschinos.es/teatro-de-sombras-chino-sombras-chinas-piying-mujer-verde-abanico-dl-17252-1.jpg",
      desc: "活泼俏丽，衣纹繁复，动作灵动，多用于欢快场面。本幕饰小青。" },
    { id: "role-xiaosheng", type: "role", role: "sheng", name: "生角 · 小生",
      tags: ["生", "传统", "湖边"], compatibleWith: ["scene-duanqiao", "scene-huating"],
      image: "role-xiaosheng", source: "来源：微信图片 (mmbiz.qpic.cn)（真实影人抠图）",
      sourceUrl: "https://mmbiz.qpic.cn/mmbiz_jpg/tBRJY1YqQuwuOicQ7H7Yh3ZriaUGyRwB2ZjHtwkb11RzmbCibHuXeibLVEJMibv2XhD9sOg7JMlz9CqWY8sjtPg0ngQ/640?wx_fmt=jpeg",
      desc: "男性角色，巾帽折扇，多为书生与青年才俊，动作儒雅克制。本幕饰许仙。" },
    { id: "role-hualian", type: "role", role: "jing", name: "净角 · 花脸",
      tags: ["净", "传统", "山林"], compatibleWith: ["scene-shanlin", "scene-jieshi"],
      image: "role-hualian", source: "来源：半墨 (banmo.com)（真实影人抠图）",
      sourceUrl: "https://www.banmo.com/renwu/3429.html",
      desc: "性格粗犷或刚正的男性角色，髯口与靠旗是标志，出场气势先声夺人。" },
    { id: "role-chuanfu", type: "role", role: "chou", name: "丑角 · 船夫",
      tags: ["丑", "清新", "湖边"], compatibleWith: ["scene-duanqiao"],
      image: "role-chuanfu", source: "来源：素材素材 (sucaisucai.com)（真实影人抠图）",
      sourceUrl: "https://img5.sucaisucai.com/07/82/07682495_1.jpg",
      desc: "诙谐滑稽的角色，小帽短打，动作夸张跳脱，常负责打趣与转场。本幕饰船夫。" },
    /* ---- 动作 ---- */
    { id: "act-enter", type: "action", name: "缓步入场", anim: "act-enter",
      tags: ["入场"], compatibleWith: [], source: "来源：小组自制预设动作",
      roles: "生/旦/净/丑", duration: 3, desc: "自幕侧缓步走入舞台中央。" },
    { id: "act-walk", type: "action", name: "行走", anim: "act-walk",
      tags: ["移动"], compatibleWith: [], source: "来源：小组自制预设动作",
      roles: "生/旦/净/丑", duration: 4, desc: "小步行进，双腿交替、身体随步伐轻晃。" },
    { id: "act-wave", type: "action", name: "挥手招呼", anim: "act-wave",
      tags: ["互动"], compatibleWith: [], source: "来源：小组自制预设动作",
      roles: "旦/生/丑", duration: 3, desc: "抬臂挥手，向对方致意或招呼。" },
    { id: "act-bow", type: "action", name: "拱手行礼", anim: "act-bow",
      tags: ["互动", "礼仪"], compatibleWith: [], source: "来源：小组自制预设动作",
      roles: "生/旦", duration: 3, desc: "双手拱起、躬身低头，表道谢与敬意。" },
    { id: "act-sway", type: "action", name: "掩面轻摇", anim: "act-sway",
      tags: ["抒情"], compatibleWith: [], source: "来源：小组自制预设动作",
      roles: "旦", duration: 4, desc: "抬袖掩面、低头轻摇，表羞怯、哽咽或悲伤。" },
    { id: "act-pose", type: "action", name: "亮相定格", anim: "act-pose",
      tags: ["定格"], compatibleWith: [], source: "来源：小组自制预设动作",
      roles: "净/生/旦", duration: 2, desc: "双臂展开收势亮相，短暂停顿强调情绪。" },
    { id: "act-turn", type: "action", name: "转身", anim: "act-turn",
      tags: ["移动"], compatibleWith: [], source: "来源：小组自制预设动作",
      roles: "生/旦/净/丑", duration: 2, desc: "原地转身换向，常用于回眸与离场。" },
    { id: "act-sit", type: "action", name: "跌坐", anim: "act-sit",
      tags: ["抒情", "喜剧"], compatibleWith: [], source: "来源：小组自制预设动作",
      roles: "丑/旦", duration: 2, desc: "身子一沉跌坐在地，表惊吓、委顿或滑稽。" },
    { id: "act-fight", type: "action", name: "打斗", anim: "act-fight",
      tags: ["武打"], compatibleWith: [], source: "来源：小组自制预设动作",
      roles: "净/生", duration: 4, desc: "双臂交替劈打、身形进退，武打场面专用。" },
    { id: "act-curtain", type: "action", name: "谢幕", anim: "act-curtain",
      tags: ["收尾"], compatibleWith: [], source: "来源：小组自制预设动作",
      roles: "生/旦/净/丑", duration: 3, desc: "展臂躬身向观众致意，一幕终了时使用。" },
    /* ---- 场景 ---- */
    { id: "scene-duanqiao", type: "scene", name: "场景 · 断桥湖畔",
      tags: ["湖边", "传统"], compatibleWith: ["role-qingyi", "role-xiaosheng", "role-huadan", "role-chuanfu", "snd-rain", "snd-strings"],
      generated: "ai-image", source: "来源：AI 生成细致上色剪影",
      desc: "湖边断桥、垂柳湖亭、远山圆月，适合相遇与重逢。" },
    { id: "scene-huating", type: "scene", name: "场景 · 花亭庭院",
      tags: ["庭院", "清新"], compatibleWith: ["role-qingyi", "role-huadan", "role-xiaosheng"],
      generated: "ai-image", source: "来源：AI 生成细致上色剪影",
      desc: "中式庭院、凉亭梅树、石径灯笼，适合抒情与日常场面。" },
    { id: "scene-shanlin", type: "scene", name: "场景 · 山林古道",
      tags: ["山林", "传统"], compatibleWith: ["role-hualian"],
      generated: "ai-image", source: "来源：AI 生成细致上色剪影",
      desc: "山林层峦、松树古道，适合行旅与打斗前奏。" },
    { id: "scene-jieshi", type: "scene", name: "场景 · 街市灯会",
      tags: ["街市", "清新"], compatibleWith: ["role-huadan", "role-hualian"],
      generated: "ai-image", source: "来源：AI 生成细致上色剪影",
      desc: "古街市店铺、灯笼串、石板长街，适合热闹群戏。" },
    /* ---- 音效 ---- */
    { id: "snd-rain", type: "sound", name: "湖畔雨声", synth: "snd-rain",
      tags: ["环境", "湖边"], compatibleWith: ["scene-duanqiao"],
      duration: 0, loop: true,
      source: "来源：WebAudio 合成音效", desc: "细雨落在湖面的环境声，循环播放。" },
    { id: "snd-wind", type: "sound", name: "夜风声", synth: "snd-wind",
      tags: ["环境", "山林"], compatibleWith: ["scene-shanlin", "scene-duanqiao"],
      duration: 0, loop: true,
      source: "来源：WebAudio 合成音效", desc: "起伏的夜风，适合别后与风波场面。" },
    { id: "snd-water", type: "sound", name: "湖水轻拍", synth: "snd-water",
      tags: ["环境", "湖边"], compatibleWith: ["scene-duanqiao"],
      duration: 0, loop: true,
      source: "来源：WebAudio 合成音效", desc: "湖水轻拍船舷与桥墩，同舟场面专用。" },
    { id: "snd-bird", type: "sound", name: "清晨鸟鸣", synth: "snd-bird",
      tags: ["环境", "庭院"], compatibleWith: ["scene-huating", "scene-duanqiao"],
      duration: 0, loop: true,
      source: "来源：WebAudio 合成音效", desc: "清晨庭院的鸟鸣环境声。" },
    { id: "snd-strings", type: "sound", name: "弦乐慢板", synth: "snd-strings",
      tags: ["配乐", "抒情"], compatibleWith: ["scene-duanqiao", "scene-huating"],
      duration: 0, loop: true,
      source: "来源：WebAudio 合成音效", desc: "缓慢拨弦，托住抒情对白。" },
    { id: "snd-strings-fast", type: "sound", name: "弦乐快板", synth: "snd-strings-fast",
      tags: ["配乐", "欢快"], compatibleWith: ["scene-jieshi", "scene-huating"],
      duration: 0, loop: true,
      source: "来源：WebAudio 合成音效", desc: "明快拨弦，适合灯会与喜庆场面。" },
    { id: "snd-gong", type: "sound", name: "锣鼓点", synth: "snd-gong",
      tags: ["配乐", "热闹"], compatibleWith: ["scene-jieshi", "scene-shanlin"],
      duration: 0, loop: true,
      source: "来源：WebAudio 合成音效", desc: "传统锣鼓节奏，适合出场与转场。" },
    { id: "snd-drum", type: "sound", name: "更鼓", synth: "snd-drum",
      tags: ["环境", "夜"], compatibleWith: ["scene-jieshi", "scene-shanlin"],
      duration: 0, loop: true,
      source: "来源：WebAudio 合成音效", desc: "夜里更鼓声，适合夜行与等待。" },
    { id: "snd-curtain", type: "sound", name: "幕落锣", synth: "snd-curtain",
      tags: ["配乐", "收尾"], compatibleWith: ["scene-duanqiao", "scene-huating", "scene-jieshi", "scene-shanlin"],
      duration: 0, loop: true,
      source: "来源：WebAudio 合成音效", desc: "鼓点渐密接一记大锣，一幕终了时使用。" }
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


  /* 文化知识体系（完善点 1）：每方面先给体系框架，条目挂节点下。
     section/order/bodyLong 为 v1.2 新增可选字段。 */
  var cultureSystems = {
    history: { label: "历史源流", kind: "timeline", intro: "从宋代影戏到人类非遗：先看时间线，再看各地流派。",
      nodes: [
        { id: "origin", label: "起源与早期记载", desc: "宋代已有影戏演出文字记载" },
        { id: "schools", label: "地域流派", desc: "陕西、唐山、四川等地各成一派" },
        { id: "heritage", label: "传承与非遗", desc: "国家级名录与人类非遗代表作" } ] },
    role: { label: "行当角色", kind: "groups", intro: "生、旦、净、丑四大行当：看头帽、脸谱与手持之物识人。",
      nodes: [
        { id: "dan", label: "旦 · 女性角色", desc: "青衣端庄、花旦灵动" },
        { id: "sheng", label: "生 · 正面男性", desc: "文生持扇、武生披甲" },
        { id: "jing", label: "净 · 花脸", desc: "大花脸隔幕可辨" },
        { id: "chou", label: "丑 · 小花脸", desc: "鼻梁一点白，插科打诨" } ] },
    craft: { label: "制作工艺", kind: "flow", intro: "一件影人八道工序：顺序不可打乱，镂刻与缀结最见功夫。",
      nodes: [
        { id: "prepare", label: "选皮 · 制皮 · 画稿", desc: "牛皮/驴皮刮薄至半透明" },
        { id: "carve", label: "过稿 · 镂刻", desc: "手工雕刻三千余刀" },
        { id: "color", label: "敷彩 · 熨平", desc: "透明色平涂烘染" },
        { id: "join", label: "缀结 · 装杆操纵", desc: "关节缀线与三根操纵杆" } ] },
    opera: { label: "经典剧目", kind: "groups", intro: "按题材看剧目：一幕剧通常有定场、冲突、转折与收束。",
      nodes: [
        { id: "myth", label: "神话传说", desc: "白蛇传、西游题材" },
        { id: "history-play", label: "历史演义", desc: "杨家将等连台本戏" },
        { id: "structure", label: "一幕的结构", desc: "本站《断桥》九片段即一幕" } ] }
  };
  var cultureMeta = {
    "cul-history": { section: "origin", order: 1,
      bodyLong: "皮影戏又称影子戏、灯影戏，艺人在幕后操纵镂刻彩绘的影人，借灯光把影子投到幕布上，配唱腔与锣鼓讲述故事。民间有汉武帝思念李夫人的传说，但有文字记载的影戏最早见于宋代，北宋汴梁已有影戏演出，市井勾栏里颇受欢迎。明清以后，皮影随商路与移民传遍大江南北，各地把本地唱腔、方言与雕刻习惯融进去，逐渐形成带地方特色的流派。理解皮影的历史，先抓住一条线：它从来是给普通人看的戏，庙会、农闲、婚丧嫁娶都是它的舞台，这决定了它题材通俗、唱腔亲切、影人造型夸张醒目的特点。" },
    "cul-shaanxi": { section: "schools", order: 2,
      bodyLong: "陕西是皮影重要发源地之一，当地有“皮影戏始于汉，兴于唐，盛于宋”的说法。陕西影人多用牛皮制作，皮质厚韧，镂刻细密、色彩鲜艳，擅长表现宏大场面；华县皮影戏、华阴老腔等均已列入国家级非遗名录。华县影人的脸谱与服饰纹样讲究“刀刀见功夫”，一件影人要经二十四道工序。唱腔上，陕西皮影与秦腔、碗碗腔渊源深厚，板胡伴奏、唱腔激昂。看陕西皮影的看点在雕刻：把影人举到灯前，镂空处透光、实处留影，虚实相生，这是牛皮影独有的质感。" },
    "cul-tangshan": { section: "schools", order: 3,
      bodyLong: "唐山皮影又叫滦州影、乐亭影，影人多用驴皮镂刻着色，故也称驴皮影。它初创于明末、盛行于清末民初，影人高额、通天鼻梁、小口，雕镂精细，人物比例修长。唱腔分男女声腔，女腔清脆婉转、男腔苍劲，伴奏以四胡为主。唐山皮影剧目多达五百余出，《白蛇传》《杨家将》《五锋会》都是代表作，影响遍及华北与东北。它的影人关节缀结讲究，操纵时能做出翻袖、舞刀、骑马等细腻动作，本站示例《断桥》的唱腔想象即源于这一流派的抒情传统。" },
    "cul-chengdu": { section: "schools", order: 4,
      bodyLong: "成都博物馆五楼的中国皮影博物馆，是全国唯一经批复冠名“中国”的皮影专题博物馆，藏有来自全国各地的皮影二十余万件、木偶近万件，年代自明代中期至近现代。展厅里河北驴皮影、陕西牛皮影、成都大皮影等各派精品同场陈列：成都皮影影人个头大、色彩浓烈，与北方影人的精细形成对照。博物馆的存在说明，皮影不只是舞台艺术，也是可收藏、可研究的造型艺术；对初学者而言，先在博物馆看清各派影人的材质与造型差异，再回来看演出，能更快读懂幕布上的影子。" },
    "cul-unesco": { section: "heritage", order: 5,
      bodyLong: "2006 年起，多地皮影戏陆续列入国家级非物质文化遗产代表性项目名录，全国已有 37 个相关项目、49 位国家级代表性传承人。2011 年，中国皮影戏整体入选联合国教科文组织人类非物质文化遗产代表作名录，成为世界共同守护的活态遗产。入选理由在于：它集雕刻、绘画、音乐、文学与表演于一身，承载着中国民间故事与价值观念。非遗保护对皮影的意义不只是“存档”，更是让传承人继续演出、让年轻人愿意学；本站把皮影做成可亲手编排的软件，正是想降低第一次接触的门槛。" },
    "cul-dan": { section: "dan", order: 1,
      bodyLong: "旦角是皮影戏中的女性角色。青衣为端庄的正旦：发髻珠花、水袖长裙，脸庞素净，操纵时靠腕部细腻动作表现行走、掩面与回眸；花旦则头饰繁复、动作灵动，多是丫鬟与少女；老旦则白发佝偻、步履缓慢。看旦角先看头饰与水袖：珠花越多、衣纹越繁，人物越活泼；素净长裙者多为贤淑主角。素材库中已有青衣与花旦两个矢量角色，关节可拖动，点「用这个角色创作」即可带进自己的剧本，本站《断桥》中青衣饰白娘子、花旦饰小青。看旦角表演，重点看水袖与步法：袖子甩出的弧线、莲步的碎步，都是操纵杆下练出来的功夫。" },
    "cul-sheng": { section: "sheng", order: 2,
      bodyLong: "生角是正面的男性角色，面孔干净不画花脸。文生戴书生帽、持折扇，多为书生才俊，动作儒雅克制；武生戴盔插翎、背靠旗，动作矫健；老生则蓄长髯、步履沉稳。看头帽与手持之物，就能分辨他是读书人还是将领。皮影的生角造型讲究“眉清目秀”，镂刻时眉眼一刀定神采。素材库的小生即文生造型，巾帽折扇、关节可拖动，本站《断桥》中饰许仙，拱手行礼、挥手招呼都是他的常用动作。编故事时把小生放在舞台右侧、与旦角相对而立，借伞、道谢、重逢认错这些段落的人物关系一眼就能读清，这也是本站示例的站位安排。" },
    "cul-jing": { section: "jing", order: 3,
      bodyLong: "净角俗称花脸，面部以大块色彩与纹样勾勒，灯光一打隔幕可辨。传统上红脸多表忠厚义气、黑脸多表直爽勇猛、白脸常画心机深沉之人；再配髯口、靠旗与宽厚身形，出场气势先声夺人。净角的脸谱是镂刻功夫的集中展示：对称纹样全靠手上准头，敷彩时色块互不串染。他的动作大开大合，亮相定格与打斗最见气势。素材库的花脸带靠旗与髯口，适合历史演义与武打场面。编排时给他配亮相定格或打斗动作、再衬锣鼓点，气势立刻立住；若与清新场景同框则容易突兀，素材库的适配提醒会给出提示。" },
    "cul-chou": { section: "chou", order: 4,
      bodyLong: "丑角又叫小花脸，标志是鼻梁附近点一小块白，与素脸的生旦、大花脸的净一眼可分。他多是书童、店家、船夫一类机灵热心的人物，动作夸张跳脱，靠俏皮话与小动作把戏带热，是剧中节奏的调节者。丑角的造型小帽短打、身形灵活，操纵时常有跌坐、探头、摆手等喜剧动作。别看他是配角，一幕戏里观众的笑声多半由他引出；本站《断桥》中的船夫正是丑角，同舟打趣一段全靠他活跃气氛。编故事时丑角适合放在两位主角之间做转场与打趣，跌坐、挥手都是他的招牌动作，观众的注意力会被他自然带回主线。" },
    "cul-carving": { section: "carve", order: 2,
      bodyLong: "一件影人通常要经过选皮、制皮、画稿、过稿、镂刻、敷彩、发汗熨平、缀结合成八道工序，手工雕刻三千余刀。选皮讲究无疤无洞，制皮要把牛皮浸泡、刮薄至半透明；画稿先在纸上定形，过稿把纹样拓到皮上；镂刻时以十余把刀具推皮走刀，阳刻留线、阴刻留面，纹样虚实相生。华县皮影更讲究二十四道工序。镂刻是皮影的灵魂：灯光下，镂空处透亮、实处成影，衣纹与脸谱的精细全在这一刀一刀里。看工艺先看镂刻，就抓住了皮影区别于其他剪纸艺术的关键。" },
    "cul-color": { section: "color", order: 3,
      bodyLong: "雕刻好的影人推平打光后上色，多用透明颜料以牛皮胶调制，平涂与烘染并用，颜色互不串染，透光时才鲜亮。传统用色以红、绿、黄、黑为主，讲究“色不压影”：颜色是给影子添彩的，不能盖住镂刻的线条。敷彩后还要发汗熨平，防止皮面卷曲。最后把头、身、四肢以线缀结，颈与双腕装操纵签，缀点位置差半分，影人动作就会发滞——本站角色矢量图的关节转轴，正是照缀结点的位置设的，拖动关节时能体会缀结的道理。敷彩与缀结一前一后，决定了影人是“好看”还是“好演”，老艺人选影人先看这两样。" },
    "cul-craft": { section: "join", order: 4,
      bodyLong: "影人均为侧影，分头、身、四肢等部分，关节以线连缀；演出时把头插上身段，颈部与两手共装三根操纵杆，艺人凭手腕功夫让影人行走、翻袖、舞刀。影窗俗称亮子，以白纸作幕，灯光位置决定影子的大小与清晰度：灯近影大而虚，灯远影小而实，老艺人靠挪灯就能做出人物远近。操纵是皮影的“表演”环节，同一件影人在不同艺人手里能演出完全不同的性格。本站的关节拖动与预设动作，模拟的正是三根操纵杆的配合。理解了缀结与操纵，再看素材库里可拖动的关节角色，就能明白每个转轴为什么设在那里。" },
    "cul-baishe": { section: "myth", order: 1,
      bodyLong: "《白蛇传》是多地皮影的保留剧目，唐山皮影的代表剧目中就有它。故事讲白蛇化作白娘子与许仙相恋，经历借伞定情、端午现形、水漫金山、断桥重逢等波折。断桥一折里白娘子与许仙雨幕重逢，相遇、定情、重逢的段落结构清晰，情感转折集中，最适合改成一幕短剧。本站已编成完整一幕《白蛇传·断桥》（9 片段、约 3 分钟，对白为小组原创改写）：点下方可直接观看示例演出，或照着完整模板自己改编一幕，人物与素材库完全一致。这一折没有打斗场面，全靠对白与身段传情，正适合初学者理解皮影“以影传情”的特点。" },
    "cul-xiyou": { section: "myth", order: 2,
      bodyLong: "取材《西游记》的《三打白骨精》《火焰山》《盘丝洞》等是唐山皮影可考传统剧目中的常演之作。神怪题材里影人要腾云、打斗、变形，关节缀结与操纵杆的配合最见功力，也最受小观众欢迎。白骨精三次变化、孙悟空金箍棒翻飞，全靠艺人双手十指的配合与锣鼓点的烘托。这类剧目说明皮影的舞台想象力：幕布虽小，腾云驾雾、千军万马都演得出。想练打斗动作，可在素材库动作页签预览「打斗」卡片。神怪剧目也是皮影走向儿童观众的重要入口，热闹好看，又能讲清善恶。" },
    "cul-yangjia": { section: "history-play", order: 3,
      bodyLong: "皮影剧本俗称影卷，有连演数十晚的连台本戏，也有单出小戏。《杨家将》《五锋会》《二度梅》是唐山皮影的代表剧目，题材多取历史故事与民间传说，歌颂忠勇、惩恶扬善，是乡间庙会与农闲演出的重头戏。连台本戏讲究人物谱系与情节钩子，每晚结尾留悬念，观众第二天还来。相比之下，本站《断桥》是单出一幕的结构：定场、相遇、定情、风波、重逢、收束，九个片段走完一个完整情感弧，这也是初学者编剧时最容易掌握的结构。编自己的剧本时，先按这个弧线排片段，再往里填对白，不容易写散。" }
  };
  culture.forEach(function (c) {
    var m = cultureMeta[c.id];
    if (m) { c.section = m.section; c.order = m.order; c.bodyLong = m.bodyLong; }
  });


  /* 角色音色档案 voiceProfiles：编排页按角色选择，存入 work.roleVoices。
     edgeVoice/edgeRate/edgePitch 为预生成配音（edge-tts）参数；
     browserNames/pitch/rate 为浏览器 speechSynthesis 回退参数。
     同一角色全剧只解析出一个档案，禁止跨片段混用不同音色。 */
  var voiceProfiles = [
    { id: "voice-xiaoxiao", name: "温婉女声 · 晓晓",
      edgeVoice: "zh-CN-XiaoxiaoNeural", edgeRate: "-8%", edgePitch: "+0Hz",
      browserNames: ["Xiaoxiao", "晓晓"], pitch: 1.15, rate: 0.92 },
    { id: "voice-xiaoyi", name: "活泼女声 · 晓伊",
      edgeVoice: "zh-CN-XiaoyiNeural", edgeRate: "+8%", edgePitch: "+12Hz",
      browserNames: ["Xiaoyi", "晓伊"], pitch: 1.3, rate: 1.08 },
    { id: "voice-yunxi", name: "温润男声 · 云希",
      edgeVoice: "zh-CN-YunxiNeural", edgeRate: "-3%", edgePitch: "+5Hz",
      browserNames: ["Yunxi", "云希"], pitch: 0.9, rate: 0.97 },
    { id: "voice-yunjian", name: "粗犷男声 · 云健",
      edgeVoice: "zh-CN-YunjianNeural", edgeRate: "-2%", edgePitch: "-18Hz",
      browserNames: ["Yunjian", "云健"], pitch: 0.72, rate: 0.98 },
    { id: "voice-yunyang", name: "沉稳男声 · 云扬",
      edgeVoice: "zh-CN-YunyangNeural", edgeRate: "+0%", edgePitch: "+0Hz",
      browserNames: ["Yunyang", "云扬"], pitch: 0.88, rate: 0.95 },
    { id: "voice-xiaochen", name: "清亮女声 · 晓辰",
      edgeVoice: "zh-CN-XiaochenNeural", edgeRate: "+0%", edgePitch: "+0Hz",
      browserNames: ["Xiaochen", "晓辰"], pitch: 1.22, rate: 1.0 }
  ];
  /* roleVoices 的键：旁白固定 narrator，角色用素材 roleId。 */
  var defaultRoleVoices = {
    narrator: "voice-yunyang",
    "role-qingyi": "voice-xiaoxiao",
    "role-huadan": "voice-xiaoyi",
    "role-xiaosheng": "voice-yunxi",
    "role-hualian": "voice-yunjian",
    "role-chuanfu": "voice-yunjian"
  };
  var speakerAliases = {
    "旁白": "narrator", "白娘子": "role-qingyi", "青衣": "role-qingyi",
    "小青": "role-huadan", "花旦": "role-huadan",
    "许仙": "role-xiaosheng", "小生": "role-xiaosheng",
    "花脸": "role-hualian", "船夫": "role-chuanfu", "丑角": "role-chuanfu"
  };
  var speakerNames = {
    narrator: "旁白", "role-qingyi": "白娘子", "role-huadan": "小青",
    "role-xiaosheng": "许仙", "role-hualian": "花脸", "role-chuanfu": "船夫"
  };
  function voiceProfileById(id) {
    return voiceProfiles.find(function (v) { return v.id === id; }) || null;
  }
  function defaultVoiceForRole(roleKey) {
    if (defaultRoleVoices[roleKey]) return defaultRoleVoices[roleKey];
    var asset = assets.find(function (a) { return a.id === roleKey; });
    if (asset && asset.role === "dan") return "voice-xiaoxiao";
    if (asset && asset.role === "sheng") return "voice-yunxi";
    if (asset && (asset.role === "jing" || asset.role === "chou"))
      return "voice-yunjian";
    return "voice-yunyang";
  }
  function speakerKeyForName(name) {
    return speakerAliases[String(name || "").replace("（幕后）", "")] || null;
  }
  function collectVoiceRoleKeys(work) {
    var keys = ["narrator"], seen = { narrator: true };
    function add(key) {
      if (key && !seen[key]) { seen[key] = true; keys.push(key); }
    }
    var names = Object.keys(speakerAliases)
      .sort(function (a, b) { return b.length - a.length; });
    var re = new RegExp("(" + names.join("|") + ")(?:（幕后）)?[:：]", "g");
    ((work && work.segments) || []).forEach(function (seg) {
      (seg.actors || []).forEach(function (a) { add(a.roleId); });
      var text = seg.dialogue || "", m;
      re.lastIndex = 0;
      while ((m = re.exec(text))) add(speakerAliases[m[1]]);
    });
    return keys;
  }
  /* 补齐缺失/非法音色、删除已不出场角色的设置；旧作品无字段时用默认值。 */
  function normalizeRoleVoices(work) {
    if (!work) return {};
    if (!work.roleVoices || typeof work.roleVoices !== "object" ||
        Array.isArray(work.roleVoices)) work.roleVoices = {};
    var keys = collectVoiceRoleKeys(work), keep = {};
    keys.forEach(function (key) {
      keep[key] = true;
      if (!voiceProfileById(work.roleVoices[key]))
        work.roleVoices[key] = defaultVoiceForRole(key);
    });
    Object.keys(work.roleVoices).forEach(function (key) {
      if (!keep[key]) delete work.roleVoices[key];
    });
    return work.roleVoices;
  }

  /* 一幕完整剧《白蛇传·断桥》：9 片段、合计 180 秒。
     角色对应：青衣=白娘子 / 小生=许仙 / 花旦=小青 / 丑角船夫=船夫。
     示例作品与模板均为完整对白（模板打开即完整一幕，可直接改）。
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
    { id: "seg-b4", title: "同舟 · 船夫打趣", sceneId: "scene-duanqiao", soundId: "snd-water", duration: 22,
      actors: [{ roleId: "role-qingyi", actionId: "act-pose", position: "left" },
               { roleId: "role-chuanfu", actionId: "act-wave", position: "center" },
               { roleId: "role-xiaosheng", actionId: "act-sway", position: "right" }],
      dialogue: "船夫：二位客官，伞下同舟，可是天大的缘分哟！小青（幕后）：船家好一张巧嘴，快些摇你的船吧。" },
    { id: "seg-b5", title: "定情 · 伞下之约", sceneId: "scene-huating", soundId: "snd-strings", duration: 20,
      actors: [{ roleId: "role-qingyi", actionId: "act-pose", position: "left" },
               { roleId: "role-xiaosheng", actionId: "act-wave", position: "right" }],
      dialogue: "白娘子：明日我备下酒菜，答谢公子借伞之情。许仙：姑娘盛情，许仙一定准时赴约。" },
    { id: "seg-b6", title: "风波 · 别后相思", sceneId: "scene-duanqiao", soundId: "snd-wind", duration: 18,
      actors: [{ roleId: "role-qingyi", actionId: "act-sway", position: "left" },
               { roleId: "role-huadan", actionId: "act-enter", position: "center" }],
      dialogue: "旁白：数月之后，许仙远行，白娘子日日登桥远望。小青：姐姐，雨又下了，他会不会回来？" },
    { id: "seg-b7", title: "重逢 · 断桥残雪", sceneId: "scene-duanqiao", soundId: "snd-rain", duration: 24,
      actors: [{ roleId: "role-qingyi", actionId: "act-sway", position: "left" },
               { roleId: "role-huadan", actionId: "act-wave", position: "center" },
               { roleId: "role-xiaosheng", actionId: "act-bow", position: "right" }],
      dialogue: "白娘子：官人，你看这断桥残雪，可是当年模样？许仙：娘子，是我糊涂，让你受苦了。" },
    { id: "seg-b8", title: "互诉 · 雨过天青", sceneId: "scene-duanqiao", soundId: "snd-strings", duration: 22,
      actors: [{ roleId: "role-qingyi", actionId: "act-pose", position: "left" },
               { roleId: "role-xiaosheng", actionId: "act-wave", position: "right" }],
      dialogue: "白娘子：往事不必再提，你我夫妻同心，便胜过千言万语。许仙：从今往后，再不与你分离。" },
    { id: "seg-b9", title: "携手 · 同归", sceneId: "scene-huating", soundId: "snd-bird", duration: 16,
      actors: [{ roleId: "role-qingyi", actionId: "act-walk", position: "left" },
               { roleId: "role-xiaosheng", actionId: "act-walk", position: "center" },
               { roleId: "role-huadan", actionId: "act-curtain", position: "right" }],
      dialogue: "旁白：雨过天青，湖光如镜。三人携手同归，断桥边又传来笑语声声。（幕落）" }
  ];

  /* 模板版：与示例同幕完整台词（5 处原填空已填好，可编辑），
     片段 id 用 seg-t 前缀，配音在 voice.js 中别名映射 seg-b 同句 */
  var baisheTemplateSegments = JSON.parse(JSON.stringify(baisheSegments));
  baisheTemplateSegments.forEach(function (seg) {
    seg.id = seg.id.replace("seg-b", "seg-t");
  });

  /* 剧本模板 templates：编排页「模板」入口载入，
     segments 结构与 work.segments 相同（见接口约定） */
  var templates = [
    { id: "tpl-baishe", name: "模板 · 白蛇传·断桥（完整一幕 · 9 片段）",
      workTitle: "《白蛇传·断桥》",
      desc: "定场—相遇—借伞定情—断桥重逢—互诉—携手同归，约 3 分钟，台词完整可直接改。",
      roleVoices: { narrator: "voice-yunyang", "role-qingyi": "voice-xiaoxiao",
        "role-huadan": "voice-xiaoyi", "role-xiaosheng": "voice-yunxi",
        "role-chuanfu": "voice-yunjian" },
      segments: baisheTemplateSegments },
    { id: "tpl-denghui", name: "模板 · 灯会夜游（4 片段）",
      desc: "入场—观灯—相遇—亮相，适合热闹场面。",
      roleVoices: { narrator: "voice-yunyang", "role-huadan": "voice-xiaoyi",
        "role-chuanfu": "voice-yunjian", "role-hualian": "voice-yunjian" },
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
    roleVoices: { narrator: "voice-yunyang", "role-qingyi": "voice-xiaoxiao",
      "role-huadan": "voice-xiaoyi", "role-xiaosheng": "voice-yunxi",
      "role-chuanfu": "voice-yunjian" },
    segments: JSON.parse(JSON.stringify(baisheSegments))
  };

  function assetById(id) {
    return assets.find(function (a) { return a.id === id; }) || null;
  }

  global.YXData = {
    assets: assets,
    culture: culture,
    cultureSystems: cultureSystems,
    templates: templates,
    sampleWork: sampleWork,
    voiceProfiles: voiceProfiles,
    defaultRoleVoices: defaultRoleVoices,
    speakerAliases: speakerAliases,
    speakerNames: speakerNames,
    voiceProfileById: voiceProfileById,
    defaultVoiceForRole: defaultVoiceForRole,
    speakerKeyForName: speakerKeyForName,
    collectVoiceRoleKeys: collectVoiceRoleKeys,
    normalizeRoleVoices: normalizeRoleVoices,
    assetById: assetById
  };
})(window);
