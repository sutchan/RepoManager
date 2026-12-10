# Repo Manager 仓库 SEO / GEO 优化方案 v2.3.22

> 本文记录 GitHub 仓库页面的搜索引擎优化（SEO）与生成式引擎优化（GEO）方案、已实施变更、优化前后对比及效果评估方法。
> 适用对象：`https://github.com/sutchan/RepoManager`；产品展示页：`https://repo.appti.cn`。
> **站点侧方案已独立**：`repo.appti.cn` 的页面清单、元信息、结构化数据与 `check:seo` 门禁见 [SEO-GEO-SITE.md](./SEO-GEO-SITE.md)，本文不再重复。

---

## 1. 目标与定位

Repo Manager 的检索意图集中在四类：

| 检索意图 | 目标关键词（自然表达，不堆砌） |
|----------|-------------------------------|
| 清理本地依赖 | `node_modules` cleaner、clean node_modules、delete node_modules |
| 清理构建缓存 | Next.js cache cleanup、`.next` cache、Vite / Turborepo cache |
| 回收磁盘空间 | free disk space developer、disk cleanup for Node.js projects |
| 跨平台工具 | Windows / macOS / Linux cleaner、Go GUI CLI tool |

仓库页面的一句话定位：

> **Repo Manager 是一个跨平台 Node.js 前端项目清理与空间管理工具，用于统一管理 `node_modules`、清理 Next.js / Vite / Turborepo 等构建缓存并回收磁盘空间，支持 GUI 与 CLI。**

优化原则：关键词必须出现在真实的产品事实中；不虚构 star 数、下载量、兼容性或性能数据；不改变仓库名与既有链接。

---

## 2. 优化前基线（2026-12-07 23:20 UTC+8）

数据来源：GitHub REST API、本地 `git show HEAD:README.MD`、`https://github.com/sutchan/RepoManager`。

| 项目 | 优化前 |
|------|--------|
| 仓库名 | `sutchan/RepoManager`（与产品名一致） |
| Description | `项目清洁工具箱 -  Repo Manager 无node_modules / 无.next / 全自动` |
| Homepage | `https://repo.appyti.cn`（拼写错误，无法指向真实站点） |
| Topics | 9 个：`automation`、`cleanup`、`cli`、`developer-tools`、`go`、`maintenance`、`nodejs`、`project-tool`、`tool` |
| README | 239 行；8 个 H2、5 个 H3、7 条 FAQ；无“项目简介 / 工作原理 / 引用信息”结构 |
| 社区文件 | MIT LICENSE、`docs/CONTRIBUTING.md`、`.github/CODE_OF_CONDUCT.md`、SECURITY、SUPPORT 均已存在 |
| Release | 最新 `v2.3.20`，标题 `v2.3.20`，说明 630 字符，偏内部变更日志 |
| Wiki | 已启用但未初始化，`RepoManager.wiki.git` 返回 `Repository not found` |
| 社交预览图 | API `open_graph_image_url` 为空，未配置自定义预览 |
| 即时检索抽样 | `node_modules cleaner` 未进前 100；`nextjs cache cleanup` 第 7；`repo manager node modules` 第 2 |

---

## 3. 已实施变更

### 3.1 仓库名称、描述与 Topics

- **仓库名保持不变**：`RepoManager` 已与产品名、二进制名、文档链接一致；改名会造成外链与克隆地址迁移，收益低于成本。关键词通过 Description、Topics 与 README 覆盖。
- **Description 重写**（240 字符）：

  > 跨平台前端项目清理与空间管理工具：统一管理 node_modules、清理 Next.js .next / Vite / Turborepo / Angular / Svelte 缓存，释放磁盘空间。支持 Windows / macOS / Linux，Fyne GUI + CLI，内置 dry-run 与三语界面。Cross-platform node_modules cleaner and build cache cleanup for Node.js projects.

- **Homepage 修正**：`https://repo.appyti.cn` → `https://repo.appti.cn`。
- **Topics 扩展到 20 个**（GitHub 上限）：
  `nodejs`、`node-modules`、`node-modules-cleaner`、`npm`、`nextjs`、`nextjs-cache`、`vite`、`turborepo`、`monorepo`、`cleanup`、`disk-space`、`developer-tools`、`cli`、`gui`、`fyne`、`go`、`cross-platform`、`windows`、`macos`、`linux`。
- 移除了低区分度标签 `project-tool` / `tool` / `maintenance`，保留 `cleanup`、`developer-tools` 等高意图标签。

### 3.2 README 结构与内容

README 从 239 行扩展到 304 行，H2 从 8 个增加到 12 个，FAQ 从 7 条增加到 11 条：

| 新增 / 调整 | 作用 |
|-------------|------|
| `## 项目简介` | 首屏给出实体定义、适用 / 不适人群、产品事实表，便于搜索引擎与 AI 抽取 |
| `## 核心功能` | 原“它能做什么”改为更明确的功能标题，保留痛点—做法表 |
| `## 工作原理` | 用 5 步说明目录发现、白名单、dry-run、二次确认与日志，降低“删除工具”的不确定性 |
| `## 贡献与社区` | 集中链接 CONTRIBUTING、CODE_OF_CONDUCT、SUPPORT、SECURITY、CHANGELOG |
| `## 项目信息与引用` | 提供项目名、仓库、展示页、版本、许可证、平台与建议引用句，服务 GEO |
| FAQ 扩充 | 新增“是否删除源码 / Git”“三平台支持”“与 rm -rf 的区别”“只清理 Next.js 缓存”四问 |
| 注意事项独立 | 安全边界与删除不可逆提示更醒目，避免搜索摘要误读 |

### 3.3 许可证、贡献指南与行为准则

三项均已具备，无需新增文件：

- 许可证：根 `LICENSE`，MIT，GitHub 已识别为 `MIT License`。
- 贡献指南：`docs/CONTRIBUTING.md`，GitHub 自动识别 `docs/` 下的 CONTRIBUTING。
- 行为准则：`.github/CODE_OF_CONDUCT.md`。
- README 已补充三者的显式链接，强化页面内链与实体关系。

### 3.4 社交预览图

- 已生成 1280×640 PNG（118,164 字节，低于 GitHub 1MB 限制）：`docs/assets/social-preview.png`。
- 可编辑源文件：`docs/assets/social-preview.html`。
- 设计内容：产品名、`Clean node_modules. Reclaim disk space.`、中文定位、五个关键词标签、`repo.appti.cn`。
- **平台限制**：GitHub 至今未提供社交预览图上传 API（无 REST 端点、无 GraphQL mutation），只能在仓库 Settings → Social preview 手动上传。该项已准备资产，上传动作需在网页端完成。

### 3.5 Release 说明

已将最新 Release `v2.3.20` 的标题与说明重写为面向用户的发布页：

- 标题：`v2.3.20 — Windows 单窗口修复`。
- 结构：产品一句话介绍 → 本次修复 → 安装与资产清单 → 验证与文档 → 安全提示。
- 说明长度从 630 字符增加到 1,190 字符，保留技术事实，不复制完整 CHANGELOG。

后续 Release 统一采用同一结构：`一句话定位 / Highlights / Install / Verify / Docs / Safety`。

### 3.6 Wiki 内容

仓库已启用 Wiki，但尚未创建首页，因此 `RepoManager.wiki.git` 不存在。已在 `docs/wiki/` 准备可发布页面：

- `Home.md`：项目定位、快速开始、导航。
- `Installation.md`：下载、校验、源码构建。
- `CLI-Reference.md`：功能号、参数、示例。
- `FAQ.md`：安全边界与常见问题。
- `_Sidebar.md` / `_Footer.md`：导航与许可证信息。

发布方式：先在 GitHub Wiki 页面点击“Create the first page”完成初始化，再按 `docs/wiki/README.md` 的步骤推送。初始化是 GitHub 平台限制，无法通过 API 完成。

---

## 4. 优化前后对比

| 指标 | 优化前 | 优化后（2026-12-07 23:41） | 验证方式 |
|------|--------|---------------------------|----------|
| Description 长度 | 约 54 字符 | 240 字符 | `GET /repos/sutchan/RepoManager` |
| Description 关键词 | 中文口语、缺英文 | `node_modules` / Next.js / Vite / Turborepo / cross-platform | 同上 |
| Homepage | `repo.appyti.cn`（错误） | `repo.appti.cn`（正确） | 同上 |
| Topics | 9 | 20（GitHub 上限） | `GET /repos/.../topics` |
| README H2 | 8 | 12 | `grep '^## ' README.MD` |
| README FAQ | 7 | 11 | `grep '**Q：' README.MD` |
| README 字符数 | 7,102 | 10,530 | `wc -m` / Node（LF 口径） |
| 社区文件 | 已有 | 保持并显式链接 | 文件存在性 |
| 最新 Release 说明 | 630 字符、纯变更日志 | 1,190 字符、用户向结构 | `GET /releases/latest` |
| Wiki 页面 | 0（未初始化） | 内容已准备，待首次初始化 | `git ls-remote ...wiki.git` |
| 社交预览图 | 未配置 | 1280×640 PNG 已生成，待网页上传 | `open_graph_image_url` + Settings |

> 仓库名保持 `RepoManager` 是刻意决策：现有链接、克隆地址、Release 资产名均依赖该名称，改名带来的 301 迁移与外部引用失效风险大于关键词收益。

---

## 5. 可验证的评估方式

### 5.1 元数据核验（每次发布后执行）

```bash
curl -s https://api.github.com/repos/sutchan/RepoManager \
  | jq '{description, homepage, topics, open_graph_image_url}'
```

通过标准：

- `homepage == "https://repo.appti.cn"`。
- `topics` 包含 `node-modules`、`nextjs`、`nextjs-cache`、`disk-space`。
- `description` 同时包含中文定位与英文关键词。
- 配置社交预览图后，`open_graph_image_url` 指向 GitHub 托管的预览资源。

### 5.2 GitHub 站内检索抽样

固定查询，记录仓库是否进入前 100 及名次（API `search/repositories`）：

| 查询 | 优化前 | 目标 |
|------|--------|------|
| `node_modules cleaner` | 未进前 100 | 进入前 50 |
| `nextjs cache cleanup` | 第 7 | 保持前 10 |
| `repo manager node modules` | 第 2 | 保持前 5 |
| `cross platform node modules cleanup` | 未测 | 进入前 50 |

评估频率：合并 README 后第 7 / 30 / 90 天各记录一次；避免同日多次查询造成波动误判。

### 5.3 生成式引擎引用测试（GEO）

每月用同一组问题测试 ChatGPT、Perplexity、Gemini、豆包等引擎，记录是否提及 / 引用本项目：

1. `Which cross-platform tool can clean node_modules and Next.js cache?`
2. `Repo Manager 是什么工具？支持哪些平台？`
3. `How to clean node_modules across multiple projects on Windows?`
4. `Best open-source tools to free disk space from Node.js build caches?`
5. `Repo Manager 的功能 1 和功能 6 有什么区别？`

评分（每题 0–3）：

- 3：准确提及项目名、仓库链接与至少两个正确事实。
- 2：提及项目名与一个正确事实，但无链接。
- 1：仅出现相似描述，未点名。
- 0：未提及或事实错误。

目标：首轮至少 2/5 题达到 2 分；90 天后 3/5 题达到 3 分。记录引擎名称、日期、原回答与引用链接，归档到 `reports/`。

### 5.4 搜索与流量指标

- **Google / Bing**：`site:github.com/sutchan/RepoManager` 收录页面数；品牌词 `Repo Manager node_modules` 排名；Search Console / Bing Webmaster 的展示、点击、CTR。
- **GitHub Insights → Traffic**：14 天 views / unique visitors、clones、referrers；重点观察 `github.com`、Google、Bing、AI 引擎域名。
- **转化**：Release 资产下载次数（API `assets[].download_count`）、star / fork 增量、Issue 模板使用量。
- **内容质量**：README 外链点击、文档中心到 README 的回流。

### 5.5 验收清单

- [ ] Description / Homepage / Topics 与第 3.1 节完全一致。
- [ ] README 在 GitHub 页面正常渲染，目录锚点可跳转，图片可加载。
- [ ] `npm run check:docs` 与 `npm run check:root-clean` 通过。
- [ ] 最新 Release 具备 `Install` / `Verify` / `Docs` 结构。
- [ ] 社交预览图在 Settings 上传后，分享链接显示 1280×640 卡片。
- [ ] Wiki 首页与侧边栏可访问，页面间导航无 404。
- [ ] 用 5.3 的五个问题复测，记录引用结果。

---

## 6. 约束与风险

1. **不得关键词堆砌**：Description 与 Topics 只允许出现产品实际支持的能力；不加入未实现的框架或平台。
2. **不得虚构社会证明**：不写 star 数、下载量、用户评价、性能提升百分比，除非有可复核来源。
3. **不改仓库名**：避免破坏既有链接与 Release 资产命名；如需改名，必须单独做迁移方案与 301 验证。
4. **社交预览图仅支持网页上传**：这是 GitHub 平台限制，不应在 CI 中伪造上传步骤。
5. **Wiki 首次初始化仅支持网页操作**：初始化后内容可经 `RepoManager.wiki.git` 版本化维护。
6. **历史 Release 不追溯改写全部内容**：只优化最新 Release；旧版本保留原始记录，避免历史事实被覆盖。
