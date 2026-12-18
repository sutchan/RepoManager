# Repo Manager 已完成任务 (docs/tasks-done.md)

> 最后更新：**2026-12-18**（新增第二十八节：依赖安全修复——`npm audit fix --force` 消除全部 15 个漏洞，`next` 升 16.5.3，全套门禁通过）
> 本文件归档已完成的任务（来源：用户初始 8 项综合审查任务 + 后续 v1.2.3–v1.2.6 演进 + 本轮剩余任务 + v2.0.0 Go 迁移清单 + v2.3.1 文档体系重新规划 + v2.3.2 任务核查 + v2.3.5 审查复核 + v2.3.8 文档标准化 + v2.3.10 冗余清理 + v2.3.12 剩余任务收口 + v2.3.16 代码审查修复 + 2026-11-29 CI 实证与测试加固 + v2.3.17 任务清单收口与发布门禁实证 + v2.3.18 Release 归档嵌套目录 + v2.3.19 GUI 启动递归修复 + v2.3.20 Windows 双窗口修复 + v2.3.21 展示页重构 + v2.3.22 全仓审查与语义化 id 收口 + v2.3.22 全功能复查）。
> 未完成事项只在 [tasks.md](./tasks.md) 维护。
> 结构说明：最新批次（二十八→十）按倒序置顶，随后为一～九历史批次；编号沿用归档批次，不按出现顺序排列。

## 二十八、依赖安全修复归档（2026-12-18）

| ID | 任务 | 优先级 | 状态 | 结果 |
|----|------|--------|------|------|
| DEP1 | 修复 npm 依赖漏洞（用户「继续」指令，方向 / 策略经弹窗确认） | P1 | 已完成 | 基线 `npm audit` 15 个漏洞（2 critical：`next` 16.3.0 多项 RCE / `cross-spawn` Windows 命令注入；5 high：`brace-expansion` / `js-yaml` / `sharp` / `source-map-js` / `zod`；8 moderate：`@typescript-eslint/*` / `minimatch` / `semver` 等）。钉死版本使非强制 `npm audit fix` 无效（dry-run 实证），按用户选定策略执行 `npm audit fix --force`：`next` 16.3.0 → `^16.5.3`（`eslint-config-next` 保持 16.3.0），改 29 包，`npm audit` 复核 `found 0 vulnerabilities`。未改 Go 源码与产品版本（未发布不另 bump，保持 2.3.24）。全套门禁通过：root-clean / version / docs（391 链接）/ i18n（5/5）/ asset-refs / lint / type-check / next build（Next 16.5.3，6 路由）/ check:seo 全绿；Go gofmt（LF 副本）复核为空。 |

## 二十七、项目进度审查与接力指令归档（2026-12-18）

| ID | 任务 | 优先级 | 状态 | 结果 |
|----|------|--------|------|------|
| N9 | 审查项目进度并在根目录创建适配本项目的 `PROMPT.md` | P2 | 已完成 | 进度审查：以 `docs/tasks.md` / `docs/tasks-done.md` / CHANGELOG 实证——已完成 26 批（A1–A10 / RV1–RV3 / D1–D8 / C1–C8 / S1–S18 / T1–T5 / W1 / R1–R2 / N1–N8），当前无进行中 / 待办 / 待验证项；责任人默认为 @sutchan + AI 协作会话，各批次在计划日期内完成，无延期或阻塞项；已知限制（arm64 工具链、本机无 gcc 的 `-race`）登记于 [MAINTAINERS.md §6](./MAINTAINERS.md) 与 ci.yml，不属待办。落地：新增根目录 `PROMPT.md`（状态来源改为 tasks 双文件 + CHANGELOG，验收命令写入 Go + Next.js 完整门禁块，铁律补版本 / 任务单一来源与目录约束）；`scripts/check-root-clean.mjs` 白名单登记 `PROMPT.md`；bump v2.3.23 → v2.3.24，`version:sync` 写全 29 处展示位、`check:version` 零漂移；CHANGELOG 新增 `[2.3.24]`。三项适配取舍（白名单登记 / 状态来源沿用现有文件 / 完整验收命令块）均经用户弹窗选项确认。 |

## 二十六、全仓审查与版本号治理归档（2026-12-16）

| ID | 任务 | 优先级 | 状态 | 结果 |
|----|------|--------|------|------|
| N8 | 审查项目（缺陷与安全 / 规范与原型对齐 / 版本号一致性 / 功能完整性），识别即修复并提交推送 | P1 | 已完成 | 用户指令（2026-12-16，四维范围经选项确认）。基线：仓库 `8a3e709`（v2.3.22），gofmt / vet(nogui) / go test(nogui 8 包) / build(nogui+ci) / lint / type-check / next build / check:seo / check:docs / check:root-clean / check:i18n / check:asset-refs 全过，源码 0 个超 200 行文件。发现并修复：① 版本号靠 15+ 处手工同步且已漂移（`docs/INSTALL.md` 自检示例 v2.3.17、`CODE_OF_CONDUCT` / `SUPPORT` 标题 v2.2.0），新增 `scripts/version.mjs`：`check:version` 校验 29 处全局展示位（文本按「只捕获版本号」正则、JSON 结构化读取，规则失配即判定失败），`version:sync` 一键写回（文本就地替换不重排、`package-lock.json` 仅两行变化）；② `check:i18n` 脚本已存在但从未进 CI，与「文案漂移由 CI 拦截」表述不符，补入 `gate`；③ `CONTRIBUTING §2` 与 `ci.yml` 漂移（缺 lint / type-check / build / check:seo，且把门禁内命令写成「不属于核心门禁」），清单重新对齐并去掉「13 步」硬计数（§6.3 / §9.2 同步）；④ 4 份文档称远程为 `sutchan/RepoCleaner.git`，实况 `sutchan/RepoManager.git`，按 `git remote -v`（2026-12-16）修正并刷新实查日期；⑤ `runCLI` 失败路径 `os.Exit(1)` 跳过 defer，日志句柄未关闭，改为退出前显式 `Close()`（幂等）。功能冒烟：`-dry-run 1·3·4`、实跑 3（写占位并设只读）/ 4（恢复可写）/ 6 / 7、`-json` 单对象、非法功能号退出 1、非交互确认退出 1、根目录 `/` 拒绝、`EXTRA_CLEAN_DIRS=../escape` 穿越探针未越界，均符合 `CLI-REFERENCE` §2 / `OPENSPEC` §3 契约。bump v2.3.22 → 2.3.23，由 `version:sync` 一次写全展示位（含 13 份文档标题、README 徽章 / 版本表 / 页脚、tokens、SECURITY 支持版本、落地页 version.js）。 |

> 来源：2026-12-16 用户直接指令（审查项目）。本轮同时确立版本号两层治理模型（全局展示位机器校验 / 文件自版本不校验），详见 [CONTRIBUTING.md §8.2](./CONTRIBUTING.md)。

---

## 二十五、站点 SEO / GEO 优化归档（2026-12-10）

| ID | 任务 | 优先级 | 状态 | 结果 |
|----|------|--------|------|------|
| N7 | 为站点所有页面制定并落地 SEO / GEO 方案（每页元信息、URL 与标题层级、内链、robots / sitemap / 结构化数据、GEO 内容规则、性能 / 移动端 / a11y、跨页关键词分工与校验机制） | P1 | 已完成 | 用户指令（2026-12-10）。基线核实：站点只有 `/` 一页；`layout.tsx` 仅有 title / description / keywords 与基础 OG，无 canonical、无 og:image、`twitter:card=summary`；无 `robots.txt` / `sitemap.xml` / `manifest` / JSON-LD；首页为 `"use client"`，无法导出页面级 `metadata`；无 skip link，正文区块缺少 `aria-labelledby`。落地：① `src/lib/seo/site.ts` 集中站点常量、`PAGES` 注册表（路径 / title / description / keywords / priority / changefreq）与 `absoluteUrl`，sitemap 与校验脚本共用同一来源；② `src/lib/seo/jsonld.ts` 提供 `WebSite` / `SoftwareApplication` / `FAQPage` / `BreadcrumbList` / `AboutPage` 构造器，首页与 about 的软件实体共用 `@id`；③ 首页拆为服务端 `src/app/page.tsx`（页面 metadata + 3 段 JSON-LD）+ 客户端 `src/components/landing/home-view.tsx`，交互逻辑不变；④ 新增 `/about` 静态服务端页（面包屑、`<dl>` 事实表、能力边界、版本权威源、一句话引用 + BibTeX、相关链接），数据在 `src/lib/seo/about.ts`；⑤ 新增 `robots.ts`（Allow / + Disallow `/_next/`、`/api/` + Sitemap + Host）、`sitemap.ts`（2 URL）、`manifest.ts`，OG 图 `public/og/repo-manager.png`（1280×640，118 KB，复用仓库社交预览资产）；⑥ `layout.tsx` 增加 `metadataBase`、canonical、OG / Twitter 大卡、`robots`（`max-image-preview:large`、`max-snippet:-1`）、manifest 与 `skip-to-content`；页面级 metadata 覆盖 title / description / keywords / canonical / og:url；⑦ `SiteHeader` 用 `usePathname` 支持二级页（跨页锚点、无 `onLangChange` 时隐藏语言切换、`aria-current`），各区块补 `aria-labelledby` 与 `*-eyebrow` / `*-lead` / 卡片 `-title` / `-desc` id，语言按钮补 `lang`；⑧ `next.config.ts` 增加 `poweredByHeader: false`、`compress`、`nosniff` / `Referrer-Policy` / `X-Frame-Options` / `Permissions-Policy` 与 OG 图一年强缓存；⑨ 新增 `scripts/check-seo.mjs` + `npm run check:seo`（title / description 唯一与长度、单一 H1、canonical、OG / Twitter、JSON-LD 可解析与必需类型、页内锚点、robots / sitemap / manifest / OG 图），CI `gate` 增加 lint → type-check → build → check:seo；⑩ 新增 `docs/SEO-GEO-SITE.md`（页面与关键词分工、URL 规则、H1–H6 映射、内链图、抓取与索引、hreflang 决策、结构化数据映射、GEO 写作规则、性能 / a11y 预算、校验项、前后对比、上线后验证与 GEO 复测问题），同步 `SEO-GEO.md` 交叉引用、`DESIGN-SYSTEM.md §3.2`、`docs/README.md` 与 CHANGELOG。门禁：lint（0 error）/ type-check / next build（`/`、`/about`、`/robots.txt`、`/sitemap.xml`、`/manifest.webmanifest` 全部静态预渲染）/ check:seo（2 页 + robots + sitemap + manifest + OG 全合规）/ check:docs / check:root-clean / check:i18n / check:asset-refs 全过。保持 v2.3.22（尚未发布，不另 bump）。 |

> 来源：2026-12-10 用户直接指令（为应用所有页面制定全面 SEO 与 GEO 优化方案）。
> 关键决策：三语文案仍在同一 URL 客户端切换，初始 HTML 只有简体中文，因此**不声明 hreflang**（否则会给引擎「三语同页」的错误信号），只在 `<html lang>` 与 JSON-LD `inLanguage` 如实描述；多语言 SEO 需后续改路由级语言，属独立改造。
> 未纳入范围：`/features` 与 `/cli` 规划页（触发条件与关键词归属已写入 `docs/SEO-GEO-SITE.md` §2，未满足不建，避免薄内容与关键词自相残杀）；社交平台 OG 缓存刷新需上线后手动重抓。

## 二十四、全功能复查与数据安全边界归档（2026-12-08）

| ID | 任务 | 优先级 | 状态 | 结果 |
|----|------|--------|------|------|
| N6 | 审查项目所有功能是否正常（7 项清理能力、CLI / GUI、配置 / i18n / 日志 / 路径安全） | P1 | 已完成 | 用户指令（2026-12-08）：审查并修复 6 处数据安全 / 路径边界缺陷。① 功能 1 原无条件覆盖自定义 `.npmrc`，且写入失败仍删 `node_modules`——改为只识别本工具 5 键配置（`prefix=` / `cache=` / `tmp=` / `global=true` / `prefer-global=true`），自定义配置或 >64 KiB 文件保留，跳过项目并保留依赖，写入失败项目不删 `node_modules`；② `SetUserEnv("NODE_PATH")` 失败原只记警告——改为立即终止并返回错误；③ 功能 2 原删除所有子目录 `.npmrc`——改为只处理 `IsNodeProject` 目录且只删本工具生成配置；④ 功能 3 / 4 原覆盖或删除用户自建 `.next` 普通文件——新增占位识别（旧版 `"\n"` 或 `repo-manager: .next placeholder; run function 4 to restore\n"`），非占位文件与符号链接跳过；⑤ 功能 6 原按白名单整体删除 `.next`，用户普通文件同样被删——改为与功能 3 / 4 同一识别口径，只删本工具占位；⑥ `NormalizeRoot("E:\\")` 原退化为当前目录，`-dry-run 6 E:\` 实际扫描当前仓库——改为保留盘符根语义并由 `ValidateRoot` 拒绝（`E:` / `E:\` / `E:/` 三种输入均验证）。新增 `internal/engine/data_safety_test.go` 7 个回归测试（自定义 `.npmrc` 保留、`.npmrc` 不可写不删依赖、功能 2 只删本工具配置、功能 3 / 4 保留用户 `.next`、功能 6 保留用户 `.next`、旧版占位删除、`NODE_PATH` 失败终止），`platform_test.go` 补盘符根断言；`engine.go` 由 313 行拆为 `engine.go` / `npmrc.go` / `nodeconfig.go`，全部 Go 源码 ≤200 行。门禁：gofmt（空）/ vet(nogui) / test(nogui 8 包，含 `node_modules` 中的 Go 包 `flatted` 无测试文件但通过) / test(ci ui) / build(nogui+ci) / lint / type-check / next build 全过；CLI 冒烟覆盖 `-version` / `-h` / `-dry-run 1·2·3·4·5·6·7` / 实际 3·4·6·7 / `-json 3` / 非法功能号 / 非交互确认 / 盘符根拒绝；`EXTRA_CLEAN_DIRS=../outside` 路径穿越探针 `outside/secret.txt` 未被删除。保持 v2.3.22（尚未发布，不另 bump）；文档同步 `OPENSPEC` §3.1–§3.4 / §7.1 / §9.3、`ARCHITECTURE` §6.1–§6.2、`PRODUCTION-READINESS` §2.1、`CHANGELOG` `[2.3.22]`。 |

> 来源：2026-12-08 用户直接指令（审查项目所有功能是否正常）。
> 核验口径：本机 `CGO_ENABLED=0`，普通 `go test ./...` 因 Fyne / OpenGL 构建约束失败属环境限制，按 CI 口径以 `-tags nogui` + `-tags ci` 验证；默认 GUI 完整编译仍由 CI `gui-build` job 负责。

## 二十三、全仓审查与语义化 id 收口归档（2026-12-02）

| ID | 任务 | 优先级 | 状态 | 结果 |
|----|------|--------|------|------|
| N5 | 审查代码 bug / 语法 / 安全 / 性能，对齐规范与 `prototype/`，补语义化 id，拆分 >200 行源码，测核心流程，同步文档与版本并提交推送 | P1 | 已完成 | 用户指令（2026-12-02）：全仓审查并对齐 `docs/` 规范、补 id、拆文件、测功能、更新文档、bump 版本、提交推送。审计与修复：① `-h` 原先在 `config.Load` 之后输出，配置损坏时帮助也不可用——改为先打印帮助再返回（`cmd/repo-manager/main.go`）；② GUI 功能 5（安装全局依赖）仍调用 `resolveRoot` 强制校验 `REPO_ROOT`，目录不存在即被拦截，与 CLI / OPENSPEC §3.5「功能 5 不访问 REPO_ROOT」不一致——改为功能 5 跳过校验并补回归测试；③ 展示页 Header 展示 `vX.Y.Z` 徽章，违反 CONTRIBUTING §8.2「页眉不得出现版本号」——移除徽章（改显 MIT），版本只在 `app-footer` 展示；④ 三语字典 `safetyCardDesc` / `a4` 称「lock 文件不在清理范围」，与功能 6 实际删除 `package-lock.json` / `yarn.lock` / `pnpm-lock.yaml` 冲突——三语改为如实说明「功能 6 会删除 lock 文件，执行前先提交或备份」，`f6d` 同步补「并删除 lock 文件」；⑤ `config.Save` 重写 INI 后不带结尾换行，后续追加键会与末行粘连——补尾换行并加测试断言。性能：功能 1 的 Node 项目筛选由「写 `.npmrc`、删 `node_modules` 两轮 `Stat(package.json)`」改为一次筛出 `projects` 后复用，作用域严格一致。语义化 id：展示页补 `site-nav` / `nav-link-*` / `lang-btn-*` / `header-github` / `hero-badge` / `hero-fact-*` / `hero-term-line-*` / `features-title` / `features-grid` / `feature-more-link` / `safety-title` / `safety-rule-*` / `safety-dryrun-cmd` / `stack-title` / `stack-grid` / `faq-title` / `faq-*-summary` / `faq-*-answer` / `footer-nav` / `footer-link-*`，页脚 id 由 `site-footer` 统一为规范要求的 `app-footer`；`landing/` 补 `landing-skip-link` / `landing-brand` / 导航 7 个 `landing-nav-*` / CTA / `landing-hero-fact-*` / 受众卡 / 技术栈卡 / 更新条目 / 联系链接 id，`app.js` 语言偏好改为仅在点击后写 `localStorage`（初始加载不再落盘），并对空字典做保护。源码行数实算 **0 个超 200 行文件**（最大 `landing/assets/dict.js` 196 行、`internal/ui/runner.go` 185 行）。文档收口：`OPENSPEC` §1 / §2.3 / §4.6 / §5.1–5.2、`CONTRIBUTING` §2.1 / §3.1 / §3.2 / §4.2 / §8.2 与词表、`ARCHITECTURE` 弃用说明与 S14、`docs/README`、`PRODUCTION-READINESS`、`INSTALL`、`MAINTAINERS`、`DESIGN-SYSTEM` §3.2 全部把 `src/` 描述为「产品展示页（Vercel 部署，纯展示）」，删除「已弃用参考界面 / mock 数据」表述；`prototype/README.md` 重写为现状说明；测试计数实算 **25 文件 / 81 函数**（`-tags nogui` 73 + `-tags ci` 8）；CHANGELOG 新增 `[2.3.22]`。版本 bump v2.3.21→v2.3.22 全套展示位（`version.go`、`package.json` / `package-lock.json`、README 徽章与页脚、tokens、14 份文档标题、SECURITY、`landing/assets/version.js` 重生成），改动文件头注释同步 v2.3.22。门禁：gofmt（空输出）/ vet(nogui) / test(nogui 8 包) / test(ci ui) / build(nogui+ci) / lint / type-check / next build（4 静态路由）/ check:i18n / check:docs（365 链接 0 失效）/ check:root-clean（27 项）/ check:asset-refs 全过；本机 `next start` 渲染核验 12 个关键 id 全部命中、页眉无版本号、版本仅在页脚，1440px 与 520px 截图版式正常。CLI 冒烟（`-tags nogui` 临时构建）：`-version` / `-h` 正常；`-json -dry-run 6` 列出 `node_modules` 与 `package-lock.json` 且文件未动；实跑 6（stdin 回 `y`）仅删 `node_modules` + `package-lock.json`、保留 `package.json`；非法功能号 `9` 退出 1；分离 stdout/stderr 验证 `-json` 输出为单个可解析 JSON、确认提示只走 stderr |

> 来源：2026-12-02 用户直接指令（全仓审查、对齐规范、补 id、拆文件、测功能、同步文档、bump 版本、提交推送）。
> 核验口径：`next start` + `Invoke-WebRequest` 直取 HTML 断言 id 与版本位置（React 服务端渲染会插入 `<!-- -->` 注释，版本匹配按 `2.3.22` 而非完整字符串）；Chrome 无头最小窗宽约 500px，520px 截图用于确认窄屏无横向溢出，390px 截图仍属工具假象。

## 二十二、产品展示页重构归档（2026-12-02）

| ID | 任务 | 优先级 | 状态 | 结果 |
|----|------|--------|------|------|
| N4 | 重构 `https://repo.appti.cn/` 展示页：去 mock、三语、暗色版式、真实功能事实 | P1 | 已完成 | 用户指令（2026-12-02）：优化项目展示页面。核实线上站点为仓库根 `src/` 的 Next.js 16 应用（Vercel 预渲染；`/assets/version.js` 返回 404，证明不是 `landing/` 静态稿），原页面是一屏 mock 仪表盘：虚构 4 条仓库扫描结果（next-dashboard / vue-admin / react-portfolio / node-api）、示意容量（1.2GB / 860MB / 540MB）与「移除 lock 文件」建议（与锁文件必须入库的仓库规范冲突）。重构为正式产品展示页：Hero（三平台 / 三语 / 单二进制 / 7 项功能四条事实 + 终端预演示例）、7 项功能卡（编号 = CLI 参数，末行补文档 CTA 卡成 3×3 网格）、安全 4 条 + `-dry-run` 提示卡、三步快速开始（含 GUI / CLI 两卡）、技术栈 4 格、4 条 FAQ、版本页脚；区块拆入 `src/components/landing/{header,hero,features,safety,start,stack,faq,footer}.tsx`（单文件 ≤200 行），删除 `src/lib/data/repos.ts`，结构元数据集中 `src/lib/data/showcase.ts`（无虚构数字）。i18n 拆为 `src/lib/i18n/dict.{zh,zh-hant,en}.ts`（各约 90 键），`src/lib/i18n.ts` 只留 `Dict` 类型契约 / `SUPPORTED_LANGS` / `HTML_LANG` / 聚合；`scripts/i18n-parity.test.mjs` 增「`Dict` 类型键 ↔ 三字典顶层键」双向比对并保留 landing 两条断言。交互与可访问性：三语分段按钮（`aria-pressed` + `aria-label`）、`localStorage` 键 `repo-manager-lang` 记忆、`document.documentElement.lang` 同步、语义化 id 锚点、原生 `<details>` FAQ、`scroll-behavior` / `scroll-padding-top` / `prefers-reduced-motion` 降级；`layout.tsx` 补 `metadata` OG 与 `viewport.themeColor`。门禁：`npm run lint`（修复 React 19 `react-hooks/set-state-in-effect`：改为 `requestAnimationFrame` 延迟应用语言）、`type-check`、`build`（静态预渲染通过）、`check:i18n`（5 项）、`check:docs`（361 链接 0 失效）、`check:root-clean`、`check:asset-refs` 全过；本机 `next start` + Chrome 无头截图核对 1440px / 500px 版式（移动端仅 Chrome 最小窗宽限制，实际布局无横向溢出）。版本 bump v2.3.20→v2.3.21 全套展示位（`version.go`、`package.json` / `package-lock.json`、README 徽章与页脚、`docs/tokens.json`、14 份文档标题、`.github/SECURITY.md`、`landing/assets/version.js` 由 `npm run landing:version` 重生成、CHANGELOG `[2.3.21]`）；`DESIGN-SYSTEM.md` 更正 `src/` 定位（产品展示页而非「已弃用参考界面」）并重写 §3.1 / §3.2 / §4 / §5 / §6 / G4 / G6 / G7，`landing/README.md` 标注线上落点为 `src/` 应用 |

> 来源：2026-12-02 用户直接指令（优化 `https://repo.appti.cn/` 项目展示页）。先核实托管来源与页面现状，再重构 + 门禁 + 版本同步 + 文档收口一次完成。
> 线上核验（2026-12-02 10:30）：push `cfa6f2d` 后 Vercel 提交状态 `success`（Deployment has completed）；以 `Cache-Control: no-cache` 直取 `https://repo.appti.cn/`，HTML 37,732 字节，`<title>` 为「Repo Manager · 让前端项目保持干净」，正文含新 Hero 文案与 7 项功能卡，页脚版本 `2.3.21`、当日 build 号 `261202****`；旧 mock 文案（「移除 lock 文件」/ v2.3.20）不再出现。注：裸路径在切换后数分钟内仍可能命中 Vercel 预渲染缓存，带查询串请求曾先返回新版。

## 二十一、Windows 启动双窗口修复归档（2026-11-30）

| ID | 任务 | 优先级 | 状态 | 结果 |
|----|------|--------|------|------|
| N3 | Windows 启动去除额外控制台窗口，只保留单个 Fyne 程序窗口 | P1 | 已完成 | 用户反馈（2026-11-30，附截图）：启动应用出现两个窗口——左侧 Fyne GUI「Repo Manager」窗口正常，右侧为标题栏显示 exe 路径的黑色空白窗口。根因实证：发布包 `repo-manager-windows-amd64.exe` 按 Windows 控制台子系统链接（PE Subsystem=3 / Windows Console），未传 `-H windowsgui`；双击启动时系统为 console 子系统程序自动分配控制台窗口，与 Fyne 程序窗口并存。源码排查确认 `internal/ui/ui.go` 仅单次 `app.NewWindow`，无第二个 Fyne 窗口创建路径；第二个窗口即系统控制台。修复：三处构建入口对 Windows 目标追加 `-H windowsgui` 链接标志——`.github/workflows/release.yml` build job（按 `GOOS=windows` 条件拼接 LDFLAGS）、`scripts/build.ps1`、`scripts/build.sh`；PE 改为 Subsystem=2（Windows GUI），macOS / Linux 目标链接参数不变。本机实证：旧包 Subsystem=3，加标志新构建 Subsystem=2。文档同步：`ARCHITECTURE.md` 构建注入行、`INSTALL.md` 构建说明、`CONTRIBUTING.md` §8.2 补充 Windows GUI 子系统约定；bump v2.3.19→v2.3.20 全套展示位（含 CHANGELOG `[2.3.20]` 小节、`npm run landing:version` 重生成 version.js）。门禁：gofmt（转 LF 副本复验干净；本机检出为 CRLF 检出物行尾差异，非格式漂移）/ vet(nogui) / test(nogui 8 包) / test(ci ui) / build(nogui+ci) / check:docs / check:root-clean / check:asset-refs / check:i18n 全过。发版验证（tag `v2.3.20` @ `548fc9f` → release run `46379711649` 全绿，同 SHA ci run `46379301648` / `46379711747` 全绿）：Release [v2.3.20](https://github.com/sutchan/RepoManager/releases/tag/v2.3.20) 已发布（4 平台归档 + `SHA256SUMS.txt`）；抽样 `windows-x64.zip` 实测内部 `RepoManager/` 目录含 4 文件、SHA256 `c84025f953f98d9b9cbb8f9f627abfa3fe1bd63ac21427fc0e20d26d36de82f9` 与清单一致，包内 exe Subsystem=2；本机冒烟：进程存活、主窗口标题「Repo Manager」、conhost 子进程 0、可见顶层窗口仅 1 个 |

> 来源：2026-11-30 用户直接指令（启动应用出现两个窗口，要求实现只用一个 exe 程序窗口，附截图）。根因实证、三处构建修复、文档同步、版本 bump、发版与资产抽样 + 本机单窗口冒烟一次完成。本批完成后 [tasks.md](./tasks.md) 无进行中 / 待办任务，亦无待验证项。

## 二十、GUI 启动递归刷屏修复归档（2026-11-30）

| ID | 任务 | 优先级 | 状态 | 结果 |
|----|------|--------|------|------|
| N2 | 修复 Release 构建 Windows GUI 启动即异常（Translation failure 刷屏、窗口不出现） | P1 | 已完成 | 用户反馈（2026-11-30，附截图）：运行 Release 的 `repo-manager-windows-amd64.exe` 后 GUI 不出现，控制台被三行组（`Fyne error: Translation failure` / `message ('Select one') not found in language "zh-Hans"` / `lang.go:99`）刷屏。根因双层：**主因** `internal/ui/ui.go` `newLangSelect` 构造期 `widget.NewSelect` 带回调 + 循环 `SetSelected`，Fyne v2.8.2 `SetSelected`→`updateSelected` 无条件触发 `OnChanged`→`config.Save`+`render()`→重建界面→无限递归（每层各构造一个 Select、各打一条翻译失败日志，`w.ShowAndRun()` 永远走不到）；**次因** Fyne 内置 15 个 base 语种语言包全缺 `(Select one)`/`(Parent)` 译键，go-i18n 对非 en 语言缺键必返 `MessageNotFoundErr`（仅 en 静默兜底），每次构造 Select 打一条 LogError。修复：① 递归断路——`NewSelect(labels, nil)` 构造期不挂回调、先 `SetSelected` 再挂 `OnChanged`，并以 `active` 守卫兑现「选中未变化的语言不触发回调」原设计语义；② 补译——新增 `internal/ui/fyne_lang.go`（`//go:build !nogui`），向 15 个 base 语种幂等补注册两键（zh-Hans 给中文译文，其余沿用英文原文不改可见文案；**刻意不注册 zh-Hant**——半截语言包会让 zh-TW 改匹配 zh-Hant 反致其余键全缺键），注册先于任何 Select 构造执行（`Run()` 与 `newLangSelect` 双入口 + `sync.Once`）。回归测试新增 5 断言 2 函数（构造期不回调 / 构造后变更回调 `i18n.En` / 同语言重复选中不回调 / 15 语种补译数据校验 / zh-Hans 查键返回「(请选择)」且无 Translation failure 日志，locale 用 LC_ALL 环境变量强制后重建 localizer 验证）；测试计数同步 [OPENSPEC.md §9.3](./OPENSPEC.md) / [PRODUCTION-READINESS.md §2.1](./PRODUCTION-READINESS.md) 为 25 文件 / 78 函数（nogui 73 + ci 5）。门禁：gofmt / vet(nogui) / test(nogui 8 包) / test(ci ui 7 测试) / build(nogui+ci) / check:docs / check:root-clean / check:asset-refs / check:i18n 全过；Windows 侧 `go test -tags ci ./internal/ui` 复验 ok。bump v2.3.18→v2.3.19 全套展示位（含 CHANGELOG `[2.3.19]` 小节、`npm run landing:version` 重生成 version.js）。发版验证（tag `v2.3.19` @ `6d72455` → release run `46373563372` 全绿，同 SHA 两条 ci run `46373563445` / `46373531326` 全绿）：Release [v2.3.19](https://github.com/sutchan/RepoManager/releases/tag/v2.3.19) 已发布（4 平台归档 + `SHA256SUMS.txt`），抽样下载 `windows-x64.zip` 实测内部为 `RepoManager/` 目录含 4 文件、本地 SHA256 与 `SHA256SUMS.txt` 一致 |

> 来源：2026-11-30 用户直接指令（三合一：任务清单迁移收口、Releases 嵌套目录、Windows GUI 启动异常截图）。前两件已在 N1（v2.3.18）完结，本批为 GUI 启动缺陷修复；代码修复、回归测试、版本 bump、发版与资产抽样验证一次完成。本批完成后 [tasks.md](./tasks.md) 无进行中 / 待办任务，亦无待验证项。

## 十九、Release 归档嵌套目录归档（2026-11-30）

| ID | 任务 | 优先级 | 状态 | 结果 |
|----|------|--------|------|------|
| N1 | Release 归档内部嵌套 `RepoManager/` 顶层目录 | P1 | 已完成 | 用户指令（2026-11-30）：Releases 下载的压缩包内再嵌套一层目录，命名为 `RepoManager`。改造 `scripts/package-release.sh`：staging 建 `RepoManager/` 子目录收纳二进制与 `LICENSE` / `README.MD` / `config.example.ini`，tar / zip 均以 `RepoManager` 为打包单元（脚本头注释同步 v2.3.18），归档文件名与 `SHA256SUMS.txt` 契约不变；本地 git bash 以假二进制实测 tar 归档含 `RepoManager/` 四文件。文档同步：[INSTALL.md §2.1](./INSTALL.md) 解压说明、[MAINTAINERS.md §3](./MAINTAINERS.md) Release 资产、[CONTRIBUTING.md](./CONTRIBUTING.md) 发布打包行、[PRODUCTION-READINESS.md §6.2](./PRODUCTION-READINESS.md) 四阶段描述；bump v2.3.18 全套展示位。发版验证（tag `v2.3.18` → run `46348165550` ci 绿 + release run 全绿）：Release [v2.3.18](https://github.com/sutchan/RepoManager/releases/tag/v2.3.18) 已发布，抽样下载 `windows-x64.zip` / `linux-x64.tar.gz` 实测内部均为 `RepoManager/` 目录含 4 文件（zip 路径同步验证），本地 SHA256 与发布 `SHA256SUMS.txt` 比对一致 |

> 来源：2026-11-30 用户直接指令（Releases 压缩包嵌套 `RepoManager` 目录）。改造、文档同步、版本 bump、发版与资产抽样验证一次完成；本批完成后 [tasks.md](./tasks.md) 无进行中 / 待办任务，亦无待验证项。

## 十八、任务清单收口与发布门禁实证（2026-11-30）

| ID | 任务 | 优先级 | 状态 | 结果 |
|----|------|--------|------|------|
| S9 | 源码文件头注释版本随改动渐进同步（禁止全仓刷写） | P3 | 已完成（转常态维护规则） | 重评估结论：条目登记的是持续性维护规则而非一次性改动任务，不存在可一次性交付的收尾动作；规则已固化于 [CONTRIBUTING.md §8.2](./CONTRIBUTING.md)（仅被改动文件的头注释随改动同步、禁止全仓刷写、旧版本并存属正常）并持续执行。本轮全仓核验合规：v2.3.16 批次改动的代码文件（`cli.go` / `main.go` / `main_test.go` / `dryrun_test.go` / `failures_test.go`）头注释为 v2.3.16，v2.3.17 批次（`json_output.go` / `version.go` / `release.yml`）为 v2.3.17，无「已改动未同步」残留。收口为常态维护规则并退出任务跟踪，后续由 §8.2 规则约束 |
| R1 | `release` 门禁同 SHA 轮询误判修复 | P1 | 已完成 | `release.yml` 的「Verify all other workflows are green」存在时序竞态：第二段判定 `grep -q '^completed|'` 会命中任何已完成行（含成功行），当「一条已成功完成 + 一条仍在运行」并存时（tag push 同 SHA 同时触发 `ci` 与既有分支触发运行，恰为 T3 验证场景）被误判为失败并立即阻断发布。改为先筛「已结束且非 success」判定失败、仍有运行中则继续等待；五组状态组合（成功+运行中→等待 / 失败+运行中→阻断 / 全成功→放行 / 全运行中→等待 / 成功+失败→阻断）经 git bash 本地验证通过；`release.yml` 头注释同步 v2.3.17。T3 首跑（run `46342284816`）实战验证：该步骤在同 SHA 两条 `ci` 运行（分支触发 + tag 触发）并存时正确等待并放行 |
| R2 | `release` job Release notes 提取失效 | P1 | 已完成 | T3 首跑（run `46342284816`）实证暴露：`awk -v pat="^## \\[$V\\]"` 中 `\[` 转义被 awk 吞为裸 `[`（`awk: warning: escape sequence '\[' treated as plain '['`），模式退化为字符类 `^## [2.3.17]`，永远匹配不上 `## [X.Y.Z]` 标题，误报「CHANGELOG.MD 中未找到 [2.3.17] 小节」；`workflow_dispatch` 按设计跳过 `release` job，该步骤在首次 tag 触发前从未执行，属潜伏缺陷。改用 `awk -v v=... 'index($0, "## [" v "]") == 1'` 精确匹配标题前缀（不做正则转义），git bash 本地新旧对照实测通过（新模式正确提取 `[2.3.17]` 小节、旧模式 0 行并复现同一警告）。重跑发版工作流（run `46344026252`）的 Release notes 步骤 success，验证通过 |
| T3 | tag push 后 `release` job 的 `gh api` 轮询能否等到同 SHA 的 `ci.yml` 结论 | P1 | 已验证（2026-11-30） | 结论：**能等到**。tag `v2.3.17` 首跑 run [`46342284816`](https://github.com/sutchan/RepoManager/actions/runs/46342284816)：`Verify all other workflows are green` 步骤在同 SHA 并存两条 `ci` 运行（分支触发 `completed/success` + tag 触发 `in_progress`）时正确等待至全部 `completed|success` 后放行——恰为 R1 修复的实战场景，旧逻辑在此必现误判；该跑随后在 Release notes 步骤暴露 R2 潜伏缺陷（见 R2 行）。移位 tag 至修复提交 `cc328da` 重跑 run [`46344026252`](https://github.com/sutchan/RepoManager/actions/runs/46344026252)：`version` / 4×`build` / `package` / `release` 共 7 job **全绿**，`release` job 全部步骤（同 SHA `gh api` 轮询、tag == buildinfo == package.json 版本一致性、Release notes 提取、`gh release create --verify-tag`）success。Release [v2.3.17](https://github.com/sutchan/RepoManager/releases/tag/v2.3.17) 已发布（2026-11-30 03:05 UTC+8 后），资产 5 件：`RepoManager-v2.3.17-{windows,macos}-x64.zip` / `macos-arm64.zip` / `linux-x64.tar.gz` / `SHA256SUMS.txt`；版本一致性校验与 CHANGELOG `[2.3.17]` 小节提取均实测通过 |

> 来源：2026-11-30 按指令复核任务清单并推进剩余任务时执行：S9 为重评估收口；R1 / R2 为 T3 验证过程中发现并修复的发布链路缺陷（R1 为前置竞态修复，R2 由 T3 首跑实测暴露）；T3 经真实 tag `v2.3.17` 两跑实证完成，Release v2.3.17 已发布。本批完成后 [tasks.md](./tasks.md) 无进行中 / 待办任务，亦无待验证项。

## 十七、CI 实证与测试加固归档（2026-11-29 11:17）

| ID | 任务 | 优先级 | 状态 | 结果 |
|----|------|--------|------|------|
| T1 | Windows runner `CGO_ENABLED=1` 是否自带可用 gcc | P2 | 已验证 | 经凭据授权 `workflow_dispatch` 触发 `release` 工作流（run `46161091091`，SHA `e566306`），`build windows/amd64` job 以 `CGO_ENABLED=1` + 默认标签完整 Fyne GUI 编译 **success**，产出 `dist-windows-amd64`（约 11.9 MB）；证实 Windows runner 自带可用 C 工具链。手动触发按设计跳过 `release` job、不创建 Release |
| T2 | `macos-latest` 上 darwin/amd64 交叉编译的 SDK 可用性 | P3 | 已验证 | 同一 run `46161091091` 中 `build darwin/amd64` 与 `build darwin/arm64` 均 **success**，分别产出 `dist-darwin-amd64` / `dist-darwin-arm64`（约 11.2 / 11.7 MB）；`package (archives)` 成功，`release-archives` 约 45.9 MB，SDK 可用性确认 |
| W1 | Windows runner `go test (nogui)` 因路径别名假阴性失败 | P1 | 已完成 | 当前 main CI（run `46152744195` / `46161117075`）的 `windows smoke` job 中 `TestCleanAllCachesFailureSummary` 失败：`t.TempDir()` 返回 8.3 短路径（`RUNNER~1`），而 `platform.ResolveCleanTarget` 经 `EvalSymlinks` 产出规范长路径（`runneradmin`）写入失败汇总，断言按短路径 `Contains` 故失败。修复 `internal/engine/failures_test.go`：断言前对期望路径同样 `EvalSymlinks` 规范化，与产品代码同口径；本机定向测试、全量 `go test -tags nogui ./...`（8 包全绿）、`gofmt`、`go vet` 均通过。该红灯此前阻塞 T3「同 SHA 全绿」发布门禁，修复待推送后由 CI 复验 |

> 本节由 2026-11-29 按指令复核任务清单时实证归档：T1 / T2 为环境事实确认，W1 为可复现的测试脆弱性修复（非产品缺陷）。T3 依赖真实 `vX.Y.Z` tag 触发 `release` job 校验 `ci.yml` 结论，仍需用户授权打 tag，保留在 [tasks.md](./tasks.md)。

## 十六、v2.3.16 代码审查修复归档（2026-11-28）

| ID | 任务 | 优先级 | 状态 | 结果 |
|----|------|--------|------|------|
| C1 | 功能 5 误依赖仓库根目录 | 中 | 已完成 | `cmd/repo-manager/cli.go` 仅对非功能 5 校验 `REPO_ROOT`；默认目录不存在也能安装全局依赖；`dryrun_test.go` 新增回归测试（不存在目录的预演返回 `ok: true`） |
| C2 | `-json` 失败路径 stdout 空文件 | 中 | 已完成 | stdin EOF 时先输出单个 JSON（`ok: false` + `error`）再退出 1，错误文本仍只在 stderr；`CLI-REFERENCE.md` 退出码表同步 |
| C3 | `-dry-run -lang` 回写配置 | 中 | 已完成 | `main.go` 抽出 `applyLanguageOption`，预演仅改本次运行语言；`main_test.go` 新增预演与非预演两条断言 |
| C4 | 参考界面标签页悬空 `aria-controls` | 中 | 已完成 | `TabsContent` 非激活时渲染并 `hidden`，不再 `return null`；`aria-controls` 始终指向真实 tabpanel |
| C5 | 参考界面优化建议不随语言切换 | 中 | 已完成 | `repos.ts` 的 `category` / `title` / `desc` 改为三语字典，`page.tsx` 按 `lang` 取值（繁中采用台湾用语） |
| C6 | 落地页 title / meta 固定中文 | 中 | 已完成 | `dict.js` 三语新增 `pageTitle` / `pageDesc`，`app.js` 的 `applyLang` 同步 `document.title` 与 meta；`index.html` 加 `landing-page-title` / `landing-page-description` 语义化 id |
| C7 | i18n 门禁未覆盖 landing 字典 | 中 | 已完成 | `scripts/i18n-parity.test.mjs` 以 `vm` 沙箱加载 `dict.js`，校验三语键集合与标题 / 描述词条；`check:i18n` 现 5 个测试全绿 |
| C8 | `check:asset-refs` 依赖调用工作目录 | 低 | 已完成 | 改用 `fileURLToPath(import.meta.url)` 定位仓库根，与其余门禁脚本一致 |
| R9 | 版本与文档同步 | 中 | 已完成 | bump 至 v2.3.16 并同步 §8.2 全部展示位；`CHANGELOG.MD` 新增 `[2.3.16]`，OPENSPEC §3.5 / §4.7、CLI 契约与任务清单同步 |

> 本节按 2026-11-28 代码与门禁实况归档；未完成任务只在 [tasks.md](./tasks.md) 维护。

## 十五、v2.3.12 剩余任务收口（2026-11-26）

| ID | 任务 | 优先级 | 状态 | 结果 |
|----|------|--------|------|------|
| S4 | GUI 组件级自动化测试纳入 CI | P2 | 已完成（v2.3.12） | `internal/ui/components_test.go` 以 `fyne.io/fyne/v2/test` 软件驱动覆盖语言下拉框（三语选项与回调）、功能按钮（数量与文案）与取消按钮（点击后 `context.Canceled` 回传）；`ci.yml` 的 `check` job 新增 `go test -tags ci -count=1 ./internal/ui`，实测通过 |
| S5 | GUI 执行中可取消（`context.Context` 贯通 runner → engine） | P2 | 已完成（v2.3.12） | `engine.Options.Context` 贯通功能 1–7 与 npm 分组；`functionRunner` 管理 `context.WithCancel`、三语「取消执行」按钮与互斥状态；取消后不再写入环境变量、删除目录或启动后续 npm 分组；`context_test.go` 与组件测试覆盖 |
| S17 | 平台层错误文案硬编码中文 | P2 | 已完成（v2.3.12） | `internal/platform` 改为英文哨兵错误（`ErrRootFilesystem` / `ErrRootNotExist` / `ErrRootNotDir` / `ErrNpmRoot` / `ErrCommand` / `ErrOpenFile`），不引入 i18n 依赖；`engine.DescribeError` 在 CLI / GUI 边界按 zh / zh-Hant / en 翻译；`platform_test.go` 与 `failures_test.go` 覆盖 |
| S7 | CLI `-json` 结构化输出（活动表状态修正） | P2 | 已完成（v2.3.11，v2.3.12 修正状态） | 实现已在第十四节完整归档；本轮核实 `json_output.go` / `main.go` / `json_output_test.go` 与代码实况一致，移除 `tasks.md` 活动表中错误的「待办」行，不重复正文 |
| T4 | `go test -race` 在 CI ubuntu runner 的实际结果 | P2 | 已验证（v2.3.11，v2.3.12 归档） | 远端 `12c5e60` 的 gate job 中 `-race` 步骤通过；同 run 的 `check:docs` 失败已本地修复，v2.3.12 本地 `check:docs` 复验通过 |
| T5 | 三语键集合全量一致性 | P2 | 已验证（v2.3.11，v2.3.12 归档） | `i18n/parity_test.go` 对 `Dict` / `LogDict` 三语全字段非空校验；`npm run check:i18n` 在 v2.3.12 复验通过，新增 `Cancel` 与平台错误文案三语齐备 |

> 本批验证：`gofmt -l` 为空；`go vet -tags ci` / `-tags nogui`、`go test -tags ci -count=1 ./...`、`go test -tags nogui -count=1 ./...`、`go build -tags ci` / `-tags nogui`、`npm run check:docs` / `check:root-clean` / `check:i18n` / `check:asset-refs` 全部通过。覆盖率本机基线总体 **51.3%**（`engine` 71.9% / `config` 81.5% / `i18n` 96.0% / `internal/ui` 100.0%），距 80% 目标仍为分阶段事项。T1–T3 因需 `workflow_dispatch` 或 tag 授权，仍未验证并保留在 [tasks.md](./tasks.md)。

## 十四、v2.3.11 任务推进归档（2026-11-26）

| ID | 任务 | 优先级 | 状态 | 结果 |
|----|------|--------|------|------|
| S1 | 日志轮转（5 MB → `.log.1`，仅留 1 份） | P2 | 已完成 | `internal/logs/logs.go` 写入前按 `maxLogSize` 轮转，归档失败回退原文件继续写；`logs_test.go` 覆盖边界与下游转发 |
| S2 | Windows 环境变量改注册表直写 | P2 | 已完成 | `platform_windows.go` 直写 `HKCU\Environment`（REG_SZ），删除不存在视为成功，失败回退 `setx` / `reg`；`x/sys` 提升为直接依赖 |
| S3 | `EXTRA_CLEAN_DIRS` 支持受限相对子路径 | P3 | 已完成 | `platform.IsSafeCleanDirPath` 逐段校验；config / engine 双层防线；`dirs_test.go` / `keys_test.go` 覆盖穿越输入 |
| S6 | `SCAN_DEPTH` 可配置（1–8，默认 3） | P3 | 已完成 | `config.ScanDepth` + `-scan-depth` flag；`listDirs` 边界钳制；`TestScanDepthConfig` 覆盖解析、回落与往返 |
| S7 | CLI `-json` 结构化输出 | P2 | 已完成 | `json_output.go` 定义 `jsonResult` 与 `teeLogger`；`runCLI` 保持退出码 0/1；确认提示与错误走 stderr；`json_output_test.go` 校验契约 |
| S8 | 系统级安装包评估 | P3 | 已完成 | [MAINTAINERS.md §6](./MAINTAINERS.md) 落地评估结论：签名/公证成本高于收益，维持仅归档分发并说明触发条件 |
| S10 | 危险操作局部失败汇总并返回非零码 | P1 | 已完成 | `failures.go` 汇总器 + `engine.go` / `clean.go` 全功能覆盖；`failures_test.go` 断言退出码与失败路径 |
| S11 | `npm install -g` 超时保护 | P2 | 已完成 | `exec.CommandContext`，默认 10 min，`REPO_MANAGER_NPM_TIMEOUT`（秒）可覆盖；超时显式报错并汇总 |
| S12 | 非法功能号 / GUI 路径可见化、`-version` | P3 | 已完成 | `main.go` 新增 `-version`、非法功能号退出 1、GUI 位置参数提示；帮助文本同步 |
| S13 | i18n 字段级回退 + 三语 parity | P1 | 已完成 | `fallback.go` 反射逐字段补齐 `Dict` / `LogDict`；`parity_test.go` 全字段校验；`npm run check:i18n` 纳入门禁 |
| S14 | 弃用参考界面逻辑测试 | P3 | 已完成 | 技术选型改为零依赖 `node:test`：`scripts/i18n-parity.test.mjs` 校验三语键集合、语言顺序与 `HTML_LANG` |
| S15 | 统一本地 6 / CI 4 构建矩阵口径 | P3 | 已完成 | `ARCHITECTURE.md` §2 与 `INSTALL.md` §4 标注差异与原因，避免文档与脚本互相矛盾 |
| S16 | INI 解析器去重 | P3 | 已完成 | `parseKeyValue` 统一跳过注释/空行、归一化 key，Load / Save 共用 |
| S18 | 冗余预防门禁 | P3 | 已完成 | `ci.yml` 接入 `staticcheck -checks U1000`（告警模式）与 `npm run check:asset-refs` |

> v2.3.11 时点未覆盖项 S4 / S5 / S17 已于 v2.3.12 完成并归档至第十五节；T1–T3 仍为受限验证项，见 [tasks.md](./tasks.md)。

## 十三、v2.3.10 冗余清理与版本同步归档（2026-11-26）

| ID | 任务 | 优先级 | 状态 | 结果 |
|----|------|--------|------|------|
| C1 | 删除未引用静态资源（`public/` 5 个模板 SVG） | 中 | 已完成 | `file` / `globe` / `next` / `vercel` / `window` 全仓 0 引用，`public/` 目录随之移除；来源：本轮冗余清理；证据：`CHANGELOG.MD` [2.3.10] Removed |
| C2 | 删除未使用 UI 组件与 `CardDescription` 导出 | 中 | 已完成 | 删除 `src/components/ui/table.tsx` / `code-block.tsx`（页面无引用），移除 `card.tsx` 中无引用的 `CardDescription`；来源同上 |
| C3 | 删除未消费数据模块并修复 barrel 断链 | 中 | 已完成 | 删除 `src/lib/data/features.ts` / `steps.ts` / `project-types.ts`（仅 barrel 导出无消费点），`src/lib/data/index.ts` 仅保留 `repos` 导出；来源同上 |
| C4 | 删除未消费动画类与 `colorMuted` 令牌 | 低 | 已完成 | 清理 `src/app/globals.css` 与 `docs/tokens.json` 中未消费项；来源同上 |
| C5 | 合并 GUI 重复根目录校验与 `main.go` 重复 `i18n.Normalize` | 中 | 已完成 | 新增 `internal/ui/root.go` 统一校验，`main.go` 归一化调用收敛为一处；来源同上 |
| C6 | 清理本地产物与 `.tmp/` 临时内容 | 低 | 已完成 | 一次性脚本 / 报告清理，工具产物保留在 `reports/`；来源同上 |
| C7 | 清理后全量门禁复跑 | 高 | 已完成 | `gofmt` / `go vet` / `go test` / `go build(nogui+ci)` / `lint` / `type-check` / `check:docs` / `check:root-clean` 全绿；来源同上 |
| C8 | 版本 bump 至 2.3.10 并同步全部展示位 | 高 | 已完成 | 权威源 `internal/buildinfo/version.go` 与 `package.json` / `package-lock.json` / README 徽章与页脚 / `tokens.json` / 落地页 / 各规范文档标题同步；证据：`CHANGELOG.MD` [2.3.10] |

> 本节由 `docs/tasks.md`「本轮完成概览（v2.3.10）」迁入，保留原始 ID、任务描述、来源与归档上下文；对应表格已从 `tasks.md` 移除，仅保留归档索引。

## 十二、v2.3.8 文档标准化归档（2026-11-26）

| ID | 任务 | 优先级 | 状态 | 结果 |
|----|------|--------|------|------|
| D1 | 配置读取失败退出码由 0 改为 1 | 高 | 已完成 | `cmd/repo-manager/main.go` 读配置失败改 `os.Exit(1)`，与 `CLI-REFERENCE.md` §2 退出码契约一致；来源：文档一致性审计；证据：`CHANGELOG.MD` [2.3.8] Fixed |
| D2 | OpenAPI 3.1 风格 CLI 契约映射 | 中 | 已完成 | `CLI-REFERENCE.md` 附录 A 按六要素映射 CLI 契约并声明无 HTTP 接口，不虚构网络 API；来源：用户文档标准化要求 |
| D3 | FAQ 快速索引与角色权限矩阵 | 中 | 已完成 | `TROUBLESHOOTING.md` §0 统一 FAQ 索引；`USER-GUIDE.md` §1.1 使用者 / 维护者 / 发布者 / CI 权限矩阵，无应用层账号体系；来源同上 |
| D4 | 优化建议 S10–S15 与待验证 T1–T5 登记 | 中 | 已完成 | `ARCHITECTURE.md` §7.4 S10–S15 按「背景 / 方案 / 效果 / 优先级」标准化；`tasks.md` 统一登记待办与验证项、明确责任人和日期；来源：代码复核 + 任务治理 |
| D5 | 版本 bump 至 2.3.8 并同步全部展示位 | 高 | 已完成 | 权威源与 7 处展示位一致，`landing/assets/version.js` 重生成；证据：`CHANGELOG.MD` [2.3.8] Docs |

> 本节由 `docs/tasks.md`「本轮完成概览（v2.3.8）」迁入，保留原始 ID、描述、来源与归档上下文。

## 十一、v2.3.6 审查问题修复归档（2026-11-24 11:20）

| ID | 任务 | 优先级 | 状态 | 结果 |
|----|------|--------|------|------|
| A1 | 配置加载失败保护 | 高 | 已完成 | `cmd/repo-manager/main.go` 将 `err` 检查提前到 `-lang` 回写之前，读取失败即提示并返回，禁止任何回写；`internal/config/config.go` 的 `Save` 区分 `os.IsNotExist` 与其他读旧错误，非 NotExist 返回错误并取消保存；新增 `config_test.go::TestSaveRefusesWhenReadFails` 与 `main_test.go` 参数测试 |
| A2 | GUI 功能按钮互斥 | 高 | 已完成 | 新增 `internal/ui/runner.go`，`functionRunner` 以 `Run` 作用域的 `atomic.Bool` 跨重绘复用；`CompareAndSwap` 保证同时仅一个 `engine.Run`，执行期间 `setButtonsEnabled(false)` 禁用全部功能按钮，结束后恢复 |
| A3 | 仓库根目录边界 | 中 | 已完成 | `platform.NormalizeRoot` 对仅含分隔符的输入返回 `filepath.Clean` 根本身（不再退化为 cwd），空输入保持空；新增 `IsFilesystemRoot`（`filepath.Dir` 自反性判定）；`ValidateRoot` 拒绝文件系统根；补 `TestNormalizeRootFilesystemRoot` / `TestValidateRootRejectsFilesystemRoot` |
| A4 | GUI 日志有界缓冲 | 中 | 已完成 | 新增无 build tag 的 `internal/ui/logbuffer.go`（`appendBoundedLog`，上限 500 行）与 `logbuffer_test.go`；`output.go` 的 `guiLogger` 改用有界缓冲 + `strings.Join` 一次性 `SetText`，消除逐行全量拼接的 O(n²)；完整日志仍由 `repo-manager.log` 落盘 |
| A5 | 测试覆盖与 race 门禁 | 中 | 已完成（核心逻辑） | `cmd/repo-manager/main_test.go` 覆盖 `parseArgs` 表驱动与 `resolveRoot` 优先级；`ci.yml` 的 `check` job 新增 `go test -tags nogui -race ./...`（ubuntu runner 具备 CGO/gcc；本机无 gcc 故本地未跑）；`MAINTAINERS.md` M5 与 `DESIGN-SYSTEM.md` G9 更新为「部分修复」 |
| A6 | 落地页版本同步 | 低 | 已完成 | 运行 `scripts/gen-landing-version.mjs` 从权威源重新生成 `landing/assets/version.js`（2.3.6 / 10 位 build），格式 `v2.3.6 · build yymmddhhmm` |
| A7 | workflow 头注释同步 | 低 | 已完成 | `ci.yml` / `release.yml` 首行头注释更新至 v2.3.6 |
| A8 | GUI `render` 闭包拆分 | 低 | 已完成 | `runner.go` 承载执行上下文与互斥，`ui.go` 抽 `newLangSelect`；`ui.go` 与 `runner.go` 均 ≤200 行，导出契约不变 |
| A9 | `.next` 路径辅助函数 | 低 | 已完成 | `internal/engine/engine.go` 新增 `nextCachePath`，功能 3/4 共用；`options.go::Run` 补充 `NormalizeRoot` + `ValidateRoot` 前置条件注释 |
| A10 | 版本 bump 与展示位同步 | 高 | 已完成 | 权威源 bump 至 2.3.6，按 §8.2 同步 `package.json` / `package-lock.json` / README 徽章与页脚 / `tokens.json` / 7 份规范文档标题 / `prototype/README.md` / `landing/README.md` / 被改代码文件头注释；`CHANGELOG.MD` 新增 `[2.3.6]`；校验脚本确认 0 处遗留旧版本 |

> 本节按 2026-11-24 11:20 的代码实况归档；全量门禁（root-clean / gofmt / vet / test / build nogui / build ci / check:docs）全部通过。`docs/tasks.md` 已更新为无待办状态。

## 十、v2.3.5 审查复核归档（2026-11-24 11:00）

| ID | 任务 | 优先级 | 状态 | 结果 |
|----|------|--------|------|------|
| RV1 | 审查报告 P2-1「繁中执行日志降级为简体」复核 | 中 | 已完成（核验为误报） | `internal/i18n/hant.go` 已通过 `init()` 注册 `logDicts[Hant]`，繁中执行日志齐全；`i18n_test.go::TestHantDictAndAliases` 已断言。审查基准时只读 `log.go` 漏看注入，故为误报，无需改动 |
| RV2 | 审查报告 P3-4「`go.mod` testify 依赖分类待核实」复核 | 低 | 已完成（核验无需改动） | 全仓 `.go` 文件零直接 `import "github.com/stretchr/testify"`，仅作传递依赖存在，`// indirect` 标注正确；`go mod tidy` 不会改变该判定 |
| RV3 | 审查报告 P2-5「测试覆盖差距」治理决策背景 | 中 | 已完成（决策登记） | `MAINTAINERS.md` M5 与 `DESIGN-SYSTEM.md` G9 在 v2.3.5 已标「已接受」；本轮因 A1/A2 引入新错误处理与并发逻辑，将 M5 更新为「部分修复：核心逻辑已补自动化测试，完整 GUI 交互仍按 §9.3 冒烟」 |

> 本节记录 2026-11-24 依据 `reports/code-review-2026-11-23.md` 复核后直接归档的项；其余 10 项见第十一节。

## 一、初始综合审查任务（用户首条指令）

| ID | 任务 | 完成版本 | 证据 / 结果 |
|----|------|----------|-------------|
| C1 | 审查并修复代码 bug / 语法 / 安全 / 性能 | v1.2.3 | 修复 page.tsx 缺 `"use client"`（否则 `next build` 报错）；layout.tsx 移除 `next/font/google` 联网依赖；消除散落硬编码颜色；bat 功能4 恢复缓存失效修复 |
| C2 | 代码对齐规范文档与原型 | v1.2.3 | 颜色改用 design token 工具类，字体改系统字体栈，语义化 id 对齐 DESIGN-SYSTEM §3.3 |
| C3 | 原型与项目代码加语义化 id | v1.2.3 | page.tsx 为 header/overview/security-note/main-tabs/repo-card-*/tweak-card-*/app-footer 等配置 id |
| C4 | 拆分 >200 行源代码文件 | — | 经核查 `src/**/*.{ts,tsx}` 均 ≤200 行，无需拆分；`.bat` 不在源码 200 行拆分规则内 |
| C5 | 测试功能完整性与鲁棒性 | v1.2.3 | `npm install` → `type-check` → `next build`（编译+预渲染）→ `eslint` 全部通过 |
| C6 | 更新项目文档（功能/使用/变更/记忆） | v1.2.3–v1.2.6 | README 原型章节、OPENSPEC §4.2、DESIGN-SYSTEM、CHANGELOG 同步；新增项目记忆；规范统一归档至 `docs/`（v1.2.5/1.2.6） |
| C7 | 修改过的文件版本号 bump 至最新 | v1.2.3 | 各被改文件头注释与全局展示位同步 bump |
| C8 | 提交并推送所有修改 | v1.2.3 | 已推送 `origin/main`（含忽略 `tsconfig.tsbuildinfo` 清理提交） |

## 二、后续演进（v1.2.4–v1.2.6，由规范归档与文档完善提交完成）

| ID | 任务 | 版本 | 结果 |
|----|------|------|------|
| C9 | 完善 README 项目信息、补充 LICENSE | v1.2.4 | README 重写 + MIT LICENSE |
| C10 | 规范文档统一归档至 `docs/` | v1.2.5/1.2.6 | DESIGN-SYSTEM/tokens/OPENSPEC/CONTRIBUTING 迁入 `docs/`；`prototype/` 仅留说明；DESIGN-SYSTEM §7 差距清单维护 |
| C11 | 版本展示位与构建注入对齐 | v1.2.6 | `next.config.ts` 从 `package.json` 注入 `NEXT_PUBLIC_APP_VERSION` 与 `BUILD_ID`，页脚展示版本+构建号；`package.json`/`tokens.json`/README 徽章同步 1.2.6 |

## 三、本轮剩余任务完成（2026-11-05）

| ID | 任务 | 优先级 | 状态 | 结果 |
|----|------|--------|------|------|
| R1 | 同步版本展示位至 1.2.6（lang.ini、RepoCleaner.bat 头注释） | 中 | 已完成 | 编辑 `lang.ini`（`; Version: 1.2.6`）与 `RepoCleaner.bat`（`v1.2.6`）；`page.tsx` 页脚由 `next.config.ts` 注入，无需改。已提交推送 |
| R2 | 复核 RepoCleaner.bat 健壮性与安全性 | 低 | 已完成（核验） | 删除/枚举路径均引号包裹、来源为 `for /d` 枚举非用户输入，无命令注入；F4 此前已修复；无关键缺陷 |
| R3 | 全量核验 src 应用语义化 ID 覆盖交互元素 | 低 | 已完成（核验） | page.tsx 已为 header/overview/security-note/main-tabs/repo-card-*/tweak-card-*/app-footer 等配置 id，符合 DESIGN-SYSTEM §3.3 |
| R4 | 确认 DESIGN-SYSTEM §7 差距清单与代码一致 | 低 | 已完成（核验） | §7 G1–G8 含「规划/已实现」标记，亮色主题、Tabs ARIA、清理按钮 onClick 等明确列为未实现，文档与实现一致 |
| R5 | 页脚版本与 10 位 build 编号规范落地 | 高 | 已完成 | v2.0.1：`internal/buildinfo.Footer()` 统一生成 `vX.Y.Z · build yymmddhhmm`，构建脚本 `-ldflags -X` 注入，Web 侧 `next.config.ts` 改 10 位；规范写入 `CONTRIBUTING.md` §8.2 / `DESIGN-SYSTEM.md` §3.0 / `OPENSPEC.md` §4.6 |
| R6 | dry-run 预演模式 + L4 修复 | 高 | 已完成 | v2.1.0：`engine.Options.DryRun` 贯穿功能 1–7，CLI `-dry-run` / GUI 复选框（会话级），预演跳过确认；功能 5 逐组检查退出码并双语汇总失败组、返回错误；`dryrun_test.go` 覆盖，nogui 门禁全绿，GUI 编译需 C 工具链留待 CI |
| V2 | 支持更多框架缓存清理（Angular / Svelte） | 低 | 已完成 | v2.2.0：功能 7 白名单新增 `.angular`、`.svelte-kit`，`WarningVite` 双语文案与 `OPENSPEC.md` §2 / §3.7 同步；新增 `TestCleanAngularSvelteCache`；顺带修复 `config.ini` 跟踪问题（.gitignore + `docs/config.example.ini`） |
| V6 | 落地 GitHub Actions：门禁工作流 + 全绿后自动发布 Release | 中 | 已完成 | v2.2.0：新增 `.github/workflows/ci.yml`（nogui 全套门禁 + Linux 默认标签 GUI 编译）与 `release.yml`（tag `vX.Y.Z` 触发，gate 重跑门禁 → 三平台矩阵构建 → tag 与版本权威源一致性校验 → SHA256SUMS + CHANGELOG 提取说明 → 自动 Release）；规范落地于 `CONTRIBUTING.md` §8.4；windows/arm64 因 runner 缺交叉工具链暂不产出（已在 §8.4 标注） |

## 四、v2.0.0 Go 迁移清单 G01–G21（2026-11-05 ~ 2026-11-06 全部完成）

| ID | 任务 | 完成版本 | 证据 / 结果 |
|----|------|----------|-------------|
| G01 | 初始化 Go module | 2.0.0 | `go.mod`（module `repo-cleaner`，go 1.25，Fyne v2）+ `go.sum` |
| G02 | `internal/buildinfo/version.go` | 2.0.1 | `Version` 常量 + `Footer()` / `BuildInfo()` + 构建期 `BuildID` 注入与回退；`version_test.go` 覆盖格式 |
| G03 | `internal/platform` 接口定义 | 2.0.0 | `Platform` 12 个方法 + `HasFile` / `IsNodeProject` / `IsNextProject` / `NormalizeRoot` / `ValidateRoot` |
| G04 | Windows 平台实现 | 2.0.2 | `platform_windows.go`：`attrib` / `setx` + `reg` / `E:\Github` / `npm root -g`；v2.0.2 消除吞错 |
| G05 | Unix 平台实现 | 2.0.2 | `platform_unix.go`：`~/.profile` 持久化 / `~/Github`；v2.0.2 补齐 macOS `chflags hidden/nohidden` |
| G06 | `internal/config` | 2.0.0 | `Load` / `Save`（读旧 → 过滤 → 补写 → 临时文件 → 回写）+ 默认值，`config_test.go` |
| G07 | `internal/i18n` zh/en 字典 | 2.0.2 | `i18n.go` 界面字典 + `log.go` 执行日志字典；GUI / CLI / engine / nogui 全部引用，无硬编码文案 |
| G08 | 功能 1 `EnableGlobalNodeModules` | 2.0.0 | `.npmrc` 模板 `tmp=%q`（修复 L1），`engine_test.go` 断言引号 |
| G09 | 功能 2 `ResetNodeConfig` | 2.0.0 | 删除 `NODE_PATH` 与项目 `.npmrc` |
| G10 | 功能 3/4 `.next` 缓存 | 2.0.0 | `clean.go`：写同名文件 + `SetHidden`；功能 4 先 `ClearHidden` 再删除 |
| G11 | 功能 5 `InstallGlobalDeps` | 2.0.2 | 5 组 `npm install -g`，失败组记录双语日志、不中断后续组 |
| G12 | 功能 6/7 白名单清理 | 2.0.2 | `clean.go` `cleanByWhitelist`；v2.0.2 修正功能 7 保留 `node_modules` 的测试断言 |
| G13 | 命令行模式 | 2.0.2 | `main.go`：`-h` / `-lang` / 功能号 / 路径；危险操作 CLI `Y/N`，提示走 i18n |
| G14 | Fyne 主题 | 2.0.0 | `internal/ui/theme.go` 对齐 DESIGN-SYSTEM §2.1 设计令牌 |
| G15 | 主窗口 | 2.0.2 | `ui.go`：目录输入/选择/保存、语言切换、功能按钮 1–7、结果日志区、页脚；v2.0.2 补「关于」弹窗 |
| G16 | 危险操作二次确认 | 2.0.0 | `ui.go` `dialog.ShowConfirm`（功能 1/6/7）+ CLI `Y/N` |
| G17 | `cmd/repo-cleaner/main.go` 入口 | 2.0.2 | 参数解析 → CLI / GUI 分流；`gui.go`（默认）/ `headless.go`（nogui）按 build tag 分发 |
| G18 | 跨平台交叉编译脚本 | 2.0.2 | `scripts/build.ps1` / `build.sh`：6 目标 + `-ldflags -X` 注入 10 位 build 号；v2.0.2 显式 CGO 与交叉编译器检查，缺工具链跳过并警告 |
| G19 | `.gitignore` 忽略 Go 产物 | 2.0.0 | `bin/` 已忽略 |
| G20 | 全量门禁通过 | 2.0.2 | `gofmt -l .`（空）、`go vet -tags nogui ./cmd/... ./internal/...`、`go test -tags nogui ./cmd/... ./internal/...`、`go build -tags nogui ./...` 全绿；`npm run check:docs` / `type-check` / `lint` / `build` 通过。本机无 OpenGL C 工具链，默认 GUI 构建须在具备工具链的机器或 CI 验证 |
| G21 | 提交并推送 | 2.0.2 | 收尾变更提交至 `main` 并推送 `origin/main` |

## 五、v2.3.0（2026-11-08 完成）

| ID | 任务 | 优先级 | 状态 | 结果 |
|----|------|--------|------|------|
| V1 | 支持递归扫描 monorepo 深层项目 | 中 | 已完成 | `-recursive` 参数 + GUI 复选框；`platform.ListProjectDirsDeep` 深度 3 层（覆盖 REPO_ROOT/monorepo/packages/app）、跳过依赖/产物目录、排序返回；`config.ini` 支持 `RECURSIVE`；文档与帮助同步 |
| V3 | 支持自定义清理规则 | 低 | 已完成 | `config.ini` 新增 `EXTRA_CLEAN_DIRS`（逗号分隔），并入功能 6 / 7 白名单，仅限项目目录内部匹配 |
| V4 | 添加日志记录功能 | 低 | 已完成 | 新增 `internal/logs` 文件日志器，CLI / GUI 执行日志同步追加写入 `repo-cleaner.log` |
| R0 | v2.3.0 收尾 | 高 | 已完成 | 版本单一来源 bump 至 2.3.0 并同步全部展示位；CHANGELOG 补 `[2.3.0]`；`gofmt` / `go vet` / `go test` / `go build`（`-tags nogui`）门禁复跑通过；提交并推送 |

## 六、v2.3.1 文档体系重新规划（2026-11-14 完成）

| ID | 任务 | 优先级 | 状态 | 结果 |
|----|------|--------|------|------|
| DOC1 | 重新规划文档信息架构 | 高 | 已完成 | 新增 [`docs/TROUBLESHOOTING.md`](./TROUBLESHOOTING.md)（症状 → 原因 → 处理）与 [`docs/MAINTAINERS.md`](./MAINTAINERS.md)（命名 / 仓库设置 / 发布 / 治理 / 差距）；[`docs/README.md`](./README.md) §1 文档地图补齐全部文档并明确单一来源；根 `README.MD` 移除维护者专属的 GitHub 设置章节 |
| DOC2 | 修正文档与代码失真 | 高 | 已完成 | 递归扫描（默认直接子目录、开启后 3 层）、`internal/` 7 个包、`config.ini` 4 键与 `repo-cleaner.log`、单独路径被忽略、帮助参数与深度 2/3、`release.yml` 的 `needs` 关系、测试覆盖（10 文件 / 31 函数 / 6 包）、门禁命令与 `ci.yml` 对齐、目录树与工作区文件名 |
| DOC3 | 数据真实性与可读性 | 中 | 已完成 | 移除无依据的 `Saves 10GB+` / `Auto-Clean` 徽章；补 Release 资产命名与 `SHA256SUMS.txt` 校验、预演与日志 FAQ、排障入口；根 README 命令块改为引用文档中心 |
| DOC4 | 治理规则闭环 | 中 | 已完成 | `CONTRIBUTING.md` §3.2 / §9.2 / §10 与 `docs/README.md` §5 新增「新增文档四处登记」「任务单一来源」「数据真实性」「`check:docs` + `check:root-clean` 双门禁」；§8.2 版本同步清单补新增文档 |
| DOC5 | 差距与待办登记 | 中 | 已完成 | `MAINTAINERS.md` §6 记录 M1–M6 现状与决策，`tasks.md` 对应登记 D1–D6 代码侧待办，`CHANGELOG.MD` 补 Docs 条目 |

> 本节只归档**文档侧**成果；D1–D6 涉及代码 / workflow 改动，仍保留在 [tasks.md](./tasks.md)。

## 七、v2.3.2 落地页目录（2026-11-14 完成）

| ID | 任务 | 优先级 | 状态 | 结果 |
|----|------|--------|------|------|
| DOC6 | 建立 Web 展示项目落地页目录 | 中 | 已完成 | 新建 `landing/` 与 `landing/README.md`（用途 / 边界 / 内容约定 / 门禁登记）；根目录白名单、四处文档登记与版本展示位同步；页面文件仍为规划项，见 [tasks.md](./tasks.md) D7 |

## 八、v2.3.2 任务核查归档（2026-11-14 17:58）

| ID | 任务 | 优先级 | 状态 | 结果 |
|----|------|--------|------|------|
| D5 | 为 `cmd/` 与 `internal/ui` 补自动化测试，或固化手动冒烟清单 | 低 | 已完成（清单口径） | [`CONTRIBUTING.md` §9.3](./CONTRIBUTING.md) 已固化 GUI 手动冒烟清单（帮助 / `-lang` / 语言切换 / 关于 / 功能 1 / 3→4 / 6 / 7 / 路径异常），`ci.yml` 以 `-tags ci` 编译 GUI 代码层；`OPENSPEC.md` §9.1 引用该清单 |
| D2a | `release.yml` 的 `gate` 补 `check:root-clean` | 高 | 已完成 | v2.3.2：`gate` 首步与 `ci.yml` 对齐；D2 剩余「跨工作流阻断」仍在 [tasks.md](./tasks.md) |
| D3a | `-h` 帮助与执行日志递归深度统一为 3 层 | 中 | 已完成 | v2.3.2：`cmd/repo-cleaner/main.go` 的 `-recursive` 说明与帮助、`internal/i18n/log.go` 双语提示、`internal/ui/ui.go` 注释均为 3 层；D3 剩余「残留注释 / 规格 L6」仍在 tasks.md |
| W1 | CI GUI 构建补齐 Wayland 开发依赖 | 高 | 已完成 | v2.3.2：`ci.yml` / `release.yml` 安装 `libwayland-dev` / `libxkbcommon-dev`，解决 `wayland-client-core.h` 缺失；排障与规格文档同步 |

> 本节按 2026-11-14 17:58 的代码与 workflow 实况核查归档；「规划写成既成事实」仍为禁止项，未完成事项只在 [tasks.md](./tasks.md) 维护。

## 九、v2.3.3 剩余任务收口（2026-11-14 18:21）

| ID | 任务 | 优先级 | 状态 | 结果 |
|----|------|--------|------|------|
| V5 | 添加详细进度显示（GUI 进度条 + CLI 分步进度） | 中 | 已完成 | `internal/ui/output.go` 的 `progressView` 按执行日志 `[n/m]` 推进进度条与步骤文案；`progress_parse.go` 抽为纯函数并新增 `progress_parse_test.go`；CLI 原有 `[1/4]` / `[1/5]` 分步日志保留 |
| D1 | Release 资产按全局规范打包归档 | 中 | 已完成 | `release.yml` 新增独立 `version` job 读取 `internal/buildinfo/version.go`；`scripts/package-release.sh` 产出 `RepoManager-v<版本>-<os>-<arch>.zip / .tar.gz`（Windows/macOS zip、Linux tar.gz）与 `SHA256SUMS.txt`，Release 只上传归档 |
| D2 | 让同 SHA 的其它工作流失败阻断 release job | 高 | 已完成 | `release` job 以 `gh api` 校验同 SHA 全部非 release 工作流为绿，运行中轮询、失败或超时退出；`permissions` 补 `actions: read`；`gate` 的 `check:root-clean` 见第八节 D2a |
| D3 | 统一残留递归深度文本、明确帮助固定英文 | 低 | 已完成 | `options.go` / `recursive_extra_test.go` 注释改为 3 层；`OPENSPEC.md` L6、`TROUBLESHOOTING.md`、`DESIGN-SYSTEM.md` G9、根 README 同步；CLI 帮助固定英文，不随 `-lang` 切换 |
| D4 | 补齐繁体中文 | 中 | 已完成 | `internal/i18n/hant.go` 繁中界面 + 执行日志字典；`Normalize` 支持 `zh-Hant` / `tw` / `zh-TW`；GUI 下拉框、CLI `-lang`、`config.ini` 枚举、参考界面三语数据与落地页切换 UI 全覆盖；localStorage 持久化 + 枚举校验 + `<html lang>` 同步；`i18n_test.go` 新增断言 |
| D6 | 产品名同步到应用内文案与技术标识 | 高 | 已完成 | `go.mod` / import / `cmd/repo-manager/` / 二进制与日志名 / Fyne app ID / `package.json` / GitHub 链接 / Release 资产 / i18n 与 GUI/CLI 文案统一；CHANGELOG 与归档历史条目按 §8.3 保留原貌 |
| D7 | 实现 Web 展示落地页 | 低 | 已完成 | `landing/index.html` + `assets/styles.css` / `app.js` / `version.js`（`npm run landing:version` 构建期注入 `V{semver}· build yymmddhhmm`）；语义化 kebab-case id、三语切换、响应式与深色偏好、设计令牌对齐；部署 / 上线方式仍为规划项 |
| R7 | 版本与文档同步 | 中 | 已完成 | bump 至 2.3.3 并同步 `package.json` / `package-lock.json` / README 徽章与页脚 / `tokens.json` / 被改文件头注释；`CHANGELOG.MD` 新增 `[2.3.3]`；OPENSPEC / CONTRIBUTING / DESIGN-SYSTEM / MAINTAINERS / TROUBLESHOOTING / docs/README / landing/README 四处登记同步 |
| R8 | v2.3.3 收口复核 | 中 | 已完成 | 修复 README 版本徽章（2.3.2 → 2.3.3）、Release 资产下载说明与目录树、docs/README 目录树；OPENSPEC §9.1 补 `go build -tags ci ./...` 并改写发布门禁边界；MAINTAINERS §3 / §5、CONTRIBUTING §6.3、TROUBLESHOOTING §6 同步 `version / build / package / release` 与 `gh api` 跨工作流阻断实况；`CHANGELOG.MD` `[2.3.3]` Docs 段补记 |

> 本节按 2026-11-14 18:21 的代码与 workflow 实况归档；`docs/tasks.md` 已更新为无待办状态。已知限制（`windows/arm64` 无交叉工具链、`linux/arm64` 缺 arm64 架构开发库）登记于 [MAINTAINERS.md §6](./MAINTAINERS.md) 与 [CONTRIBUTING.md §8.4](./CONTRIBUTING.md)，不属待办。