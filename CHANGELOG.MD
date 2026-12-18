# Changelog

All notable changes to this project will be documented in this file.

---

## [2.3.24] - 2026-12-18

### Added
- **项目接力执行指令 `PROMPT.md`** - 在仓库根新增 `PROMPT.md`，把通用接力指令适配到本项目（Go CLI / 引擎 + Next.js 展示页双栈）：状态来源改用现有的 `docs/tasks.md` 头部记录 / `docs/tasks-done.md` / `CHANGELOG.MD`（项目无 `docs/STATE.md`）；验收命令填入与 `ci.yml` check job 一一对应的完整门禁块；铁律补充版本单一来源、任务单一来源、三语 parity、临时文件目录与根目录白名单等本项目约定

### Changed
- **根目录白名单登记** - `scripts/check-root-clean.mjs` 的 `ALLOWED_FILES` 新增 `PROMPT.md`，使新增根目录文档不触发 `check:root-clean` 红灯
- **版本** - bump `2.3.23 → 2.3.24`（patch：新增工程文档与门禁白名单登记，无产品功能行为变更）；`version:sync` 写回 29 处展示位，`check:version` 复核零漂移

---

## [2.3.23] - 2026-12-16

### Added
- **`check:version` 门禁** - 新增 `scripts/version.mjs`（展示位规则表在 `scripts/version-targets.mjs`）：从唯一权威源 `internal/buildinfo/version.go` 的 `Version` 读取版本，校验 29 处全局展示位（`package.json` / `package-lock.json` 顶层与 `packages[""]`、README 徽章 / 版本表 / 页脚、`docs/tokens.json`、`docs/tasks.md` 当前版本、`docs/INSTALL.md` 版本自检示例、`.github/SECURITY.md` 支持版本、`landing/assets/version.js`、以及 `docs/*.md`、`landing/README.md`、`prototype/README.md`、`.github/*.md` 的标题版本）；任一展示位匹配不到规则时判为「规则失效」并以退出码 1 阻断，避免静默漏检
- **`version:sync` 一键写回** - 同一脚本的 `sync` 子命令把权威版本写回全部展示位：文本展示位按「只捕获版本号本身」的正则就地替换（不重排其他文本），JSON 走结构化读写（`package-lock.json` 仅两行版本字段变化）；bump 不再需要逐文件手工改
- **CI 接入版本与三语门禁** - `ci.yml` 的 `gate` job 在 `check:root-clean` 之后新增 `check:version`，在 `check:docs` 之后新增 `check:i18n`（此前脚本已存在但未进 CI，与文档「文案漂移在 CI 阶段被拦截」的表述不符）

### Fixed
- **文档版本漂移** - `docs/INSTALL.md` 的版本自检示例仍写着 `v2.3.17`（实际已到 2.3.22），`.github/CODE_OF_CONDUCT.md` 与 `.github/SUPPORT.md` 标题版本仍停留在 `v2.2.0`；由 `version:sync` 统一对齐权威版本
- **文档远程地址漂移** - `docs/README.md` §1.2、`docs/CONTRIBUTING.md` §3 规则 8 与 §7.2、`docs/MAINTAINERS.md` §1、`landing/README.md` §2 仍称本地远程为 `sutchan/RepoCleaner.git`，实况已是 `sutchan/RepoManager.git`（`git remote -v` 实查，2026-12-16）；同步修正并刷新实查日期
- **CLI 失败路径未关闭日志句柄** - `runCLI` 在 `engine.Run` 返回错误时直接 `os.Exit(1)`，`defer fileLog.Close()` 不会执行，日志文件句柄遗留到进程退出时才释放；改为退出前显式 `Close()`（`Close` 幂等，正常返回路径行为不变）

### Changed
- **版本管理收敛为两层模型** - `docs/CONTRIBUTING.md` §8.2 重写：全局展示位（必须恒等权威版本，机器校验）与文件自版本（源码头注释 / CHANGELOG 历史 / tasks-done 历史，不校验）分层，bump 流程固定为「改 `Version` → `version:sync` → `check:version` → 写 CHANGELOG」
- **门禁清单与 CI 对齐** - `docs/CONTRIBUTING.md` §2 补齐 `check:version` / `check:i18n` / `lint` / `type-check` / `build` / `check:seo`，并删除「这些命令不属于核心门禁」的过时表述；§6.3 与 §9.2 去掉会随清单变化的「13 步」硬计数；§3 目录结构补 `check-seo.mjs` / `version.mjs` / `i18n-parity.test.mjs`
- **版本** - bump `2.3.22 → 2.3.23`（patch：缺陷修复与工程门禁增强，无功能行为变更）

### Docs
- `docs/CONTRIBUTING.md` §2 / §3 / §6.3 / §8.2 / §9.2、`docs/README.md` §1.2 / §2、`docs/MAINTAINERS.md` §1、`landing/README.md` §2 同步；`docs/tasks.md` 与 `docs/tasks-done.md` 归档本轮审查

---

## [2.3.22] - 2026-12-02

### Added
- **站点 SEO / GEO 技术层** - 展示站补齐可抓取与可引用能力：每页独立 `title` / `description` / `keywords` / canonical / OG（1280×640，`public/og/repo-manager.png`）/ Twitter 大卡；新增 `src/app/robots.ts`、`sitemap.ts`、`manifest.ts`；页面输出 JSON-LD（`WebSite`、`SoftwareApplication`、`FAQPage`、`AboutPage`、`BreadcrumbList`），`SoftwareApplication` 在首页与 about 共用同一 `@id`；`next.config.ts` 增加 `nosniff` / `Referrer-Policy` / `X-Frame-Options` / `Permissions-Policy` 与 OG 图一年强缓存，关闭 `X-Powered-By`（`src/lib/seo/site.ts`、`src/lib/seo/jsonld.ts`、`src/components/seo/json-ld.tsx`）
- **`/about` 项目信息与引用页** - 新增静态服务端页面：`<dl>` 事实表（产品名 / 命令 / 许可证 / 版本 / 平台 / 技术栈 / 分发 / 官网）、能力边界、版本权威源与 CI 矩阵、一句话引用 + BibTeX、相关链接与面包屑；文案数据集中在 `src/lib/seo/about.ts`（`src/app/about/page.tsx`）
- **`check:seo` 门禁** - 新增 `scripts/check-seo.mjs` 与 `npm run check:seo`：校验每页 title / description 唯一与长度、单一 H1、canonical、OG / Twitter、JSON-LD 可解析与必需类型、页内锚点可落位、robots / sitemap / manifest / OG 图齐全；CI `gate` job 增加 `lint` → `type-check` → `build` → `check:seo`

### Fixed
- **首页品牌链接指向不存在的锚点** - `brand-link` 指向 `#top`，但页面没有该 id，点击无反应；在 `site-root` 内补 `#top` 锚点
- **导航 `aria-label` 语义错误** - `site-nav` 原用「功能」作为导航名，改为「主导航 / Primary」
- **语言按钮缺少语言标记** - 三个语言按钮补 `lang="zh-Hans" / "zh-Hant" / "en"`，屏幕阅读器按对应语言发音
- **功能 1 覆盖自定义 `.npmrc` 并误删依赖** - 原实现无条件重写项目 `.npmrc`，写入失败后仍继续删除 `node_modules`，项目可能同时失去本地依赖与可用配置；改为识别本工具生成的 5 键配置，已有自定义 `.npmrc` 时跳过并保留依赖，写入失败的项目不删除 `node_modules`（`internal/engine/engine.go`）
- **功能 1 环境变量失败后继续改项目** - `SetUserEnv("NODE_PATH")` 失败原先只记警告，仍继续写 `.npmrc`、删依赖；改为立即终止并返回错误，避免项目失去依赖查找路径
- **功能 2 误删用户 `.npmrc`** - 原实现删除 `REPO_ROOT` 下所有子目录的 `.npmrc`（含非 Node 目录与用户自定义配置）；改为只处理 Node 项目且只删除本工具生成的内容，自定义 / 非 Node 配置保留（`internal/engine/engine.go`）
- **功能 3 / 4 覆盖或删除用户 `.next` 文件** - 普通 `.next` 文件原会被功能 3 直接覆盖、被功能 4 直接删除；新增强制识别（旧版 `"\n"` 或 `repo-manager: .next placeholder...`），非占位文件与符号链接一律跳过（`internal/engine/clean.go`）
- **功能 6 删除用户 `.next` 文件** - 功能 6 的目录白名单原会整体删除 `.next`，用户自建普通文件也被销毁；改为与功能 3 / 4 同一识别口径，只删除本工具占位文件，用户文件跳过（`internal/engine/whitelist.go`）
- **Windows 盘符根绕过** - `NormalizeRoot("E:\\")` 去尾分隔符后得到 `E:`，`filepath.Abs` 会解析成当前目录，导致 `-dry-run 6 E:\` 实际把当前仓库当成根目录；改为保留盘符根语义并由 `ValidateRoot` 拒绝（`internal/platform/platform.go`，新增回归断言）
- **功能 5 目录校验口径** - GUI 执行功能 5（安装全局依赖）时仍强制校验 `REPO_ROOT`，目录不存在即被拦截，与 CLI「功能 5 不访问仓库目录」不一致；改为功能 5 跳过根目录校验，其余功能保持严格校验（`internal/ui/runner.go`，新增回归测试）
- **页眉版本号违规** - 展示页 Header 展示 `vX.Y.Z` 徽章，违反 `CONTRIBUTING.md` §8.2「页眉不得出现版本号」；移除该徽章（改显 MIT），版本只在页脚 `app-footer` 展示
- **锁文件文案错误** - 展示页三语字典称「lock 文件不在清理范围」，与功能 6 实际删除 `package-lock.json` / `yarn.lock` / `pnpm-lock.yaml` 冲突；安全卡与 FAQ 改为如实说明「功能 6 会删除 lock 文件，执行前先提交或备份」（zh / zh-Hant / en 三语同步）
- **配置写入末行粘连** - `Save` 重写 INI 后不带结尾换行，后续追加键会与末行粘连；统一补尾换行并加测试断言

### Changed
- **首页拆分服务端壳与客户端视图** - `src/app/page.tsx` 只保留 `metadata` 与 JSON-LD，三语切换逻辑移入 `src/components/landing/home-view.tsx`，使首页可以导出页面级元信息（客户端组件不允许导出 `metadata`）
- **页头支持二级页** - `SiteHeader` 通过 `usePathname` 判断当前页：首页用 `#features`，二级页自动改为 `/#features`；不传 `onLangChange` 时隐藏语言切换；「关于」入口改为 `next/link`
- **canonical 统一无尾斜杠** - 站点根 canonical / sitemap / JSON-LD 统一为 `https://repo.appti.cn`（Next 序列化 canonical 会去掉尾斜杠），三个来源保持一致
- **语义 id 补齐** - 新增 `header-inner`、`lang-switcher`、`nav-link-about`、各区块 `*-eyebrow` / `*-lead`、功能 / 步骤 / 技术栈卡片 `-title` / `-desc`、`safety-card-*`、`gui-card-*` / `cli-card-*`、`footer-brand` / `footer-note` / `footer-link-about`，about 页全部区块与事实项带 id
- **可访问性** - 根布局增加 `skip-to-content` 跳转链接（聚焦可见），`main` 加 `tabIndex={-1}` 作为跳转落点，各 `<section>` 增加 `aria-labelledby`，语言按钮补 `lang` 属性
- **引擎模块拆分** - `internal/engine/engine.go` 由 313 行拆为 `engine.go`（公共定义）/ `npmrc.go`（`.npmrc` 识别与写入）/ `nodeconfig.go`（功能 1 / 2），全部 Go 源码文件 ≤200 行；行为与日志契约不变
- **性能** - 功能 1 的 Node 项目筛选由两轮 `Stat` 改为一次筛选后复用，写入 `.npmrc` 与删除本地依赖作用域严格一致（`internal/engine/nodeconfig.go`）
- **语义化 id** - 展示页补齐 `site-nav` / `nav-link-*` / `lang-btn-*` / `hero-badge` / `hero-fact-*` / `features-grid` / `safety-rule-*` / `stack-grid` / `faq-*-summary` / `footer-link-*` 等 id，页脚统一为 `app-footer`；`landing/` 历史稿补齐 skip-link、品牌、导航、CTA、卡片、更新条目与联系链接 id；landing 语言偏好改为仅在用户点击后写入 `localStorage`
- **版本** - bump `2.3.21 → 2.3.22`，按 CONTRIBUTING §8.2 同步全部版本展示位（权威源 `version.go`、`package.json` / `package-lock.json`、徽章与页脚、tokens、14 份文档标题、SECURITY、落地页生成脚本）

### Docs
- **站点 SEO / GEO 方案** - 新增 [docs/SEO-GEO-SITE.md](docs/SEO-GEO-SITE.md)：页面清单与关键词分工、URL 与 H1–H6 映射、内链图、robots / sitemap / canonical / hreflang 决策、结构化数据映射、GEO 写作规则、性能与 a11y 预算、`check:seo` 校验项、优化前后对比与上线后验证命令；[docs/SEO-GEO.md](docs/SEO-GEO.md) 增加交叉引用，明确仓库页与站点页各管一摊
- **设计系统与文档索引** - `DESIGN-SYSTEM.md` §3.2 重写为「首页（服务端壳 + 客户端视图）+ about 页」并按实现补齐全部语义 id；`docs/README.md` 文档地图与角色阅读路径登记 `SEO-GEO-SITE.md`
- **`src/` 定位收口** - `OPENSPEC.md` §1 / §2.3 / §4.6 / §5.1–5.2、`CONTRIBUTING.md` §2.1 / §3.1 / §3.2 / §4.2 / §8.2、`ARCHITECTURE.md`、`docs/README.md`、`PRODUCTION-READINESS.md`、`INSTALL.md`、`MAINTAINERS.md` 统一把 `src/` 描述为**产品展示页（Vercel 部署）**，删除「已弃用参考界面 / mock 数据」表述；`prototype/README.md` 重写为现状说明
- **测试计数** - 实算更新为 25 个 `*_test.go` / 81 个 `Test*` 函数（`-tags nogui` 73 个；`-tags ci` 8 个 GUI 组件测试）
- **设计系统** - `DESIGN-SYSTEM.md` §3.2 同步新增 id、页脚改名与「页眉无版本号」约定；`ARCHITECTURE.md` S14 技术债标记为已由 `check:i18n` 覆盖
- **仓库 SEO/GEO** - 新增 `docs/SEO-GEO.md`，记录仓库描述 / Topics / README / Release / Wiki 的优化与前后对比评估；README 补项目简介、工作原理、贡献与引用信息；生成 `docs/assets/social-preview.png`（2026-12-07 补录）

## [2.3.21] - 2026-12-02

### Changed
- **展示页重构** - `repo.appti.cn` 线上页面（`src/` Next.js 应用）替换原 mock 仪表盘：删除虚构的 4 条仓库扫描结果、容量统计与「移除 lock 文件」建议（与锁文件必须入库的仓库规范冲突），改为正式产品展示页——Hero（三平台 / 三语 / 单二进制事实）、7 项功能卡（编号 = CLI 参数）、安全与预演说明、三步快速开始、技术栈、4 条 FAQ 与版本页脚；界面按 `src/components/landing/*` 拆分为 8 个区块组件（单文件 ≤200 行），数据层 `src/lib/data/showcase.ts` 只保留语义 id、文案键与外链，删除 `src/lib/data/repos.ts`
- **三语字典拆分** - 文案移入 `src/lib/i18n/dict.zh.ts` / `dict.zh-hant.ts` / `dict.en.ts`（扁平键，各约 90 条），`src/lib/i18n.ts` 只保留 `Dict` 类型契约、语言枚举与聚合；`scripts/i18n-parity.test.mjs` 新增「`Dict` 类型键 ↔ 三份字典顶层键」双向比对，保留 landing 两条断言
- **可访问性与动效** - 语言切换改为 `aria-pressed` 分段按钮（简中 / 繁中 / EN），区块使用语义 id（`#hero` / `#features` / `#safety` / `#start` / `#stack` / `#faq` / `#site-footer`）供锚点导航；`globals.css` 补 `scroll-behavior: smooth`、`scroll-padding-top` 与 `prefers-reduced-motion` 降级；语言选择写入 `localStorage`（键 `repo-manager-lang`）并同步 `document.documentElement.lang`
- **版本** - bump `2.3.20 → 2.3.21`，按 CONTRIBUTING §8.2 同步全部版本展示位（权威源 `version.go`、`package.json` / `package-lock.json`、徽章与页脚、tokens、14 份文档标题、SECURITY、落地页生成脚本）

### Fixed
- **React 19 门禁** - 恢复上次语言时在 effect 内同步 `setState` 触发 `react-hooks/set-state-in-effect`，改为 `requestAnimationFrame` 延迟应用，effect 内不再同步更新状态

### Docs
- **设计系统口径** - `docs/DESIGN-SYSTEM.md` 将 `src/` 从「已弃用的 v1.x 参考界面」更正为对外展示页载体，并注明展示数据来自 `src/lib/data/showcase.ts`（无 mock 扫描结果）
- **落地页部署口径** - `landing/README.md` 标注线上站点由 `src/` 应用经 Vercel 构建部署，`landing/` 仅为历史静态稿

## [2.3.20] - 2026-11-30

### Fixed
- **Windows 启动出现两个窗口** - Release 构建的 Windows exe 按控制台子系统（PE Subsystem `3` / Windows Console）链接，双击启动时除 Fyne 程序窗口外还自动分配一个黑色控制台窗口（标题栏为 exe 路径，用户实测 v2.3.19 包复现）；三处构建入口（`.github/workflows/release.yml` build job、`scripts/build.ps1`、`scripts/build.sh`）对 Windows 目标追加 `-H windowsgui` 链接标志，PE 改为 GUI 子系统（Subsystem `2` / Windows GUI），启动只保留一个程序窗口；macOS / Linux 目标链接参数不变

### Changed
- **版本** - bump `2.3.19 → 2.3.20`，按 CONTRIBUTING §8.2 同步全部版本展示位（权威源 `version.go`、`package.json` / `package-lock.json`、徽章与页脚、tokens、14 份文档标题、SECURITY、落地页生成脚本）；`ARCHITECTURE.md` 构建注入行与 `INSTALL.md` 构建说明补充 Windows GUI 子系统约定

## [2.3.19] - 2026-11-30

### Fixed
- **GUI 启动即卡死刷屏** - 语言下拉框构造期 `SetSelected` 在 `OnChanged` 已挂回调时被 Fyne 无条件触发，经 `config.Save` → `render()` 重建界面形成无限递归（每层构造一个 Select、窗口永不显示、控制台被 `Translation failure` 三行组刷屏，用户实测 v2.3.17 Windows 构建复现）；改为「先选中后挂回调」并以 `active` 拦截重复选中（`internal/ui/ui.go`，新增回归测试覆盖构造期不回调、构造后变更回调、同语言不回调）
- **Fyne 翻译缺键报错** - Fyne v2.8.2 内置 15 个 base 语种语言包全部缺 `(Select one)` / `(Parent)` 两键，go-i18n 对非 en 语言缺键必返 `MessageNotFoundErr`，每次构造 Select 均打 `Fyne error: Translation failure` 日志；新增 `internal/ui/fyne_lang.go` 向 15 个 base 语种补注册两键（zh-Hans 给出中文译文，其余语种沿用英文原文不改变可见文案；刻意不注册 zh-Hant，避免 zh-TW 匹配半截语言包导致其余键缺键），补注册幂等且先于任何 Select 构造执行

### Changed
- **测试计数** - `OPENSPEC.md` §9.3 与 `PRODUCTION-READINESS.md` §2.1 实算更新为 25 个 `*_test.go` / 78 个 `Test*` 函数（`-tags nogui` 73 个；`-tags ci` 另含 5 个 GUI 组件测试）
- **版本** - bump `2.3.18 → 2.3.19`，按 CONTRIBUTING §8.2 同步全部版本展示位（权威源 `version.go`、`package.json` / `package-lock.json`、徽章与页脚、tokens、14 份文档标题、SECURITY、落地页生成脚本）

## [2.3.18] - 2026-11-30

### Changed
- **Release 归档嵌套目录** - 压缩包内部以 `RepoManager/` 顶层目录收纳可执行文件与 `LICENSE` / `README.MD` / `config.example.ini`，解压后不再散落在当前目录（`scripts/package-release.sh`）；归档文件名与 `SHA256SUMS.txt` 契约不变

## [2.3.17] - 2026-11-30

### Fixed
- **发版 Release notes 提取失效** - `release` job 的 `awk -v pat="^## \\[$V\\]"` 转义被 awk 吞成裸字符类，永远匹配不上 `## [X.Y.Z]` 标题、误报「CHANGELOG 中未找到小节」（首次 tag 触发发版实测暴露）；改用 `index()` 精确匹配标题前缀，已本地实测新旧对照
- **发布门禁误判** - `release` job 的同 SHA 工作流轮询在「已有成功完成记录 + 其它仍在运行」时被误判为失败并立即阻断发布；改为仅对「已结束且非 success」的运行阻断，仍有运行中则继续等待（已用五组状态组合本地验证判定逻辑）
- **`-json` 编码健壮性** - JSON 结果编码失败时诊断写入 stderr，不再以 `_ =` 静默吞掉编码错误（对齐 CONTRIBUTING §4.6）；`messages` 缺省规范化为空数组，保证 stdout 单对象契约字段类型稳定
- **README CLI 参数对齐** - 参数表补齐 `-scan-depth` / `-json` / `-version` 三行，修正「无 `-version` 标志」的过时表述，非数字参数解析说明对齐 OPENSPEC §4.3

### Docs
- **测试计数收口** - `OPENSPEC.md` §9.3 与 `PRODUCTION-READINESS.md` §2.1 实算更新为 24 个 `*_test.go` / 76 个 `Test*` 函数（`-tags nogui` 73 个；`-tags ci` 另含 3 个 GUI 组件测试）
- **落地页门禁口径** - `landing/README.md` §5.2 标注 `check:i18n` 已覆盖落地页三语字典键集合

### Changed
- **版本** - bump `2.3.16 → 2.3.17`，按 CONTRIBUTING §8.2 同步全部版本展示位（权威源 `version.go`、`package.json` / `package-lock.json`、徽章与页脚、tokens、11 份文档标题、SECURITY、落地页生成脚本）

## [2.3.16] - 2026-11-28

### Fixed
- **功能 5 独立运行** - CLI 不再对仅需安装全局依赖的功能 5 校验 `REPO_ROOT`，默认目录不存在时也能正常预演 / 执行（对齐 OPENSPEC §3.5）
- **`-json` 失败路径** - stdin EOF 无法完成危险操作确认时，stdout 仍输出单个 JSON 对象（`ok: false` + `error`），避免脚本拿到空文件；提示与错误文本仍只走 stderr
- **预演零副作用** - `-dry-run -lang <语言>` 仅对本次运行生效，不再回写 `config.ini`（对齐 OPENSPEC §4.7）
- **标签页无障碍** - 非激活 `TabsContent` 改为渲染后 `hidden`，`aria-controls` 始终指向真实存在的 `tabpanel`（WCAG 4.1.2）
- **参考界面三语一致性** - 优化建议的类别 / 标题 / 描述改为简中 → 繁中 → 英文三语字典，随语言切换
- **落地页 title / meta** - 浏览器标题与 meta description 随三语切换，元素带语义化 id `landing-page-title` / `landing-page-description`
- **门禁脚本可移植性** - `check:asset-refs` 改用脚本位置定位仓库根，从任意工作目录调用均有效

### Changed
- **i18n 门禁扩围** - `check:i18n` 新增 `landing/assets/dict.js` 三语键集合与页面标题 / 描述词条校验（5 个测试）

### Docs
- **契约同步** - `CLI-REFERENCE.md` 明确 `-json` 退出码 1 的 stdout 单对象契约；`OPENSPEC.md` 补功能 5 目录无关与预演语言不落盘说明；任务清单与本变更记录同步至 v2.3.16

## [2.3.15] - 2026-11-28

### Docs
- **配置与 CLI 契约校准** - 全仓统一为 5 键配置（含 `SCAN_DEPTH`），补齐退出码 `0/1/2`、`-json` stdout 单对象契约、`-h` / `-version` 处理顺序与 `-dry-run` 不回写配置
- **行为与安全说明补齐** - 补充符号链接越界防护、功能 1 仅处理 Node 项目、递归深度日志、日志 `0600` 与 5 MB 轮转、GUI 执行期语言下拉禁用
- **治理口径统一** - 门禁步数统一为 13 步、版本展示位统一为 10 类、覆盖率基线更新为 51.0%；统一“语言下拉框”等术语与“三处文档登记 + CHANGELOG”规则
- **结构清理** - 移除 OPENSPEC 中未登记的进度显示待办，删除 tasks-done 重复的 v2.3.10 归档节；版本展示位同步至 v2.3.15

---

## [2.3.14] - 2026-11-28

### Security
- **符号链接越界防护** - 新增 `platform.ResolveCleanTarget`，自定义清理目录逐段拒绝符号链接并确认解析结果仍在项目内，杜绝中间链接把 `RemoveAll` 导向项目外；`ValidateRoot` 对符号链接解析后再判文件系统根
- **`.next` / `.npmrc` 占位写入** - 功能 3/4 改用 `Lstat` 识别符号链接并只删除链接本身，避免覆盖链接指向的项目外文件；功能 1 写 `.npmrc` 前先移除符号链接

### Fixed
- **功能 1 删除范围** - 本地 `node_modules` 删除循环补齐 Node 项目过滤，不再误删 `REPO_ROOT` 下非前端目录中的同名目录
- **预演零副作用** - CLI 预演不再回写 `config.ini`（日志仍照常落盘），对齐 OPENSPEC §4.7
- **配置保存原子性** - 改用唯一临时文件 + `Sync` + `Rename`，避免多实例争用固定 `.config.tmp`；`RECURSIVE` 解析改为大小写不敏感
- **GUI 执行期交互** - 执行期间禁用语言下拉，防止重绘丢失取消函数与日志目标；取消 / 失败不再把进度条置满
- **递归深度日志** - `RecursiveOn` 改为格式串并传实际深度，`-scan-depth 7` 不再误报「深度 3」
- **`-json` 输出纯度** - JSON 模式下日志不再转发 stdout，stdout 固定为单个 JSON 对象（日志仍落盘并进入 `messages`）
- **三语校验与测试构造** - 新增原始字典全字段断言（字段级回退不再掩盖漏配）；修正 npm 超时测试重复传入 `install -g` 的参数错误

### Added
- **回归测试** - 新增符号链接越界、功能 1 边界、`.next` 链接保护、预演无副作用、递归深度与 JSON 输出纯度等用例；全仓 24 个测试文件 / 73 个 `Test*` 函数 / 8 个包
- **语义化 ID 与无障碍** - 参考界面补 `app-version`、统计值与语言标签 id、语言组 `aria-pressed`，Tabs 补 `tablist` / `aria-controls` / `aria-labelledby` 与方向键导航；落地页补重复项语义 id、三语无障碍标签与 FAQ 导航
- **日志权限** - `repo-manager.log` 由 0644 收紧为 0600，避免多用户机器读取本机路径信息

### Changed
- **落地页令牌对齐** - 浅色 `--primary` / `--muted-foreground`、标题字阶与字体栈统一到 `docs/tokens.json`；移除功能更新区的非页脚硬编码版本号
- **源码拆分** - `internal/engine/clean.go` 拆出 `whitelist.go`、`internal/config/config.go` 拆出 `save.go`，全仓源码仍 ≤ 200 行
- **文档同步** - CLI 契约补退出码 2、`-version` / `-json` / `-scan-depth` 与参数边界；OPENSPEC 同步预演边界、清理目录安全约束与测试计数；DESIGN-SYSTEM 去除 Fyne 章节的 DOM 描述
- **版本同步** - bump 至 2.3.14，权威源与全部展示位同步，落地页版本文件重新生成

---

## [2.3.13] - 2026-11-28

### Added
- **落地页板块完善** - 展示页新增目标受众、演示（GUI 说明 + 真实 CLI 示例）、技术栈、更新记录与联系方式五个板块，明确受众与核心信息、事实来源与转化路径（落地面）
- **页面文案三语拆分** - 词条从 `app.js` 拆到 `assets/dict.js`，新增板块三语齐全；`dict.js` 与 `app.js` 均保持单文件 ≤ 200 行

### Changed
- **响应式与可访问性** - 新增演示 / 更新 / 联系板块样式与 640px 断点适配，命令块可横向滚动；补 `aria-labelledby`、语言按钮 `aria-pressed` 与 `prefers-reduced-motion` 降级
- **页面加载性能** - 脚本全部 `defer`、无外部字体 / 图片 / CDN 请求，保持零构建依赖
- **维护文档** - `landing/README.md` 扩写目标受众、结构规划、视觉交互要求与内容更新维护方式，注册为展示页单一说明源
- **版本同步** - bump 至 2.3.13，全局展示位与 CHANGELOG 同步，落地页版本文件重新生成

---

## [2.3.12] - 2026-11-26

### Added
- **GUI 组件测试** - 以 Fyne 软件驱动新增语言下拉框、功能按钮与取消按钮的组件级测试，CI `check` job 增加 `go test -tags ci ./internal/ui`（S4）
- **GUI 操作取消** - `engine.Options.Context` 贯通功能 1–7 与 npm 安装分组，GUI 新增三语「取消执行」按钮，取消后不再启动后续副作用（S5）

### Fixed
- **平台错误本地化** - 平台层改为英文哨兵错误，CLI / GUI 边界按当前语言翻译根目录与 npm 路径错误；平台层不引入 i18n 依赖（S17）
- **任务清单漂移** - 将已完成 S/T 项从活动表迁入完成归档，修正 S7 状态与代码实况不一致（S7）

### Changed
- **入口拆分** - `cmd/repo-manager/main.go` 拆出 `cli.go`，保持单文件 ≤200 行；版本同步至 2.3.12

---

## [2.3.11] - 2026-11-26

### Added
- **失败汇总器** - 新增 `internal/engine/failures.go`，危险操作局部失败统一汇总并返回非零码，三语文案齐备；功能 1/2/3/4/6/7 全覆盖（S10）
- **安装超时** - `npm install -g` 改用 `exec.CommandContext`，默认 10 min，可用 `REPO_MANAGER_NPM_TIMEOUT`（秒）覆盖，超时显式报错（S11）
- **冗余预防门禁** - CI 接入 `staticcheck -tags nogui -checks U1000`（强制门禁）与 `scripts/check-asset-refs.mjs`（告警模式）（S18），并采集 `go test -coverprofile` 到 `reports/` 作为覆盖率基线
- **CLI 结构化输出** - `-json` 在 CLI 模式输出 `function` / `root` / `ok` / `messages` / `error`，退出码不变；新增 `-version` 快捷查询与非法功能号可见化（S7 / S12）
- **配置与扫描增强** - `SCAN_DEPTH`（1–8，默认 3）可配，`EXTRA_CLEAN_DIRS` 支持受限相对子路径，`config.ini` 的 Load / Save 共用解析器（S3 / S6 / S16）
- **日志轮转与 Windows 注册表** - 日志超 5 MB 归档为 `.log.1`（S1）；`SetUserEnv` / `RemoveUserEnv` 直写 `HKCU\Environment` 并保留 `setx` 降级路径（S2）
- **i18n 字段级回退** - `Dict` / `LogDict` 空字段由简中逐项补齐，三语完整性与参考界面键集合校验纳入门禁（S13 / S14）
- **任务治理** - 已完成批次迁移至 `tasks-done.md` 第十二至十四节，优先级重评、受限验证项与未覆盖原因统一登记于 `tasks.md`

### Fixed
- **文档事实漂移** - 修正 7 处：不存在的 `recursive.go` 引用、平台接口 11→10 方法、SECURITY 版本与路径、失败可见性表述、S17 过时键名、两条 workflow 头注释、双份清理报告关系
- **CLI 契约骨架** - `CLI-REFERENCE.md` 补附录 A.0 YAML 字段结构示意，版本号用占位避免后续漂移
- **部署验证版本** - `INSTALL.md` 版本自检示例由 2.3.8 更正为 2.3.11

### Changed
- **版本同步** - bump 至 2.3.11，全局展示位（权威源 / 包清单 / README 徽章 / 规范文档标题 / tokens / 落地页 / workflow 头注释）统一

---

## [2.3.10] - 2026-11-26

### Removed
- **未引用静态资源** - 删除 `public/` 下 5 个 Next.js 模板默认 SVG（`file` / `globe` / `next` / `vercel` / `window`），全仓 0 引用；`public/` 目录随之移除
- **未使用 UI 组件** - 删除 `src/components/ui/table.tsx`、`src/components/ui/code-block.tsx`（页面无引用），并移除 `card.tsx` 中无引用的 `CardDescription`
- **未消费数据模块** - 删除 `src/lib/data/features.ts`、`steps.ts`、`project-types.ts`（barrel 导出但无消费点），`src/lib/data/index.ts` 仅保留 `repos` 导出
- **未消费样式与令牌** - 删除 `src/app/globals.css` 中无引用的 `.animate-fade-in-up` / `.animate-spin-slow` 及其关键帧；删除 `internal/ui/theme.go` 中未被引用的 `colorMuted` 令牌
- **本地产物** - 清理未跟踪的本地产物（`*.tsbuildinfo`、`.tmp/` 临时目录），均在 `.gitignore` 覆盖范围内

### Changed
- **重复逻辑合并** - 新增 `internal/ui/root.go` 的 `resolveRoot`，统一「保存配置」与「执行功能」两处重复的根目录归一化 + 校验；`cmd/repo-manager/main.go` 消除同一语言值的重复 `i18n.Normalize` 调用

### Docs
- **文档同步** - `DESIGN-SYSTEM.md` §2.6 / §3.1 / §7（G3 / G5）、`CONTRIBUTING.md` §3.1 / §4.2 / §5、`docs/README.md` §3、`OPENSPEC.md` §5.2、`landing/README.md` §2 同步清理结果；版本展示位同步至 `2.3.10`

---

## [2.3.9] - 2026-11-26

### Fixed
- **命名描述一致性** - 修正 `docs/README.md` §1.2、`CONTRIBUTING.md` §3.2 规则 8、`landing/README.md` §2 中把平台仓库名 `sutchan/RepoManager` 写成 Git 远程的表述；明确本地远程以 `git remote -v` 为准（当前 `sutchan/RepoCleaner.git`），与 `MAINTAINERS.md` §1 / `CONTRIBUTING.md` §7.2 对齐
- **任务状态表述** - 移除 `CONTRIBUTING.md` §3.2 规则 8 中「当前无未完成项」的过时说法，统一指向 `tasks.md` 唯一任务来源

### Docs
- **标准化文档体系核验** - 逐项核验用户要求的 6 大模块：项目概述与架构（`ARCHITECTURE.md`）、安装部署（`INSTALL.md`）、功能模块（`ARCHITECTURE.md` §4–§6 / `OPENSPEC.md`）、CLI 接口契约与 OpenAPI 3.1 风格映射（`CLI-REFERENCE.md`）、用户操作指南（`USER-GUIDE.md`）、FAQ 与排障（`TROUBLESHOOTING.md` §0–§7）；优化建议 S1–S15 与待验证 T1–T5 已按优先级 / 责任人 / 计划完成时间登记于 `tasks.md`，本轮无新增待办
- **版本同步** - 权威源与 §8.2 全部展示位同步至 `2.3.9`，落地页版本文件重新生成

---

## [2.3.8] - 2026-11-26

### Added

- **OpenAPI 3.1 CLI 契约映射** - `CLI-REFERENCE.md` 新增附录 A：明确本产品无 HTTP 接口，以 OpenAPI 3.1 风格给出命令路径、等价请求方法、参数、返回格式、错误码与调用示例，避免虚构网络接口
- **统一 FAQ 索引与角色权限矩阵** - `TROUBLESHOOTING.md` 新增 FAQ 快速索引，`USER-GUIDE.md` §1 补使用者 / 维护者 / 发布者 / 自动化任务权限矩阵
- **优化建议 S10–S15** - `ARCHITECTURE.md` §7 按标准格式新增 6 项（错误汇总、安装超时、非法参数、字段级 i18n 回退、前端测试、构建矩阵），`tasks.md` 同步登记责任人、优先级与计划完成日期
- **待验证技术细节** - `tasks.md` 新增 T1–T5（Windows CGO、macOS 交叉 SDK、tag 事件轮询、-race CI、三语键一致性）

### Fixed

- **配置读取失败退出码** - `main.go` 由 `return`（退出码 0）改为 `os.Exit(1)`，与 `CLI-REFERENCE.md` §2 的退出码契约一致，避免脚本把失败误判为成功

### Docs

- **版本同步** - 权威源与全部展示位同步至 `2.3.8`；`landing/assets/version.js` 重新生成（10 位 build 编号）
- **任务治理** - `tasks.md` 修正历史收口记录与待办表并存的表述，S3 / S6–S9 的计划完成时间改为明确日期

## [2.3.7] - 2026-11-24

### Changed
- **README 面向使用者重写** - 根 `README.MD` 从 428 行精简为使用者 / 构建者入口：保留功能、安装与源码构建、快速上手、配置与命令行、FAQ、注意事项；移除文档索引表、目录结构、社区与维护者章节（改由 `docs/README.md` 与各规范文档承载）
- **文档登记规则收紧** - 新增 / 删除文档由「四处登记」改为「三处登记」（`docs/README.md` §1/§3、`CONTRIBUTING.md` §3.1、`MAINTAINERS.md` §4）；根 README 不再维护文档索引与目录树；相关规则在 `CONTRIBUTING.md` §1.1 表 / §3.2 / §9.2 / §10、`docs/README.md` §5、`MAINTAINERS.md` §4、`DESIGN-SYSTEM.md` §8 与 `PRODUCTION-READINESS.md` §8 同步

### Fixed
- **README 语言描述** - 功能亮点中的「中文 / English 双语」修正为简中 / 繁中 / 英文三语；移除与 `git remote -v` 实况矛盾的维护者命名描述
- **SECURITY.md 版本展示位** - 由 v2.3.5 同步至 v2.3.7；`CONTRIBUTING.md` §8.2 展示位清单新增 `SECURITY.md`，避免后续 bump 再次遗漏
- **版本同步** - 权威源与全部展示位同步至 `2.3.7`
- **落地页版本文件** - `landing/assets/version.js` 从权威源重新生成，由 2.3.6 同步至 2.3.7（10 位 build 编号）
- **package-lock 依赖自洽** - 修复历史 bump 误伤：`@jridgewell/remapping` 的 `version` 由 2.3.6 改回 2.3.5，与 tarball `remapping-2.3.5.tgz` 一致；全量扫描确认无其他不自洽条目
- **文档失真修正** - `PRODUCTION-READINESS.md` §3.2/§3.3 中 SECURITY.md 的「现状不足 / 立即修」更新为已完成；`MAINTAINERS.md` §2 仓库描述「中文/英文双语界面」改为三语

---

## [2.3.6] - 2026-11-24

### Fixed
- **配置失效链** - `cmd/repo-manager/main.go` 将配置读取错误检查提前到 `-lang` 回写之前，读取失败时禁止任何回写，避免用默认配置覆盖用户 `config.ini`；`internal/config/config.go` 的 `Save` 显式区分「文件不存在」与其他读取错误，非 NotExist 时返回错误并取消保存（对齐审查报告 P1-1 / P1-2）
- **仓库根目录边界** - `internal/platform/platform.go` 的 `NormalizeRoot` 对文件系统根（`"/"` / `"X:\"`）返回根本身而非退化为当前工作目录；`ValidateRoot` 增加 `IsFilesystemRoot` 校验，拒绝将文件系统根作为仓库根目录，避免危险操作范围失控（P2-2）
- **GUI 并发执行** - 新增 `internal/ui/runner.go` 承载执行上下文，以跨重绘复用的 `atomic.Bool` 互斥锁 + 执行期间禁用全部功能按钮，杜绝连点触发多个 `engine.Run` 并发操作同一批目录（P2-3）
- **GUI 日志性能** - `internal/ui/output.go` 改用有界环形缓冲（`logbuffer.go`，上限 500 行）替代逐行全量 `SetText`，消除 O(n²) 拷贝；完整日志仍由 `repo-manager.log` 落盘（P2-4）
- **版本展示漂移** - 重新生成 `landing/assets/version.js`，同步 `ci.yml` / `release.yml` 头注释至当前版本（P3-1 / P3-2）

### Added
- **回归测试** - 新增 `cmd/repo-manager/main_test.go`（`parseArgs` / `resolveRoot` 优先级表驱动）、`internal/config` 读旧失败拒绝覆盖用例、`internal/platform` 根目录边界用例、`internal/ui/logbuffer_test.go` 有界缓冲用例；`ci.yml` 的 `check` job 增加 `go test -tags nogui -race ./...`（CI runner 具备 CGO/gcc）（P2-5）

### Changed
- **结构拆分** - `internal/ui/ui.go` 的 `render` 闭包拆出 `runner.go`（执行上下文）与 `newLangSelect`（语言下拉），单文件回到 200 行内；`internal/engine` 抽 `nextCachePath` 消除 F3/F4 重复，`Run` 补充前置条件注释（P3-3 / P3-5）
- **治理决策更新** - `MAINTAINERS.md` M5 从「已接受」更新为「部分修复：核心逻辑已补自动化测试，完整 GUI 交互仍按 §9.3 冒烟」
- **版本同步** - 权威源与 §8.2 全部展示位 bump 至 `2.3.6`

---

## [2.3.5] - 2026-11-23

### Fixed
- **三语文档一致性** - 修正 4 处「双语」过时描述：`README.MD` 语言章节与参数表、`OPENSPEC.md` §2.1 i18n 职责与 §4.1 支持语言表、`DESIGN-SYSTEM.md` §3.0 语言按钮；统一为 `zh` / `zh-Hant` / `en`，补 `tw` / `zh-TW` 别名与非法值回落简中

### Added
- **接口契约速查与扩展指南** - `OPENSPEC.md` §2.4 新增 7 个关键接口 / 函数的调用方向与失败语义摘要，以及「新增功能 / 新平台」5 步扩展清单
- **配置安全约束** - `OPENSPEC.md` §5.3 补齐 `EXTRA_CLEAN_DIRS` 的允许值形态、拒绝规则与非法项处理
- **使用示例** - `README.MD` 新增 3 条组合示例（三语 + 预演 + 递归等）、端到端演练 3 步、Release 归档校验命令（Linux/macOS + PowerShell）

### Changed
- **单一来源** - `README.MD` 配置示例与参数表显式标注 `OPENSPEC.md` §5.3 / §4.3 为唯一行为契约源，本处只作速查与可复制示例
- **差距状态** - `docs/README.md` §1 声明 `reports/` 为历史产物、不作事实来源；`MAINTAINERS.md` M5 与 `DESIGN-SYSTEM.md` G7 / G9 标注「已接受」及理由
- **版本同步** - 权威源与 §8.2 全部展示位同步至 `2.3.5`

---

## [2.3.4] - 2026-11-22

### Changed
- **规范文档整理** - `docs/CONTRIBUTING.md` 新增 §1.1 适用范围 / 约束强度 / 优先级矩阵、§2.1 技术栈矩阵、§2.2 build tag 矩阵；§6.3 与 §9.2 门禁命令改为引用 §2 唯一清单，删除重复旧命令；§9.3 冒烟清单补齐三语切换
- **页脚格式统一** - `vX.Y.Z · build yymmddhhmm` 定为全项目唯一格式；`scripts/gen-landing-version.mjs` 标签由 `V…· build …` 改为统一格式，Go 页脚 / CLI / 参考界面 / 落地页一致
- **记忆文档重构** - `.codebuddy/memory/2026-08-12.md` 按主题与时间线重写，标注时效性与可信度，删除 v1.2.1 失效信息，与规范文档 §1 / §10.11 建立引用

### Fixed
- **远程描述矛盾** - `MAINTAINERS.md` §1 与 `CONTRIBUTING.md` §7.2 按 `git remote -v` 实况修正：本地 remote 为 `sutchan/RepoCleaner.git`，平台仓库名为 `sutchan/RepoManager`，两者并存属历史状态
- **lockfile 依赖版本** - `node_modules/picomatch` 的 `version` 由历史批量替换误写的 `2.3.3` 回退为 `2.3.2`，与 `resolved` / `integrity` 对齐，避免 `npm ci` 校验失败

### Docs
- **版本同步** - 权威源 `internal/buildinfo/version.go` 与 §8.2 全部展示位同步至 `2.3.4`

---

## [2.3.3] - 2026-11-14

### Added

- **繁体中文（zh-Hant）** - `internal/i18n` 新增繁中界面与执行日志字典（`hant.go`），支持 `tw` / `zh-TW` 等别名；GUI 语言下拉框、CLI `-lang`、参考界面与落地页切换 UI 均覆盖简中 → 繁中 → 英文，偏好持久化到 localStorage 并做枚举校验，`<html lang>` 同步 `zh` / `zh-Hant` / `en`
- **GUI 详细进度显示** - `internal/ui/output.go` 的进度条与当前步骤文案按执行日志 `[n/m]` 标记推进；解析逻辑抽为 `progress_parse.go` 并新增自动化测试
- **Web 展示落地页** - `landing/index.html` 与 `assets/` 静态三语页面、语义化 id、响应式与深色偏好；`npm run landing:version` 从版本权威源与本地时间注入 `V{semver}· build yymmddhhmm`

### Changed

- **项目更名收口** - Go 模块 / import / `cmd/repo-manager/` / 二进制 `repo-manager` / 日志 `repo-manager.log` / Fyne app ID / `package.json` 与 GitHub 链接统一为新标识；GUI 标题、CLI 帮助、i18n 文案与参考界面统一显示 `Repo Manager`；CHANGELOG 历史条目按规范保留原貌
- **Release 资产归档** - `release.yml` 新增独立 `version` 作业读取 `internal/buildinfo/version.go`；`scripts/package-release.sh` 打包为 `RepoManager-v<版本>-<os>-<arch>.zip|tar.gz`（Windows/macOS zip、Linux tar.gz），Release 只上传归档与 `SHA256SUMS.txt`
- **发布跨工作流阻断** - `release` job 校验同 SHA 的其它工作流（含今后新增）全部为绿，否则阻断发布；`permissions` 补 `actions: read`
- **工作流整理与加固** - `ci.yml` 新增 `windows-smoke` 日常 Windows 门禁、`workflow_dispatch` 与 `concurrency`；`release.yml` 删除与 `ci.yml` 重复的 `gate` job、抽出独立 `package` job（手动触发即可下载压缩包而不发版）、顶层权限收紧为 `contents: read` 仅 `release` job 提权、artifact 设保留天数；移除缺 arm64 GUI 开发库而必然失败的 `linux/arm64` 目标，发布矩阵收敛为 4 目标；`scripts/package-release.sh` 增加 semver 校验、异常清理、README / 配置示例随包与平铺归档条目
- **递归深度文本统一** - `options.go` / 测试注释与规格 L6、排障手册同步为 3 层，明确 CLI 帮助固定英文、不随 `-lang` 切换
- **参考界面数据真实性** - 移除无依据的平均缓存占用数字与旧版 bat 步骤描述，改用当前 Go 产品的真实用法

### Docs

- **任务治理** - `docs/tasks.md` 于 2026-11-14 17:58 核查归档 D5 / D2a / D3a / W1，剩余 V5、D1–D4、D6、D7 全部完成并归档至 `docs/tasks-done.md` 第九节；`docs/tasks.md` 更新为无待办状态
- **规范四处同步** - OPENSPEC / CONTRIBUTING / DESIGN-SYSTEM / MAINTAINERS / TROUBLESHOOTING / docs/README / landing/README 与根索引同步命名、三语、Release 归档、落地页与版本展示位；`linux/arm64` 交叉构建仍需 arm64 架构开发库，按实况登记为已知限制
- **收口复核** - 修复 v2.3.3 收尾遗留漂移：README 版本徽章与 Release 归档下载说明、两处目录树注释、OPENSPEC §9.1 门禁命令与发布边界、MAINTAINERS §3 / §5、CONTRIBUTING §6.3、TROUBLESHOOTING §6 全部同步至 `ci.yml` / `release.yml` 实况

## [2.3.2] - 2026-11-14

### Added
- **落地页目录** - 新建 `landing/` 与 `landing/README.md`，用于保存 Web 展示项目的落地页面；明确与 `docs/` / `prototype/` / `src/` / `public/` 的边界、内容约定与门禁登记。页面文件尚未创建（规划项，登记为 `docs/tasks.md` D7）
- **Release 归档打包** - 独立 `version` job 从 `internal/buildinfo/version.go` 读取版本并注入；`scripts/package-release.sh` 将矩阵二进制打包为 `RepoManager-v<版本>-<os>-<arch>.<扩展名>`（Windows / macOS 用 `zip`、Linux 用 `tar.gz`），生成 `SHA256SUMS.txt` 并移除裸二进制；Release 只上传归档，压缩包同时作为 `release-archives` artifact 可直接从 Actions 下载；预发布版本以 `--prerelease` 标记区分

### Changed
- **根目录白名单** - `scripts/check-root-clean.mjs` 的 `ALLOWED_DIRS` 登记 `landing/`，保证 `npm run check:root-clean` 与 CI 首步通过
- **CLI 交互健壮性** - 非交互环境（stdin 关闭 / EOF）下危险操作不再静默当作「用户取消」，改为输出双语提示并以非零码退出；`-h` 递归深度文案由 2 层更正为 3 层

### Fixed
- **GUI 默认标签编译阻断** - 修复 `internal/ui` 全量编译错误：`ui.go` 局部变量 `logs` 遮蔽 `internal/logs` 导入包（改名 `d`）、`dialog.ShowFolderOpen` 回调按 Fyne v2.8.2 改为 `fyne.ListableURI` + `uri.Path()`、`langSelect.PlaceHolder` 由方法调用改为字段赋值、`theme.go` 的 `Theme.Color` 对齐 `(ThemeColorName, ThemeVariant) color.Color` 双参数签名；`-tags ci`（software driver，无需 C 工具链）已实测 `internal/ui` 可编译
- **GUI 代码编译门禁** - `ci.yml` / `release.yml` 新增 `go build -tags ci ./...`，无需 OpenGL / C 工具链即可拦截 GUI 层 API 漂移
- **Release artifact 重名冲突** - `release.yml` 移除重复的 `windows/amd64` 交叉编译矩阵项（保留 windows-latest 原生构建），避免 `upload-artifact@v4` 同名失败导致 release job 被跳过
- **Release 门禁缺项** - `release.yml` 的 `gate` 补 `npm run check:root-clean`，与 `ci.yml` 对齐
- **自定义清理目录路径穿越** - 新增 `internal/platform/dirs.go` 的 `IsSafeCleanDirName`，在 `config.parseDirList` 与 `engine.cleanByWhitelist` 双重校验，拒绝 `..`、绝对路径、路径分隔符、盘符与 Windows 保留设备名，防止 `EXTRA_CLEAN_DIRS=..` 删除整个 `REPO_ROOT`；非法项输出双语警告
- **CI GUI 构建缺 Wayland 依赖** - `go-gl/glfw v3.4` 在 Linux 默认标签同时编译 X11 与 Wayland 后端，缺 `libwayland-dev` / `libxkbcommon-dev` 会在 `wl_platform.h` 处失败；`ci.yml` 的 `gui-build` 与 `release.yml` 的 linux/amd64 构建补齐依赖，`TROUBLESHOOTING.md` / `OPENSPEC.md` §9.1 / `CONTRIBUTING.md` §8.4 同步说明

### Docs
- **四处登记同步** - `docs/README.md` §1 / §3、根 `README.MD` 索引与目录树、`CONTRIBUTING.md` §3.1 / §3.2、`MAINTAINERS.md` §4 / §5 同步；`prototype/README.md` 补落地页边界
- **版本号同步** - 权威源 `internal/buildinfo/version.go` 及 §8.2 全部展示位同步至 `2.3.2`

---

## [2.3.1] - 2026-11-14

### Added
- **固定临时目录** - 建立 `.tmp/`（一次性脚本 / 探针 / 日志 / 中间产物）与 `reports/`（工具正式产物），由 `.gitkeep` 固定目录、内容全部忽略
- **根目录清洁度门禁** - 新增 `scripts/check-root-clean.mjs` 与 `npm run check:root-clean`：白名单校验根目录 git 可见条目，拦截散落的临时脚本 / 日志 / 产物；纳入 `.github/workflows/ci.yml` 首步

### Changed
- **忽略与门禁排除** - `.gitignore` 补齐 `.tmp/` / `reports/` / `coverage/` / `test-results/` 与 `*.tmp` / `*.out` / `/*.txt` / `audit-*.json` / `*-result.json` / `.tmp-*` 等兜底；ESLint、`tsconfig.json` 与 `scripts/check-doc-links.mjs` 同步排除临时目录
- **构建产物不落根目录** - README 本机快速构建与 CI 的 GUI 编译验证统一输出至 `.tmp/repo-cleaner`
- **版本号同步** - 权威源 `internal/buildinfo/version.go` 及 §8.2 全部展示位同步至 `2.3.1`

### Docs
- **开发规范补充** - `CONTRIBUTING.md` §3.2 新增临时文件统一目录约定，§6.3 / §9.2 补门禁检查；`README.MD` / `docs/README.md` 目录树与常用命令同步
- **项目更名** - 产品显示名统一为「Repo Manager」（旧名 RepoCleaner），全部文档标题、正文、术语表与维护者手册 §1 决策同步；GitHub 仓库地址、Go 模块 / 二进制 / 命令路径按实况保留，待同步清单见 [MAINTAINERS.md §1](./docs/MAINTAINERS.md)
- **文档体系重新规划** - 新增 `docs/TROUBLESHOOTING.md`（症状 → 原因 → 处理）与 `docs/MAINTAINERS.md`（命名 / 仓库设置 / 发布 / 治理 / 已知差距）；`docs/README.md` 文档地图、四处登记规则、版本同步清单与审查清单补齐；根 `README.MD` 移除维护者专属章节并补排障入口
- **文档事实校验** - 修正递归扫描（默认直接子目录、开启后 3 层）、`internal/` 7 个包、`config.ini` 4 键与日志落盘、CLI 单独路径、发布 `needs` 关系、测试覆盖（10 文件 / 31 函数 / 6 包）、门禁命令与 `ci.yml` 对齐；移除无依据的 `Saves 10GB+` / `Auto-Clean` 徽章；代码侧差距登记为 `docs/tasks.md` D1–D6，完成项归档至 `docs/tasks-done.md` 第六节

---

## [2.3.0] - 2026-11-08

### Added
- **递归扫描 monorepo（V1）** - 新增 `-recursive` 命令行参数与 GUI「递归扫描」复选框；`platform.ListProjectDirsDeep` 以 3 层深度枚举深层项目（覆盖 `REPO_ROOT/monorepo/packages/app` 典型结构），跳过 `node_modules` / `.next` / `.git` 等依赖与产物目录，结果排序返回；`config.ini` 支持 `RECURSIVE=true|1|yes` 持久化
- **自定义清理目录（V3）** - `config.ini` 新增 `EXTRA_CLEAN_DIRS`（逗号分隔），并入功能 6 / 7 清理白名单，仅限项目目录内部匹配
- **执行日志落盘（V4）** - 新增 `internal/logs` 文件日志器：CLI 与 GUI 的执行日志同步追加写入可执行文件同目录的 `repo-cleaner.log`
- **文案与帮助** - i18n 新增递归扫描中英文案（`RecursiveLabel` / `RecursiveOn`）；`-h` 帮助补充 `-recursive` 说明

### Changed
- **选项优先级统一** - `DryRun` / `Recursive` / `ExtraCleanDirs` 按「命令行参数 > `config.ini` > 默认关闭」生效（对齐 `OPENSPEC.md` §4.5 / §5.2）
- **文档同步至 v2.3.0** - README 徽章与页脚、`package.json` / `package-lock.json`、`docs/tokens.json`、各 `docs/*.md` 与 `prototype/README.md` 标题同步至 `2.3.0`；被改 Go 文件头注释同步 bump

---

## [2.2.0] - 2026-11-07

### Added
- **Angular / Svelte 缓存清理（V2）** - 功能 7 白名单新增 `.angular`、`.svelte-kit`（v2.2.0 起适合 Vite / Turborepo / Angular / Svelte 项目）；`WarningVite` 双语警告文案同步；新增 `TestCleanAngularSvelteCache`
- **配置示例模板** - 新增 `docs/config.example.ini`

### Changed
- **`config.ini` 不再入库** - 该文件含开发者本机 `REPO_ROOT` 路径，属运行时个人配置：`.gitignore` 排除、移出 Git 跟踪；`OPENSPEC.md` §5.2 / §5.3 / 新增 §9.1a 与 `CONTRIBUTING.md` 目录树同步标注
- **版本号同步** - `internal/buildinfo/version.go`、`package.json` / `package-lock.json`、README 徽章与页脚、`docs/tokens.json`、各 `docs/*.md` 与 `prototype/README.md` 标题同步至 `2.2.0`

### Docs
- **发布规范与落地（`CONTRIBUTING.md` §8.4）** - 新增「发布流程与 Release 自动化」规范并同步落地：GitHub Actions 所有工作流全绿后自动发布 Release；新增 `.github/workflows/ci.yml`（门禁 + GUI 编译验证）与 `.github/workflows/release.yml`（tag `vX.Y.Z` 驱动，gate 重跑门禁 → 三平台矩阵构建 5 目标二进制 → tag 与版本权威源一致性校验 → SHA256SUMS + CHANGELOG 提取说明 → 自动创建 Release）；`docs/README.md` 摘要与 §9.2 审查清单同步；windows/arm64 因 runner 缺交叉工具链暂不产出（§8.4 已标注）
- **全量文档审计** - `SECURITY.md` 从「Windows 批处理工具」改写为 Go 跨平台产品实况（版本表、报告内容、安全边界 `os.ReadDir` 枚举 / dry-run 行为）；`SUPPORT.md` 与 Issue 模板（bug_report / feature_request）版本头同步 2.2.0、报告内容改为跨平台（OS 字段、版本获取方式、复现示例 `RepoCleaner.bat` → `repo-cleaner`）；README 补 Angular / Svelte 适配类型、功能 7 新清理项、`-dry-run` 参数与示例、workflows 目录、构建步骤细化；`CONTRIBUTING.md` §3.1 目录树补 `workflows/`；`OPENSPEC.md` §4.4 菜单示意标注 v1.x 历史来源；`prototype/README.md` 修正「正式」与已弃用的措辞冲突；`docs/README.md` §3 目录树从 v1.x 快照重写为 Go 产品实况（补 `cmd/` / `internal/` / `workflows/` / build 脚本 / 配置示例，`src/` 标注已弃用）、§4 补 Go 门禁与构建命令、§1 文档地图补 `config.example.ini`

---

## [2.1.0] - 2026-11-07

### Added
- **dry-run 预演模式** - `engine.Options.DryRun` 贯穿功能 1–7：仅输出「将写入 / 将删除 / 将设置环境变量 / 将安装」预演日志，不修改任何文件与环境变量；CLI 新增 `-dry-run` 参数，GUI 新增「预演模式」复选框（会话级选择，不写入 `config.ini`）；预演下危险操作跳过二次确认（对齐 `OPENSPEC.md` §4.7）
- **预演模式单元测试** - `internal/engine/dryrun_test.go` 覆盖功能 1 / 5 / 6 预演行为（不删除文件、不写配置、不执行 npm）与功能 5 失败汇总

### Changed
- **L4 修复** - 功能 5 检查每组 `npm install -g` 退出码，结束后按双语文案汇总失败组并返回错误（CLI 退出码非 0）；单组失败仍不中断后续组
- **版本号同步** - `internal/buildinfo/version.go`、`package.json` / `package-lock.json`、README 徽章与页脚、`docs/tokens.json`、各 `docs/*.md` 与 `prototype/README.md` 标题同步至 `2.1.0`

---

## [2.0.2] - 2026-11-06

### Added
- **执行日志国际化** - `internal/i18n/log.go` 新增 zh / en 执行日志字典，`engine` / CLI / `nogui` 提示统一走 `i18n.Logs()`，切换语言后日志同步生效
- **GUI 关于区** - 主窗口顶部新增「关于」按钮弹窗，版本与构建信息仍只在页脚展示
- **macOS 隐藏属性** - `internal/platform` 的 Unix 实现补齐 `chflags hidden/nohidden`，命令缺失时降级为点前缀隐藏

### Changed
- **迁移收尾规范同步** - `OPENSPEC.md` 按 Go 实现重写功能 / 交互 / 兼容性描述；`CONTRIBUTING.md` §6.3 与 PR 模板改为 Go 门禁；README 修正唯一版本源与二次确认表述
- **交叉编译脚本** - `scripts/build.ps1` / `build.sh` 显式启用 CGO 并检查目标交叉编译器，缺工具链时跳过并警告，不静默产出不可运行文件
- **测试装置拆分** - `internal/engine/engine_test.go` 拆出 `testkit_test.go`，两个文件均 ≤200 行

### Fixed
- **删除类测试隔离** - `stubPlatform` 覆盖 `DefaultRepoRoot()` 为 `t.TempDir()`，测试不再触碰真实 `E:\Github`
- **功能 7 白名单断言写反** - 修正 `TestCleanViteCache` 对 `node_modules` 的保留断言，Go 门禁恢复全绿
- **吞错处理** - GUI 语言 / 配置保存、CLI 保存配置与 Windows `setx` 清空不再静默忽略错误

### Docs
- **迁移任务归档** - `docs/tasks.md` 的 G01–G21 全部回填完成并归档至 `docs/tasks-done.md`
- **版本号同步** - `internal/buildinfo/version.go`、`package.json` / `package-lock.json`、README 徽章与页脚、`docs/tokens.json`、各 `docs/*.md` 与 `prototype/README.md` 标题同步至 `2.0.2`

---

## [2.0.1] - 2026-11-06

### Added
- **应用页脚构建标识** - Go Fyne 主窗口与已弃用 Web 参考界面的页脚统一展示 `vX.Y.Z · build yymmddhhmm`（10 位）；Go 构建脚本以 `-ldflags -X` 注入 `internal/buildinfo.BuildID`，未注入时从 VCS 构建时间推导，仍缺失则仅显示版本号
- **页脚格式单元测试** - `internal/buildinfo/version_test.go` 校验 `Footer()` 格式、回退与 `yymmddhhmm` 布局

### Changed
- **build 编号格式** - `next.config.ts` 由 12 位 `yyyymmddhhmm` 改为 10 位 `yymmddhhmm`；`internal/buildinfo.Footer()` 成为页脚文本唯一来源，CLI `-h` 改用「页脚文本 + VCS 短提交号」
- **规范同步** - `CONTRIBUTING.md` §8.2、`DESIGN-SYSTEM.md` §3.0 / §3.2 / §8、`OPENSPEC.md` §4.6、README 明确页脚为唯一展示位置、10 位格式、构建期注入与回退规则
- **版本号同步** - `internal/buildinfo/version.go`、`package.json` / `package-lock.json`、README 徽章与页脚、`docs/tokens.json`、各 `docs/*.md` 与 `prototype/README.md` 标题同步至 `2.0.1`

### Fixed
- **页脚版本重复前缀** - `internal/ui/ui.go` 原 `"v"+buildVersion()` 输出 `vv2.0.0 · ...`，改为直接渲染 `buildinfo.Footer()`

---

## [2.0.0] - 2026-11-05

### Added
- **产品迁移至 Go（重大版本）** - 新增 Go 模块（`go.mod` + `cmd/repo-cleaner` + `internal/`），产品本体由 `RepoCleaner.bat` 迁移为 Go 编译的跨平台可执行文件 `repo-cleaner`（Windows / macOS / Linux 单二进制，无第三方运行时依赖）
- **Go 分层架构** - `internal/platform`（OS 差异抽象：目录扫描、删除、隐藏属性、环境变量持久化，按 `build tag` 分 Windows / Unix 实现）/ `internal/engine`（功能 1～7 平台无关业务）/ `internal/config`（`config.ini` 读写）/ `internal/i18n`（中英文案）/ `internal/ui`（Fyne GUI）
- **Fyne 桌面 GUI** - 主窗口功能按钮 1–7、语言实时切换、危险操作二次确认弹窗、结果日志区、关于区（版本 + 构建信息）
- **跨平台能力** - 功能 3 / 4 的隐藏属性按平台实现（Windows `attrib`、macOS `chflags`、Linux 点前缀 + 只读位）；`NODE_PATH` 持久化按平台实现；默认目录 Windows `E:\Github`、Unix `~/Github`
- **单元测试** - `internal/engine` / `internal/config` / `internal/i18n` 纯逻辑测试与 `internal/platform` 临时目录集成测试（`go test ./...`）
- **交叉编译脚本** - `scripts/build.ps1` / `scripts/build.sh` 一键产出 Windows（amd64 / arm64）、macOS（amd64 / arm64）、Linux（amd64 / arm64）单文件可执行程序

### Changed
- **L1 修复** - `.npmrc` 的 `tmp=` 值加引号，兼容含空格的 `TEMP` 路径（v1.x 已知限制，见 `OPENSPEC.md` §7.3）
- **版本单一来源** - 迁移至 `internal/buildinfo/version.go` 的 `Version` 常量；`package.json` 保持同步
- **弃用旧版** - `RepoCleaner.bat` 标记为已弃用（保留兼容）；`src/` Next.js 参考界面标记为已弃用（纯展示，不执行真实清理）
- **文档同步至 v2.0.0** - `OPENSPEC`（架构 / 功能 / 交互 / 技术 / 兼容 / 验证）、`CONTRIBUTING`（Go 环境 / 目录 / 风格 / 版本 / 审查 / 安全）、`DESIGN-SYSTEM`（Fyne 界面章节）、根 `README`（跨平台使用 / 构建 / 结构）
- **版本号同步** - README 徽章与页脚、`package.json` / `package-lock.json`、`docs/tokens.json`、各 `docs/*.md` 与 `prototype/README.md` 标题同步至 `2.0.0`

### Security
- 删除目标仍只来自目录枚举（`internal/platform` 层），用户输入仅用于指定 `REPO_ROOT`；危险操作保留二次确认

---

## [1.2.6] - 2026-11-04

### Added
- **Community Health Files 全套（`.github/`）**
  - `CODE_OF_CONDUCT.md` — 基于 Contributor Covenant v2.1 的中文行为准则（承诺/标准/执行责任/范围/举报/四级执行指南/归属）
  - `SECURITY.md` — 安全策略：支持版本、GitHub Security Advisories 私密报告渠道、删除类工具的安全边界、不属于漏洞的情形、不承诺固定 SLA
  - `SUPPORT.md` — 提问前自查表、有效 Issue 应含信息、不适用渠道与免责
  - `FUNDING.yml` — 赞助配置占位（全注释，未填写任何账号）
  - `CODEOWNERS` — 默认审查人（用户名取自 remote 实查的 `sutchan`）
  - `ISSUE_TEMPLATE/config.yml` + `bug_report.yml` + `feature_request.yml` — Issue Forms，含脱敏提示、隔离目录复现确认与「安全漏洞勿公开」引导
- **PR 模板完善** — 补充行为准则 / 安全策略入口与贡献者确认项

### Changed
- **不复制贡献规范** — GitHub 已识别 `docs/CONTRIBUTING.md`，故 `.github/` 不再创建 `CONTRIBUTING.md` 副本（避免两处维护及优先级遮盖）；同时遵守「禁止创建 `.github/readme.md`」约定。README / LICENSE / CHANGELOG 继续留在根目录
- **文档同步** — `docs/README.md` 新增 §1.1 Community Health Files 归属表与维护约定，`docs/CONTRIBUTING.md`、`docs/OPENSPEC.md`、根 `README.MD` 的文档地图与目录树补齐 `.github/` 清单；README 新增「社区与贡献」章节
- **版本号同步** — `package.json`、`package-lock.json`、README 徽章与页脚、`docs/tokens.json`、各 `docs/*.md` 与 `prototype/README.md` 标题同步至 `1.2.6`

### Security
- `SECURITY.md` 明确「路径穿越 / 绕过二次确认 / 删除越界」值得私密报告，并列出既有的路径来源限制与二次确认机制
- `FUNDING.yml` 保留全注释占位，不填写未经核实的账号、邮箱或承诺响应时间；所有模板均提示日志脱敏与隔离目录复现

---

## [1.2.5] - 2026-11-04

### Added
- **建立 `docs/` 文档体系** - 将 `OPENSPEC.md`、`CONTRIBUTING.md` 从根，`DESIGN-SYSTEM.md`、`tokens.json` 从 `prototype/` 统一迁入 `docs/`；新增 `docs/README.md` 文档中心（文档地图、职责边界、按角色阅读路径、仓库结构速览、维护约定、术语速查）
- **完整开发规范 `docs/CONTRIBUTING.md`** - 明确编码风格、命名约定、目录组织、语义化 id、提交信息格式（type 九类）、分支管理、代码审查流程与清单、版本号规则、文档维护约定、术语表、安全红线
- **PR 审查模板** - 新增 `.github/PULL_REQUEST_TEMPLATE.md`，把审查清单与质量门禁落地为可勾选模板
- **文档链接校验门禁** - 新增 `scripts/check-doc-links.mjs` 与 `npm run check:docs`，逐段比对真实文件名校验所有 Markdown 相对链接（含大小写），失效返回退出码 1；已纳入提交前检查与 PR 审查清单
- **设计规范差距清单** - `docs/DESIGN-SYSTEM.md` §7 明确列出 G1～G8 规划未实现项，避免设计愿景被当作既成事实

### Changed
- **规格与实现对齐** - 重写 `docs/OPENSPEC.md`：删除易失真的源码行号表与重复版本历史（统一指向 `CHANGELOG.MD`）、补「已知限制」L1～L5、把虚构的「功能全部 ✅ 通过」表改为可执行的门禁命令与手动冒烟清单
- **设计规范与实现对齐** - 修正图标描边（1.5px → 实际 `strokeWidth={2}`）、移除不存在的第三方 Spinner 描述、标注亮色主题/间距/圆角/动效/响应式断点/`a11y` 的实际落地状态
- **统一术语与功能名称** - 全仓库统一 `Next.js` / `Nuxt`、功能 1～7 名称（对齐 `docs/OPENSPEC.md` §3.0）、「仓库根目录 vs 项目根目录」「参考界面应用」「规范文档目录」等表述；同步替换 `RepoCleaner.bat` 中英菜单、`lang.ini` 参考节、`src/lib/data/features.ts` 与 `project-types.ts` 的旧写法（`NextJS`、还原默认/还原、一键安装等），并修正菜单对齐空格；`CHANGELOG.MD` 历史条目按规范保留原貌不改
- **消除冗余** - `prototype/README.md` 精简为原型目录说明并指向 `docs/`；删除 Next.js 模板遗留的 `prototype/.gitignore`（规则已被根 `.gitignore` 覆盖）与误生成的 `prototype/next-env.d.ts`，并在根 `.gitignore` 忽略 `next-env.d.ts` 防止再次误提交
- **版本号单一来源** - `next.config.ts` 从 `package.json` 读取版本并注入 `NEXT_PUBLIC_APP_VERSION` 与 `NEXT_PUBLIC_BUILD_ID`（`yyyymmddhhmm`），`src/app/page.tsx` 页脚展示版本号 + build 编号，注入缺失时回退仅显示版本号
- **演示数据标注** - `src/lib/data/repos.ts` 头注释明确以下为 mock 数据、容量数字为示意，不可作为事实引用
- **版本号同步** - `package.json`、`package-lock.json`（历史停在 1.2.3，一并修正）、README 徽章与页脚、`docs/tokens.json`、各规范文档标题同步至 `1.2.5`

### Fixed
- **README 链接大小写 bug** - README 曾把链接写成小写扩展名的 `CHANGELOG.md`，实际文件为 `CHANGELOG.MD`，在 Linux / GitHub 上会 404；按实际大小写修正
- **产品事实矛盾** - `src/lib/i18n.ts` 页脚文案「跨平台仓库清理工具」与纯 Windows 批处理产品不符，改为「RepoCleaner 项目清洁助手」/「RepoCleaner Project Cleaner」
- **文档路径失效** - 迁移后全量修正各文档的相对链接与目录树，新增链接大小写/层级校验要求
- **繁简混用** - 修正 `OPENSPEC.md` 中的「現有的」等用字

---

## [1.2.4] - 2026-11-04

### Docs
- **丰富项目页面信息** - 重写 README，新增目录、功能亮点特性、常见问题 FAQ、GitHub 仓库信息（推荐描述 / 主页 / 话题标签）、目录结构等章节，使项目页面更完整
- **补充 LICENSE** - 仓库声明 MIT 许可但缺失 LICENSE 文件，新增标准 MIT 许可证文本（含 `./LICENSE` 链接）

### Changed
- **版本号同步** - package.json 与 README 徽章统一至 `1.2.4`

---

## [1.2.3] - 2026-11-04

### Changed
- **应用提升至仓库根** - 将 Next.js 参考界面从 `prototype/` 提升到根目录（`src/` + 根级 `package.json` / `next.config.ts` / `tsconfig.json` / `postcss.config.mjs` / `eslint.config.mjs` / `public/`），`prototype/` 仅保留设计规范与令牌（`DESIGN-SYSTEM.md` / `tokens.json` / `README.md`）
- **package.json 更名** - `name` 由 `prototype` 改为 `repo-cleaner`，版本同步至 `1.2.3`
- **文档对齐新结构** - README「原型」章节、OPENSPEC §4.2 文件结构同步根级应用布局

### Fixed
- **prototype 客户端边界（P0）** - `src/app/page.tsx` 补充 `"use client"`，否则 App Router 下 `useState` 会在 `next build` 阶段报错，应用无法运行
- **构建期联网依赖** - `layout.tsx` 移除 `next/font/google` 的 `Inter`（离线/沙箱环境拉取字体会导致构建失败），改用 `font-sans` 系统字体令牌，对齐 DESIGN-SYSTEM 字体规范
- **违反设计令牌规范** - 页面与组件中的硬编码颜色（`bg-[#0d1117]` / `text-gray-100/400/500` / `bg-[#26262a]` / `bg-[#0d0d0f]`）全部替换为 `bg-background` / `text-foreground` / `text-muted-foreground` / `bg-muted` 等令牌工具类，消除散落硬编码
- **功能4 恢复 NextJS 缓存失效（P1）** - `RepoCleaner.bat` 删除被设为 隐藏+系统+只读 的 `.next` 文件时，`del` 多 `/a:` 过滤仅末项生效且默认不删隐藏/系统文件，导致恢复静默失败；改为先 `attrib -h -s -r` 清除属性再 `del /f /q`
- **版本号统一** - README 徽章、package.json、lang.ini 头、bat 头、各源文件头注释、`tokens.json`、`DESIGN-SYSTEM.md`、`page.tsx` 页脚同步至 `1.2.3`

### Security
- bat 删除操作路径仍仅来自 `for` 目录枚举变量并带引号，未引入任意路径执行风险

---

## [1.2.2] - 2026-08-13

### Fixed
- **prototype 编译失败（P0）** - `page.tsx` 引用不存在的 `scanResults`/`tweaks`、`AlertTitle`/`AlertDescription`、`variant="default"`、`Tabs defaultValue` 等导致 20 个 TS 错误；新增 `src/lib/data/repos.ts`（扫描结果/优化建议）并补全 `alert/button/tabs` 组件 API，`tsc --noEmit` 恢复通过
- **数据层拆分** - `src/lib/data.ts`（236 行）按职责拆为 `src/lib/data/`（features/project-types/steps/repos + barrel），消除与 `src/lib/i18n.ts` 的双 i18n 冲突，保持 `@/lib/data` 导出契约不变
- **`page.tsx` 超限拆分** - 212 行 → 158 行，内联 SVG 图标抽离至 `src/components/icons.tsx`
- **空格路径支持** - 全部 7 处 `for /d` 目录扫描加引号，真正支持含空格的仓库根目录
- **`next.config.ts` 检测** - 功能 3/4 同时识别 `next.config.js` 与 `next.config.ts`（Next.js 15+/16 默认）
- **功能 1 二次确认** - 执行删除前要求输入 Y 确认，避免误删本地 node_modules
- **config.ini 写入修复** - `-lang` 参数与路径保存不再产生重复 `LANG=` 行、不再丢失另一配置项（实测验证）
- **lang.ini 保护** - `-lang` 不再整文件覆盖 lang.ini，避免清空 `[en]/[zh]` 文案节
- **globals.css 版本对齐** - 头注释 v1.2.0 → v1.2.2

### Changed
- **产品名统一** - bat 菜单/`lang.ini`/prototype `i18n.ts` 统一为「RepoCleaner 项目清洁助手」
- **文档对齐实现** - `DESIGN-SYSTEM.md` 更新实际组件/图标/交互；README 修正资源表述（`data/` 目录与 `tokens.json`）；OPENSPEC 更新功能规格与文件结构；重写 prototype/README.md（移除 Next.js 默认模板）
- **新增 `tokens.json`** - 设计令牌与 `DESIGN-SYSTEM.md` §2 及 `globals.css` CSS 变量一致
- **仓库卫生** - 删除 prototype 残留的 `%USERPROFILE%/` npm 缓存、日志与 `tsconfig.tsbuildinfo`；根 `.gitignore` 忽略 `.codebuddy/`

### Security
- 路径校验沿用 `for` 目录枚举 + `if exist` 白名单，本次未引入任意路径执行风险

---

## [1.2.1] - 2026-08-12

### Fixed
- **config.ini 去重** - 删除重复的 `LANG` 行与尾部多余空行/空格，避免 bat 读取 `if exist` 路径误判
- **prototype 页面重构** - 重写 `page.tsx`，接入真实 7 项功能数据与 `src/lib/data.ts` 单一数据源，移除 Next.js 默认模板占位内容
- **prototype 图标零依赖** - 用内联 SVG 图标组件替换外部 `lucide-react` 依赖，消除未安装依赖导致的构建失败，符合"无外部依赖"理念
- **prototype 版本号** - 修正 package.json/DESIGN-SYSTEM 中散落的 v0.1.0，统一为 v1.2.1

### Added
- **prototype i18n 双语切换** - 新建 `src/lib/i18n.ts`，顶部语言开关（中/EN）实时切换全部文案，翻译键全覆盖，对齐 bat 的 i18n 行为
- **语义化容器 id** - prototype 所有 UI 容器/区块加 `id`（如 `repo-cleaner-app`、`overview`、`main-tabs`、`repo-card-<name>`、`security-note`），便于调试定位与无障碍访问
- **根 `.gitignore`** - 忽略 npm 误存缓存（`%USERPROFILE%/`、`.npm-cache/`）、日志与构建产物
- **prototype type-check 脚本** - package.json 新增 `type-check`（tsc --noEmit）

### Changed
- **版本号统一** - README 徽章、RepoCleaner.bat 头、lang.ini 头、prototype（package.json/layout/data 等头注释）全部同步至 v1.2.1

### Security
- bat 删除操作路径均带引号且来自 `for` 目录枚举变量，未引入任意路径执行风险
- `%USERPROFILE%/` 误存缓存已通过 `.gitignore` 忽略，避免将 npm 缓存误提交

---

## [1.1.0] - 2026-08-12

### Fixed
- **消除命令行参数解析重复代码** - 将 7 个 `ARG_RUN_1~7` 统一为单标签 `RUN_ARG_FUNCTION` 分发，对齐 OPENSPEC 2.2
- **i18n 缺口补全** - `lang.ini` 英文节补齐 `MENU_OPTION7`，修正 `MENU_CHOOSE` 范围 `[0-6]`→`[0-7]`
- **交互式路径输入国际化** - 硬编码 `Enter full path: ` 改为 `PATH_INPUT` 变量，支持中英文切换（OPENSPEC 2.3）
- **config.ini 修复** - 去除 `REPO_ROOT=E:\Github` 值末尾多余空格，避免 `if exist` 误判路径不存在
- **版本号统一** - README 徽章、lang.ini 头、CHANGELOG 同步至 v1.1.0

### Security
- 路径校验沿用 `if exist` 白名单，未引入任意路径执行风险

---

## [1.0.1] - 2025-03-19

### Added
- **多语言支持** - 支持中文/英文切换，可通过 `lang.ini` 配置
- **功能7: 清理 Vite/构建缓存** - 新增清理 `.vite`、`dist`、`.turbo` 等构建缓存
- **智能目录选择** - 支持命令行参数、配置文件、交互式选择三种方式
- **首次运行语言选择** - 启动时显示语言选择菜单
- **自动保存配置** - 可将目录配置保存到 `config.ini`

### Improved
- **功能1增强** - 启用全局 node_modules 时自动清理现有本地 `node_modules` 目录
- **.npmrc 配置优化** - 添加 cache 和 tmp 配置项
- **用户交互** - 改进提示信息和错误处理

---

## [1.0.0] - 2025-03-18

### Added
- **功能1: 启用全局 node_modules** - 项目永不生成本地依赖文件夹
- **功能2: 还原默认 Node 配置** - 恢复系统原始状态
- **功能3: 清理 & 禁用 .next 缓存** - 禁止 NextJS 生成缓存目录
- **功能4: 还原 NextJS 缓存** - 恢复正常编译
- **功能5: 一键安装常用全局依赖** - React/Vue/Next/axios 等开发库
- **功能6: 一键清理所有项目缓存** - 删除 node_modules/.next/dist/build
