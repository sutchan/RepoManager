# Repo Manager 任务清单 (docs/tasks.md)

> 最后更新：**2026-12-18**（进度审查：已完成 26 批全部归档、当前无进行中 / 待办 / 待验证项；新增根目录 `PROMPT.md` 接力执行指令并登记 `check:root-clean` 白名单，bump v2.3.24）
> 登记记录：2026-11-25 依据 [ARCHITECTURE.md §7](./ARCHITECTURE.md) 快照登记 S1–S9；2026-11-26 依据同文 §7.4 补充评估登记 S10–S15，并新增「待验证技术细节」T1–T5。责任人默认为维护者（@sutchan）+ AI 协作会话，计划完成时间为明确日期；完成后归档至 [tasks-done.md](./tasks-done.md)。
> 维护约定：已完成任务归档至 [tasks-done.md](./tasks-done.md)；本文件仅保留进行中 / 待办任务。
> 全局版本唯一来源：`internal/buildinfo/version.go` 的 `Version`（当前 **2.3.24**）。
> 本轮处理：2026-11-24 11:00 依据 `reports/code-review-2026-11-23.md` 的 12 项发现登记 A1–A10，逐项复核并完成其中 10 项；P2-1（繁中日志误报）与 P3-4（testify 分类无需改动）直接归档至 [tasks-done.md 第十节](./tasks-done.md)。
> 收口记录：2026-11-24 11:20 全部 12 项审查发现处理完毕（10 项修复 + 2 项核验归档），A1–A10 归档至 [tasks-done.md 第十一节](./tasks-done.md)；该时点无未完成事项（**当前待办以下表为准**）。全量门禁（root-clean / gofmt / vet / test / build nogui / build ci / check:docs）实跑通过，`-race` 因本机无 gcc 纳入 CI 验证。
> 核查记录：2026-11-24 11:33 按指令复核任务进度——无已完成任务需归档、无未完成任务需调整优先级 / 状态、无剩余任务可推进；本次仅同步时间戳并修正 `tasks-done.md` 头部时间戳漂移，任务状态维持不变。
> 核查记录：2026-11-24 15:01 再次按指令复核——结论同上（无待办 / 无归档 / 无推进），仅同步时间戳；2 个文档文件的时间戳改动已提交并推送入库，`origin/main` 同步。
> 核查记录：2026-11-26 全仓文档一致性审计——实算 `*_test.go` 共 14 个（含 1 个辅助文件）、`Test*` 函数 42 个、覆盖 8 个包，同步修正 [OPENSPEC.md §9.3](./OPENSPEC.md) 与 [PRODUCTION-READINESS.md §2.1](./PRODUCTION-READINESS.md) 的过时计数（10/31/6 包）；核实 `-tags ci` 为 Fyne 内置标签（`app/app_software.go` 于 `ci` 下改用 headless 测试驱动 + software painter，均纯 Go 无 cgo），`TROUBLESHOOTING.md` / `ARCHITECTURE.md` / `CONTRIBUTING.md` / `OPENSPEC.md` / `docs/README.md` / `MAINTAINERS.md` 相关描述属实无误；Release 资产命名与 `scripts/package-release.sh` 实况一致（amd64→x64），无冲突。任务状态不变，本轮无新增待办。
> 本轮记录：2026-11-26 系统性文档完善——版本 bump 至 v2.3.8、修复配置读取失败退出码、补齐 OpenAPI 3.1 CLI 契约映射（`CLI-REFERENCE.md` 附录 A）、FAQ 快速索引（`TROUBLESHOOTING.md` §0）与角色权限矩阵（`USER-GUIDE.md` §1.1）；登记 S10–S15 与 T1–T5，并将 S3 / S6–S9 的「择期」改为明确日期。历史「当前无未完成事项」仅指 2026-11-24 时点。
> 核验记录：2026-11-26 v2.3.9 系统性文档标准化核验——6 大内容模块与质量标准逐项对照通过；修正 3 处把平台仓库名误写为 Git 远程的表述（`docs/README.md` §1.2、`CONTRIBUTING.md` §3.2 规则 8、`landing/README.md` §2）与 1 处「当前无未完成项」过时表述；版本同步至 2.3.9。无新增待办，S1–S15 / T1–T5 状态不变。
> 本轮记录（v2.3.11 / 2026-11-26）：实施完成度审查的 P0–P3 改进——S10 局部失败汇总（返回非零码）、S11 npm 安装超时（`REPO_MANAGER_NPM_TIMEOUT`）、7 处文档漂移修复、S18 CI 未引用符号检测（强制门禁）+ 资源引用扫描 + 覆盖率采集；同步版本与 CHANGELOG。实算测试 18 文件 / 55 函数 / 8 包；覆盖率基线总体 49.9%（核心包 `engine` 74.8% / `config` 81.5% / `i18n` 91.7%），距 80% 门槛仍有差距，已登记为分阶段目标。
> 本轮记录（v2.3.12 / 2026-11-26）：S4 GUI 组件测试、S5 GUI 取消上下文、S17 平台错误本地化完成并归档；S7 活动表状态与已归档实现对齐；T4 / T5 验证结论归档。已完成批次全文见 [tasks-done.md 第十五节](./tasks-done.md)。
> 本轮记录（v2.3.13 / 2026-11-28）：完善 `landing/` 展示页——补齐目标受众、演示、技术栈、更新记录、联系方式板块，三语词条拆到 `dict.js`，补响应式 / 可访问性 / 加载性能约束并扩写 `landing/README.md` 维护说明；无新增待办，S9 与 T1–T3 状态不变。
> 本轮记录（v2.3.14 / 2026-11-28）：全仓代码审查修复——符号链接越界防护（根目录 / 清理目标 / `.next` / `.npmrc`）、功能 1 只删 Node 项目依赖、预演不回写配置、配置原子保存、GUI 执行期禁用语言切换与进度误报、递归深度日志、原始字典校验；补 4 个回归测试文件（现 24 文件 / 73 函数 / 8 包），拆分 `clean.go` / `config.go` 至 ≤200 行；前端补语义化 ID、ARIA 与令牌对齐，移除落地页非页脚版本号；同步 CLI 契约、OPENSPEC、DESIGN-SYSTEM、CHANGELOG 与全部版本展示位。任务状态不变，S9 与 T1–T3 维持原优先级。
> 本轮记录（v2.3.15 / 2026-11-28）：全量文档一致性收口——统一 5 键配置与示例、CLI 退出码 0/1/2 与 `-json` stdout 单对象契约、13 步门禁与 10 类版本展示位口径、覆盖率 51.0% 基线、符号链接/预演/日志 0600 与轮转说明；清理 `tasks-done.md` 重复归档节与 OPENSPEC 中未登记的进度显示待办。任务状态不变，S9 与 T1–T3 维持原优先级。
> 本轮记录（v2.3.16 / 2026-11-28）：全仓代码审查修复——Go 侧功能 5 不再校验 `REPO_ROOT`、`-json` 失败路径补单对象输出、`-dry-run -lang` 不回写配置；Web 侧非激活 tabpanel 用 `hidden` 保留 DOM、优化建议三语化、落地页 title / meta 随语言切换；`check:i18n` 扩围到 landing 字典，`check:asset-refs` 改用脚本路径定位。修复归档至 [tasks-done.md 第十六节](./tasks-done.md)；无新增待办，S9 与 T1–T3 维持原优先级。
> 本轮记录（2026-11-29 11:17）：按指令复核任务清单——无遗留「已完成未归档」条目；以 GitHub Actions 实证推进剩余项：T1 / T2 借 release 手动触发（run `46161091091`）确认 Windows gcc 与 macOS SDK 可用，W1 修复 Windows runner 测试短路径假阴性（详见 [tasks-done.md 第十七节](./tasks-done.md)）；T3 因需真实 tag 触发发版仍受阻，优先级 P2→P1（唯一发布门禁验证项），S9 维持 P3 进行中。
> 本轮记录（v2.3.17 / 2026-11-30）：全仓审查回归——Go 侧 `-json` 编码错误显式落 stderr、`messages` 缺省规范化为空数组（消除 `_ =` 吞错误）；文档漂移收口：README 参数表补齐 `-scan-depth` / `-json` / `-version` 并修正「无 `-version` 标志」过时表述，测试计数同步为实算 24 文件 / 76 函数（nogui 73 + ci GUI 3）；无超 200 行源码文件，参考界面与落地页语义化 ID 复核齐备。门禁：gofmt / vet(nogui) / go test(nogui 8 包) / lint / tsc / next build / check:docs / check:root-clean / check:asset-refs / check:i18n 全部通过。任务状态不变，S9 与 T1–T3 维持原优先级。
> 本轮记录（v2.3.17 任务清单收口 / 2026-11-30）：按指令复核任务清单——无「已完成未归档」残留，S9 经重评估收口为常态维护规则（归档 [tasks-done.md 第十八节](./tasks-done.md)）；推进 T3 前置检查发现 `release` 门禁同 SHA 轮询误判竞态（R1，P1）并修复（五组状态组合本地验证）；CI 实证 W1 修复后 main 全绿（run `46338113512`）。T3 进入执行：经用户指令授权以 tag `v2.3.17` 触发发版验证。
> 本轮记录（T3 首跑实证 / 2026-11-30）：tag `v2.3.17` 触发 run `46342284816`——**T3 核心问题已实证**：`release` job 的 `gh api` 同 SHA 轮询成功等到 `ci.yml` 结论并放行（R1 修复实战验证）；发版在 Release notes 步骤暴露 R2 潜伏缺陷（`awk -v` 转义吞并导致标题匹配失效，`workflow_dispatch` 跳过 `release` job 故首次执行才暴露），已修复并本地新旧对照验证，归档见 [tasks-done.md 第十八节](./tasks-done.md) R2 行。待移位 tag 重跑收口 T3。
> 本轮记录（T3 收口 / 2026-11-30）：移位 tag `v2.3.17` 至 R2 修复提交 `cc328da`（重跑前 CI 全绿 run `46343682529`）重跑发版 run `46344026252`——7 job 全绿，`release` job 同 SHA 轮询 / 版本一致性 / Release notes / Release 创建全部 success，Release [v2.3.17](https://github.com/sutchan/RepoManager/releases/tag/v2.3.17) 发布（4 平台归档 + `SHA256SUMS.txt`）。T3 验证通过归档第十八节；至此 S9 / T3 / R1 / R2 全部收口，**当前无进行中 / 待办任务，无待验证项**。

> 本轮记录（v2.3.18 / 2026-11-30）：登记并完成 N1——用户要求 Releases 压缩包内嵌套一层 `RepoManager` 目录。`scripts/package-release.sh` 改造：staging 以 `RepoManager/` 顶层目录收纳二进制与附带文件后整体打包，归档名与 `SHA256SUMS.txt` 契约不变；同步 [INSTALL.md §2.1](./INSTALL.md) / [MAINTAINERS.md §3](./MAINTAINERS.md) / [CONTRIBUTING.md](./CONTRIBUTING.md) / [PRODUCTION-READINESS.md §6.2](./PRODUCTION-READINESS.md) 归档结构表述并 bump v2.3.18。发版验证通过（Release v2.3.18 资产实测含 `RepoManager/` 目录、SHA256 比对一致），归档至 [tasks-done.md 第十九节](./tasks-done.md)。

> 本轮记录（v2.3.20 / 2026-11-30）：登记并完成 N3——用户反馈启动应用出现两个窗口（附截图：左侧 Fyne GUI「Repo Manager」窗口，右侧标题为 exe 路径的黑色控制台窗口）。根因实证：v2.3.19 发布包 PE Subsystem=3（Windows Console），构建未带 `-H windowsgui`，双击启动时 Windows 自动分配控制台窗口；代码侧仅创建一个 Fyne 窗口（`internal/ui/ui.go` 单次 `NewWindow`），无第二窗口来源。修复：`.github/workflows/release.yml` build job、`scripts/build.ps1`、`scripts/build.sh` 三处对 Windows 目标追加 `-H windowsgui` 链接标志，PE 改为 Subsystem=2（Windows GUI），macOS / Linux 目标链接参数不变；本机复验旧包 Subsystem=3、新构建 Subsystem=2。门禁：gofmt（LF 副本）/ vet(nogui) / test(nogui 8 包) / test(ci ui) / build(nogui+ci) / check:docs / check:root-clean / check:asset-refs / check:i18n 全过。发版验证（tag `v2.3.20` @ `548fc9f` → release run `46379711649` 全绿，同 SHA ci run `46379301648` / `46379711747` 全绿）：Release [v2.3.20](https://github.com/sutchan/RepoManager/releases/tag/v2.3.20) 发布（4 平台归档 + `SHA256SUMS.txt`），抽样下载 `windows-x64.zip` 实测内部为 `RepoManager/` 目录含 4 文件、SHA256 与清单一致，包内 exe Subsystem=2；本机冒烟进程存活、主窗口标题「Repo Manager」、conhost 子进程 0、可见顶层窗口仅 1 个。归档至 [tasks-done.md 第二十一节](./tasks-done.md)。

> 本轮记录（v2.3.19 / 2026-11-30）：登记并完成 N2——用户反馈 Release 构建的 Windows GUI 启动即异常（控制台被 `Fyne error: Translation failure` 三行组刷屏、窗口不出现）。根因双层：① `internal/ui/ui.go` `newLangSelect` 构造期 `SetSelected` 被 Fyne 无条件触发 `OnChanged` → `render()` 无限递归（主因）；② Fyne v2.8.2 内置 15 个 base 语种全缺 `(Select one)`/`(Parent)` 译键，go-i18n 对非 en 语言缺键必返 `MessageNotFoundErr` 致每次构造 Select 刷一条 LogError（次因）。修复：构造期「先 SetSelected 后挂 OnChanged」+ `active` 守卫；新增 `internal/ui/fyne_lang.go` 幂等补译 15 语种（刻意不注册 zh-Hant）。回归测试 5 个（含 zh-Hans 查键无报错）；测试计数同步 25 文件 / 78 函数。门禁全过，tag `v2.3.19` 发版 run `46373563372` 全绿（同 SHA 两条 ci run 全绿），Release [v2.3.19](https://github.com/sutchan/RepoManager/releases/tag/v2.3.19) 发布并抽样验证嵌套结构与 SHA256 一致，归档至 [tasks-done.md 第二十节](./tasks-done.md)。

> 本轮记录（v2.3.21 / 2026-12-02）：登记并完成 N4——用户要求「优化项目展示页面 https://repo.appti.cn/」。核实线上站点不是 `landing/` 静态稿，而是仓库根 `src/` 的 Next.js 应用（Vercel 预渲染，`/assets/version.js` 返回 404 可证）；原页面为一屏 mock 仪表盘（4 条虚构仓库扫描结果、示意容量、与「锁文件必须入库」规范冲突的「移除 lock 文件」建议）。重构：删除 mock 数据与 `src/lib/data/repos.ts`，改为 Hero（三平台 / 三语 / 单二进制事实）、7 项功能卡（编号 = CLI 参数）+ 文档 CTA、安全与 `-dry-run` 预演、三步快速开始、技术栈、4 条 FAQ、版本页脚；区块拆入 `src/components/landing/*`（8 个组件，单文件 ≤200 行），结构元数据集中 `src/lib/data/showcase.ts`；三语文案拆为 `src/lib/i18n/dict.{zh,zh-hant,en}.ts`（各约 90 键），`i18n.ts` 只留 `Dict` 契约与聚合，`check:i18n` 增加类型键 ↔ 三字典键双向比对；语言选择写 `localStorage` 并同步 `html lang`，新增平滑滚动与 reduced-motion 降级。门禁：lint / type-check / build / check:i18n / check:docs / check:root-clean / check:asset-refs 全过（本机 `next start` + Chrome 无头截图核对桌面与窄屏版式）；bump v2.3.20→v2.3.21 全套展示位（CHANGELOG `[2.3.21]`、14 份文档标题、tokens、README、landing version.js 重生成），设计系统文档同步更正 `src/` 定位。推送 main 后由 Vercel 重新构建，线上核验见归档节。归档至 [tasks-done.md 第二十二节](./tasks-done.md)。

> 核查记录（2026-12-02 18:45）：按指令复核任务清单——本文件无「已完成未归档」条目（N1–N4 均已归档），无进行中 / 待办任务，无需调整优先级；发现并修正归档索引漏项（v2.3.20 / N3 行在上一轮替换时被覆盖），同时把 `tasks-done.md` 结构说明的「二十→十」更正为「二十二→十」。门禁复跑：`check:docs`（362 链接 0 失效）/ `check:root-clean` 通过；本轮无代码改动，不重新 bump 版本。

> 本轮记录（v2.3.22 / 2026-12-02）：登记并完成 N5——用户要求「审查代码 / 对齐规范 / 补语义化 id / 拆分超 200 行文件 / 测功能 / 更新文档 / bump 版本 / 提交推送」。审计发现并修复：① `-h` 先读配置、配置损坏时帮助不可用；② GUI 功能 5 仍强制校验 `REPO_ROOT`，与 CLI 口径不一致；③ 展示页页眉展示版本号，违反 `CONTRIBUTING §8.2`；④ 三语字典称「lock 文件不在清理范围」，与功能 6 实际删除锁文件冲突；⑤ `config.Save` 重写 INI 缺尾换行。优化：功能 1 的 Node 项目筛选由两轮 `Stat` 合并为一次。语义化 id：展示页补 `site-nav` / `nav-link-*` / `lang-btn-*` / `hero-badge` / `hero-fact-*` / `features-grid` / `features-title` / `safety-rule-*` / `stack-grid` / `faq-*-summary|answer` / `footer-link-*`，页脚统一 `app-footer`；落地页补 skip-link / 品牌 / 导航 / CTA / 受众卡 / 技术栈卡 / 更新条目 / 联系链接 id，语言偏好改为点击后才写 `localStorage`。源码实算 0 个超 200 行文件（最大 `landing/assets/dict.js` 196 行）。文档：`OPENSPEC` / `CONTRIBUTING` / `ARCHITECTURE` / `docs/README` / `PRODUCTION-READINESS` / `INSTALL` / `MAINTAINERS` / `DESIGN-SYSTEM` 统一 `src/` 为「产品展示页（Vercel）」，删除「已弃用参考界面 / mock」表述；`prototype/README.md` 重写；测试计数实算 25 文件 / 81 函数（nogui 73 + ci 8）。门禁全过（gofmt / vet / test nogui / test ci ui / build nogui+ci / lint / type-check / next build / check:i18n / check:docs 365 链接 / check:root-clean / check:asset-refs）；本机 `next start` 渲染核验 12 个关键 id 全部命中、页眉无版本号、桌面与 520px 截图版式正常；CLI 冒烟（`-version` / `-h` / `-json -dry-run 6` / 实跑 6 仅删锁文件与 `node_modules` / 非法功能号退出 1 / stdout 单 JSON）通过。归档至 [tasks-done.md 第二十三节](./tasks-done.md)。

> 本轮记录（v2.3.22 / 2026-12-08）：登记并完成 N6——用户要求「审查项目所有功能是否正常」。审计发现并修复 6 处数据安全 / 路径边界缺陷：① 功能 1 无条件覆盖自定义 `.npmrc`，写入失败仍删 `node_modules`；② 功能 1 `NODE_PATH` 写入失败后继续改项目；③ 功能 2 删除所有子目录 `.npmrc`（含用户配置 / 非 Node 目录）；④ 功能 3 / 4 覆盖或删除用户自建 `.next` 普通文件；⑤ 功能 6 仍会删除用户自建 `.next` 普通文件；⑥ Windows 盘符根 `E:\` 被 `NormalizeRoot` 退化为当前目录，`-dry-run 6 E:\` 实际扫描当前仓库。修复：`.npmrc` 仅识别本工具 5 键配置、自定义配置与超大文件保留，写失败不删依赖且环境变量失败即终止；功能 2 仅处理 Node 项目且仅删本工具配置；功能 3 / 4 / 6 仅识别旧版 `"\n"` 或新占位内容的 `.next` 文件，用户文件与符号链接跳过；`NormalizeRoot` 保留盘符根语义并由 `ValidateRoot` 拒绝。`engine.go` 由 313 行拆为 `engine.go` / `npmrc.go` / `nodeconfig.go`，全部 Go 源码 ≤200 行。新增 `internal/engine/data_safety_test.go` 7 个回归测试，`platform_test.go` 补盘符根断言。门禁：gofmt（空）/ vet(nogui) / test(nogui 8 包) / test(ci ui) / build(nogui+ci) / lint / type-check / next build 全过；CLI 冒烟覆盖 `-version` / `-h` / `-dry-run 1·2·3·4·5·6·7` / 实际 3·4·6·7 / `-json` / 非法功能号 / 非交互确认 / 盘符根拒绝，`EXTRA_CLEAN_DIRS=../outside` 路径穿越探针未被删除。保持 v2.3.22（尚未发布，不另 bump）。归档至 [tasks-done.md 第二十四节](./tasks-done.md)。

> 本轮记录（v2.3.23 / 2026-12-16）：登记并完成 N8——用户要求「审查项目」（缺陷与安全 / 规范与原型对齐 / 版本号一致性 / 功能完整性四维，边审边修并推送）。基线核验：仓库停在 `origin/main` 的 `8a3e709`（v2.3.22）；gofmt / vet(nogui) / go test(nogui 8 包) / build(nogui+ci) / lint / type-check / next build / check:seo / check:docs / check:root-clean / check:i18n / check:asset-refs 全部通过；源码 0 个超 200 行文件（最大 `internal/ui/runner.go` 200 行）。评审发现并修复：① 版本号多处手工同步且已实际漂移（`docs/INSTALL.md` 自检示例停在 v2.3.17、`CODE_OF_CONDUCT` / `SUPPORT` 标题停在 v2.2.0），新增 `scripts/version.mjs` 提供 `check:version`（29 处展示位校验、规则失配即失败）与 `version:sync`（文本就地替换 + JSON 结构化读写），CI `gate` 接入；② 文档声称「文案漂移在 CI 拦截」，但 `check:i18n` 从未进 CI，补齐；③ `CONTRIBUTING §2` 门禁清单与 `ci.yml` 漂移（缺 lint / type-check / build / check:seo，且把已在门禁内的命令写成「不属于核心门禁」），重新对齐并去掉随清单变化的「13 步」硬计数；④ 4 份文档称本地远程为 `sutchan/RepoCleaner.git`，实况为 `sutchan/RepoManager.git`，按 `git remote -v` 修正；⑤ `runCLI` 失败路径 `os.Exit(1)` 跳过 defer，日志句柄未关闭，改为退出前显式关闭。功能冒烟：`-dry-run 1·3·4`、实跑 3 / 4 / 6 / 7、`-json` 单对象、非法功能号退出 1、非交互确认退出 1、根目录拒绝、`EXTRA_CLEAN_DIRS` 穿越探针均符合契约。bump v2.3.22 → v2.3.23 由 `version:sync` 一次写全。归档至 [tasks-done.md 第二十六节](./tasks-done.md)。

> 本轮记录（v2.3.22 / 2026-12-10）：登记并完成 N7——用户要求「为应用的所有页面制定全面 SEO / GEO 方案」。核实站点现状：仅 `/` 一页、`metadata` 只有 title / description / keywords、无 canonical / og:image / robots / sitemap / JSON-LD，且首页是 `"use client"` 无法导出页面级 metadata。落地：① 新增 `src/lib/seo/site.ts`（站点常量 + `PAGES` 注册表 + `absoluteUrl`）与 `src/lib/seo/jsonld.ts`（WebSite / SoftwareApplication / FAQPage / BreadcrumbList / AboutPage 构造器）；② 首页拆为服务端 `src/app/page.tsx`（metadata + 3 段 JSON-LD）+ 客户端 `src/components/landing/home-view.tsx`；③ 新增 `/about` 项目信息与引用页（事实表、能力边界、版本权威源、一句话引用 + BibTeX、面包屑、相关链接），文案数据在 `src/lib/seo/about.ts`；④ 新增 `robots.ts` / `sitemap.ts` / `manifest.ts`，OG 图 `public/og/repo-manager.png`（1280×640）；⑤ `layout.tsx` 补 `metadataBase`、canonical、OG / Twitter 大卡、robots、manifest 与 `skip-to-content`；⑥ 页头支持二级页（跨页锚点、无回调时隐藏语言切换），各区块补 `aria-labelledby` 与 `*-eyebrow` / `*-lead` / 卡片 `-title` / `-desc` id；⑦ 新增 `scripts/check-seo.mjs` + `npm run check:seo`，CI `gate` 增加 lint → type-check → build → check:seo；⑧ 新增 `docs/SEO-GEO-SITE.md` 并同步 `SEO-GEO.md` / `DESIGN-SYSTEM §3.2` / `docs/README` / CHANGELOG。门禁：lint / type-check / next build（`/`、`/about`、`/robots.txt`、`/sitemap.xml`、`/manifest.webmanifest` 全部静态预渲染）/ check:seo（2 页 + robots + sitemap + manifest + OG 全合规）/ check:docs / check:root-clean / check:i18n / check:asset-refs 全过。保持 v2.3.22（尚未发布，不另 bump）。归档至 [tasks-done.md 第二十五节](./tasks-done.md)。

> 本轮记录（v2.3.24 / 2026-12-18）：登记并完成 N9——用户要求审查项目进度并在根目录创建适配本项目的 `PROMPT.md`。进度审查结论：26 批任务全部归档、当前无进行中 / 待办 / 待验证项，责任人默认为 @sutchan + AI 协作会话，历次任务均在计划日期内完成（详见 [tasks-done.md 第二十七节](./tasks-done.md)）。落地：新增 `PROMPT.md`（接力指令按本项目适配：状态来源改为 tasks 双文件 + CHANGELOG、验收命令写入 Go + Next.js 完整门禁块、铁律补版本 / 任务单一来源与目录约束）；`scripts/check-root-clean.mjs` 白名单登记 `PROMPT.md`（否则 `check:root-clean` 报未登记条目）；bump v2.3.23 → v2.3.24 并由 `version:sync` 写全 29 处展示位、`check:version` 复核零漂移；CHANGELOG 新增 `[2.3.24]`。

---

## 进行中 / 待办

（2026-12-10：N7 已完成并归档至 [tasks-done.md 第二十五节](./tasks-done.md)，当前无进行中 / 待办任务。）

> 已知限制（`windows/arm64` 无交叉工具链、`linux/arm64` 缺 arm64 架构开发库）登记于 [MAINTAINERS.md §6](./MAINTAINERS.md)，不属待办。本机无 gcc，`go test -race` 已纳入 `ci.yml`（ubuntu runner）验证，不属待办。

### 待验证技术细节

（2026-11-30：当前无待验证项。T3（tag push 后 `release` job 的 `gh api` 轮询等待同 SHA `ci.yml` 结论）已经 tag `v2.3.17` 两跑实证通过并归档至 [tasks-done.md 第十八节](./tasks-done.md)，Release v2.3.17 同日发布。）

> 待验证项与待办的区别：待办是明确的代码 / 文档改动任务；待验证项是对既有 CI 与运行环境事实的确认。T1 / T2 / W1 归档于 [tasks-done.md 第十七节](./tasks-done.md)；T4 / T5 归档于第十五节；T3 与本轮 R1 / R2 归档于第十八节。验证失败即转化为新的 `S` 编号任务并按优先级排期。

## 已完成归档索引

| 批次 | ID | 归档位置 | 迁移时间 |
|------|----|----------|----------|
| v2.3.22 | N7 | [tasks-done.md 第二十五节](./tasks-done.md) | 2026-12-10 |
| v2.3.22 | N6 | [tasks-done.md 第二十四节](./tasks-done.md) | 2026-12-08 |
| v2.3.22 | N5 | [tasks-done.md 第二十三节](./tasks-done.md) | 2026-12-02 |
| v2.3.21 | N4 | [tasks-done.md 第二十二节](./tasks-done.md) | 2026-12-02 |
| v2.3.20 | N3 | [tasks-done.md 第二十一节](./tasks-done.md) | 2026-11-30 |
| v2.3.19 | N2 | [tasks-done.md 第二十节](./tasks-done.md) | 2026-11-30 |
| v2.3.18 | N1 | [tasks-done.md 第十九节](./tasks-done.md) | 2026-11-30 |
| v2.3.17 | S9 / R1 / R2 / T3 | [tasks-done.md 第十八节](./tasks-done.md) | 2026-11-30 |
| 2026-11-29 | T1 / T2 / W1 | [tasks-done.md 第十七节](./tasks-done.md) | 2026-11-29 11:17 |
| v2.3.12 | S4 / S5 / S17、T4 / T5（S7 状态修正） | [tasks-done.md 第十五节](./tasks-done.md) | 2026-11-26 23:14 |
| v2.3.11 | S1 / S2 / S3 / S6 / S7 / S8 / S10 / S11 / S12 / S13 / S14 / S15 / S16 / S18 | [tasks-done.md 第十四节](./tasks-done.md) | 2026-11-26 17:12 |
| v2.3.10 | C1–C8 | [tasks-done.md 第十三节](./tasks-done.md) | 2026-11-26 16:23 |
| v2.3.8 | D1–D5 | [tasks-done.md 第十二节](./tasks-done.md) | 2026-11-26 16:23 |
| v2.3.6 | A1–A10 | [tasks-done.md 第十一节](./tasks-done.md) | 历史归档 |
| v2.3.5 | RV1–RV3 | [tasks-done.md 第十节](./tasks-done.md) | 历史归档 |

> 已完成任务的完整描述、状态与上下文统一在 [tasks-done.md](./tasks-done.md) 维护；本文件只保留索引，避免双份正文漂移。
