# 道教三十六天 · 3D 交互网页

纯静态单文件网页，Three.js 已内联打包，无需服务器、无需联网。直接打开 `index.html` 即可运行。

在线访问：<https://1010n111.github.io/daojiao-3d/>（GitHub Pages 自定义域名为 <https://119291.xyz/daojiao-3d/>）

## 交互
- 左键拖拽旋转；右键 / 双指拖动平移；滚轮 / 双指缩放
- 点击左侧层级、场景标签或 3D 建筑：聚焦该层并显示说明
- 悬停任意宫殿建筑：显示宫殿名称（如“凌霄宝殿”“雷部”“月老殿”等）
- 右下角 ↑ / ↓ 上下移动视角，＋ / － 缩放
- 「总览」回到五层全景；「自动旋转」开关自动旋转
- 键盘 `1`–`5` 切换层级，方向键上下移动，`+` / `-` 缩放，`Esc` 回到总览

## 内容
- 五层结构：大罗天/三清圣境、四梵天、三界二十八天、凌霄天庭、诸天外围与三界属地
- 三清、四梵、二十八天共 35 座宫阙；天庭 42 座宫殿、府衙与景观；下界四区
- 背景：极光星云、多层云海、飘落花瓣、仙光粒子、亮星、盘旋仙鹤

## 修改
源码在 `src/main.js` 与 `src/template.html`，每次修改后：

```bash
npm install
npm run build
```

构建产物为 `index.html`（单文件，可直接部署到任意静态站点）。

## 部署
- 源码仓库：<https://github.com/1010n111/daojiao-3d>
- 线上地址：<https://1010n111.github.io/daojiao-3d/>（跳转到 <https://119291.xyz/daojiao-3d/>）
- 页面文件：GitHub Pages 仓库 `1010n111/1010n111.github.io` 的 `daojiao-3d/index.html`
- Hexo 源仓库 `1010n111/blog` 已配置 `deploy.extend_dirs: [daojiao-3d]`，并在仓库根目录保存了同一份 `daojiao-3d/index.html`；博客重建（`hexo deploy`）时页面会随 `extend_dirs` 一起发布，不会被清掉
- 更新页面后：`npm run build`，把生成的 `index.html` 同步到 `blog` 仓库根的 `daojiao-3d/index.html`，再触发 Hexo 重建即可
