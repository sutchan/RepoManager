# Repo Manager 设计系统 (Design System) v2.3.22

> **本文定位**：Repo Manager 的**唯一 UI 设计规范来源**，规定设计令牌、界面结构与交互标准。
> **v2.0.0 起**：实际 UI 为 **Go + Fyne 桌面 GUI**（`internal/ui`），配色沿用本文 §2.1 设计令牌；仓库根 `src/` 的 Next.js 应用自 **v2.3.21** 起为**对外产品展示页**（线上 `https://repo.appti.cn/`，Vercel 构建部署），不再承载 mock 扫描仪表盘；§3.1 / §3.2 描述其组件与版块结构。
> 本文归档于 `docs/`（v1.2.5 起从 `prototype/` 迁入）；`prototype/` 现仅保留原型说明，不含可运行代码或规范正文。
> 机器可读令牌见 [tokens.json](./tokens.json)；开发规范见 [CONTRIBUTING.md](./CONTRIBUTING.md)；文档导航见 [README.md](./README.md)。

**阅读约定**：本文用「**已实现**」标注当前代码确实具备的能力，用「**规划**」标注尚未落地的设计意图。凡「规划」项均不得在文档其它位置被当作既成事实引用。完整差距清单见 §7。

---

## 1. 设计原则

1. **极简优先** — 留白即设计，单屏只解决一件事。
2. **数据可追溯** — 展示页数据统一来自 `src/lib/data/showcase.ts`（语义 id、文案键、外链）；该目录**不得**再放 mock 扫描结果或示意容量，页面不展示任何虚构数字。
3. **一致令牌** — 颜色/字体全部走 `src/app/globals.css` 的 `@theme` CSS 变量生成的工具类，禁止散落硬编码颜色（`bg-background` / `text-foreground` / `text-muted-foreground` / `bg-muted` 等）。
4. **响应式无妥协** — 移动端单列、桌面多列，断点 `sm/md/lg/xl`。
5. **克制动效** — 仅用于引导注意力与状态反馈，时长 ≤ 300ms。

---

## 2. 设计令牌 (Design Tokens) — 已实现

### 2.1 色彩

中性灰 + 单一品牌强调色（青绿），**当前仅实现暗色主题**（`:root { color-scheme: dark }`）。

Tailwind v4 的 `@theme` 使用 `--color-<name>` 命名，生成 `bg-<name>` / `text-<name>` / `border-<name>` 工具类。下表「令牌」列写逻辑名，「CSS 变量」列写实现名。

| 令牌 | 亮色（规划） | 暗色（已实现） | CSS 变量 / 工具类 | 用途 |
|------|-------------|---------------|-------------------|------|
| background | `#ffffff` | `#0a0a0b` | `--color-background` / `bg-background` | 页面底色 |
| foreground | `#0a0a0b` | `#ededed` | `--color-foreground` / `text-foreground` | 主文字 |
| card | `#ffffff` | `#161618` | `--color-card` / `bg-card` | 卡片底 |
| muted | `#f4f4f5` | `#1c1c1f` | `--color-muted` / `bg-muted` | 次级底 |
| muted-foreground | `#71717a` | `#a1a1aa` | `--color-muted-foreground` / `text-muted-foreground` | 次级文字 |
| border | `#e4e4e7` | `#27272a` | `--color-border` / `border-border` | 描边 |
| primary | `#10b981` | `#10b981` | `--color-primary` / `bg-primary` | 品牌主色（emerald-500） |
| primary-foreground | `#ffffff` | `#052e22` | `--color-primary-foreground` | 主色上文字 |
| destructive | `#ef4444` | `#ef4444` | `--color-destructive` | 危险 / 删除 |
| success | `#22c55e` | `#22c55e` | `--color-success` | 成功 |
| warning | `#f59e0b` | `#f59e0b` | `--color-warning` | 警告 |

**语义规则（已实现）**：删除/风险类用 `destructive`，安全/成功用 `success`，提示用 `warning`，主操作用 `primary`。

> v2.0.0 起 Fyne 版按上表在 `internal/ui/theme.go` 实现同名配色（背景 / 前景 / 主色 / 危险等）；亮暗主题随 Fyne 系统设置，`tokens.json` 仍为令牌契约。

> 亮色列的值保存在 `tokens.json` 中作为规划基线，但 `globals.css` **未**实现亮色模式切换；不得假定亮色主题可用。

### 2.2 字体 — 已实现

| 层级 | 字号 | 字重 | 行高 | 用途 |
|------|------|------|------|------|
| Display | 48px | 700 | 1.1 | 首页大标题（规划，当前页面未使用） |
| H1 | 32px | 700 | 1.2 | 页面标题（当前用 `text-2xl`） |
| H2 | 24px | 600 | 1.3 | 区块标题 |
| H3 | 18px | 600 | 1.4 | 卡片标题 |
| Body | 15px | 400 | 1.6 | 正文（`body` 已设置） |
| Small | 13px | 400 | 1.5 | 辅助文字（`text-sm` / `text-xs`） |
| Code | 13px | 500 | 1.5 | 等宽（`font-mono`） |

字体栈（已实现，写入 `--font-sans` / `--font-mono`）：

```
sans: -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif
mono: ui-monospace, "JetBrains Mono", "SF Mono", Consolas, monospace
```

**禁止**引入 `next/font/google` 等构建期联网资源：离线/沙箱环境会导致 `next build` 失败。布局使用 `font-sans antialiased`。

### 2.3 间距 — 部分实现

4px 基准栅格。`tokens.json` 定义 `space-1`(4) ～ `space-8`(32)，作为设计契约；**`globals.css` 未逐项定义 `--space-*` 变量**，当前直接使用 Tailwind 内置间距工具类：

- 组件内边距：`p-4` / `p-6`；列表项 `py-4`
- 卡片间距：`gap-4`；区块间距 `space-y-3` / `gap-2`
- 页面容器：`px-4 py-8`

新增间距优先复用上述既有档位，避免任意值（`p-[13px]`）。

### 2.4 圆角与阴影 — 部分实现

- `globals.css` 已定义 `--radius: 12px`（卡片）、`--radius-sm: 8px`（按钮），徽章用 `rounded-full`。
- **当前组件使用具名数值类**（`rounded-[12px]` / `rounded-[8px]` / `rounded-[10px]` / `rounded-[6px]`），未消费 `--radius` 变量。统一改造列入 §7 待办。
- 阴影：暗色下以 `border` 代替阴影；仅激活态 Tab 用 `shadow-sm`。

### 2.5 图标 — 已实现

- 实现：[`src/components/icons.tsx`](../src/components/icons.tsx) 内联 SVG，**零外部图标依赖**。
- 规格：`viewBox="0 0 24 24"`、`fill="none"`、`stroke="currentColor"`、`strokeWidth={2}`、`strokeLinecap/Linejoin="round"`，默认 `width/height=16`，`aria-hidden="true"`。
- 现有图标：`ScanLine`（扫描）、`ShieldCheck`（安全）、`FolderTree`（目录）、`CheckCircle2`（成功）、`AlertCircle`（警告）、`Trash2`（清理）。
- 尺寸由调用方用 `className="h-4 w-4"` 等覆盖；颜色继承 `currentColor`。

### 2.6 动效 — 已实现（部分未消费）

- `globals.css` 定义 `--dur-fast: 150ms`、`--dur: 250ms`，缓动 `cubic-bezier(0.4,0,0.2,1)`。
- 关键帧 `fade-in-up`（卡片入场）与 `spin`（旋转加载）及其 `.animate-*` 类**已于 v2.3.10 随未消费样式一并清理**；如需动效，按 §2.6 令牌自行定义并在页面消费。
- 组件过渡实际使用 Tailwind `transition-all duration-150` / `transition-colors`；按钮 `active:scale-[0.98]`。
- 焦点态：`:focus-visible { outline: 2px solid var(--color-primary); outline-offset: 2px }`。
- 文本选中：`::selection` 用 `color-mix` 混合 `primary` 35%。

---

## 3. 组件库

### 3.0 Fyne 界面（v2.0.0 已实现，产品本体 UI）

Go 版 GUI 位于 `internal/ui`，遵循本文 §2.1 配色与 §4 交互标准：

| 区块 | 说明 |
|------|------|
| 主窗口 | 标题 + 目标目录展示（可修改并保存到 `config.ini`） |
| 功能按钮 1–7 | 与 `OPENSPEC.md` §3.0 功能一一对应；危险操作（1 / 6 / 7）先弹确认对话框 |
| 语言下拉框 | 「简中 / 繁中 / 英文」实时切换界面与执行日志文案（`internal/i18n` 的 `T()` / `Logs()`）；偏好持久化到 `config.ini`（Fyne GUI 无 DOM，不设置 `<html lang>`；该属性仅 Web 展示页使用） |
| 关于按钮 | 弹窗展示功能说明，不出现版本号（版本信息仅页脚） |
| 结果区 | 展示每个功能的执行日志与成功消息 |
| 预演复选框 | 「预演模式 (dry-run)」：仅输出将要执行的操作，不修改任何文件；会话级选择，不写入 `config.ini`（见 `OPENSPEC.md` §4.7） |
| 页脚区（Border bottom） | 唯一展示 `vX.Y.Z · build yymmddhhmm`（10 位，如 `v1.2.3 · build 2611051259`），文本来自 `internal/buildinfo.Footer()`；页眉不得出现版本号（见 `CONTRIBUTING.md` §8.2） |

### 3.1 基础组件 — `src/components/ui/`（展示页部分复用）

| 组件 | 用途 | 展示页（v2.3.21）是否使用 |
|------|------|------------------|
| `button.tsx` | 变体 `default/primary/secondary/destructive/ghost/outline`；尺寸 `sm/md/lg/icon`；`forwardRef` 透传原生属性；`buttonClass()` 供 `<a>` 链接按钮复用同款样式 | ✅ |
| `card.tsx` | `Card` / `CardHeader` / `CardTitle` / `CardContent` | ❌ 改为自绘卡片（保留待用；`CardDescription` 无引用，v2.3.10 已移除） |
| `badge.tsx` | `primary/secondary/destructive/success/warning` 状态徽章 | ❌（保留待用） |
| `tabs.tsx` | `Tabs`（受控 `value` + 非受控 `defaultValue`）/ `TabsList` / `TabsTrigger` / `TabsContent` | ❌（保留待用） |
| `alert.tsx` | `Alert`（tone）+ `AlertTitle` + `AlertDescription`，`role="alert"` | ❌（保留待用） |
| ~~`table.tsx`~~ | `Table` / `THead` / `TBody` / `TR` / `TH` / `TD` | ❌ v2.3.10 已清理（页面无引用） |
| ~~`code-block.tsx`~~ | 等宽代码展示 + 剪贴板复制（客户端组件） | ❌ v2.3.10 已清理（页面无引用） |

> 所有基础组件透传 `...props`，因此可传入 `id`、`aria-*` 等属性（`CONTRIBUTING.md` §4.2 / §4.4）。

### 3.2 业务页面 — 产品展示站（v2.3.22 起）

站点两个页面：首页 `/` 与项目信息页 `/about`。首页拆为「服务端壳 + 客户端视图」——`src/app/page.tsx` 负责 `metadata` 与结构化数据，`src/components/landing/home-view.tsx` 负责三语实时切换；about 页为纯服务端静态页，语言固定简体中文。区块组件仍在 `src/components/landing/*`（单文件 ≤200 行），文案来自 `src/lib/i18n/`（`Dict` 键），结构元数据来自 `src/lib/data/showcase.ts`，SEO 常量与页面注册表来自 `src/lib/seo/site.ts`。

| 区块 | 语义化 id | 内容 |
|------|-----------|------|
| 页面容器 | `site-root`、`main-content` | 暗色底，`max-w-6xl` 居中 |
| 顶部导航 | `site-header`、`header-inner`、`brand-link`、`site-nav`、`nav-link-features` / `nav-link-safety` / `nav-link-start` / `nav-link-stack` / `nav-link-faq` / `nav-link-about`、`lang-switcher`、`lang-btn-zh` / `lang-btn-zh-hant` / `lang-btn-en`、`header-github` | 品牌 + MIT 徽章 + 区块导航 + 三语分段按钮（`aria-pressed`，记忆键 `repo-manager-lang`，按钮带 `lang` 属性）+ GitHub；**页眉不展示版本号**（`CONTRIBUTING.md` §8.2） |
| Hero | `hero`、`hero-badge`、`hero-title`、`hero-desc`、`hero-cta-download`、`hero-cta-docs`、`hero-facts`（含 `hero-fact-1`…`hero-fact-4`）、`hero-terminal`（含 `hero-term-line-1`…）| 主张 + 下载 / 文档 CTA + 四条事实 + 终端预演示例（命令来自 `terminalLines`） |
| 功能 | `features`、`features-eyebrow`、`features-title`、`features-lead`、`features-grid`、`feature-global-deps` … `feature-vite-cache`（各含 `-title` / `-desc`）、`feature-more`、`feature-more-link` | 7 项功能卡（编号 = CLI 参数）+ 文档 CTA 卡（末行占两列，补满 3×3 网格） |
| 安全 | `safety`、`safety-eyebrow`、`safety-title`、`safety-lead`、`safety-rules`（含 `safety-rule-1`…）、`safety-callout`、`safety-card-title`、`safety-card-desc`、`safety-dryrun-cmd` | 4 条安全机制 + `-dry-run` 预演提示卡（页面唯一带底色 band） |
| 快速开始 | `start`、`start-eyebrow`、`start-title`、`start-lead`、`start-steps`、`step-download` / `step-target` / `step-run`（各含 `-title` / `-desc`）、`gui-card`（含 `gui-card-title` / `-desc`）、`start-gui-download`、`cli-card`（含 `cli-card-title` / `-desc`）、`start-cli-cmd` | 三步流程 + GUI / CLI 两卡 |
| 技术栈 | `stack`、`stack-eyebrow`、`stack-title`、`stack-lead`、`stack-grid`、`stack-go` / `stack-fyne` / `stack-build-tags` / `stack-ci`（各含 `-title` / `-desc`）| 4 格技术事实（Go / Fyne / build tag / CI） |
| FAQ | `faq`、`faq-eyebrow`、`faq-title`、`faq-list`、`faq-network` … `faq-scope`（各含 `-summary` / `-answer`） | 原生 `<details>` 折叠：左标题、右列表 |
| 页脚 | `app-footer`、`footer-brand`、`footer-version`、`footer-note`、`footer-nav`、`footer-link-about` / `footer-link-docs` / `footer-link-changelog` / `footer-link-releases` / `footer-link-security` / `footer-link-github` | `vX.Y.Z · build yymmddhhmm`（`next.config.ts` 注入）+ 关于 / 文档 / 更新日志 / Releases / 安全策略 / GitHub |

页面分区一律使用 `<section id aria-labelledby>` 指向各自的 H2；卡片与说明文本带 `-title` / `-desc` id，便于调试与定位。

**`/about`（项目信息页）**

| 区块 | 语义化 id | 内容 |
|------|-----------|------|
| 页头 / 页脚 | 复用 `site-header` 与 `app-footer` | 页头不传语言回调时隐藏语言切换；导航自动改为 `/#features` 等跨页锚点 |
| 面包屑 | `breadcrumb`、`breadcrumb-home` | 首页 → 关于，`aria-current="page"` 标当前页 |
| 标题区 | `about-hero`、`about-title`、`about-lead` | H1 + 定义句（GEO 引用入口） |
| 项目事实 | `about-facts`、`about-facts-title`、`about-facts-list`、`fact-name` … `fact-site`（各含 `-label` / `-value`） | `<dl>` 事实表：名称、命令、许可证、版本、平台、技术栈、分发、官网 |
| 能力边界 | `about-scope`、`about-scope-title`、`about-scope-list` | 会删 lock 文件、功能 5 需联网、其余离线等边界 |
| 版本与发布 | `about-version`、`about-version-title`、`about-version-desc`、`about-build` | 版本权威源、SemVer、CI 矩阵、当前构建号 |
| 引用 | `about-cite`、`about-cite-title`、`about-cite-desc`、`about-cite-sentence`、`about-cite-bibtex` | 一句话引用 + BibTeX |
| 相关链接 | `about-links`、`about-links-title`、`about-links-list`、`about-link-home` … `about-link-license` | 站内区块 + 文档 / CLI / 更新日志 / Releases / 安全 / 许可证 |

根布局 `layout.tsx`：`root-html` / `root-body` / `app-shell`，并在 body 首位提供 `skip-to-content`（聚焦时可见）；`metadata` 统一提供 `metadataBase`、canonical、OG（1280×640）、Twitter 大卡、`robots` 与 `manifest`，页面级 `metadata` 只覆盖 title / description / keywords / canonical / og:url。站点 SEO / GEO 规则见 [SEO-GEO-SITE.md](./SEO-GEO-SITE.md)。

---

## 4. 交互标准

### 4.1 已实现

- 区块锚点平滑滚动（`scroll-behavior: smooth` + `scroll-padding-top: 4.5rem` 避开固定导航）；`prefers-reduced-motion: reduce` 下自动关闭平滑与过渡。
- 三语分段按钮实时切换全部文案（`useState` 受控 + `localStorage` 键 `repo-manager-lang` + 同步 `document.documentElement.lang`）。
- FAQ 采用原生 `<details>` 折叠，无 JS 依赖，chevron 随展开旋转。
- 按钮与卡片 hover / active 过渡；焦点可见轮廓（`focus-visible`）。
- ~~`CodeBlock` 的复制按钮有「复制 / 已复制」状态反馈（`setTimeout` 1.5s 复位），剪贴板不可用则静默降级~~ —— 对应组件已于 v2.3.10 清理；如重新引入须保留该状态反馈与静默降级。

### 4.2 有意不实现

展示页不承载业务操作，以下交互**有意不实现**：清理按钮与二次确认弹层（清理只在 Go + Fyne 桌面端执行）；扫描结果 / 概览统计 / 空状态（页面不展示虚构数据）；路径输入与校验提示（页面无输入框）。加载态与成功 / 失败反馈仅在桌面 GUI 内实现。

---

## 5. 响应式断点

| 断点 | 阈值 | 设计约定 | 当前实现 |
|------|------|----------|----------|
| 默认 | < 640px | 单列；只留品牌 + 三语切换 | `grid-cols-1`，`md` 以下隐藏锚点导航 |
| `sm` | ≥ 640px | 功能 / 技术栈两列，四条事实两行 | `sm:grid-cols-2`（已实现） |
| `md` | ≥ 768px | 顶部锚点导航展开 | `hidden md:flex`（已实现） |
| `lg` | ≥ 1024px | 功能 3 列、安全 1.4fr/1fr、FAQ 两栏、技术栈 4 列 | 已实现（**无侧栏**） |
| `xl` | ≥ 1280px | 内容容器 1152px 居中 | `max-w-6xl`（1152px） |

> 历史版本曾写「xl 最大宽 1200px 居中」「lg 4 列 + 侧栏」，与代码不符，已按实现修正；若后续调整布局，须同步本表与 `tokens.json`（若涉及令牌）。

---

## 6. 可访问性 (a11y)

**已实现**

- 语义标签：`main` / `header` / `section` / `footer`。
- `TabsTrigger` 有 `role="tab"` 与 `aria-selected`；`TabsContent` 有 `role="tabpanel"`；`Alert` 有 `role="alert"`（组件保留，展示页未使用）。
- 装饰性 SVG 图标带 `aria-hidden="true"`；FAQ 使用原生 `<details>` / `<summary>`，键盘可直接展开。
- 焦点可见：全局 `:focus-visible` 轮廓（2px `primary`，`outline-offset: 2px`）。
- 语言切换为三段按钮，`aria-label` 为「简体中文 / 繁體中文 / English」，并以 `aria-pressed` 标示当前语言。
- 颜色对比：暗色底 `#0a0a0b` 配 `#ededed` 主文字、`#a1a1aa` 次级文字，满足 WCAG AA。

**已知限制 / 待办**

- `layout.tsx` 的 `<html lang="zh">` 是 SSR 初始值；客户端 `page.tsx` 于 v2.3.3 起随语言同步为 `zh` / `zh-Hant` / `en`，屏幕阅读器按当前语言朗读。
- `TabsList` 未加 `role="tablist"`，Tab 之间缺少 `aria-controls` / 方向键导航（Tabs 组件保留待用，展示页不涉及）。
- ~~`CodeBlock` 复制按钮的 `aria-label="复制代码"` 未随界面语言切换~~ —— 组件已于 v2.3.10 清理；若重新引入须同步 i18n 化的 `aria-label`。

---

## 7. 规范与实现差距清单

| 编号 | 差距 | 位置 | 处理建议 |
|------|------|------|----------|
| G1 | 亮色主题仅有 `tokens.json` 规划值，CSS 未实现 | §2.1 | 保持规划标注，或实现 `prefers-color-scheme` 切换 |
| G2 | tokens.json 定义 space-*；globals.css 未逐项定义 --space-*，组件仍使用具名数值类 | §2.3 / §2.4 | 逐步替换为令牌驱动的工具类 |
| G3 | ~~`animate-fade-in-up` / `animate-spin-slow` 已定义未消费~~ | §2.6 | **v2.3.10 已清理**：未消费的动画类与关键帧已删除，需要时按 §2.6 令牌重新定义并在页面消费 |
| G4 | 成功/失败反馈、加载态、错误态、空状态、删除确认均未实现 | §4.2 | 展示页**有意不实现**（不承载业务操作），仅在桌面 GUI 内实现 |
| G5 | ~~`table` / `code-block` 组件已提供但页面未使用~~ | §3.1 | **v2.3.10 已清理**：页面无引用，两组件随未使用资源一并删除 |
| G6 | `lg` 侧栏、1200px 容器为历史设计，实际是 1152px 无侧栏 | §5 | 已按实现修正文档 |
| G7 | Tabs 缺少完整 ARIA（`html lang` 已于 v2.3.3 随语言同步） | §6 | **已接受**：Tabs 组件保留待用、展示页未使用（见 `OPENSPEC.md` §2.3），不再投入修复 |
| G8 | ~~清理按钮无 `onClick`，界面为纯展示~~ | §3.2 | **v2.0.0 已解决**：Go + Fyne 版实现真实清理（含二次确认）；Next.js 展示页保持纯展示 |
| G9 | CLI `-h` 帮助固定英文（不随 `-lang` 切换），递归深度已统一为 3 层；`cmd/` 与 `internal/ui` 自动化测试覆盖 | §3.0 / §4.1 | **v2.3.12 S4/S5 已归档**（见 tasks-done 第十五节）；v2.3.14 修复执行期语言下拉禁用与进度误报；完整 GUI 交互仍按 [CONTRIBUTING.md §9.3](./CONTRIBUTING.md) 手动冒烟，决策见 `MAINTAINERS.md` M5 |

> 本清单是「规范与实现一致」的核对表：修复任一项时，同步更新本文对应章节与本表，并在 `CHANGELOG.MD` 记录。

---

## 8. 变更同步约定

- 新增 / 修改令牌：先改 `tokens.json` 与本文 §2，再改 `internal/ui` 的 Fyne 主题配色（`src/app/globals.css` 为展示页样式源），最后跑 `go build ./...`。
- 新增组件：更新 §3.1 表格并标注是否已接入页面；补语义化 `id`。
- 修改布局或断点：同步 §5 表格。
- 变更页脚版本 / build 编号格式：同步 `CONTRIBUTING.md` §8.2、`OPENSPEC.md` §4.6、本文 §3.0 / §3.2、`internal/buildinfo`、`next.config.ts` 与 `scripts/build.*`。
- 本文与 `docs/tokens.json` 的 `version` 随产品版本 bump 同步（见 `CONTRIBUTING.md` §8.2）。
- 新增 / 重命名文档：按 [`CONTRIBUTING.md` §3.2 规则 7](./CONTRIBUTING.md) 同步三处登记（[`docs/README.md`](./README.md) §1 / §3、`CONTRIBUTING.md` §3.1、[`MAINTAINERS.md` §4](./MAINTAINERS.md)），并跑 `npm run check:docs`；使用或构建症状写入 [`TROUBLESHOOTING.md`](./TROUBLESHOOTING.md)。
