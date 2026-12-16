# Repo Manager 文档中心 v2.3.23

> 本目录是 Repo Manager **所有规范与规格文档的唯一归档位置**。
> 仓库根只保留面向使用者的入口 [README.MD](../README.MD)、变更历史 [CHANGELOG.MD](../CHANGELOG.MD) 与 [LICENSE](../LICENSE)。
> `prototype/` 仅保存原型说明（见 [prototype/README.md](../prototype/README.md)），不再存放可运行代码或规范正文。

---

## 1. 文档地图

| 文档 | 定位 | 写什么 | 不写什么 |
|------|------|--------|----------|
| [README.MD](../README.MD) | 使用者入口 | 功能介绍、快速开始、参数、FAQ、文档索引 | 开发规范、版本历史明细 |
| [docs/ARCHITECTURE.md](./ARCHITECTURE.md) | 项目概述与架构（**唯一来源**） | 背景与目标、技术栈选型、分层架构与依赖方向、模块划分、业务流程图、关键逻辑、评估与优化建议 | 功能行为契约、编码规范、操作步骤 |
| [docs/INSTALL.md](./INSTALL.md) | 安装部署指南 | 环境依赖清单、获取与安装、配置步骤、多环境部署、部署验证、升级卸载 | 功能规格、接口参数表 |
| [docs/CLI-REFERENCE.md](./CLI-REFERENCE.md) | CLI 接口契约（**唯一来源**） | 命令语法、flags、退出码、输出流约定、配置契约、调用示例；含「无 HTTP API、OpenAPI 不适用」声明 | GUI 操作步骤、功能行为细则 |
| [docs/USER-GUIDE.md](./USER-GUIDE.md) | 用户操作指南 | 角色与权限说明、安全须知、GUI / CLI 流程图与分步操作、典型场景 | 排障正文、参数表 |
| [docs/OPENSPEC.md](./OPENSPEC.md) | 产品功能规格 | 7 项功能的行为契约、交互、环境变量、兼容性、已知限制 | 编码风格、提交/分支规则 |
| [docs/CONTRIBUTING.md](./CONTRIBUTING.md) | 开发规范（**唯一来源**） | 编码风格、命名约定、目录组织、提交格式、分支管理、代码审查、版本规则、发布流程、术语表、安全红线 | 功能介绍、设计令牌 |
| [docs/DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md) | UI 设计规范（**唯一来源**） | 设计令牌、组件库、交互、响应式、a11y、规范与实现差距清单 | 业务功能、开发流程 |
| [docs/tokens.json](./tokens.json) | 机器可读设计令牌 | 与 DESIGN-SYSTEM.md §2 对齐的颜色/字体/间距/圆角/动效值 | 不作为产品版本号来源 |
| [docs/config.example.ini](./config.example.ini) | 运行配置示例模板 | `config.ini`（本机生成、不入库）的起点，见 `OPENSPEC.md` §5.3 | 不含真实本机路径 |
| [docs/TROUBLESHOOTING.md](./TROUBLESHOOTING.md) | 使用与构建排障 | 症状 → 原因 → 处理；启动、配置、清理结果、依赖、门禁失败定位 | 功能规格、版本历史 |
| [docs/MAINTAINERS.md](./MAINTAINERS.md) | 维护者手册 | 命名现状、GitHub About 设置、发布校验、文档治理、门禁与已知差距 | 功能介绍、规范正文 |
| [docs/PRODUCTION-READINESS.md](./PRODUCTION-READINESS.md) | 生产就绪规范 | 八类非功能要求（代码 / 测试 / 安全 / 性能 / 日志 / 部署 / 版本 / 文档）的现状、目标与发布检查 | 功能行为、操作流程 |
| [docs/SEO-GEO.md](./SEO-GEO.md) | 仓库 SEO / GEO 方案 | 仓库描述、Topics、README、Release、Wiki、社交预览的优化记录与评估方法 | 功能行为契约、版本历史明细 |
| [docs/SEO-GEO-SITE.md](./SEO-GEO-SITE.md) | 站点 SEO / GEO 方案 | `repo.appti.cn` 页面清单、每页 title / description / 关键词、URL 与标题层级、内链图、robots / sitemap / 结构化数据、GEO 写作规则、性能与 a11y 预算、`check:seo` 校验与前后对比 | 仓库页面设置、功能行为契约 |
| [docs/tasks.md](./tasks.md) / [tasks-done.md](./tasks-done.md) | 任务单一来源 / 归档 | 未完成与进行中任务 / 已完成任务归档 | 功能规格、流程规范 |
| [CHANGELOG.MD](../CHANGELOG.MD) | 唯一版本历史 | 按版本倒序的变更明细 | 功能规格、规范正文 |
| [landing/README.md](../landing/README.md) | 落地页目录说明 | Web 展示项目落地页的用途、边界、内容约定与门禁登记 | 规范正文、产品业务代码 |
| [prototype/README.md](../prototype/README.md) | 原型目录说明 | 原型现状与本目录用途 | 不复述设计规范正文 |
| [.github/PULL_REQUEST_TEMPLATE.md](../.github/PULL_REQUEST_TEMPLATE.md) | PR 审查清单 | 提交 PR 时逐项勾选 | — |
| `reports/` | 工具产物与历史快照目录 | 审计报告 / 校验输出，已被 `.gitignore` 忽略；**不作当前事实来源**，现行结论以 `docs/` 与代码为准 | 事实来源、长期文档 |

**单一来源原则**：同一事实只在一处维护，其他位置用链接引用。需要版本历史 → `CHANGELOG.MD`；需要功能行为 → `OPENSPEC.md`；需要协作流程 → `CONTRIBUTING.md`；需要视觉/组件规范 → `DESIGN-SYSTEM.md`；需要排障 → `TROUBLESHOOTING.md`；需要维护动作与决策 → `MAINTAINERS.md`；需要未完成事项 → `tasks.md`。禁止跨文档复制正文。

### 1.1 Community Health Files（`.github/`）

GitHub 会自动识别仓库根、`docs/` 与 `.github/` 下的特定文件。本仓库的归属如下：

| 文件 | 位置 | 说明 |
|------|------|------|
| README | 根 `README.MD` | 使用者入口；**禁止**创建 `.github/readme.md`（与根 README 重复） |
| LICENSE | 根 `LICENSE` | MIT |
| CHANGELOG | 根 `CHANGELOG.MD` | 唯一版本历史 |
| CONTRIBUTING | `docs/CONTRIBUTING.md` | **唯一来源**，GitHub 已识别 `docs/` 下的 `CONTRIBUTING.md`，因此 `.github/` 不再放副本 |
| CODE_OF_CONDUCT | [`.github/CODE_OF_CONDUCT.md`](../.github/CODE_OF_CONDUCT.md) | 社区行为标准与举报方式 |
| SECURITY | [`.github/SECURITY.md`](../.github/SECURITY.md) | 安全策略与私密漏洞报告渠道（删除类工具必读） |
| SUPPORT | [`.github/SUPPORT.md`](../.github/SUPPORT.md) | 提问前自查、Issue 要求与不适用渠道 |
| FUNDING | `.github/FUNDING.yml` | 赞助配置；当前全注释占位，未填写任何账号 |
| ISSUE_TEMPLATE | `.github/ISSUE_TEMPLATE/` | `config.yml` + 缺陷报告 / 功能建议两份 Issue Form |
| PULL_REQUEST_TEMPLATE | [`.github/PULL_REQUEST_TEMPLATE.md`](../.github/PULL_REQUEST_TEMPLATE.md) | PR 审查清单 |
| CODEOWNERS | `.github/CODEOWNERS` | 默认审查人 |

**决策**：规范正文只留在 `docs/`，`.github/` 只放 GitHub 平台需要的入口与模板，避免同一规范两处维护。查看文件清单见 [docs/CONTRIBUTING.md §3.1](./CONTRIBUTING.md)。

### 1.2 命名与仓库现状

产品名是 `Repo Manager`，Go 模块 / 二进制是 `repo-manager`，平台仓库名 / 文档链接目标是 `sutchan/RepoManager`；**本地 Git 远程以 `git remote -v` 实况为准**（推送目标 `origin` → `sutchan/RepoManager.git`；个别旧检出可能同时保留历史 remote `RepoCleaner`，推送一律使用 `origin`）。本机目录名 `RepoManager` 与工作区文件 `RepoManager.code-workspace` 与产品名对应，v2.3.3 已完成模块 / import / 命令 / 日志 / 应用内文案同步。完整对照与决策见 [MAINTAINERS.md §1](./MAINTAINERS.md)。文档标题与正文一律按产品名 `Repo Manager` 书写，命令、路径与链接按实况书写。

---

## 2. 按角色阅读

| 你是… | 建议路径 |
|-------|----------|
| 使用者，想快速用起来 | [README.MD](../README.MD)「快速开始」→「功能详解」→「常见问题 FAQ」 |
| 使用者，想系统了解部署与操作 | [INSTALL.md](./INSTALL.md) 依赖与安装 → [USER-GUIDE.md](./USER-GUIDE.md) 操作流程 → 遇到问题看 [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) |
| 想了解架构 / 技术选型 / 优化路线 | [ARCHITECTURE.md](./ARCHITECTURE.md) §1-§6 概述与架构 → §7 评估与优化建议 |
| 使用中遇到问题 / 门禁失败 | [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) 按症状定位 → 仍无法解决再看 [SUPPORT.md](../.github/SUPPORT.md) |
| 贡献者，准备改代码 | [CONTRIBUTING.md](./CONTRIBUTING.md) §2 环境 → §3 目录 → §4～§5 编码与命名 → §6～§9 提交/分支/审查 |
| 想确认某项功能的行为 | [OPENSPEC.md](./OPENSPEC.md) §3 功能规格 → §7 已知限制 |
| 改 UI / 加组件 | [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md) §2 令牌 → §3 组件库 → §7 差距清单；令牌值见 [tokens.json](./tokens.json) |
| 发版 / bump 版本 | 改 `internal/buildinfo/version.go` 的 `Version` → `npm run version:sync` → `npm run check:version` → [CONTRIBUTING.md](./CONTRIBUTING.md) §8 → [MAINTAINERS.md §3](./MAINTAINERS.md) → [CHANGELOG.MD](../CHANGELOG.MD) |
| 维护仓库设置 / 查命名与已知差距 | [MAINTAINERS.md](./MAINTAINERS.md) §1 / §2 / §6 |
| 改站点页面 / 调 SEO 与结构化数据 | [SEO-GEO-SITE.md](./SEO-GEO-SITE.md) → [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md) §3.2 → `npm run check:seo` |
| 新增或归档任务 | [tasks.md](./tasks.md)（唯一未完成来源）→ [tasks-done.md](./tasks-done.md) |
| 审查 PR | [.github/PULL_REQUEST_TEMPLATE.md](../.github/PULL_REQUEST_TEMPLATE.md) + [CONTRIBUTING.md](./CONTRIBUTING.md) §9.2 |
| 报缺陷 / 提建议 | [SUPPORT.md](../.github/SUPPORT.md) → 用 [Issue 模板](https://github.com/sutchan/RepoManager/issues/new/choose) 提交 |
| 报告安全漏洞 | [SECURITY.md](../.github/SECURITY.md)，走私密渠道，**不要公开提 Issue** |
| 社区行为问题 | [CODE_OF_CONDUCT.md](../.github/CODE_OF_CONDUCT.md) |

---

## 3. 仓库结构速览

```
RepoManager/
├── README.MD / CHANGELOG.MD / LICENSE          # 入口、变更历史、许可证
├── cmd/repo-manager/                           # 产品本体入口（Go）
├── internal/                                   # Go 实现：buildinfo / config / engine / i18n / logs / platform / ui
├── go.mod / go.sum                             # Go 模块定义与依赖锁定
├── RepoCleaner.bat / lang.ini                  # v1.x 旧版 Windows 脚本与文案参考（已弃用，保留兼容）
├── config.ini                                  # 运行配置（5 键，本机生成不入库；示例见 docs/config.example.ini）
├── .nvmdrc / RepoManager.code-workspace       # 本机 Node 版本标记 / VS Code 工作区配置（禁止删除）
├── docs/                                       # 本目录：所有规范与规格
│   ├── README.md          # 文档中心（本文）
│   ├── ARCHITECTURE.md    # 项目概述与架构设计（含评估与优化建议）
│   ├── INSTALL.md         # 安装部署指南
│   ├── CLI-REFERENCE.md   # CLI 接口契约
│   ├── USER-GUIDE.md      # 用户操作指南
│   ├── OPENSPEC.md        # 产品功能规格
│   ├── CONTRIBUTING.md    # 开发规范
│   ├── DESIGN-SYSTEM.md   # UI 设计规范
│   ├── TROUBLESHOOTING.md # 使用与构建排障
│   ├── MAINTAINERS.md     # 维护者手册
│   ├── config.example.ini # 运行配置示例模板
│   ├── tokens.json        # 设计令牌
│   ├── PRODUCTION-READINESS.md  # 八类非功能要求与发布检查
│   ├── SEO-GEO.md         # 仓库 SEO / GEO 方案与效果评估
│   ├── wiki/              # GitHub Wiki 源内容（Home / Installation / CLI / FAQ）
│   └── tasks.md / tasks-done.md  # 任务清单与完成归档
├── landing/                                    # 历史静态落地页：index.html + assets/（视觉参考与文案样本）+ README.md
├── prototype/README.md                         # 原型目录说明（无规范正文、无代码）
├── src/                                        # 产品展示页（Next.js App Router，Vercel 部署 repo.appti.cn）
│   ├── app/               # layout.tsx / page.tsx / globals.css
│   ├── components/        # icons.tsx + landing/（8 区块）+ ui/
│   └── lib/               # i18n.ts / i18n/（三语字典）/ utils.ts / data/（showcase）
├── scripts/                                    # check-*.mjs（门禁）+ build.ps1 / build.sh（交叉编译）+ package-release.sh / gen-landing-version.mjs
├── .tmp/                                       # 会话级临时文件唯一落点（内容不入库，用完即清）
├── reports/                                    # 工具正式产物目录（内容不入库）
├── .github/                                    # Community Health Files
│   ├── workflows/                             # ci.yml（门禁）+ release.yml（version + build + package + release，跨工作流全绿阻断）
│   ├── CODE_OF_CONDUCT.md                     # 行为准则
│   ├── SECURITY.md                            # 安全策略
│   ├── SUPPORT.md                             # 支持指南
│   ├── FUNDING.yml                            # 赞助配置（全注释占位）
│   ├── CODEOWNERS                             # 默认审查人
│   ├── PULL_REQUEST_TEMPLATE.md               # PR 审查模板
│   └── ISSUE_TEMPLATE/
│       ├── config.yml                         # 模板配置与联系入口
│       ├── bug_report.yml                     # 缺陷报告表单
│       └── feature_request.yml                # 功能建议表单
└── package.json / tsconfig.json / next.config.ts / ...  # 展示页工程配置
```

完整目录规则见 [CONTRIBUTING.md §3](./CONTRIBUTING.md)。

---

## 4. 常用命令

在**仓库根目录**执行：

```bash
npm install            # 安装依赖（产品展示页工程）
npm run dev            # 展示页开发预览
npm run type-check     # TypeScript 类型检查
npm run lint           # ESLint
npm run check:docs     # 校验所有 Markdown 相对链接（含文件名大小写）
npm run check:root-clean # 根目录清洁度门禁（临时文件是否散落）
npm run landing:version   # 构建期注入落地页版本与 10 位 build 编号
npm run build          # 生产构建（展示页）
npm run start          # 启动构建产物
```

Go 产品本体（产品当前形态）的门禁与构建：

```bash
gofmt -l ./cmd ./internal          # 格式检查（应无输出）
go vet -tags nogui ./...           # 静态检查（无 C 工具链时）
go test -tags nogui -count=1 ./... # 单元测试
go test -tags ci -count=1 ./internal/ui  # GUI 组件测试（软件驱动，无需 C 工具链）
go build -tags nogui ./...         # 编译（GUI 完整构建需 C 工具链）
go build -tags ci ./...            # 编译 GUI 代码（ci software driver，无需 C 工具链）
./scripts/build.ps1                # Windows 交叉编译 6 目标到 bin/
```

CI 实际执行的门禁命令以 [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) 为准（另含 `npm ci`、`windows-smoke` 的 Windows runner 冒烟与默认标签的 Fyne GUI 编译验证）；发布流程见 [CONTRIBUTING.md §8.4](./CONTRIBUTING.md) 与 [MAINTAINERS.md §3](./MAINTAINERS.md)。门禁失败处理见 [TROUBLESHOOTING.md §6](./TROUBLESHOOTING.md)。

---

## 5. 维护约定

1. **改功能** → 同步 `OPENSPEC.md` + 根 `README.MD`；**改 UI** → 同步 `DESIGN-SYSTEM.md` + `tokens.json`；**改流程** → 同步 `CONTRIBUTING.md`。
2. 文档中的路径、命令、文件名、版本号必须与仓库实况一致。写文档前先实查 `git log -1` 与 `node -p "require('./package.json').version"`，禁止凭记忆填写。
3. **链接按实际文件名大小写书写**（根文档是 `README.MD` / `CHANGELOG.MD` 大写，`docs/` 下为小写）；GitHub / Linux 区分大小写。每次改动文档后必须执行 `npm run check:docs`（脚本：`scripts/check-doc-links.mjs`），逐段比对真实文件名，失效链接返回退出码 1。
4. 「规划但未实现」的内容必须显式标注，或记入 `DESIGN-SYSTEM.md` §7 差距清单，不得写成既成事实。
5. 文档文件**不拆分**（即使超过 200 行也保持单文件完整）；源代码文件单文件 ≤ 200 行须按职责拆分。
6. 每次文件改动至少 bump 一次 patch 版本，并同步 [CONTRIBUTING.md §8.2](./CONTRIBUTING.md) 列出的全部展示位。
7. 禁止创建 `.github/readme.md`（与根 README 重复）；`*.code-workspace` 是工作区配置，禁止删除（当前文件名为 `RepoManager.code-workspace`）。
8. GitHub 平台入口（行为准则、安全、支持、Issue/PR 模板、CODEOWNERS）放 `.github/`，规范正文放 `docs/`；改动社区健康文件时同步本页 §1.1 与 [CONTRIBUTING.md §3.1](./CONTRIBUTING.md) 的文件清单。禁止在 `.github/` 复制 `docs/CONTRIBUTING.md` 正文。
9. `.github/*.yml`（FUNDING / Issue Forms / config）改动后须验证 YAML 可解析，且不得填写未经核实的账号、邮箱或承诺响应时间。
10. **新增 / 删除 / 重命名文档**须同步三处文档登记 + CHANGELOG Docs 记录：本页 §1 文档地图与 §3 目录树、[CONTRIBUTING.md §3.1](./CONTRIBUTING.md)、[MAINTAINERS.md §4](./MAINTAINERS.md) 变更对照表；根 `README.MD` 面向使用者，不再维护文档索引与目录树。新增文档标题带当前版本号。
11. **任务单一来源**：未完成 / 进行中任务只写 [tasks.md](./tasks.md)，完成后归档到 [tasks-done.md](./tasks-done.md)；禁止在其他文档维护待办清单或把「规划」写成既成事实。`PRODUCTION-READINESS.md` 中的 `[待实现]` 质量缺口要么登记到 [tasks.md](./tasks.md)，要么明确标注为「非任务型质量目标」，避免形成第二份待办清单。
12. **数据真实性**：文档中的数量、行数、命令数、容量、耗时等数据须实算或有可核实来源，禁止估算、虚构；发现代码与文档冲突时以代码为准，并同步修文档或登记到 [tasks.md](./tasks.md)。
13. **目录卫生**：新增根目录工程文件须同时核对 `.gitignore` 与 `scripts/check-root-clean.mjs` 白名单；每次改动文档后跑 `npm run check:docs` 与 `npm run check:root-clean`。

---

## 6. 术语速查

| 统一写法 | 禁止写法 |
|----------|----------|
| `Next.js` / `Nuxt` | NextJS / Nextjs / NuxtJS |
| 仓库根目录（`REPO_ROOT`，含多个项目的父目录） | 与「项目根目录」混用 |
| 项目根目录（单个项目，`REPO_ROOT` 的直接子目录） | — |
| 产品展示页（根 `src/`） | prototype 应用、前端工程 |
| 批处理脚本（`RepoCleaner.bat`） | bat 脚本、主程序 |
| 产品名 `Repo Manager` / 模块与二进制 `repo-manager` | 把本地目录名或 Git 远程写成产品名（见 [MAINTAINERS.md §1](./MAINTAINERS.md)） |
| 功能 1 ～ 功能 7（名称见 OPENSPEC §3.0） | 功能一、F1 |

完整术语表见 [CONTRIBUTING.md §5](./CONTRIBUTING.md)。
