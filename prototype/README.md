# prototype/ 原型目录说明 v2.3.22

本目录是 Repo Manager 的**原型资料目录**，仅保留本说明文件，不含可运行代码，也不存放规范正文。

- **产品展示页现状**：对外展示页是仓库根 [`src/`](../src) 的 Next.js 16 应用，经 Vercel 部署到 `https://repo.appti.cn/`（静态预渲染）；纯展示、不执行清理。版式与语义 id 见 [`docs/DESIGN-SYSTEM.md` §3.2](../docs/DESIGN-SYSTEM.md)。
- **历史静态稿**：[`landing/`](../landing/README.md) 为早期原生 HTML / CSS / JS 落地页，保留作视觉参考与 `check:i18n` 文案样本，不再是线上落点。
- **规范位置**：全部规格与规范文档已归档到 [`docs/`](../docs/README.md)：
  - 产品功能规格 → [`docs/OPENSPEC.md`](../docs/OPENSPEC.md)
  - 开发规范 → [`docs/CONTRIBUTING.md`](../docs/CONTRIBUTING.md)
  - UI 设计规范 → [`docs/DESIGN-SYSTEM.md`](../docs/DESIGN-SYSTEM.md)
  - 设计令牌 → [`docs/tokens.json`](../docs/tokens.json)

后续新增原型稿、设计截图或交互草图可放本目录；**规范文本一律写进 `docs/`，禁止在此重复维护**。
