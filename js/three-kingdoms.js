(function () {
  "use strict";
  const sourceUrl = "https://i.ebayimg.com/images/g/KCwAAOSwVC5kR1Mg/s-l1600.jpg";
  // 同一张三国皮影合照，按服饰及脸谱分配角色。
  for (const id of ["liubei","guanyu","zhangfei"]) {
    YX_IMAGES["cut-role-"+id] = "assets/oath-"+id+".png";
  }
  Object.assign(YXData.assetById("role-guanyu"), {
    sourceUrl, desc:"关羽，字云长。红脸绿甲，背插靠旗，与刘备、张飞结义。"
  });
  function register(id, name, warrior, voice, alias) {
    const role = "role-" + id;
    YXData.assets.push({id:role,type:"role",role:warrior?"jing":"sheng",
      name:(warrior?"净角":"生角")+" · "+name,tags:["三国演义","传统","山林","庭院",alias],
      compatibleWith:["scene-shanlin","scene-huating","role-guanyu","role-zhugeliang",warrior?"role-liubei":"role-zhangfei"],
      sourceUrl, source:"三国皮影合照裁剪（商用前需核实授权）",desc:warrior?"张飞，字翼德。环眼黑脸，披甲出阵，性情直爽。":"刘备，字玄德。金冠黄袍，举止沉稳，与关羽、张飞结义。"});
    YXData.speakerAliases[name]=YXData.speakerAliases[alias]=role;
    YXData.speakerNames[role]=name;
    YXData.defaultRoleVoices[role]=voice;
    ["scene-shanlin","scene-huating"].forEach(id=>YXData.assetById(id).compatibleWith.push(role));
  }
  register("liubei","刘备",false,"voice-yunyang","玄德");
  register("zhangfei","张飞",true,"voice-yunjian","翼德");
})();
