# 影戏工坊 · 展示网站骨架

系统创新设计课程（第六组）皮影戏非遗展演系统的软件实体展示。
静态多页、无构建工具、无外部 CDN 依赖，离线可演示。
四个功能页对应方案 A′ 四步闭环：皮影介绍（看文化）→ 创作素材库（选素材）
→ 剧本编排（编故事）→ 作品预览（演皮影），登录页与主页为外壳。

## 本地运行

推荐用本地服务器打开（保证六页共享 localStorage，自动保存/已选素材才互通）：

- VS Code：安装 Live Server 插件，右键 `index.html` → Open with Live Server
- 或命令行在本目录执行：`python -m http.server 8000`，浏览器打开
  `http://localhost:8000`

注意：直接双击用 `file://` 打开时，部分浏览器下各页 localStorage
不共享，跨页数据（已选素材、草稿）可能传不过去，演示前请用上面任一方式。

## 目录结构

```
yingxi-web/
├─ index.html / home.html / culture.html / library.html / editor.html / preview.html
├─ css/
│  ├─ base.css        ★共享契约：风格变量、导航、四步进度、按钮、磨砂面板、舞台
│  └─ login/home/culture/library/editor/preview.css   各页专属样式
├─ js/
│  ├─ data.js         ★共享契约：素材/文化条目/模板/示例作品数据
│  ├─ store.js        ★共享契约：localStorage 封装（yx_user/yx_draft/yx_works/yx_selectedAssets）
│  ├─ puppets.js      ★共享：皮影 SVG 剪影与舞台渲染
│  └─ login/home/culture/library/editor/preview.js     各页逻辑
├─ assets/            素材图片/音效放这里，规则见 assets/README.md
└─ docs/
   ├─ 接口约定.md      数据结构、页面交接、store.js 函数清单（动手前必读）
   └─ 分工与Git协作.md 分工表、分支与提交规范、合并前自检清单
```

带 ★ 的是共享契约文件：改动前先与全组沟通，并同步更新 `docs/接口约定.md`
的版本号。每页 HTML 顶部注释写了负责人（待填）、可改文件与 TODO 清单。

## 示例流程（骨架已可跑通）

登录页游客进入 → 主页 → 介绍页点「用青衣这个角色创作」→ 素材库加入素材
→ 编排页模板载入、改对白（自动保存）→ 预览页播放 → 完成并保存作品
→ 回主页「我的作品」可见。

## 范围

第一版：六页贯通、四步闭环、双入口编排、场景推荐、自动保存恢复、
统一舞台播放、游客入口。链接分享/班级作品墙/AI 配乐为二期占位；
AI 生成剧本、多人协作、视频导出、骨骼动画明确不做。
