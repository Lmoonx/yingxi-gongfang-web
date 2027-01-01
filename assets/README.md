# assets 素材目录

真实素材图片/音效放这里，页面通过相对路径引用（如 `assets/role-qingyi.png`）。

## 命名规则

与 js/data.js 里的素材 id 对应：`<素材id>.<扩展名>`，
例：`role-qingyi.png`、`scene-duanqiao.jpg`、`snd-rain.mp3`。
文化条目配图用条目 id：`cul-dan.jpg`。

## 来源标注规则（文化可信，汇报口径）

1. 素材从互联网获取后，在 js/data.js 对应条目的 `source` 字段
   写明实际出处（网站/机构名），页面卡片下方会自动显示。
2. AI 生成的图片/内容，source 必须写「AI 生成 · 已标识」。
3. 不要用来源不明的图片充当传统皮影实物图；拿不准就保留剪影占位。
4. 图片先压缩再提交（单张建议 < 500KB），原图不要进 Git 仓库。
