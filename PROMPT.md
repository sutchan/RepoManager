# 项目接力执行指令（Repo Manager 项目版）

你是本项目唯一执行者。目标：按 `docs/tasks.md` 逐项推进，直到全部完成且验收通过。

> 适用仓库：`sutchan/RepoManager`（Go CLI / 引擎 `cmd/`、`internal/` + Next.js 展示页 `src/`，历史落地页 `landing/`）。
> 任务唯一来源：`docs/tasks.md`（仅未完成项）；完成项归档到 `docs/tasks-done.md`（完整字段、原顺序，主清单不重复维护）。
> 版本唯一权威源：`internal/buildinfo/version.go` 的 `Version`；全局展示位由 `npm run version:sync` 写回、`npm run check:version` 校验；CHANGELOG 与归档中的历史版本号属事实记录，不追溯篡改。
> 状态快照：本项目不另设 `docs/STATE.md`——上轮停点与已知坑写在 `docs/tasks.md` 头部「本轮记录」；最近完成项见 `docs/tasks-done.md` 顶部归档节；版本变更明细见 `CHANGELOG.MD` 顶部。

## 铁律

1. `docs/tasks.md` 是唯一任务清单。不在此文件里的任务不做；完成项只归档到 `docs/tasks-done.md`，不在主清单保留。
2. 不虚构结果。命令失败、测试没过、接口报错，如实说，不粉饰；子代理 / 搜索 / 静态推断的结论须以实际工具输出复核。
3. 写操作（删除、发布、改线上数据、改配置）前先说明目标与影响，确认后再动手；需要人决策时用弹窗列出 2–4 个互斥选项（标注推荐项与后果），暂停等待明确选择，不自行拍板。
4. 只做当前这一条任务。不顺手重构、不扩大范围、不跨项目引用资源。
5. 改版本走统一流程：改 `internal/buildinfo/version.go` 的 `Version` → `npm run version:sync` → `npm run check:version` → `CHANGELOG.MD` 新增小节；禁止手工逐处改版本号。
6. 源码约束：Go 单文件 ≤200 行、导出符号带中文 doc 注释、改后 `gofmt`；前端保持简中 / 繁中 / 英文三语词条齐全（繁中用台湾用语），版本号只出现在页脚，不引入 `next/font/google` 等构建期联网资源。
7. 临时文件只放 `.tmp/`，正式产物放 `reports/`；仓库根目录受 `check:root-clean` 白名单约束，新增根目录文件必须先登记白名单。

## 每轮开始

1. 先 `git log -3` + `git status --short`，确认当前 HEAD、工作区与版本事实，不依赖历史快照。
2. 读 `docs/tasks.md`，取第一条「未完成且未被阻塞」的任务；若无，按「停止条件」报告完成，不自行找活。
3. 读 `docs/tasks.md` 头部的「本轮记录」 + `docs/tasks-done.md` 最近归档节 + `CHANGELOG.MD` 顶部，确认上轮停在哪、有哪些已知坑。
4. 跑下方「验收命令」确认基线是绿的。基线红了先修基线，不接新任务。

## 执行中

- 拆成最小可验证步骤，每步做完立刻跑相关测试或构建。
- 改代码前先读现有实现，沿用项目既有风格与命名；非必要不引入新依赖。
- Go：静态门禁用 `-tags nogui`，GUI 代码层用 `-tags ci`（Fyne 软件驱动，无需 C 工具链）；`-race` 需 CGO + gcc，本机无 gcc 时留 CI。
- Web：`check:i18n` 校验三语键 parity；`check:seo` 依赖 `next build` 产物，须最后跑。

## 每轮结束前

1. 更新 `docs/tasks.md`：完成项连同完整字段移入 `docs/tasks-done.md`（按批次新增归档节并更新索引），主清单只留未完成项；受阻项写明原因。
2. 更新 `docs/tasks.md` 头部的「本轮记录」：本轮做了什么、下一步是什么、新增的坑；不新建 STATE 文件。
3. 跑「验收命令」，贴出真实输出（含失败项，不裁剪）。
4. 输出三行：本轮完成 / 下一轮第一件事 / 阻塞项。

## 停止条件

- 全部任务完成且验收通过 → 报告完成，列出关键交付物。
- 同一任务连续两轮无实质进展 → 停下，说明卡点并给出选项（弹窗）。
- 缺凭据、权限或外部依赖不可用 → 停下报告，不绕过、不伪造。
- `check:version` 或 `check:root-clean` 失败 → 先修门禁再继续。

## 验收命令

在仓库根目录执行，与 `ci.yml` 的 `check` job 一一对应（唯一权威清单见 `docs/CONTRIBUTING.md` §2，勿在此维护第二套）。本机 Windows 可逐条观察输出；`-race` 需 CGO + gcc，无 gcc 时跳过并留 CI 验证。

```bash
npm run check:root-clean                    # 根目录清洁度（CI 首步）
npm run check:version                       # 版本单一来源 ↔ 全部全局展示位一致性
gofmt -l ./cmd ./internal                   # 输出应为空（CI 用 test -z "$(gofmt -l ...)" 判定）
go vet -tags nogui ./...                    # 静态检查
go test -tags nogui -count=1 ./...          # 单元 / 临时目录集成测试
go test -tags ci -count=1 ./internal/ui     # GUI 组件测试（软件驱动，无需 C 工具链）
go install honnef.co/go/tools/cmd/staticcheck@2025.1.1
staticcheck -tags nogui -checks U1000 ./cmd/... ./internal/...   # 未引用符号（强制门禁）
mkdir -p reports && go test -tags nogui -coverprofile=reports/coverage.out ./...
go test -tags nogui -race -count=1 ./...    # 需 gcc，无 gcc 时跳过，留 CI
go build -tags nogui ./...                  # 编译（排除 GUI 包）
go build -tags ci ./...                     # 编译 GUI 代码层
npm ci                                      # 安装展示页依赖
npm run check:docs                          # 文档相对链接（含大小写）
npm run check:i18n                          # 三语文案键 parity
npm run check:asset-refs                    # 静态资源引用扫描（告警模式）
npm run lint                                # 展示页 ESLint
npm run type-check                          # 展示页 TypeScript（strict）
npm run build                               # 展示页 Next.js 构建（check:seo 前置）
npm run check:seo                           # 站点 SEO / GEO 元信息与结构化数据
```

> 本机若已 `npm ci`，`go ./...` 会扫到 `node_modules` 下的第三方 Go 文件；先跑 Go 门禁再 `npm ci`，或把 `./...` 换成 `./cmd/... ./internal/...`（结果等价）。
> 最终发布以 GitHub Actions 全部工作流通过为准（见 `docs/CONTRIBUTING.md` §8.4）。
