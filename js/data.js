/* ============================================================
   data.js —— 全组共享契约文件（接口约定 v1.5）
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
      tags: ["旦", "传统", "湖边"], compatibleWith: ["scene-duanqiao", "scene-huating", "scene-caoqiao"],
      image: "role-qingyi", source: "来源：万图壁纸 (imgs.wantubizhi.com)（真实影人抠图）",
      sourceUrl: "https://imgs.wantubizhi.com/img/A1A61BAA66193547F3A6DD7D8EE527E9B35E6AAAFD63AF42EC9030693BEF8E5BE274D47981B6D6842E8C5F5757832B168902A3D2CCBBAB42FB41E0CFE7E6383B3C5991C38A26B0303D485F858D9CBDF8D8E77A82B0EB24E0CC90A2C0C095F4D2",
      desc: "端庄正旦，发髻珠花、水袖长裙，掩面与回眸最见功力。本幕饰白娘子。" },
    { id: "role-huadan", type: "role", role: "dan", name: "旦角 · 花旦",
      tags: ["旦", "清新", "庭院"], compatibleWith: ["scene-huating", "scene-jieshi", "scene-duanqiao", "scene-caoqiao"],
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
    { id: "role-sunwukong", type: "role", role: "jing", name: "净角 · 孙悟空",
      tags: ["西游记", "神话", "武打", "猴王"], compatibleWith: ["scene-huaguoshan", "scene-huoyanshan"],
      image: "role-sunwukong", source: "来源：真实皮影照片抠图（正式商用前复核授权）",
      sourceUrl: "https://www.desertcart.sc/products/564894996-",
      desc: "《西游记》齐天大圣，侧身持金箍棒，虎皮裙、红裤黑靴，机敏好动。" },
    { id: "role-tangseng", type: "role", role: "sheng", name: "生角 · 唐僧",
      tags: ["西游记", "取经", "僧人"], compatibleWith: ["scene-huoyanshan", "scene-huaguoshan"],
      image: "role-tangseng", source: "来源：真实皮影照片抠图（正式商用前复核授权）",
      sourceUrl: "https://www.tlhfwl.com/item/BXxJo6kh6t8vJkWDpQCzrVFrte-qVQBpncnggvonOWu7M.html",
      desc: "《西游记》唐三藏，红袈裟、毗卢帽，手持九环锡杖，温厚慈悲。" },
    { id: "role-guanyu", type: "role", role: "jing", name: "净角 · 关羽",
      tags: ["三国", "武将", "忠义"], compatibleWith: ["scene-huoyanshan"],
      image: "role-guanyu", source: "来源：真实皮影照片抠图（正式商用前复核授权）",
      sourceUrl: "https://www.objetschinois.com/theatre-d-ombres-chinois-marionnettes-piying-guan-gong-prod-fr-15507",
      desc: "《三国演义》关云长，红脸长髯、绿袍金甲，手提青龙偃月刀，忠义威严。传统皮影镂空上色。" },
    { id: "role-zhugeliang", type: "role", role: "sheng", name: "生角 · 诸葛亮",
      tags: ["三国", "军师", "文戏"], compatibleWith: ["scene-caoqiao", "scene-huoyanshan"],
      image: "role-zhugeliang", source: "来源：真实皮影照片抠图（正式商用前复核授权）",
      sourceUrl: "https://telegra.ph/Shadow-puppetry-handmade-diy-prop-characters-traditional-Chinese-style-handicrafts--Buy-Now-With-Free-Shipping-Just-For-33-05-15",
      desc: "《三国演义》诸葛孔明，纶巾羽扇、青绿长袍，儒雅多智。传统皮影镂空上色。" },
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
    { id: "scene-huaguoshan", type: "scene", name: "场景 · 花果山水帘洞",
      tags: ["西游记", "山水", "洞府"], compatibleWith: ["role-sunwukong", "role-tangseng", "snd-water", "snd-bird"],
      generated: "ai-image", source: "来源：AI 生成细致上色剪影",
      desc: "瀑布水帘、拱形石洞、古松与桃树、石桥，下部中央留空站位。" },
    { id: "scene-huoyanshan", type: "scene", name: "场景 · 火焰山",
      tags: ["西游记", "火焰", "荒漠"], compatibleWith: ["role-sunwukong", "role-tangseng", "role-guanyu", "role-zhugeliang", "snd-wind", "snd-gong"],
      generated: "ai-image", source: "来源：AI 生成细致上色剪影",
      desc: "两侧朱红火焰山脊、烈日、枯树与风滚草，下部中央留空站位。" },
    { id: "scene-caoqiao", type: "scene", name: "场景 · 梁祝草桥",
      tags: ["梁祝", "江南", "送别"], compatibleWith: ["role-qingyi", "role-xiaosheng", "role-huadan", "role-zhugeliang", "snd-strings", "snd-bird"],
      generated: "ai-image", source: "来源：AI 生成细致上色剪影",
      desc: "左侧草桥、垂柳、右侧草亭、荷塘与双蝶，下部中央留空站位。" },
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
,
    { id: "cul-film", cat: "history", title: "皮影与早期电影", image: "img-perf-indoor",
      summary: "光、影、幕的叙事方式，被电影史家称为电影的先驱。",
      detail: "皮影戏靠灯光把影人投到半透明幕布上，观众在暗处看活动的影子讲故事，这与后来电影的放映方式十分相近。法国电影史家乔治·萨杜尔在《电影通史》中把中国皮影戏称作“电影的先驱”，也有人称它是有声电影的来源之一。",
      tags: ["历史", "电影"], source: "来源：中国非物质文化遗产网",
      sourceUrl: "https://www.ihchina.cn/art/detail/id/9739.html" },
    { id: "cul-overseas", cat: "history", title: "皮影的传播与海外影响", image: "img-five-figures",
      summary: "元代起沿陆路与海路外传，海外博物馆多有收藏。",
      detail: "中国皮影外传主要在元代和清代：陆路随军西行传至波斯、阿拉伯、土耳其等地，海路自泉州、漳州沿海上丝绸之路传到东南亚。清代西方来客搜集影偶带回本国陈列演出，如今大英博物馆、大都会博物馆都藏有中国皮影。",
      tags: ["历史", "传播"], source: "来源：广东省人民政府门户网站（广东省博物馆展览）",
      sourceUrl: "https://www.gd.gov.cn/zjgd/lyxx/lydt/content/post_4456687.html" },
    { id: "cul-laosheng", cat: "role", title: "生角细分 · 老生与武生", image: "img-five-figures", roleId: "role-xiaosheng",
      summary: "老生看长髯，武生看盔甲靠旗与兵器。",
      detail: "生角内部再分：老生多是长辈或老将，下巴挂一把长髯，帽色稳重，动作沉稳；武生是会武艺的青壮年，戴将军盔、插翎子、背靠旗，手持枪剑，翻身亮相最见精神。认生角不用看脸，看胡子、头帽和手里拿什么就够了。",
      tags: ["行当", "生"], source: "来源：西安皮影故事",
      sourceUrl: "https://xianpiying.com/blog/piying-sheng-dan-jing-chou-zenme-ren" },
    { id: "cul-facepaint", cat: "role", title: "头茬脸谱与色彩", image: "img-puppet-pair",
      summary: "红忠、黑直、白奸，绿勇、黄多神怪。",
      detail: "影人的头面叫头茬，多是侧面五分脸，色彩分红、绿、黄、白、黑五种，颜色即性格：关羽红脸表忠义，包拯黑脸表铁面无私，白脸多是奸臣凶人，绿脸勇猛善战，黄脸常见于神怪。影人头茬向来不用蓝色，需要蓝脸时以绿色代替。",
      tags: ["行当", "净", "脸谱"], source: "来源：超星MOOC《民艺地图之皮影》",
      sourceUrl: "https://mooc1.chaoxing.com/mooc-ans/ztnodedetailcontroller/visitnodedetail?courseId=204601113&knowledgeId=162349438&_from_=&rtag=&nohead=1" },
    { id: "cul-hide", cat: "craft", title: "皮料选择与制皮", image: "img-carving",
      summary: "牛皮最常用，刮薄泡亮至半透明才好刻。",
      detail: "各地用皮就地取材，牛皮、驴皮、羊皮、猪皮都有，牛皮应用最广；陇东爱用年轻黑毛公牛皮，厚薄适中、坚韧透亮。制皮分净皮与灰皮：净皮清水浸泡后反复刮制，灰皮借药剂软刮，目标都是把皮刮得厚薄均匀、净亮透明。",
      tags: ["制作工艺", "选皮", "制皮"], source: "来源：陕西省非物质文化遗产网",
      sourceUrl: "https://www.sxfycc.com/home/Index/library_detail.html?id=706" },
    { id: "cul-rods", cat: "craft", title: "操纵杆法 · 箭杆功夫", image: "img-perf-two",
      summary: "颈与双手三根杆，高手可加到五根控脚。",
      detail: "影人一般由三根操纵杆（箭杆）控制：颈部一根定身形，双手各一根管动作。唐山传承人操纵孙悟空时能用五根杆，右手三根管双手与颈、左手两根管双脚，翻跟头、奔跑、屈膝搭凉棚全靠手指捻转与手腕微动配合。",
      tags: ["制作工艺", "操纵"], source: "来源：新浪财经（唐山皮影传承人报道）",
      sourceUrl: "https://finance.sina.com.cn/jjxw/2026-12-27/doc-inkfpstm5353020.shtml" },
    { id: "cul-sanguo", cat: "opera", title: "经典剧目《三国演义》与关羽", image: "cut-role-guanyu", roleId: "role-guanyu",
      summary: "古城会、草船借箭等三国场景是皮影常演题材。",
      detail: "《三国演义》是皮影的经典题材，成都皮影有《三国演义·草船借箭》组合场景，展览中也常以《古城会》呈现戏剧冲突。关羽红脸、卧蚕眉、丹凤眼，配长髯与青龙偃月刀，隔着幕布一眼可认，是忠义形象的代表。",
      tags: ["经典剧目", "三国"], source: "来源：成都博物馆",
      sourceUrl: "https://www.cdmuseum.com/xinwen/202410/3778.html" },
    { id: "cul-wusong", cat: "opera", title: "经典剧目《武松打虎》", image: "img-puppet-pair",
      summary: "景阳冈人虎对决，一人操纵、锣鼓助势。",
      detail: "《武松打虎》取材《水浒传》，讲武松路过景阳冈，徒手打死伤人的吊睛白额大虎，为民除害。云梦皮影的演法由一人表演，唱打锣腔，人虎对决时演员手舞足蹈、蹬脚加入击乐，把紧张的搏斗演得活灵活现。",
      tags: ["经典剧目", "水浒"], source: "来源：都市快报（中国美术学院民艺博物馆演出）",
      sourceUrl: "https://www.dskb.cn/articles/2025-05-10/UOAcJHDNPdd" },
    { id: "cul-liangzhu", cat: "opera", title: "经典剧目《梁山伯与祝英台》", image: "scene-caoqiao-ai", roleId: "role-qingyi",
      summary: "同窗相送、化蝶收束，是皮影常演的爱情故事。",
      detail: "梁祝讲祝英台女扮男装求学，与梁山伯同窗相恋，却被迫嫁给马文才，山伯病逝后英台在坟前殉情，二人化蝶。它是多地皮影的经典剧目，孝义皮影曾在美国圣荷西演出此剧，用歌剧音乐伴奏、华尔兹收尾，跨文化也讲得通。",
      tags: ["经典剧目", "爱情"], source: "来源：腾讯新闻（中国日报看山西）",
      sourceUrl: "https://news.qq.com/rain/a/20260418A04W2P00" }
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



  /* 小标题结构 sections（v1.5）：详情按小标题分段，卡片只显摘要；
     无 sections 时详情回退 bodyLong。讲解朗读 sections 全文。 */
  var cultureSections = {
  "cul-history": [
    {
      "heading": "影戏是什么",
      "text": "艺人躲在幕后，用杆子操纵镂刻彩绘的皮影人，灯光把影子投到幕布上。再配上唱腔和锣鼓，观众看的是一出只见影子、不见真人的戏。"
    },
    {
      "heading": "从传说到记载",
      "text": "民间有汉武帝思念李夫人的传说，但那只是故事。真正有文字记载的影戏出现在宋代，北宋汴梁的市井勾栏里已经有影戏演出，还颇受欢迎。"
    },
    {
      "heading": "为什么造型夸张",
      "text": "明清以后皮影传遍各地，庙会、农闲、婚丧嫁娶都是舞台。它是给普通人看的戏，所以题材通俗、唱腔亲切，影人造型也夸张醒目，隔远就能看清。"
    }
  ],
  "cul-unesco": [
    {
      "heading": "先有国家级名录",
      "text": "2006年起，多地皮影戏陆续列入国家级非物质文化遗产代表性项目名录。全国已有37个相关项目、49位国家级代表性传承人，保护先从国内铺开。"
    },
    {
      "heading": "2011年入选人类非遗",
      "text": "2011年，中国皮影戏整体入选联合国教科文组织人类非遗代表作名录。它集雕刻、绘画、音乐、文学与表演于一身，承载着民间故事与价值观念。"
    },
    {
      "heading": "保护不只是存档",
      "text": "非遗保护的意义不只是把影人存起来，更是让传承人继续演出、让年轻人愿意学。本站把皮影做成可亲手编排的软件，也是想降低第一次接触的门槛。"
    }
  ],
  "cul-shaanxi": [
    {
      "heading": "牛皮影的特点",
      "text": "陕西影人多用牛皮，皮质厚韧，能刻得细密，色彩也鲜艳，擅长表现宏大场面。华县影人的脸谱和服饰纹样讲究刀刀见功夫，一件影人要经二十四道工序。"
    },
    {
      "heading": "唱腔从哪里来",
      "text": "陕西皮影与秦腔、碗碗腔渊源很深，板胡伴奏，唱腔激昂。华县皮影戏、华阴老腔都已列入国家级非遗名录，是当地有代表性的影戏样式。"
    },
    {
      "heading": "看点在哪",
      "text": "把影人举到灯前看：镂空的地方透光，实的地方留影，虚实相生。这种通透的质感是牛皮影独有的，也是陕西皮影最值得细看、细品的地方。"
    }
  ],
  "cul-tangshan": [
    {
      "heading": "驴皮影长什么样",
      "text": "唐山皮影又叫滦州影、乐亭影，影人多用驴皮镂刻着色。它初创于明末、盛行于清末民初，影人高额、通天鼻梁、小口，人物比例修长，雕镂精细。"
    },
    {
      "heading": "唱腔有什么讲究",
      "text": "唐山皮影唱腔分男女声腔，女腔清脆婉转，男腔苍劲，伴奏以四胡为主。它的剧目多达五百余出，《白蛇传》《杨家将》《五锋会》都是代表作。"
    },
    {
      "heading": "动作细在哪里",
      "text": "它的影人关节缀结讲究，操纵时能做出翻袖、舞刀、骑马等细腻动作。影响遍及华北与东北，本站示例《断桥》的抒情想象也源于这一流派。"
    }
  ],
  "cul-chengdu": [
    {
      "heading": "这座博物馆特别在哪",
      "text": "成都博物馆五楼的中国皮影博物馆，是全国唯一经批复冠名“中国”的皮影专题博物馆。馆藏皮影二十余万件、木偶近万件，年代从明代中期一直到近现代。"
    },
    {
      "heading": "展厅里能对比什么",
      "text": "河北驴皮影、陕西牛皮影、成都大皮影同场陈列，正好对照。成都皮影个头大、色彩浓烈，与北方影人的精细形成鲜明差别，一眼就能分出来。"
    },
    {
      "heading": "对初学者有什么用",
      "text": "博物馆说明皮影不只是舞台艺术，也是可收藏、可研究的造型艺术。先看清各派影人的材质与造型差异，再回来看演出，能更快读懂幕布上的影子。"
    }
  ],
  "cul-dan": [
    {
      "heading": "青衣、花旦、老旦",
      "text": "旦角是女性角色。青衣是端庄的正旦，发髻珠花、水袖长裙；花旦头饰繁复、动作灵动，多是丫鬟与少女；老旦则白发佝偻、步履缓慢，年纪一眼可辨。"
    },
    {
      "heading": "先看头饰与水袖",
      "text": "认旦角先看头饰和水袖：珠花越多、衣纹越繁，人物越活泼；素净长裙的多半是贤淑主角。本站《断桥》中青衣饰白娘子、花旦饰小青，正好对照。"
    },
    {
      "heading": "看点在袖与步",
      "text": "旦角表演重点看水袖与步法，袖子甩出的弧线、莲步的碎步，都是操纵杆下练出来的功夫。素材库已有青衣与花旦角色，关节可拖动，可带进自己的剧本。"
    }
  ],
  "cul-sheng": [
    {
      "heading": "文生、武生、老生",
      "text": "生角是正面的男性角色，面孔干净不画花脸。文生戴书生帽、持折扇，武生戴盔插翎、背靠旗，老生蓄长髯、步履沉稳，看头帽和手持之物就能分辨。"
    },
    {
      "heading": "眉眼一刀定神采",
      "text": "皮影生角讲究眉清目秀，镂刻时眉眼一刀定神采，刻偏了人物就没精神。素材库的小生是文生造型，巾帽折扇，在《断桥》中饰许仙，常用拱手行礼。"
    },
    {
      "heading": "站位也能讲故事",
      "text": "编故事时把小生放在舞台右侧、与旦角相对而立，借伞、道谢、重逢认错的人物关系一眼就能读清。这正是本站示例采用的站位安排，简单但有效。"
    }
  ],
  "cul-jing": [
    {
      "heading": "隔幕可辨的花脸",
      "text": "净角俗称花脸，面部以大块色彩与纹样勾勒，灯光一打隔幕可辨。再配髯口、靠旗与宽厚身形，出场气势先声夺人，不用开口就知道分量不轻。"
    },
    {
      "heading": "颜色先报性格",
      "text": "传统上红脸多表忠厚义气，黑脸多表直爽勇猛，白脸常画心机深沉之人。观众先看颜色，心里就有了底，再看他如何行事，悬念落在过程上。"
    },
    {
      "heading": "镂刻功夫的集中展示",
      "text": "净角脸谱的对称纹样全靠手上准头，敷彩时色块互不串染。他的动作大开大合，亮相定格与打斗最见气势，素材库的花脸适合历史演义与武打场面。"
    }
  ],
  "cul-chou": [
    {
      "heading": "鼻梁一点白",
      "text": "丑角又叫小花脸，标志是鼻梁附近点一小块白。与素脸的生旦、大花脸的净放在一起，一眼就能分开，这是老艺人留给观众的快速识别记号。"
    },
    {
      "heading": "他是节奏的调节者",
      "text": "丑角多是书童、店家、船夫一类机灵热心的人物，动作夸张跳脱。靠俏皮话与小动作把戏带热，观众的笑声多半由他引出，他是剧中节奏的调节者。"
    },
    {
      "heading": "配角的用法",
      "text": "本站《断桥》中的船夫正是丑角，同舟打趣一段全靠他活跃气氛。编故事时把丑角放在两位主角之间做转场与打趣，注意力会被他自然带回主线。"
    }
  ],
  "cul-craft": [
    {
      "heading": "影人怎样组装",
      "text": "影人都是侧影，分头、身、四肢等部分，关节以线连缀。演出时把头插上身段，颈部与两手共装三根操纵杆，艺人凭手腕功夫让影人行走、翻袖、舞刀。"
    },
    {
      "heading": "影窗与灯光",
      "text": "影窗俗称亮子，以白纸作幕。灯光位置决定影子的大小与清晰度：灯近影大而虚，灯远影小而实，老艺人靠挪灯就能做出人物走近走远的效果。"
    },
    {
      "heading": "同一影人不同性格",
      "text": "操纵是皮影的表演环节，同一件影人在不同艺人手里能演出完全不同的性格。本站的关节拖动与预设动作，模拟的正是三根操纵杆的配合方式。"
    }
  ],
  "cul-carving": [
    {
      "heading": "八道工序的顺序",
      "text": "一件影人要经选皮、制皮、画稿、过稿、镂刻、敷彩、发汗熨平、缀结合成八道工序。选皮讲究无疤无洞，制皮把牛皮浸泡刮薄至半透明，顺序不可打乱。"
    },
    {
      "heading": "镂刻怎样下刀",
      "text": "画稿先在纸上定形，过稿把纹样拓到皮上，镂刻时以十余把刀具推皮走刀。阳刻留线、阴刻留面，纹样虚实相生，手工雕刻三千余刀才成一件。"
    },
    {
      "heading": "为什么说镂刻是灵魂",
      "text": "灯光下镂空处透亮、实处成影，衣纹与脸谱的精细全在这一刀一刀里。华县皮影更讲究二十四道工序，看懂镂刻，就抓住了皮影区别于剪纸的关键。"
    }
  ],
  "cul-color": [
    {
      "heading": "透明色才透光",
      "text": "雕刻好的影人推平打光后上色，多用透明颜料以牛皮胶调制，平涂与烘染并用。颜色互不串染，透光时才鲜亮，不透明的颜料会把影子堵成黑块。"
    },
    {
      "heading": "色不压影的规矩",
      "text": "传统用色以红、绿、黄、黑为主，讲究色不压影：颜色是给影子添彩的，不能盖住镂刻的线条。敷彩后还要发汗熨平，防止皮面卷曲变形。"
    },
    {
      "heading": "缀结决定好不好演",
      "text": "最后把头、身、四肢以线缀结，颈与双腕装操纵签，缀点差半分动作就会发滞。敷彩决定好看，缀结决定好演，老艺人选影人先看这两样。"
    }
  ],
  "cul-baishe": [
    {
      "heading": "故事讲什么",
      "text": "白蛇化作白娘子与许仙相恋，经历借伞定情、端午现形、水漫金山、断桥重逢等波折。它是多地皮影的保留剧目，唐山皮影的代表剧目中就有它。"
    },
    {
      "heading": "为什么选断桥一折",
      "text": "断桥一折里两人雨幕重逢，相遇、定情、重逢的段落结构清晰，情感转折集中。没有打斗场面，全靠对白与身段传情，最适合改成一幕短剧。"
    },
    {
      "heading": "本站的示例",
      "text": "本站已编成完整一幕《白蛇传·断桥》，共9个片段、约3分钟，对白为小组原创改写。可以直接观看示例演出，或照着完整模板自己改编一幕。"
    }
  ],
  "cul-xiyou": [
    {
      "heading": "西游题材常演什么",
      "text": "取材《西游记》的《三打白骨精》《火焰山》《盘丝洞》，是唐山皮影可考传统剧目中的常演之作。神怪故事热闹好看，也能讲清善恶，最受小观众欢迎。"
    },
    {
      "heading": "难在哪里",
      "text": "神怪题材里影人要腾云、打斗、变形，白骨精三次变化、孙悟空金箍棒翻飞，全靠艺人双手十指配合与锣鼓烘托，关节缀结与操纵杆最见功力。演砸了观众立刻看得出，演好了满堂喝彩。"
    },
    {
      "heading": "幕布虽小想象很大",
      "text": "这类剧目说明皮影的舞台想象力：幕布虽小，腾云驾雾、千军万马都演得出。想练打斗动作，可在素材库动作页签预览打斗卡片，再带进自己的剧本。"
    }
  ],
  "cul-yangjia": [
    {
      "heading": "影卷与连台本戏",
      "text": "皮影剧本俗称影卷，有连演数十晚的连台本戏，也有单出小戏。《杨家将》《五锋会》《二度梅》是唐山皮影代表剧目，多取历史故事与民间传说。"
    },
    {
      "heading": "为什么能连演数十晚",
      "text": "连台本戏讲究人物谱系与情节钩子，每晚结尾留悬念，观众第二天还来。歌颂忠勇、惩恶扬善的题材，是乡间庙会与农闲演出的重头戏。"
    },
    {
      "heading": "初学者先学一幕",
      "text": "相比之下，本站《断桥》是单出一幕：定场、相遇、定情、风波、重逢、收束，九个片段走完一个情感弧。先按这个弧线排片段，再填对白，不容易写散。"
    }
  ],
  "cul-film": [
    {
      "heading": "像电影的地方",
      "text": "皮影的成像靠三样东西：光源、影人和幕布。观众坐在暗处，看活动的影子在幕上讲故事，这套“光加影加幕”的方式，与后来电影的放映十分相近。"
    },
    {
      "heading": "电影史家怎么说",
      "text": "法国电影史家乔治·萨杜尔在《电影通史》中，把中国皮影戏称作“电影的先驱”。也有学者称它是有声电影的来源，因为它早就是有画面又有唱念的活动影画。"
    },
    {
      "heading": "该怎么理解这句话",
      "text": "说皮影是先驱，不等于说电影由它直接发明。更准确的理解是：在摄影术出现之前，中国人已经用光影叙事演了上千年，电影接续的是同一种想象。"
    }
  ],
  "cul-overseas": [
    {
      "heading": "陆路怎样传出去",
      "text": "中国皮影外传主要在元代和清代。相传元代影戏是蒙古军队的重要娱乐，随军西征沿西北陆路传播，传到了波斯、阿拉伯、土耳其等地。"
    },
    {
      "heading": "海路又传到哪里",
      "text": "东南方向走的是海路：从泉州、漳州出发，沿海上丝绸之路，皮影传到东南亚、埃及等地。各地在吸收制作与演出形式后，又发展出自己的影戏。"
    },
    {
      "heading": "海外留下了什么",
      "text": "清代西方探险家和传教士搜集影偶、唱本带回本国，在博物馆陈列甚至公演。如今大英博物馆、美国大都会博物馆都藏有中国皮影，成为文化交流的见证。"
    }
  ],
  "cul-laosheng": [
    {
      "heading": "老生看胡子",
      "text": "老生多是长辈或老将军，下巴挂一把长髯，帽子颜色稳重，动作也沉稳。看到长胡子配稳重头帽，基本就是老生，故事里常是拿主意、讲道理的人。"
    },
    {
      "heading": "武生看盔甲兵器",
      "text": "武生是会武艺的青壮年，戴将军盔、插两根长翎，穿铠甲、背靠旗，手里是枪剑棍棒。幕布上翻个身、亮个相最帅的就是他，手臂也做得更灵活。"
    },
    {
      "heading": "认生角的诀窍",
      "text": "生角脸都干净，不用靠脸分辨。看胡子定年纪，看头帽定文武，看手里拿扇子还是兵器定身份，三样合起来，老生、武生、文生就分得清清楚楚。"
    }
  ],
  "cul-facepaint": [
    {
      "heading": "头茬是什么",
      "text": "影人的头面叫头茬，多采用侧面五分脸、通天鼻梁，除眉眼口外大面积镂空。头茬色彩分红、绿、黄、白、黑五种，以勾勒烘染表现不同性格。"
    },
    {
      "heading": "五种颜色各表什么",
      "text": "关羽红脸、卧蚕眉、丹凤眼，表英武忠义；包拯黑脸表铁面无私；白脸多是奸臣凶人；绿脸勇猛善战，如程咬金；黄脸多见于神怪，如二郎神杨戬。颜色先报性格，观众心里先有了底。"
    },
    {
      "heading": "一个有趣的规矩",
      "text": "影人头茬向来不用蓝色，需要蓝脸的人物一律以绿色代替。这类规矩是艺人代代相传的经验，看懂颜色，人物还没开口，性格已经报了大半。"
    }
  ],
  "cul-hide": [
    {
      "heading": "各地用什么皮",
      "text": "皮料就地取材，牛皮、羊皮、驴皮、猪皮都有，其中牛皮应用最广。陇东皮影爱用年轻、毛色黑的公牛皮，厚薄适中、质坚柔韧，青中透亮，最适合雕刻。"
    },
    {
      "heading": "净皮怎样炮制",
      "text": "净皮先把选好的牛皮放在凉水里浸泡两三天，再用刀反复刮制：刮毛、刮肉渣、逐渐刮薄，每刮一次浸泡一次。刮好后撑在木架上阴干，净亮透明即可用。"
    },
    {
      "heading": "灰皮有什么不同",
      "text": "灰皮也叫软刮，浸泡时加入石灰等药剂配方，反复浸泡刮制。这样制出的皮料近似玻璃，更宜雕刻。两种方法目标相同：厚薄均匀、透亮、不易变形。"
    }
  ],
  "cul-rods": [
    {
      "heading": "三根杆怎样分工",
      "text": "影人一般由三根操纵杆控制，唐山艺人称箭杆：颈部一根定身形与朝向，双手各一根管动作。行走、拱手、舞刀、翻袖，都靠三根杆的配合完成。"
    },
    {
      "heading": "高手能加到五根",
      "text": "唐山传承人操纵孙悟空时能同时用五根箭杆：右手三根管双手与颈，左手两根管双脚。翻跟头、打旋子、奔跑、屈膝搭凉棚，脚下动作也活灵活现。"
    },
    {
      "heading": "功夫练在哪里",
      "text": "基本功先练手指夹杆的稳定与耐久，再练捏、捻、转、提、压的灵活性。双手还要能同时操纵两个影人做不同动作，打斗场面才演得起来。"
    }
  ],
  "cul-sanguo": [
    {
      "heading": "三国为什么常演",
      "text": "《三国演义》人物多、冲突强，桃园结义、草船借箭、古城会都是现成的戏剧场面。成都皮影有《草船借箭》组合场景，展览也常以《古城会》呈现张力。"
    },
    {
      "heading": "关羽怎样一眼认出",
      "text": "关羽红脸、卧蚕眉、丹凤眼，配长髯与青龙偃月刀，隔着幕布一眼可认。红脸表忠义，造型与性格完全对应，是脸谱色彩最经典的例子之一。"
    },
    {
      "heading": "看点在人物谱系",
      "text": "三国戏的看点不只在打斗，还在人物关系：谁忠谁奸、谁智谁勇，造型先报一半。编一幕三国戏时，先排人物站位与关系，情节自然就立住了。"
    }
  ],
  "cul-wusong": [
    {
      "heading": "故事讲什么",
      "text": "武松到阳谷县寻找胞兄，路过景阳冈，徒手打死了伤害过往客人的吊睛白额大虎，为民除害。故事出自《水浒传》，情节集中，一幕就能讲完。"
    },
    {
      "heading": "云梦皮影怎样演",
      "text": "云梦皮影的《武松打虎》由一人表演，唱腔是原汁原味的打锣腔。人虎对决时演员手舞足蹈，还蹬脚加入击乐效果，把搏斗的紧张感推满。"
    },
    {
      "heading": "看点在人虎对决",
      "text": "这出戏没有复杂人物关系，全靠动作与节奏：老虎扑、武松闪、拳起虎落。操纵杆的快慢与锣鼓点对齐，观众的心就跟着一起提起来、放不下。"
    }
  ],
  "cul-liangzhu": [
    {
      "heading": "故事讲什么",
      "text": "祝英台女扮男装到书院读书，与梁山伯同窗相爱，却被迫嫁给马文才。山伯闻讯病逝，英台在出嫁途中到坟前祭拜，二人最终化蝶翩翩而去。"
    },
    {
      "heading": "皮影怎样演爱情",
      "text": "梁祝没有打斗，靠同窗、相送、楼台会等段落推进情感，十八相送是最见功力的部分。影人的靠近与停顿，就是两个人说不出口的心里话。"
    },
    {
      "heading": "跨文化的演法",
      "text": "它是多地皮影的经典剧目，孝义皮影曾在美国圣荷西演出此剧，选用歌剧《罗密欧与朱丽叶》的音乐伴奏、华尔兹收尾。故事换了音乐，依然讲得通。"
    }
  ]
};
  culture.forEach(function (c) {
    if (cultureSections[c.id]) c.sections = cultureSections[c.id];
    var e2 = culture.find(function(x){return x.id===c.id;});
  });
  var cultureMeta2 = {"cul-film": {"section": "origin", "order": 6}, "cul-overseas": {"section": "heritage", "order": 7}, "cul-laosheng": {"section": "sheng", "order": 5}, "cul-facepaint": {"section": "jing", "order": 6}, "cul-hide": {"section": "prepare", "order": 1}, "cul-rods": {"section": "join", "order": 5}, "cul-sanguo": {"section": "history-play", "order": 4}, "cul-wusong": {"section": "history-play", "order": 5}, "cul-liangzhu": {"section": "myth", "order": 6}};
  culture.forEach(function (c) {
    var m = cultureMeta2[c.id];
    if (m) { c.section = m.section; c.order = m.order;
      c.bodyLong = (c.sections||[]).map(function(s){return s.text;}).join(""); }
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
    "role-chuanfu": "voice-yunjian",
    "role-sunwukong": "voice-yunxi", "role-tangseng": "voice-yunyang",
    "role-guanyu": "voice-yunjian", "role-zhugeliang": "voice-yunxi"
  };
  var speakerAliases = {
    "旁白": "narrator", "白娘子": "role-qingyi", "青衣": "role-qingyi",
    "小青": "role-huadan", "花旦": "role-huadan",
    "许仙": "role-xiaosheng", "小生": "role-xiaosheng",
    "花脸": "role-hualian", "船夫": "role-chuanfu", "丑角": "role-chuanfu",
    "孙悟空": "role-sunwukong", "唐僧": "role-tangseng",
    "关羽": "role-guanyu", "诸葛亮": "role-zhugeliang"
  };
  var speakerNames = {
    narrator: "旁白", "role-qingyi": "白娘子", "role-huadan": "小青",
    "role-xiaosheng": "许仙", "role-hualian": "花脸", "role-chuanfu": "船夫",
    "role-sunwukong": "孙悟空", "role-tangseng": "唐僧",
    "role-guanyu": "关羽", "role-zhugeliang": "诸葛亮"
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
