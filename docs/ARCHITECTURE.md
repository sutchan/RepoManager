# Repo Manager 项目概述与架构设计 v2.3.22

> 本文回答「这是什么、为什么这样设计、如何运转」；功能行为契约见 [OPENSPEC.md](./OPENSPEC.md)，安装部署见 [INSTALL.md](./INSTALL.md)，CLI 接口契约见 [CLI-REFERENCE.md](./CLI-REFERENCE.md)，操作步骤见 [USER-GUIDE.md](./USER-GUIDE.md)。
> 与代码冲突时以代码为准，并按 [CONTRIBUTING.md §1.1](./CONTRIBUTING.md) 裁决同步本文。

## 目录

- [1. 项目概述](#1-项目概述)
- [2. 技术栈选型](#2-技术栈选型)
- [3. 架构设计](#3-架构设计)
- [4. 模块划分](#4-模块划分)
- [5. 业务流程图](#5-业务流程图)
- [6. 关键逻辑说明](#6-关键逻辑说明)
- [7. 评估与优化建议](#7-评估与优化建议)

---

## 1. 项目概述

### 1.1 背景

在同时维护多个 Node.js / 前端项目的开发机上，`node_modules` 与各类构建缓存（`.next`、`.vite`、`.turbo` 等）会占据数十 GB 磁盘；同一批全局依赖在每个项目里重复安装；Next.js 缓存删除后频繁自动重建难以阻止。这些问题跨平台（Windows / macOS / Linux）且分散在各项目目录中，手工清理效率低、易误删。

### 1.2 目标

Repo Manager 是一个**本地单文件桌面 / CLI 工具**，围绕 `REPO_ROOT`（项目根目录，多个项目的父目录）提供 7 项自动化能力：

| 功能 | 名称 | 危险操作（需确认） |
|------|------|:------------------:|
| 1 | 启用全局 node_modules（写 `NODE_PATH` + 各项目 `.npmrc` + 删除本地 `node_modules`） | ✅ |
| 2 | 重置 Node 配置（还原功能 1 的全部改动） | — |
| 3 | 清理 .next 缓存（删除并置同名隐藏文件阻止重建） | — |
| 4 | 恢复 Next.js 缓存（移除隐藏文件形态的 `.next`） | — |
| 5 | 安装全局依赖（5 组 `npm install -g`） | — |
| 6 | 清理所有项目缓存（白名单目录 + 锁文件） | ✅ |
| 7 | 清理 Vite / 构建缓存（白名单 + 可并入 `EXTRA_CLEAN_DIRS`） | ✅ |

行为契约（输入 / 输出 / 兼容性 / 已知限制）的唯一来源是 [OPENSPEC.md](./OPENSPEC.md) §3 / §4 / §7，本文不复述。

### 1.3 非目标

- 不做依赖版本管理、不替代包管理器（npm / yarn / pnpm 仍由用户自行使用）；
- 不提供网络服务、守护进程或远程访问——产品**没有任何 HTTP API**，详见 [CLI-REFERENCE.md §1](./CLI-REFERENCE.md)；
- 不做多用户 / 权限体系——访问控制完全依赖操作系统的文件权限（见 [USER-GUIDE.md §2](./USER-GUIDE.md)）。

---

## 2. 技术栈选型

| 层 | 选型 | 选型理由 |
|----|------|----------|
| 语言 | Go 1.25（`go.mod:3`） | 单文件静态编译、跨平台交叉编译成熟、标准库覆盖文件与进程操作 |
| GUI | Fyne v2.8.2（`go.mod:5`，唯一直接依赖） | 纯 Go 声明式 API、三平台一致渲染、自带暗色主题与对话框 |
| GUI 渲染依赖 | go-gl/gl + go-gl/glfw v3.4（间接依赖） | Fyne 默认标签经 OpenGL 渲染；Linux 下需 X11 + Wayland 开发库（见 [INSTALL.md §2](./INSTALL.md)） |
| 构建注入 | `-ldflags -X`（`scripts/build.ps1` / `scripts/build.sh`） | 版本号与 build 编号构建期注入，运行期稳定；Windows 目标另加 `-H windowsgui` 链接为 GUI 子系统，启动只保留程序窗口、不额外分配控制台窗口（[CONTRIBUTING.md §8.2](./CONTRIBUTING.md)） |
| 国际化 | 内置 `internal/i18n`（无第三方库） | 仅 3 种语言 `zh` / `zh-Hant` / `en`，词条量小，避免依赖膨胀 |
| 配置 | INI（`internal/config` 自实现） | 5 个键、保留注释与未知行、原子替换，无需解析库 |

**展示页说明**：仓库根 `src/`（Next.js 16）自 v2.3.21 起为**对外产品展示页**，经 Vercel 部署到 `https://repo.appti.cn/`，只做静态展示、不执行清理；`landing/` 为历史静态稿。`RepoCleaner.bat` / `lang.ini` 为 v1.x 遗留参考。

**构建 / 发布矩阵口径**：`scripts/build.sh` / `scripts/build.ps1` 定义 6 个本地交叉目标；CI 发布矩阵当前仅 4 个（缺 `linux/arm64`、`windows/arm64`，原因见 [MAINTAINERS.md §6](./MAINTAINERS.md)）。二者差异属实，非文档漂移；统一排期见 §7.4 S15。

---

## 3. 架构设计

### 3.1 分层与依赖方向

依赖严格单向，无环：

```mermaid
graph TD
    CMD[cmd/repo-manager<br/>入口与参数解析] --> UI[internal/ui<br/>Fyne 界面]
    CMD --> ENG[internal/engine<br/>7 项功能实现]
    CMD --> CFG[internal/config<br/>INI 配置]
    CMD --> I18N[internal/i18n]
    CMD --> PLAT[internal/platform<br/>平台抽象接口]
    CMD --> LOGS[internal/logs]
    CMD --> BI[internal/buildinfo]
    UI --> ENG
    UI --> CFG
    UI --> LOGS
    UI --> BI
    ENG --> PLAT
    ENG --> I18N
    CFG --> PLAT
    LOGS --> ENG
```

**关键约束**：`engine` 只依赖 `platform.Platform` 接口（`internal/platform/platform.go` 的 `Platform`，10 个方法），**禁止直接调用 OS 命令或平台 API**；所有平台差异（隐藏属性、环境变量、默认根目录）收敛到 `platform_windows.go` / `platform_unix.go` 两个实现文件。

### 3.2 三种构建形态

| 构建方式 | 入口 | 说明 |
|----------|------|------|
| 默认（无标签） | `gui.go` → `ui.Run(cfg)` | 完整 Fyne GUI，需 C 工具链 + OpenGL |
| `-tags nogui` | `headless.go` → 打印提示 | 无 C 工具链环境的校验构建，GUI 代码不参与编译 |
| `-tags ci` | Fyne 提供的 software driver 标签（非本仓自定义） | 无需 C 工具链即可编译 `internal/ui`，用于 CI 类型检查 |

### 3.3 配置与持久化

`config.ini` 位于**可执行文件同目录**（便携式，见 `internal/config/config.go` 的 `Path`），共 5 个键：`REPO_ROOT` / `LANG` / `RECURSIVE` / `EXTRA_CLEAN_DIRS` / `SCAN_DEPTH`。保存采用「读旧 → 过滤 → 补写 → 临时文件 `Sync` → `os.Rename` 原子替换」（见 `config.go` 的 `Save`），读旧失败即取消保存，防止损坏文件被覆盖；预演模式不回写配置。运行日志 `repo-manager.log` 同样落在 exe 同目录（见 `internal/logs/logs.go` 的 `DefaultPath`），以 `0600` 权限创建，超过 5 MB 轮转为 `repo-manager.log.1`。

---

## 4. 模块划分

| 包 | 职责 | 关键文件 |
|----|------|----------|
| `cmd/repo-manager` | flag 解析、配置与语言装载、CLI 分发、GUI / Headless 分流、退出码 | `main.go` / `gui.go` / `headless.go` |
| `internal/engine` | 功能 1-7 的业务实现、危险操作判定（功能 1/6/7）、dry-run 分支、局部失败汇总与安装超时 | `engine.go` / `clean.go` / `install.go` / `options.go` / `failures.go` |
| `internal/config` | 5 键 INI 读写、原子保存、`EXTRA_CLEAN_DIRS` 解析与安全过滤 | `config.go` |
| `internal/platform` | 平台接口 10 方法 + Windows / Unix 实现、路径安全校验、项目目录枚举 | `platform.go` / `platform_windows.go` / `platform_unix.go` / `dirs.go` |
| `internal/ui` | Fyne 界面：整体重绘布局、执行互斥、暗色主题、GUI 日志缓冲（500 行有界）、`[n/m]` 进度 | `ui.go` / `runner.go` / `theme.go` / `output.go` / `logbuffer.go` |
| `internal/i18n` | 三语词条与归一化（`tw`/`zh-TW` → `zh-Hant`，其余回落 `zh`；繁中缺词条回退简中） | `i18n.go` / `log.go` |
| `internal/logs` | `FileLogger` 装饰器：互斥锁保护，带时间戳追加写文件并转发下游 Logger，打开失败仅降级不中断 | `logs.go` |
| `internal/buildinfo` | 版本唯一权威源 `Version`、`BuildID`、`Footer()`（`vX.Y.Z · build yymmddhhmm`） | `version.go` |

---

## 5. 业务流程图

### 5.1 CLI 启动与执行

```mermaid
flowchart TD
    A[repo-manager 启动] --> B{解析 flags<br/>-lang / -dry-run / -recursive / -h}
    B -->|-h| C[输出帮助 + 版本页脚<br/>退出 0]
    B --> D[读取 exe 同目录 config.ini]
    D -->|读取失败| E[stderr 报错<br/>退出 1，禁止回写]
    D --> F[合并优先级:<br/>命令行 优先于 config.ini]
    F --> G{首个位置参数是 1-7?}
    G -->|否| H[进入 GUI]
    G -->|是| I[校验 REPO_ROOT<br/>ValidateRoot]
    I -->|失败| J[stderr 报错<br/>退出 1]
    I --> K{危险功能且非 dry-run?}
    K -->|是| L[stdout 询问 Y/N<br/>读 stdin]
    L -->|stdin 不可读| M[stderr 提示<br/>退出 1]
    L -->|非 Y| N[打印已取消<br/>退出 0]
    L -->|Y| O
    K -->|否| O[engine.Run 执行功能]
    O -->|出错| P[stderr 报错<br/>退出 1]
    O -->|成功| Q[本次目录写回 config.ini<br/>日志追加 repo-manager.log<br/>退出 0]
```

### 5.2 GUI 执行互斥

```mermaid
flowchart TD
    A[点击功能按钮] --> B{atomic.Bool<br/>互斥位为空?}
    B -->|否| C[忽略本次点击]
    B -->|是| D[占用互斥位<br/>禁用全部功能按钮]
    D --> E{危险功能?}
    E -->|是| F[dialog.ShowConfirm<br/>按功能显示警告文案]
    F -->|取消| H
    E -->|否| G[runner 执行<br/>日志写入 500 行有界缓冲]
    F -->|确认| G
    G --> H[释放互斥位<br/>恢复按钮]
```

### 5.3 功能 1 → 2 的生命周期

```mermaid
flowchart LR
    A[功能 1<br/>启用全局 node_modules] -->|npm root -g| B[写 NODE_PATH 用户环境变量]
    B --> C[各项目写 .npmrc<br/>prefix / cache / tmp / global]
    C --> D[删除各项目本地 node_modules]
    D -.还原.-> E[功能 2<br/>重置 Node 配置]
    E --> F[删 NODE_PATH + 删各项目 .npmrc]
```

---

## 6. 关键逻辑说明

### 6.1 路径安全（删除类操作的防线）

所有清理目标只来自**枚举**，不接受任意路径：

1. `EXTRA_CLEAN_DIRS` 解析时逐项过 `platform.IsSafeCleanDirPath`（`internal/platform/dirs.go`）：接受单级目录名或以 `/`、`\` 分隔的受限相对子路径；逐段拒绝空段 / 首尾空白 / `.` / `..` / 长度超过 255 / 盘符 / 绝对路径 / Windows 保留设备名（CON、PRN、AUX、NUL、COM1-9、LPT1-9）/ 控制字符，不合格项**直接丢弃**；
2. 配置解析阶段已丢弃非法项；若调用方绕过配置直接构造 `Options.ExtraCleanDirs`，功能 6 / 7 执行时**二次校验**，不合格项输出 `[警告] 已忽略不安全的自定义清理目录名`；删除前 `ResolveCleanTarget` 逐段拒绝符号链接并确认解析结果仍在项目目录内，防止链接把删除导向项目外；
3. `ValidateRoot`（`internal/platform/platform.go`）拒绝文件系统根、不存在路径、非目录及指向根的符号链接；`NormalizeRoot` 对 Windows 盘符根（`E:` / `E:\` / `E:/`）保留根语义后再交由 `ValidateRoot` 拒绝，避免 `filepath.Abs("E:")` 退化为当前目录；
4. 功能 1 的 `.npmrc` 写入与 `node_modules` 删除都只作用于 `platform.IsNodeProject` 识别的项目目录，避免误删 `REPO_ROOT` 下非 Node 目录的同名目录；已有自定义 `.npmrc` 的项目跳过配置并保留依赖，`NODE_PATH` 写入失败时立即终止。

### 6.2 Next.js 缓存的「隐藏文件」机制（功能 3 → 4）

功能 3 删除 `.next` 目录后写**同名占位文件**并设隐藏属性（Windows `attrib +h +s +r`，macOS `chflags hidden` + `chmod 444`，Linux 点前缀天然隐藏），阻止 Next.js 重建；占位内容为 `repo-manager: .next placeholder; run function 4 to restore\n`，并兼容旧版 `"\n"`。功能 4 处理该形态时**必须先清隐藏属性再删除**（`clean.go`），否则静默失败；若 `.next` 是用户自建普通文件或符号链接，功能 3 / 4 一律跳过，不覆盖、不删除。功能 6 的白名单同样只删除目录或本工具占位，用户普通 `.next` 文件保留（`whitelist.go`）。

### 6.3 项目目录枚举

`ListProjectDirs` 只枚举 `REPO_ROOT` 直接子目录；`ListProjectDirsDeep` 深度上限参数化（默认 3 层，CLI `-scan-depth` / `SCAN_DEPTH` 可配 1–8），跳过 13 个依赖与产物目录（含 `.git`，见 `platform.go` 的 `deepSkipDirs`），避免把依赖树误当项目。递归日志使用实际深度，不会出现「配置 7 层却打印 3 层」。

### 6.4 dry-run 覆盖

`-dry-run` 对功能 1-7 全部生效：所有写环境变量 / 写文件 / 删除动作改输出 `[预演] 将...`（见 `internal/i18n/log.go` 的 `DryRun*` 文案），且跳过危险操作二次确认。预演不回写 `config.ini`（即位置参数不会持久化），不执行 `npm install`——预演模式是**零副作用**的。

### 6.5 版本与 build 编号

`Version` 常量是全仓唯一权威源（`buildinfo/version.go:13`）；`BuildID` 由构建脚本注入 10 位 `yymmddhhmm`，未注入时从 `debug.ReadBuildInfo` 的 `vcs.time` 推导。页脚 / CLI `-h` / 落地页统一格式 `vX.Y.Z · build yymmddhhmm`（[CONTRIBUTING.md §8.2](./CONTRIBUTING.md)）。

## 7. 评估与优化建议

> 本节为 **2026-11-25 评估快照**（基于 v2.3.7 代码实查），保留原始问题与方案背景；实施状态统一以 [tasks.md](./tasks.md) 与 [tasks-done.md](./tasks-done.md) 为准，不在本文维护状态。

### 7.1 代码与架构

| 编号 | 问题背景 | 实施方案（技术选型与步骤） | 预期效果 | 优先级 |
|------|----------|------------------------------|----------|:------:|
| S1 | `repo-manager.log` 追加写无上限，长期驻留会无限增长（`logs.go` 无轮转） | 在 `internal/logs` 增加大小阈值（如 5 MB）：超限 `Rename` 为 `repo-manager.log.1`（仅留 1 份）再新建；单测覆盖切换边界 | 日志磁盘占用从无界收敛为约 10 MB 上限（可量化） | P2 |
| S2 | Windows 写用户环境变量依赖外部 `setx`（`platform_windows.go:55-68`），每次启动子进程开销大且超长值有截断风险 | 改用 `golang.org/x/sys/windows/registry` 直写 `HKCU\Environment`，删除分支同步移除 `reg delete`；保留 `setx` 降级路径 | 功能 1/2 少启动 2 个子进程（毫秒级 → 近零）；消除 1024 字符截断风险 | P2 |
| S3 | `EXTRA_CLEAN_DIRS` 仅允许单级目录名，无法指向「项目内子目录」（如 `apps/web/node_modules`） | 扩展为受限相对路径：逐段（每段 ≤255、拒绝 `.`/`..`/保留名）校验后 `filepath.Join` 拼接；默认关闭，需配置显式开启 | 支持嵌套清理场景；`..` 逐段拦截仍杜绝路径穿越 | P3 |
| S4 | GUI 无自动化测试（§9.3 依赖人工冒烟），回归依赖发版前手动验证 | 用 `fyne.io/fyne/v2/test`（软件驱动）编写组件级测试：互斥逻辑、按钮启停、日志缓冲 500 行边界；纳入 `ci.yml` | GUI 核心逻辑回归可自动化；CI 新增 1 个测试 job | P2 |

### 7.2 性能与体验

| 编号 | 问题背景 | 实施方案 | 预期效果 | 优先级 |
|------|----------|----------|----------|:------:|
| S5 | GUI 执行中无取消手段，长任务（功能 5 安装依赖）只能等结束 | `functionRunner` 携带 `context.Context`，`engine` 各子命令在步骤间检查取消；按钮改为「执行中可取消」 | 用户可中断长任务；取消响应 < 1 个子命令周期 | P2 |
| S6 | 深度枚举固定 3 层（`options.go:27-32`），深嵌套 monorepo 覆盖不足且不可调 | 增加 flag / 配置键 `SCAN_DEPTH`（默认 3，上限 8），GUI 高级设置同步 | 深层项目可被发现；枚举耗时随深度线性可控 | P3 |
| S7 | CLI 仅人类可读输出，脚本集成需解析中文文案 | 增加执行结果的结构化输出（`-json`，退出码不变） | 脚本 / CI 可靠集成；为未来 API 化铺垫 | P3 |
| S8 | 安装产物为 zip / tar.gz 便携包，无系统级安装器（缺少开始菜单 / 卸载入口） | 评估 `fyne-cross` 打包 `.msi`（Windows）与 `.dmg`（macOS），CI 矩阵追加安装包产物 | 降低非开发者用户安装门槛 | P3 |

### 7.3 文档与工程

| 编号 | 问题背景 | 实施方案 | 预期效果 | 优先级 |
|------|----------|----------|----------|:------:|
| S9 | 部分源码文件头注释版本落后于权威源（如 `main.go` 标 `v2.3.6`） | 按 [CONTRIBUTING.md §8.2](./CONTRIBUTING.md)：仅被改动文件的头注释随改动更新，禁止全仓刷写；下次触碰相关文件时顺带同步 | 头注释与权威源差异逐步收敛，不引入大 diff | P3 |

### 7.4 补充评估（2026-11-26，基于 v2.3.8）

> 本节为系统性文档完善时的代码复核快照；§7.1–§7.3 为 2026-11-25 历史快照并按规则保留原貌（其中 S9 的 `main.go v2.3.6` 示例已于 v2.3.8 随改动同步）。实施状态统一以 [tasks.md](./tasks.md) 与 [tasks-done.md](./tasks-done.md) 为准，不在本文维护状态。

| 编号 | 问题背景 | 实施方案（技术选型与步骤） | 预期效果 | 优先级 |
|------|----------|------------------------------|----------|:------:|
| S10 | 功能 1 / 6 的局部失败仅写警告日志后继续，`Run` 仍返回 nil（`engine.go:61-63/78-81/94-96`、`clean.go` 同类），CLI 退出 0；与功能 5 汇总失败并返回 error 的契约不一致 | 仿 `install.go` 的 `failed` 汇总：对 `SetUserEnv` / 写 `.npmrc` / 删除三类步骤累计失败项，末尾统一输出摘要并返回 `errors.New(summary)`；补集成测试断言退出码 | 局部失败不再静默；脚本可凭退出码 1 识别部分失败（可量化：失败可见率 0% → 100%） | P2 |
| S11 | `npm install -g` 使用 `exec.Command(...).CombinedOutput()`（`install.go:47-51`），无超时、无取消；网络异常时可能无限挂起 | 用 `context.WithTimeout`（默认 10 分钟，可选配置键）配合 `exec.CommandContext`；超时返回明确错误并进入 S10 的失败汇总 | 单组安装最长 10 分钟后失败退出；CI 可设更短超时，消除挂起 | P2 |
| S12 | 非法功能号被当作路径（`main.go:72-79`），GUI 模式下该路径未传给 `runGUI`（`main.go:58-64`），用户输入无声失效；无 `-version` 快捷 flag | 对既非 1–7 又非有效目录的首参输出用法错误并以非零码退出；GUI 接收路径回填初始 `REPO_ROOT`；补 `-version`（与 `-h` 共用 `buildinfo.BuildInfo()`） | 参数错误可见、可诊断；版本查询步骤由「读帮助全文」简化为一条 flag | P2 |
| S13 | `i18n.T` / `Logs` 为**整字典级**回退（`i18n.go:98-103`、`log.go`），新增字段漏译会显示空串，与 §4「繁中缺词条回退简中」的既有表述不符 | 实现字段级 fallback：字典缺键时按 `zh-Hant` → `zh` 逐字段取值；新增三语键集合 parity 测试并纳入 `ci.yml` | 单语漏译不再产生空串；键漂移在 CI 阶段被拦截 | P2 |
| S14 | `src/` 展示页无 UI 自动化测试 | 已用零依赖 `scripts/i18n-parity.test.mjs` 覆盖三语键 parity 与 `Dict` 类型键比对（`check:i18n`，v2.3.21）；展示页仅静态版式，交互由 `next build` 与人工冒烟兜底 | 文案漂移在 CI 阶段被拦截 | P3 |
| S15 | 构建脚本定义 6 个交叉目标（`build.sh:20-27` / `build.ps1:18-25`），release 矩阵仅 4 个（`release.yml:46-50`），易被误判为文档漂移 | 已在 §2 与 [INSTALL.md §4](./INSTALL.md) 标注「本地 6 / CI 4」口径；后续在 S8 评估安装包时决定补齐 arm64 依赖或长期保留差异说明 | 差异有单一解释位；发布矩阵与脚本口径不再互相矛盾 | P3 |

> 本轮已直接实施（不列入待办）：配置读取失败退出码由 0 改为 1（`cmd/repo-manager/main.go`）、FAQ 统一索引（`TROUBLESHOOTING.md` §0）、角色权限矩阵（`USER-GUIDE.md` §1.1）、OpenAPI 3.1 CLI 契约映射（`CLI-REFERENCE.md` 附录 A）。历史快照 S1–S9 与本轮 S10–S15 的实施状态以 [tasks.md](./tasks.md) 为准。

> 优先级含义：P1 = 阻断交付，P2 = 下一版本应处理，P3 = 择机排期。当前无 P1。

---

## 8. 文档索引

| 需求 | 文档 |
|------|------|
| 功能行为契约 | [OPENSPEC.md](./OPENSPEC.md) |
| 安装部署（依赖 / 配置 / 多环境 / 验证） | [INSTALL.md](./INSTALL.md) |
| CLI 接口契约（参数 / 退出码 / 配置键） | [CLI-REFERENCE.md](./CLI-REFERENCE.md) |
| 用户操作指南（GUI / CLI 步骤与流程） | [USER-GUIDE.md](./USER-GUIDE.md) |
| FAQ 与故障排除 | 根 [README.MD](../README.MD)「常见问题 FAQ」+ [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) |
| 开发规范 / 版本 / 发布 | [CONTRIBUTING.md](./CONTRIBUTING.md) |
| UI 设计规范 | [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md) |
| 生产就绪与发布检查 | [PRODUCTION-READINESS.md](./PRODUCTION-READINESS.md) |
| 未完成任务排期 | [tasks.md](./tasks.md) |
