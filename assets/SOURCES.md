# 素材来源清单

抓取日期：2027-01-01。文化条目正文为小组概括改写，非原文复制；
图片为网络公开照片，压缩后存本目录，页面经 js/images.js 的
data URI 引用。正式汇报/公开传播前请再次核对各来源授权。

## 文化条目来源

| 条目 | 来源站 | URL |
|---|---|---|
| 皮影戏的源流 | 中国非物质文化遗产网 | https://www.ihchina.cn/news_1_details/11504.html |
| 列入人类非遗名录 | UNESCO 非物质文化遗产 | https://ich.unesco.org/en/RL/chineseshadowpuppetry-00421 |
| 陕西皮影与华县影戏 | 中国非物质文化遗产网 | https://www.ihchina.cn/news_1_details/26209.html |
| 唐山皮影（滦州影） | 汉程艺术 · 戏曲百科 | https://www.okhttp.com/baike/yishu/xiju_tangshanpiying.shtml |
| 成都中国皮影博物馆 | 成都博物馆 | https://www.cdmuseum.com/xinwen/202011/1471.html |
| 旦角·青衣 / 生角·小生 / 净角·花脸 / 丑角·小花脸 | 西安皮影故事 | https://xianpiying.com/blog/piying-sheng-dan-jing-chou-zenme-ren |
| 影人与影窗 | 中国非物质文化遗产网 | https://www.ihchina.cn/news_1_details/26209.html |
| 八道工序·镂刻三千刀 / 敷彩与缀结 | 陕西省非物质文化遗产（华州区） | http://www.chinaquhua.cn/culture/47/huaxianpiyingzhizuojiyi.html |
| 《白蛇传》 / 《杨家将》 | 汉程艺术 · 戏曲百科 | https://www.okhttp.com/baike/yishu/xiju_tangshanpiying.shtml |
| 《三打白骨精》 | 汉同文艺术 · 戏曲百科 | https://m.hantongwen.com/baike/yishu/xiqu/tangshanpiying.shtml |

## 图片来源（assets/<键>.jpg，页面键同名）

| 键 | 内容 | 来源页 |
|---|---|---|
| img-perf-outdoor / scene-shanlin | 户外夜间皮影演出 | https://dz.pop-photo.com.cn:443/forum.php?mod=viewthread&tid=4546511&extra=&ordertype=2 |
| img-perf-indoor / scene-jieshi | 室内皮影演出与观众 | https://www.yanseyc.cn/ich-tour/spot-11 |
| img-perf-two | 两位艺人幕后操纵影人 | https://www.eonfoundation.cn/newsinfo/6011316.html |
| img-dan-silhouette / scene-duanqiao | 旦角影人剪影与艺人身影 | https://dz.pop-photo.com.cn:443/forum.php?mod=viewthread&tid=4892525 |
| img-dan-figure / role-qingyi | 旦角影人全身 | https://pic1.zhimg.com/v2-a048f69128cb0591c5bc64cf262a0315_480w.jpg |
| img-carving | 艺人镂刻旦角影人特写 | https://www.tcpc.org.cn/22078.html |
| img-carving-dragon | 艺人雕刻皮影（凤凰网图） | https://ishare.ifeng.com/c/s/v002tqr4Sb1OhTccniYVyoha4bqy19pfTn3Ev0S5CxTO0mU__ |
| img-museum-cd | 成都博物馆皮影展厅 | https://www.cdmuseum.com/en/ |
| img-five-figures / role-xiaosheng / role-hualian | 五位行当影人并列（后两键为裁切） | https://www.chinastory.cn/PCywdbk/english/v1/detail/20190723/1012700000042741563855154207406031_1.html |
| img-puppet-pair / role-huadan | 两位彩绘影人（后键为裁切） | https://assets.christen.cn/picture.php?/260/categories/posted-monthly-list-2023 |
| img-tangshan / role-chuanfu | 唐山皮影驴头人 | https://so.redocn.com/ren/c2bfcdb7c8cb.htm |
| img-three-puppets | 三位影人并列 | https://f.sjds.net/a/463916.html |
| img-xiyou-case / scene-huating | 西游题材影人展柜（后键为裁切） | https://www.eugeniusro.com/muzeul-pielii/ |

## 程序生成素材（2027-01-01 初步完善）

| 内容 | 生成方式 | 标识 |
|---|---|---|
| 四场景上色剪影（湖边断桥/中式庭院/山林/古街市） | js/puppets.js 程序化 SVG 绘制 | 页面标注「AI/程序生成」 |
| 五角色关节分层矢量 | js/puppets.js 程序化 SVG，造型参考上表照片 | 小组自制 |
| 九条音效 | js/audio.js WebAudio 程序化合成 | 页面标注「合成音效」 |
| 有声讲解 / 旁白对白配音 | 浏览器 speechSynthesis 合成语音 | 页面标注「合成语音」 |

## 2027-01-01 完善：真实抠图 / AI 场景 / 预生成配音

### 角色真实抠图（assets/role-*.png，透明 PNG）
- 旦角 · 青衣（白娘子）：万图壁纸 (imgs.wantubizhi.com)，https://imgs.wantubizhi.com/img/A1A61BAA66193547F3A6DD7D8EE527E9B35E6AAAFD63AF42EC9030693BEF8E5BE274D47981B6D6842E8C5F5757832B168902A3D2CCBBAB42FB41E0CFE7E6383B3C5991C38A26B0303D485F858D9CBDF8D8E77A82B0EB24E0CC90A2C0C095F4D2（检索未返回来源页，sourcePageUrl 登记图片直链。侧面全身旦角长裙影人，白底；镂刻花纹孔洞已透空。）
- 生角 · 小生（许仙）：微信图片 (mmbiz.qpic.cn)，https://mmbiz.qpic.cn/mmbiz_jpg/tBRJY1YqQuwuOicQ7H7Yh3ZriaUGyRwB2ZjHtwkb11RzmbCibHuXeibLVEJMibv2XhD9sOg7JMlz9CqWY8sjtPg0ngQ/640?wx_fmt=jpeg（检索未返回来源页，sourcePageUrl 登记图片直链。红袍巾帽小生侧面全身，白底；左侧保留极淡原图投影。）
- 旦角 · 花旦（小青）：Objetos Chinos (objetoschinos.es)，https://www.objetoschinos.es/teatro-de-sombras-chino-sombras-chinas-piying-mujer-verde-abanico-dl-17252-1.jpg（检索未返回来源页，sourcePageUrl 登记图片直链。绿衣持团扇花旦侧面全身，白底，契合小青。原图600x800，人物高约740px，轻微放大至800。）
- 净角 · 花脸：半墨 (banmo.com)，https://www.banmo.com/renwu/3429.html（来源页为登记页，图片直链 https://www.banmo.com/upload/default/2019-03-22/6a50efb57a5124bdb481dd1289d65e01.jpg 。彩绘花脸武将全身，须髯盔头齐全；原图底色渐变偏淡紫，已放宽阈值去净。色彩较鲜亮，近似彩绘扫描质感。）
- 丑角 · 船夫：素材素材 (sucaisucai.com)，https://img5.sucaisucai.com/07/82/07682495_1.jpg（检索未返回该图来源页，sourcePageUrl 登记图片直链。丑角市井人物小帽短打、夸张面相，肩扛招牌（字为镜像，源图如此）代船夫；未找到全身船夫白底图，字面船夫图为坐船半身故未用。）

### 场景 AI 生成细致上色剪影（assets/scene-*.jpg）
- 湖边断桥 / 中式庭院 / 山林古道 / 古街市：AI 图像生成，统一提示词风格（上色剪影、透光幕布、16:9、站位留空、无文字），提示词记录见生成清单；已标注 AI 生成。

### 预生成配音（assets/audio/voice/*.mp3，嵌入 js/voice.js）
- 《断桥》9 片段 17 句 + 文化讲解 15 条：edge-tts 微软神经音色生成（非开源，过渡方案，受微软服务条款约束）。旁白与文化讲解同一音色 zh-CN-YunyangNeural，2027-01-01 改原速原调重生成 4 句旁白；白娘子晓晓/小青晓伊/许仙云希/船夫云健各异。
- 开源替代路线见 docs/开源配音方案调研.md（首选 CosyVoice，Apache-2.0，商用前按同一清单重生成）。

## 2027-01-02 完善：经典角色/场景 / 关节拆层 / 文化扩充

### 新增角色真实抠图（assets/role-*.png）
- 孙悟空：来源页 https://www.desertcart.sc/products/564894996-（图片直链 https://m.media-amazon.com/images/I/61QYiNl9yUL.jpg）。真实皮影照片抠图，正式商用前复核授权。
- 唐僧：来源页 https://www.tlhfwl.com/item/BXxJo6kh6t8vJkWDpQCzrVFrte-qVQBpncnggvonOWu7M.html（图片直链 https://img.alicdn.com/i2/2216651734658/O1CN01wcV1ey1kHPqEXlgJ2_!!2216651734658.jpg_500x500.jpg）。真实皮影照片抠图，正式商用前复核授权。
- 关羽：来源页 https://www.objetschinois.com/theatre-d-ombres-chinois-marionnettes-piying-guan-gong-prod-fr-15507（图片直链 https://www.objetschinois.com/theatre-d-ombres-chinois-marionnettes-piying-guan-gong-dl-15507-1.jpg）。真实皮影照片抠图，正式商用前复核授权。
- 诸葛亮：来源页 https://telegra.ph/Shadow-puppetry-handmade-diy-prop-characters-traditional-Chinese-style-handicrafts--Buy-Now-With-Free-Shipping-Just-For-33-05-15（图片直链 https://ae04.alicdn.com/kf/See07dc7826d1461da49eb7e78c051c51u.jpg）。真实皮影照片抠图，正式商用前复核授权。

### 新增场景 AI 生成（assets/scene-*.jpg，标注 AI 生成）
- 花果山水帘洞：AI 图像生成，统一上色剪影风格、站位留空、无文字。提示词：Chinese shadow puppetry stage backdrop, colored silhouette style （上色剪影）, translucent backlit screen glow （透光幕布感）, palett…（全文见生成清单）
- 火焰山：AI 图像生成，统一上色剪影风格、站位留空、无文字。提示词：Chinese shadow puppetry stage backdrop, colored silhouette style （上色剪影）, translucent backlit screen glow （透光幕布感）, palett…（全文见生成清单）
- 梁祝草桥：AI 图像生成，统一上色剪影风格、站位留空、无文字。提示词：Chinese shadow puppetry stage backdrop, colored silhouette style （上色剪影）, translucent backlit screen glow （透光幕布感）, palett…（全文见生成清单）

### 关节图层（assets/joints/<role>/<part>.png，嵌入 js/images.js）
- 青衣/小生/花旦/船夫四角色由整图抠图按多边形拆层（头/躯干/双臂/双腿，青衣长裙无腿层），关节重叠遮盖，拼合与原图一致。

### 新增文化条目来源（正文改写）
- 皮影与早期电影：来源：中国非物质文化遗产网，https://www.ihchina.cn/art/detail/id/9739.html
- 皮影的传播与海外影响：来源：广东省人民政府门户网站（广东省博物馆展览），https://www.gd.gov.cn/zjgd/lyxx/lydt/content/post_4456687.html
- 生角细分 · 老生与武生：来源：西安皮影故事，https://xianpiying.com/blog/piying-sheng-dan-jing-chou-zenme-ren
- 头茬脸谱与色彩：来源：超星MOOC《民艺地图之皮影》，https://mooc1.chaoxing.com/mooc-ans/ztnodedetailcontroller/visitnodedetail?courseId=204601113&knowledgeId=162349438&_from_=&rtag=&nohead=1
- 皮料选择与制皮：来源：陕西省非物质文化遗产网，https://www.sxfycc.com/home/Index/library_detail.html?id=706
- 操纵杆法 · 箭杆功夫：来源：新浪财经（唐山皮影传承人报道），https://finance.sina.com.cn/jjxw/2026-12-27/doc-inkfpstm5353020.shtml
- 经典剧目《三国演义》与关羽：来源：成都博物馆，https://www.cdmuseum.com/xinwen/202410/3778.html
- 经典剧目《武松打虎》：来源：都市快报（中国美术学院民艺博物馆演出），https://www.dskb.cn/articles/2025-05-10/UOAcJHDNPdd
- 经典剧目《梁山伯与祝英台》：来源：腾讯新闻（中国日报看山西），https://news.qq.com/rain/a/20260418A04W2P00
- 新增 9 条讲解音频：edge-tts 云扬音色预生成（合成语音），assets/audio/voice/cul-*.mp3。
