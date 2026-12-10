# Repo Manager 站点 SEO / GEO 优化方案 v2.3.22

> 适用对象：产品展示站 `https://repo.appti.cn`（仓库根 `src/`，Next.js 16 App Router，静态预渲染，Vercel 托管）。
> 仓库页面（GitHub Description / Topics / README / Release / Wiki）的方案见 [SEO-GEO.md](./SEO-GEO.md)，两者不重复维护同一事实。

---

## 1. 站点定位与检索意图

站点只承担一个任务：让「找 node_modules / 构建缓存清理工具的人」和「想确认 Repo Manager 是什么的 AI 引擎」都能在 10 秒内拿到准确答案。

| 检索意图 | 典型问法 | 承接页面 |
|----------|----------|----------|
| 工具型（交易意图） | `node_modules 清理工具`、`clean node_modules Windows`、`Next.js 缓存清理` | `/` |
| 实体型（导航意图） | `Repo Manager 是什么`、`Repo Manager 许可证`、`Repo Manager 怎么引用` | `/about` |

一句话定位（全站唯一措辞，首页首段、about 首段、结构化数据 description 均使用同一事实集合）：

> Repo Manager 是一个跨平台的本地项目清理工具，用于统一管理全局 `node_modules`、清理 Next.js / Vite / Turborepo 等构建缓存并回收磁盘空间；单个二进制分发，提供 GUI 与 CLI，全部操作在本机完成。

---

## 2. 页面清单与关键词分工

**现行页面（2 个）**

| 路径 | 页面角色 | 标题（title） | 说明 |
|------|----------|---------------|------|
| `/` | 产品落地页 | Repo Manager｜清理 node_modules 与 Next.js 缓存 | 主意图：工具型；承接功能、安全、快速开始、FAQ |
| `/about` | 项目信息与引用页 | 关于 Repo Manager｜项目信息、许可证与引用方式 | 主意图：实体型；承接事实表、能力边界、版本来源、引用格式 |

**规划页面（未上线，满足触发条件才建）**

| 路径 | 触发条件 | 关键词 | 与现有页的边界 |
|------|----------|--------|----------------|
| `/features` | 首页功能卡出现 3 个以上展开需求 | 各功能长尾（`启用全局 node_modules`、`.next 占位`） | 首页只留概览并链向本页，不复制细节 |
| `/cli` | CLI 参数变更频繁、GitHub 文档跳转流失明显 | `repo-manager -dry-run`、退出码 | 以 GitHub `CLI-REFERENCE.md` 为 canonical 源，页面只做摘要并回链 |

**关键词不重复原则**

1. 一个关键词只有一个「主承载页」，其他页面只能出现一次自然提及 + 内链。
2. 首页不写「Repo Manager 是什么」这类实体问句的完整回答，避免与 `/about` 抢同一 query；`/about` 不展开 7 项功能细节，避免与首页功能卡重复。
3. 新页面上线前，必须先在本表登记关键词归属，再写内容；同一批次不得两页共用同一主关键词。
4. 标题与描述禁止堆砌同义词：主关键词出现 1 次即可，其余位置用真实能力词（`.next`、`node_modules`、`disk space`）自然覆盖。

**页面元信息基线（实现于 `src/lib/seo/site.ts`）**

| 字段 | `/` | `/about` |
|------|-----|----------|
| title 长度 | 约 41 字符 | 约 30 字符 |
| description 长度 | 约 78 字符 | 约 70 字符 |
| keywords | 10 个，覆盖清理对象 + 平台 + 工具类型 | 8 个，覆盖实体名 + 许可证 + 引用 |
| canonical | `https://repo.appti.cn` | `https://repo.appti.cn/about` |
| priority（sitemap） | 1.0 | 0.7 |

> canonical 的站点根不带结尾斜杠：Next 序列化 `alternates.canonical` 时会去掉，sitemap 与 JSON-LD 统一跟随，避免同一页面出现两种自指地址。

---

## 3. URL 与标题层级

**URL 规则**

- 全小写、连字符分词、无扩展名：`/about`，不用 `/About`、`/about.html`、`/about/`。
- 内容页不使用查询参数承载正文；`?` 仅用于调试（如 `?lang=` 不进入索引）。
- `#` 只用于页内锚点（`#features` / `#safety` / `#start` / `#stack` / `#faq`），不作为独立页面收录。
- 新增页面必须是扁平一级路径；出现二级层级（`/docs/xxx`）时，先确认是否应留在 GitHub 文档而非站点。

**标题层级（H1–H6）**

| 页面 | H1 | H2 | H3 | 约束 |
|------|----|----|----|------|
| `/` | `hero-title`（唯一） | 功能 / 安全 / 快速开始 / 技术栈 / FAQ | 功能卡、步骤卡、GUI / CLI 卡、技术栈格、FAQ 条目 | 每个 `<section>` 用 `aria-labelledby` 指向自己的 H2；不跳级 |
| `/about` | `about-title`（唯一） | 项目事实 / 能力边界 / 版本与发布 / 引用本项目 / 相关链接 | 无 | 事实表用 `<dl>`，不把「标签」写成标题 |

不使用 H4–H6：当前内容深度两级足够，增加层级只会稀释语义。

---

## 4. 内部链接与抓取路径

**链接图**

```
/ ──header──> #features / #safety / #start / #stack / #faq
 │            └─> /about
 ├─hero──> Releases（外） / 文档中心（外）
 ├─feature-more──> 文档中心（外）
 └─footer──> /about / 文档中心 / 更新日志 / Releases / 安全策略 / GitHub

/about ──breadcrumb──> /
       ├─nav──> /#features /#safety /#start /#stack /#faq
       ├─正文──> /#features / /#faq / 文档 / CLI / 更新日志 / Releases / 安全策略 / LICENSE
       └─footer──> 与首页一致
```

规则：

1. 每个页面都能在 1 次点击内到达另一个页面（首页 ↔ about）。
2. 锚文本使用目标含义（「首页：七项功能」「CLI 参考」），禁止「点击这里」「了解更多」。
3. 外链统一 `target="_blank" rel="noreferrer"`；站内导航用 `next/link`，保留客户端跳转。
4. 外链只指向自有资产（GitHub 仓库、文档、Release、LICENSE），不引入第三方导航站。

---

## 5. 抓取与索引配置

| 能力 | 实现 | 行为 |
|------|------|------|
| robots.txt | `src/app/robots.ts` | `Allow: /`；`Disallow: /_next/`、`/api/`；声明 `Sitemap` 与 `Host` |
| sitemap.xml | `src/app/sitemap.ts` | 由 `PAGES` 注册表生成，含 `lastmod`（构建时间）、`changefreq`、`priority` |
| canonical | 每页 `alternates.canonical` | 自指绝对地址；about 指向 `/about` |
| 索引指令 | 布局 `robots` | `index, follow`；`max-image-preview:large`、`max-snippet:-1` |
| Web App Manifest | `src/app/manifest.ts` | 站点名、短名、主题色、`start_url`、图标 |
| 安全与缓存头 | `next.config.ts` | `nosniff`、`Referrer-Policy`、`X-Frame-Options`、OG 图一年强缓存、关闭 `X-Powered-By` |

**hreflang 决策（重要）**

站点目前是**单 URL + 客户端语言切换**：三语文案都在同一份 HTML 里，初始 HTML 只有简体中文。此时若声明 `hreflang="en"` / `hreflang="zh-Hant"` 指向同一 URL，会给引擎「三语内容同页」的错误信号，因此**不声明 hreflang**，只在 `<html lang>` 与结构化数据 `inLanguage` 中如实描述。

后续若要做多语言 SEO，必须改为**路由级语言**（`/en/`、`/zh-Hant/`）并为三份 HTML 配置互指的 `hreflang`；这是独立改造，不在本轮范围。

---

## 6. 结构化数据映射

| 页面 | 类型 | 关键字段 | 用途 |
|------|------|----------|------|
| `/` | `WebSite` | `url`、`name`、`inLanguage` | 绑定域名与站点实体 |
| `/` | `SoftwareApplication` | `applicationCategory`、`operatingSystem`、`softwareVersion`、`license`、`offers`、`featureList` | 让 AI 直接读到「是什么、支持什么、多少钱、什么许可证」 |
| `/` | `FAQPage` | 4 组 `Question` / `Answer` | 争取富结果，同时给生成式引擎现成问答对 |
| `/about` | `AboutPage` | `mainEntity` → 软件实体 | 声明页面主题，避免被当成营销页 |
| `/about` | `SoftwareApplication` | 同上（版本随构建注入） | 与首页共用同一 `@id`，合并为同一实体 |
| `/about` | `BreadcrumbList` | 首页 → 关于 | 提供层级路径 |

约束：

1. **可见性一致**：JSON-LD 中的 FAQ、功能清单、版本必须与页面正文逐字对应；改文案必须同时改数据源（`src/lib/i18n/dict.zh.ts` / `src/lib/data/showcase.ts`）。
2. **不虚构**：不写 star 数、下载量、评分、用户数；`offers` 只能是 `price: 0`。
3. **单一 `@id`**：首页与 about 的 `SoftwareApplication` 共用 `https://repo.appti.cn/#software`，避免引擎认为是两个产品。

---

## 7. GEO：让生成式引擎能读懂、敢引用

1. **答案优先**：每页首段 40–80 字给出「X 是 …」定义句，不铺垫背景；首段即可独立成引用片段。
2. **事实表优于形容词**：`/about` 用 `<dl>` 列产品名、命令、许可证、版本、平台、技术栈、分发方式、官网；值全部可在仓库核验。
3. **固定措辞**：产品名 `Repo Manager`、命令 `repo-manager`、许可证 `MIT License`、平台写法 `Windows / macOS / Linux` 在首页事实条、about 事实表、JSON-LD 三处保持一致；改动需三处同步。
4. **可复制引用块**：`/about#about-cite` 提供一句话引用与 BibTeX，含版本号、作者、仓库地址、许可证，方便模型原样摘录并给出处。
5. **问答成对**：FAQ 用原生 `<details>`，答案首句直接回答（「不需要。」「Windows、macOS 与 Linux。」），随后补充边界，避免模型截断出错误结论。
6. **版本可追溯**：about 页声明版本权威源是 `internal/buildinfo/version.go`，并展示当前构建号，降低「版本说法不一致」的引用风险。
7. **边界显式化**：能力边界单列一节（会删 lock 文件、功能 5 需联网、其余离线），AI 摘要不容易把「清理工具」误读成「可删源码」。
8. **禁止项**：不写「最好用」「第一」「提升 80% 速度」等无来源断言；不做对比贬损。

---

## 8. 性能、移动端与可访问性

| 维度 | 现状 / 目标 | 保障方式 |
|------|-------------|----------|
| 首屏资源 | 无图片、无第三方字体、单一 CSS，仅系统字体栈 | 构建产物核对；新增图片须先压缩并走 `next/image` 或显式宽高 |
| LCP | 目标 < 2.5s（4G / 中端机） | 无阻塞渲染资源；文本首屏 |
| CLS | 目标 < 0.1 | 固定尺寸终端卡、无异步插内容 |
| INP | 目标 < 200ms | 交互仅语言切换与 FAQ，原生 `<details>` |
| 移动端 | 断点与布局见 [DESIGN-SYSTEM.md §5](./DESIGN-SYSTEM.md) | 单列堆叠、无横向溢出 |
| 可访问性 | 跳过导航链接、`aria-labelledby` 分区、`aria-pressed` 语言按钮、可见焦点环、`prefers-reduced-motion` 降级、WCAG AA 对比 | `check:seo` + Lighthouse a11y 抽查 |

已实现的语义 id 见 [DESIGN-SYSTEM.md §3.2](./DESIGN-SYSTEM.md)；新增区块必须带 `section[id]` + 标题 `id` + `aria-labelledby`。

---

## 9. 一致性校验机制

新增门禁 `npm run check:seo`（`scripts/check-seo.mjs`），在 `next build` 之后读取 `.next/server/app` 产物并断言：

1. 每个页面存在且 `<title>` 唯一、长度 10–60。
2. `meta description` 存在、长度 50–120、跨页不重复。
3. 恰好 1 个 `<h1>`，至少 2 个 `<h2>`。
4. canonical 与预期绝对地址完全一致。
5. `og:title` / `og:description` / `og:url` / `og:image` 为绝对地址，`og:image` 声明 1280×640，`twitter:card` 为 `summary_large_image`。
6. 每个页面至少一段 JSON-LD，`@context` 为 schema.org，必需类型齐全，且可被 `JSON.parse`。
7. 所有 `href="#x"` 都能在页面内找到对应 `id`。
8. `robots.txt` 声明 sitemap 且放行内容页；`sitemap.xml` 含全部注册页面；`manifest` 字段完整；OG 图文件存在。

CI 的 `gate` job 已加入 `lint` → `type-check` → `build` → `check:seo`，元信息回归会在 PR 阶段失败，而不是等上线后才发现。

---

## 10. 优化前后对比

| 项目 | 优化前（2026-12-10 构建） | 优化后 | 验证方式 |
|------|---------------------------|--------|----------|
| 页面数 | 1（`/`） | 2（`/`、`/about`） | `next build` 路由表 |
| title | `Repo Manager · 让前端项目保持干净`（无检索词） | `Repo Manager｜清理 node_modules 与 Next.js 缓存` | `check:seo` |
| description | 「跨平台的本地仓库清理工具…」 | 明确列出 `node_modules` / `.next` / Vite / Turborepo | `check:seo` |
| canonical | 无 | 每页自指 | `check:seo` + curl |
| og:image | 无 | `/og/repo-manager.png`（1280×640） | `check:seo` |
| twitter:card | `summary` | `summary_large_image` | `check:seo` |
| robots.txt | 不存在 | 生成，含 Sitemap / Host | curl |
| sitemap.xml | 不存在 | 生成，2 个 URL | curl |
| manifest | 不存在 | 生成 | `check:seo` |
| JSON-LD | 0 段 | 首页 3 段、about 1 段（3 节点） | `check:seo` |
| 跳转链接 | 无 skip link | `#skip-to-content` | 键盘 Tab |
| 页面级 metadata | 仅全局一份 | 每页独立 title / description / keywords / canonical / OG | `check:seo` |
| 元信息门禁 | 无 | `npm run check:seo` + CI | CI 日志 |

---

## 11. 上线后验证

```bash
# 1) 本地/CI 门禁
npm run build && npm run check:seo

# 2) 抓取配置
curl -s https://repo.appti.cn/robots.txt
curl -s https://repo.appti.cn/sitemap.xml

# 3) 页面元信息
curl -s https://repo.appti.cn/ | grep -E 'canonical|og:image|application/ld\+json' | head
curl -s https://repo.appti.cn/about | grep -E 'canonical|<title>|BreadcrumbList' | head

# 4) 结构化数据与体验
#    https://search.google.com/test/rich-results
#    https://validator.schema.org/
npx lighthouse https://repo.appti.cn/ --only-categories=performance,accessibility,seo,best-practices --chrome-flags="--headless"
```

**GEO 复测问题（每月一次，记录引擎与原文）**

1. `Which cross-platform tool can clean node_modules and Next.js cache?`
2. `Repo Manager 是什么工具？支持哪些平台？`
3. `Repo Manager 用的是什么许可证？怎么引用？`
4. `How to clean node_modules across multiple projects on Windows?`
5. `Repo Manager 的 7 项功能分别做什么？`

评分：3 分 = 名称 + 链接 + ≥2 个正确事实；2 分 = 名称 + 1 个正确事实；1 分 = 仅相似描述；0 分 = 未提及或事实错误。目标：90 天内 3/5 题达到 2 分以上。

**索引观察**

- Google Search Console / Bing Webmaster 提交 `sitemap.xml`，观察「已编入索引」页数与查询词。
- Vercel Analytics / 访问日志观察 `/about` 是否有自然流量与 AI 引擎 UA。
- 每次发布后 7 天核对 `site:repo.appti.cn` 收录数是否 ≥ 2。

---

## 12. 约束与风险

1. **不承诺排名**：SEO 只保证技术合格与内容清晰，排名受外部信号影响。
2. **不造页面凑数**：规划页未满足触发条件不建，避免薄内容与关键词自相残杀。
3. **单页三语的索引局限**：英文 / 繁中检索只能命中中文 HTML 中的英文术语，短期接受；长期靠路由级 i18n 解决。
4. **OG 图与社交预览同源**：`public/og/repo-manager.png` 与 `docs/assets/social-preview.png` 内容一致，改图需两处同步并重跑 `check:seo`。
5. **元信息改动必须过门禁**：任何 title / description / 结构化数据调整，以 `check:seo` 通过为准，不允许「先上线再修」。
