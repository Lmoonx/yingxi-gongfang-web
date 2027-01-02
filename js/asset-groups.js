/* 素材库与编排抽屉使用同一套分类。 */
window.AssetGroups = {
  roles: {
    sheng: ["生", "生行以男性角色为主，如小生、唐僧、刘备。"],
    dan: ["旦", "旦行以女性角色为主，青衣多端庄，花旦多活泼。"],
    jing: ["净", "净行常用鲜明的脸谱表现性格，如关羽、张飞。"],
    chou: ["丑", "丑行常以诙谐的言语和动作活跃气氛，如船夫。"]
  },
  sceneGroups: {
    "湖桥": ["湖边", "江南"],
    "庭院": ["庭院"],
    "山林": ["山林", "洞府"],
    "街市": ["街市"],
    "荒漠": ["荒漠"]
  },
  label: function (asset) {
    if (asset.type === "role") return this.roles[asset.role]?.[0] || "其他";
    if (asset.type === "scene") return Object.keys(this.sceneGroups).find(
      key => this.sceneGroups[key].some(tag => asset.tags.includes(tag))
    ) || "其他";
    return "音效";
  },
  options: function (type) {
    if (type === "role") return Object.values(this.roles).map(row => row[0]);
    return type === "scene" ? Object.keys(this.sceneGroups) : [];
  }
};
