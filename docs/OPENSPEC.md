# Repo Manager 开放规格说明书 (OpenSpec) v2.3.22

> **本文定位**：产品功能规格，定义「做什么」——7 项功能的行为契约、交互方式、环境与兼容性。
> 开发规范（编码 / 提交 / 分支 / 审查）见 [CONTRIBUTING.md](./CONTRIBUTING.md)；UI 设计规范见 [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md)；变更历史见 [CHANGELOG.MD](../CHANGELOG.MD)；文档导航见 [docs/README.md](./README.md)。
> 本文与代码冲突时以代码为准，并按 `CONTRIBUTING.md` §10 同步修正本文。

---

## 1. 项目概述

| 项 | 内容 |
|----|------|
| 项目名称 | Repo Manager |
| 命名层次 | 产品名 `Repo Manager` / Go 模块与二进制 `repo-manager` / 本机目录名 `RepoManager`；对照与改名清单见 [MAINTAINERS.md §1](./MAINTAINERS.md) |
| 产品本体 | `repo-manager`（Go 编译的跨平台可执行文件，Windows / macOS / Linux 单二进制；构建需 C 工具链，运行依赖系统 OpenGL）；`RepoCleaner.bat` 为 Windows 旧版兼容脚本（**已弃用**） |
| 产品展示页 | 仓库根 `src/` 的 Next.js 16 应用，经 Vercel 部署到 `https://repo.appti.cn/`（静态预渲染）；纯展示，不执行真实清理。产品本体 UI 为 **Go + Fyne 桌面 GUI** |
| 核心功能 | 一键管理仓库根目录下的多个前端项目：清理冗余缓存、统一管理全局 `node_modules`、节省磁盘空间 |
| 目标用户 | 前端开发者、全栈开发者、需要管理多个 Node.js 项目的团队 |
| 支持平台 | Windows / macOS / Linux（单一代码库，交叉编译为各平台单二进制） |
| 支持项目类型 | Next.js、React、Vue、Vite、Angular、Svelte、常规 Node.js 项目 |
| 许可证 | MIT（见 [LICENSE](../LICENSE)） |

> **目录概念**：「仓库根目录」指 `REPO_ROOT` 指向的、包含多个项目的父目录（默认 `E:\Github`）；「项目根目录」指其中一个项目目录，是 `REPO_ROOT` 的直接子目录。二者不可混用。

---

## 2. 架构与模块化

### 2.1 应用分层架构（Go）

`repo-manager` 采用分层设计，所有操作系统差异收口到 `internal/platform`，业务与界面各自独立：

| 层 / 包 | 职责 |
|---------|------|
| `cmd/repo-manager/` | 程序入口：`main.go`（flag 解析、位置参数、目录解析、GUI/CLI 分流）；`gui.go`（默认标签，启动 Fyne GUI）；`headless.go`（`nogui` 标签下 `runGUI` 的占位提示，**不是 CLI 实现**） |
| `internal/platform` | **操作系统差异抽象**（关键）：目录扫描、删除、隐藏/系统/只读属性、环境变量持久化、默认 `REPO_ROOT`，按 `build tag` 分 `platform_windows.go` / `platform_unix.go` 实现；`Platform` 接口共 10 个方法 |
| `internal/engine` | 功能 1 ～ 功能 7 的**平台无关**业务逻辑（扫描、写 `.npmrc`、清缓存），只调用 `platform` 接口；`Run` 按功能号分派、`IsDangerous` 判定 1 / 6 / 7 |
| `internal/config` | `config.ini` 读写（去重键、保留未知行）、默认 `REPO_ROOT` / `LANG` / `RECURSIVE` / `EXTRA_CLEAN_DIRS` / `SCAN_DEPTH` |
| `internal/i18n` | `zh` / `zh-Hant` / `en` 三语文案字典（唯一来源）：界面 `T()` + 执行日志 `Logs()`；别名归一化与非法值回落简中 |
| `internal/logs` | 执行日志落盘（v2.3.0）：`FileLogger` 将 CLI / GUI 日志同步追加写入 `repo-manager.log` |
| `internal/ui` | Fyne 桌面 GUI：目录 / 语言 / 预演 / 关于、功能按钮 1–7、二次确认、结果日志区、页脚 |
| `internal/buildinfo` | `Version`（**产品版本唯一权威源**）、`BuildID`、`Footer()` / `BuildInfo()` |

> 新增平台只需在 `internal/platform` 增加对应 `build tag` 实现，`engine` 与 `ui` 零改动。

### 2.2 关键设计决策

| 决策 | 原因 | 当前实现 |
|------|------|----------|
| 平台差异全部收口到 `internal/platform` | 避免业务 / UI 散落 `runtime.GOOS` 分支 | 接口 + 按 `build tag` 的 Windows / Unix 实现 |
| 业务与平台解耦 | 跨平台复用同一份功能逻辑 | `engine` 只依赖 `platform` 接口 |
| 语言文案集中在 `internal/i18n` | 单一数据源，避免散落硬编码 | zh / zh-Hant / en 三语字典，GUI 与日志统一引用；繁中别名归一化，非法值回落简中 |
| 危险操作二次确认 | 删除不可逆，防止误删 | 功能 1 / 6 / 7 均需确认：GUI 确认弹窗、CLI 输入 `Y` |
| UI 选 Fyne（Go + 系统 OpenGL） | 单二进制、跨平台一致 | 构建需 C 工具链；桌面窗口复用既有设计令牌配色 |

### 2.3 产品展示页（Next.js，Vercel）

仓库根 `src/` 下的 Next.js 应用是**对外产品展示页**（v2.3.21 起重构，线上 `https://repo.appti.cn/`，Vercel 托管并预渲染），由 8 个区块组件组成：Header / Hero / Features / Safety / Start / Stack / FAQ / Footer；文案来自 `src/lib/i18n/dict.{zh,zh-hant,en}.ts`（键集合由 `Dict` 类型与 `check:i18n` 双重约束），结构元数据来自 `src/lib/data/showcase.ts`。

> 页面只展示仓库事实（功能编号、平台、构建与发布流程），**不得**再放 mock 扫描结果、示意容量或与仓库规范冲突的清理建议。产品清理能力只在 Go + Fyne 桌面端与 CLI 执行（见 §3）。

### 2.4 接口契约速查与扩展指南

> 下表只列**调用方向与失败语义**，不是精确函数签名（签名以源码 doc 注释为准），避免规格与代码重复维护。

| 接口 / 函数 | 职责摘要 | 调用方向 | 失败语义 |
|-------------|----------|----------|----------|
| `platform.Platform` | 10 个方法：目录枚举 / 删除 / 隐藏属性 / 环境变量持久化 / `DefaultRepoRoot()` 等 | `engine` / `ui` → `platform`（唯一 OS 边界） | 路径不存在或非目录 → 报错；删除失败 → 汇入结果，不中断其余项 |
| `engine.Run` | 按功能号 1–7 分派到 7 个实现函数 | `cmd` / `ui` → `engine` | 危险功能（1 / 6 / 7）须先二次确认；失败返回三语错误摘要 |
| `engine.IsDangerous` | 功能 1 / 6 / 7 的危险判定 | `cmd` / `ui` → `engine` | 纯判定，无失败语义 |
| `config` 读写 | 5 键加载与回写（去重键、保留注释与未知行） | `cmd` / `ui` → `config` | 文件缺失 → 用默认值；解析失败 → 保留默认并警告 |
| `i18n.T()` / `Logs()` | 按归一化语言码取界面 / 日志文案 | 各层 → `i18n` | 缺失键或非法语言码 → 回落简中 `zh` |
| `logs.FileLogger` | 追加写 `repo-manager.log`（带时间戳） | `engine` / `ui` → `logs` | 打开失败 → 降级为仅下游输出，不阻断功能 |
| `buildinfo.Footer()` / `BuildInfo()` | 页脚与 `-h` 版本文本 | `ui` / `cmd` → `buildinfo` | `BuildID` 缺失 → 回退仅版本号 |

**新增功能 / 新平台的步骤**（与 `CONTRIBUTING.md` §3.2 规则 4 一致）：

1. 在 `internal/engine` 增加实现函数并在 `engine.Run` 分派表登记功能号；危险操作纳入 `IsDangerous`。
2. 涉及 OS 差异时先在 `platform.Platform` 增加方法，再分别实现 `platform_windows.go` / `platform_unix.go`；新平台另加 build tag 文件。
3. 在 `internal/i18n` 的 `zh` / `zh-Hant` / `en` 三语字典补齐界面与日志键（缺一不可）。
4. 同步本规格（§3 功能条目、§4.3 参数、§5.3 配置键）与根 `README.MD` 的使用者说明，并按 `CONTRIBUTING.md` §4.6 写测试。
5. 按 `CONTRIBUTING.md` §2 跑全套门禁与 §9.3 GUI 手动冒烟，最后按 §8.2 bump 版本并更新 `CHANGELOG.MD`。

---

## 3. 功能规格

### 3.0 功能名称对照表（全仓库文档统一使用）

| 编号 | 统一名称 | 批处理标签 |
|------|----------|------------|
| 功能 1 | 启用全局 node_modules | `:GLOBAL_NODE` |
| 功能 2 | 重置 Node 配置 | `:RESET_NODE` |
| 功能 3 | 清理并禁用 .next 缓存 | `:CLEAN_NEXT` |
| 功能 4 | 恢复 Next.js 缓存 | `:RESET_NEXT` |
| 功能 5 | 安装常用全局依赖 | `:INSTALL_DEPS` |
| 功能 6 | 清理所有项目缓存 | `:CLEAN_ALL_CACHE` |
| 功能 7 | 清理 Vite/构建缓存 | `:CLEAN_VITE_CACHE` |

> 菜单上显示的短文案以 `internal/i18n` 文案字典为准；文档只使用上表名称。
> v2.0.0 起各功能由 `internal/engine` 的 `EnableGlobalNodeModules` / `ResetNodeConfig` / `CleanNextCache` / `RestoreNextCache` / `InstallGlobalDeps` / `CleanAllCaches` / `CleanViteCache` 实现；上表「批处理标签」列仅为 v1.x 历史对照。

所有功能的作用域默认为：**遍历 `REPO_ROOT` 的直接子目录**（`internal/platform.ListProjectDirs` 用 `os.ReadDir` 枚举），不递归进入更深层级。v2.3.0 起支持可选递归（V1）：`config.ini` 的 `RECURSIVE=true` 或 CLI `-recursive` / GUI 复选框启用 `ListProjectDirsDeep`（深度默认 3 层（1–8 可配），覆盖 `REPO_ROOT/monorepo/packages/app` 典型结构；跳过 `node_modules` / `.next` / `.git` 等依赖与产物目录）。

### 3.1 功能 1：启用全局 node_modules

- **描述**：配置系统环境变量 `NODE_PATH`，禁用项目本地 `node_modules` 生成。
- **操作步骤**：
  1. 显示警告并要求二次确认（GUI 确认弹窗 / CLI 输入 `Y`；取消则**不执行任何删除**）。
  2. `npm root -g` 获取全局 npm 模块路径。
  3. 调用 `internal/platform.SetUserEnv` 写入用户级 `NODE_PATH`（Windows `setx`；Unix 写 `~/.profile`）；写入失败立即终止，不再改任何项目。
  4. 为所有含 `package.json` 的项目根目录写入 `.npmrc`；项目已有非本工具生成的 `.npmrc` 时跳过并保留其本地依赖。
  5. 仅对 `.npmrc` 写入成功（或预演判定可写）的项目删除现有本地 `node_modules`；写入失败的项目保留依赖并计入局部失败。
- **`.npmrc` 识别规则**：只把包含 `prefix=`、`cache=`、`tmp=`、`global=true`、`prefer-global=true` 五键、无其他自定义行，且 `prefix` 非空、`cache` 为 `prefix + /.npm-cache`、`tmp` 仍带引号的配置视为本工具生成；出现任意额外行、结构不一致或读取为超大文件（>64 KiB）一律按用户配置保留。
- **`.npmrc` 实际生成内容**（5 行）：
  ```ini
  prefix=<全局模块路径>
  cache=<全局模块路径>\.npm-cache
  tmp=<%TEMP% 的实际值>
  global=true
  prefer-global=true
  ```
- **已知限制**：`tmp=` 行的值**已加引号**（v2.0.0 修复 L1），兼容含空格的 `%TEMP%` 路径。
- **预期结果**：项目共享全局依赖；此后仍需先运行功能 5 安装依赖，否则项目会因找不到模块而报错。

### 3.2 功能 2：重置 Node 配置

- **操作步骤**：调用 `internal/platform.RemoveUserEnv`（Windows 清空 `setx` 并删除 `HKCU\Environment` 注册表值；Unix 从 `~/.profile` 过滤 `export NODE_PATH=` 行）；只删除 `platform.IsNodeProject` 目录中**本工具生成**的 `.npmrc`，用户自定义配置与非 Node 目录的 `.npmrc` 一律保留。
- **预期结果**：npm 恢复默认行为，同时不破坏用户自己的 npm 配置。

### 3.3 功能 3：清理并禁用 .next 缓存

- **操作步骤**：
  1. 遍历 `REPO_ROOT` 直接子目录，识别含 `next.config.js` **或** `next.config.ts` 的 Next.js 项目。
  2. `internal/platform.RemoveAll` 删除现有的 `.next` 缓存目录。
  3. 写入一个同名的 `.next` **文件**，阻止 Next.js 再创建 `.next` 目录；若 `.next` 已是普通文件且不是本工具写入的占位文件（旧版内容 `"\n"` 或 `repo-manager: .next placeholder; run function 4 to restore\n"`），跳过而不覆盖用户文件。
  4. 设置隐藏属性（Windows：`attrib +h +s +r`；macOS：`chflags hidden`；Linux：点前缀 + 只读位），使该文件在文件管理器中默认不可见。
- **预期结果**：节省磁盘空间，但会影响 Next.js 热更新速度。

### 3.4 功能 4：恢复 Next.js 缓存

- **操作步骤**：
  1. 与功能 3 相同的项目识别规则。
  2. **先清除**隐藏/系统/只读属性（Windows：`attrib -h -s -r`；macOS：`chflags nohidden`；Linux：移除只读位）。
  3. 删除该 `.next` 文件；仅删除本工具写入的占位文件，普通用户文件、符号链接或非占位内容一律跳过。
- **实现要点**：必须先清除属性再删除，否则删除会静默失败（沿用 v1.2.3 修复的约束；v2.0.0 在 `internal/platform` 中按平台实现）。
- **预期结果**：Next.js 下次构建时重新生成 `.next` 目录，恢复正常编译与热更新。

### 3.5 功能 5：安装常用全局依赖

本功能只安装全局依赖，不访问 `REPO_ROOT`；CLI 即使默认目录不存在也可执行（v2.3.16 修正）。

按 5 组依次执行 `npm install -g`：

| 组 | 包 |
|----|----|
| React 生态 | `react` `react-dom` `next` |
| Vue 生态 | `vue` `@vue/cli` |
| HTTP 库 | `axios` `express` |
| 包管理器 | `pnpm` `yarn` |
| 开发工具 | `cross-env` `dotenv` `nodemon` `pm2` `rimraf` `mkdirp` |

- **预期结果**：依赖安装到全局，项目可通过 `NODE_PATH` 直接引用。
- **注意**：此功能需要网络；单组失败不中断后续组，结束后汇总失败组并以双语文案返回错误（v2.1.0 修复 L4，CLI 退出码非 0）。

### 3.6 功能 6：清理所有项目缓存

- **前置**：显示警告并要求二次确认（GUI 确认弹窗 / CLI 输入 `Y`）。
- **清理项**（每个 `REPO_ROOT` 直接子目录）：
  - 目录：`node_modules`、`.next`、`.nuxt`、`dist`、`build`（v2.3.0 起可经 `EXTRA_CLEAN_DIRS` 追加自定义目录名，见 §5.3）；`.next` 仅删除目录或本工具占位文件，用户自建普通文件跳过。
  - 文件：`package-lock.json`、`yarn.lock`、`pnpm-lock.yaml`
- **预期结果**：释放磁盘空间。删除不可逆，恢复需重新 `npm install`。

### 3.7 功能 7：清理 Vite/构建缓存

- **前置**：显示警告并要求二次确认（GUI 确认弹窗 / CLI 输入 `Y`）。
- **清理项**：`.vite`、`.turbo`、`.nuxt`、`.angular`、`.svelte-kit`、`dist`、`build`、`coverage`、`.nyc_output`；v2.3.0 起可经 `EXTRA_CLEAN_DIRS` 追加自定义目录名（见 §5.3）。
- **预期结果**：清理构建缓存，适合 Vite / Turborepo / Angular / Svelte 项目（v2.2.0 起含 Angular `.angular` 与 Svelte `.svelte-kit`）。

> 功能 6 与功能 7 有重叠项（`dist`、`build`、`.nuxt`），属预期设计：功能 6 面向「全量清理」，功能 7 面向「仅构建缓存」。

---

## 4. 用户交互规格

### 4.1 语言切换

| 项 | 内容 |
|----|------|
| 支持语言 | 简中（`zh`）、繁中（`zh-Hant`）、英文（`en`）；`tw` / `zh-TW` 归一化为 `zh-Hant` |
| 切换方式 | GUI 语言下拉框（简中 / 繁中 / 英文）；命令行 `-lang zh\|zh-Hant\|en`；`config.ini` 的 `LANG=` |
| 默认语言 | `zh` |
| 文案来源 | `internal/i18n`：界面字典 `T()` + 执行日志字典 `Logs()`；`lang.ini` 为 v1.x 历史保留，Go 程序不读取 |

> `-lang` 只写 `config.ini`，**禁止整文件覆盖 `lang.ini`**（会清空文案节）。

### 4.2 目录选择

优先级：命令行路径参数 → `config.ini` 的 `REPO_ROOT` → 平台默认目录（由 `internal/platform.DefaultRepoRoot()` 提供）。

GUI 提供 3 种目录来源：使用当前目录、手动输入完整路径（带目录选择按钮）、使用默认目录（Windows：`E:\Github`；macOS / Linux：`~/Github`）。输入路径不存在时报错并允许重新输入；选择保存时以「读旧 → 过滤目标键 → 补写 → 回写」方式更新 `config.ini`（保留未知行与顺序）。

### 4.3 命令行参数

| 参数 | 说明 | 示例 |
|------|------|------|
| `-lang zh\|zh-Hant\|en` | 设置语言并写入 `config.ini`（`tw` / `zh-TW` 归繁中，其余非法值回落简中） | `repo-manager -lang zh-Hant` |
| `-dry-run` | 预演模式：仅显示将要执行的操作，不修改任何文件（见 §4.7） | `repo-manager -dry-run 6` |
| `-recursive` | 递归扫描 monorepo 深层项目（深度默认 3 层（1–8 可配），见 §3.0；优先级高于 `config.ini`） | `repo-manager -recursive 6` |
| `-scan-depth N` | 递归深度 1–8，`0` 回落配置值或默认 3（S6） | `repo-manager -recursive -scan-depth 7 6` |
| `-json` | 仅 CLI 模式：stdout 固定为单个 JSON 对象，执行日志进 `messages` 与 `repo-manager.log`，确认提示与错误走 stderr，退出码不变（S7） | `repo-manager -json 6` |
| `-version` | 输出版本与构建信息后退出 0（S12） | `repo-manager -version` |
| `-h` / `-help` / `--help` | 显示帮助信息（固定英文，含版本与 build 信息） | `repo-manager -h` |
| `1`-`7` | 直接运行对应功能（命令行模式，跳过 GUI） | `repo-manager 1` |
| 路径 | 指定仓库根目录（支持含空格路径，需引号包裹）；**仅在给出功能号时生效** | `repo-manager 6 "D:\My Projects"` |
| 数字 + 路径 | 为指定目录直接运行功能 | `repo-manager 5 E:\Projects` |

> 不带功能号时启动 GUI 并忽略位置路径；`repo-manager` 未注册 `-root` 标志，也没有交互式文本菜单。数字但不在 1–7 的首参报错退出 1，非数字按路径解析（GUI 模式下忽略并提示）。
> CLI 与 GUI 的执行日志同步追加写入可执行文件同目录的 `repo-manager.log`（v2.3.0，见 §6.2）。

### 4.4 主菜单

> 下图为 **v1.x 批处理菜单的历史示意**；v2.0.0 起 GUI 为 Fyne 功能按钮布局（功能 1–7 + 目录/语言/预演/关于 + 结果区），按钮文案以 `internal/i18n` 界面字典为准，命令行交互提示以 `internal/i18n` 日志字典为准。

> v2.0.0 起主菜单为 **Fyne 桌面窗口**（按钮列表，非控制台文本）；下方文本图为 v1.x 菜单对照示意，功能编号与文案保持一致。

```
======================================================================
               Repo Manager
======================================================================

            目标目录: E:\Github

         [1] 启用全局 node_modules     - 无需本地 node_modules
         [2] 重置 Node 配置            - 恢复默认设置

         [3] 清理 .next 缓存           - 禁用 Next.js 缓存
         [4] 恢复 Next.js 缓存         - 启用正常编译

         [5] 安装全局依赖              - React/Vue/Next/axios/工具
         [6] 清理所有项目缓存          - 删除 node_modules/.next/dist
         [7] 清理 Vite/构建缓存        - 删除 .vite/dist/.turbo

         [L] English / 中文
         [0] 退出

======================================================================
```

### 4.5 错误处理

- 路径不存在：GUI 弹窗提示（对齐 `PATH_ERROR` 文案），关闭后返回目录选择。
- 危险操作：功能 1 / 6 / 7 均需二次确认（GUI 确认弹窗；CLI 输入 `Y`），取消不执行任何清理。
- 每个功能完成后在结果区显示该功能的成功消息；命令行模式等同文本输出。

### 4.6 应用页脚与构建标识

- 应用页面的**页脚区**是版本号与 build 编号的唯一展示位置；页眉 / 顶部栏不得出现版本号。
- 展示格式 `vX.Y.Z · build yymmddhhmm`，示例 `v1.2.3 · build 2611051259`；build 编号为 10 位（2 位年份 + 月日时分，24 小时制）。
- Go GUI 页脚文本由 `internal/buildinfo.Footer()` 生成；`scripts/build.ps1` / `scripts/build.sh` 在构建期通过 `-ldflags -X` 注入 `BuildID`，未注入时由 `vcs.time` 推导，仍缺失则仅显示版本号。
- Web 展示页由 `next.config.ts` 注入 `NEXT_PUBLIC_APP_VERSION` / `NEXT_PUBLIC_BUILD_ID`（构建期生成 10 位编号），在 `<footer id="app-footer">` 展示；注入缺失时回退仅显示版本号。页眉不得出现版本号。
- 版本权威源与同步清单见 [`CONTRIBUTING.md` §8.2](./CONTRIBUTING.md)，变更历史见 [CHANGELOG.MD](../CHANGELOG.MD)。

### 4.7 预演模式 (dry-run)

- **入口**：CLI `-dry-run` 参数；GUI「预演模式 (dry-run)」复选框（会话级选择，不写入 `config.ini`）。
- **行为**：`engine.Options.DryRun` 贯穿功能 1–7，仅输出「将写入 / 将删除 / 将设置环境变量 / 将安装」预演日志（`[预演]` / `[DRY-RUN]` 前缀），不修改任何业务文件与环境变量，不执行 `npm install`，且 CLI 不回写 `config.ini`、位置参数不持久化（路径仅本次生效）。`-dry-run -lang <语言>` 的语言也只对本次运行生效（v2.3.16 修正）。日志文件 `repo-manager.log` 仍照常追加（可观测性所需，非业务副作用）。
- **确认**：预演下危险操作（1 / 6 / 7）跳过二次确认。
- **实现**：预演开关统一在 `internal/engine` 层短路；`internal/platform` 的删除 / 写入 / 环境变量持久化方法在预演下不会被调用。

---

## 5. 技术规格

### 5.1 环境要求

| 项 | 要求 |
|----|------|
| 操作系统 | Windows / macOS / Linux（单一代码库，交叉编译为各平台单二进制） |
| 运行环境 | 编译后的 `repo-manager` 单二进制；无需额外运行时安装，运行依赖系统 OpenGL（Fyne） |
| 构建环境 | Go ≥ 1.25（`go` 工具链）；交叉编译命令见 `CONTRIBUTING.md` §2 |
| 依赖软件 | Node.js ≥ 18 与 npm（功能 1 / 5 需要，运行时检测） |
| Web 展示页 | Node.js ≥ 18、npm、Next.js 16（见 `package.json`；Vercel 构建） |

### 5.2 文件结构

> 完整目录树与职责边界见 [docs/README.md §3](./README.md) 与 [CONTRIBUTING.md §3.1](./CONTRIBUTING.md)；此处只列产品运行相关路径，避免多处重复维护。

```
RepoManager/
├── cmd/repo-manager/          # main.go（入口）+ gui.go（默认标签）/ headless.go（nogui 占位）
├── internal/
│   ├── buildinfo/             # 版本权威源、Footer() / BuildInfo()
│   ├── config/                # config.ini 读写（5 键，去重并保留未知行）
│   ├── engine/                # 功能 1～7 平台无关业务、Run 分派、IsDangerous
│   ├── i18n/                  # zh / zh-Hant / en 界面与执行日志字典（hant.go）
│   ├── logs/                  # 执行日志落盘（v2.3.0）
│   ├── platform/              # OS 差异抽象（build tag 分 Windows / Unix）
│   └── ui/                    # Fyne GUI（nogui 标签下排除）
├── go.mod / go.sum            # Go 模块定义与依赖锁定（Fyne v2）
├── scripts/                   # build.ps1 / build.sh + check-doc-links.mjs / check-root-clean.mjs
├── docs/config.example.ini    # config.ini 示例模板（5 键）
├── config.ini                 # 运行时生成于 exe 同目录，本机配置不入库
├── repo-manager.log           # 运行时生成于 exe 同目录，追加写执行日志，不入库
├── RepoCleaner.bat / lang.ini # v1.x 旧版批处理与文案（已弃用，Go 不读取 lang.ini）
├── src/                        # 产品展示页（Next.js，Vercel 部署 repo.appti.cn）
└── README.MD / CHANGELOG.MD / LICENSE
```

### 5.3 配置文件格式

**`config.ini`**（Go 程序实际读取，位于可执行文件同目录；含开发者本机路径，**v2.2.0 起不入库**，复制 [`docs/config.example.ini`](./config.example.ini) 作为起点）：

```ini
REPO_ROOT=E:\Github
LANG=zh
RECURSIVE=false
EXTRA_CLEAN_DIRS=
SCAN_DEPTH=3
```

> `SCAN_DEPTH` 为 v2.3.11 起支持的键（S6）；示例 ini 已含该项，取值 1–8，非法值回落 3。

**新增键（v2.3.0）**：
- `RECURSIVE`：`true|1|yes`（大小写不敏感）启用递归扫描 monorepo 深层项目（深度默认 3 层（1–8 可配），见 §3.0 / §7.3 L3），默认 `false`；CLI `-recursive` 优先级更高。
- `SCAN_DEPTH`（S6）：递归深度 1–8，非法值回落 3；CLI `-scan-depth` 优先级更高。
- `EXTRA_CLEAN_DIRS`：逗号分隔的自定义清理目录，并入功能 6 / 7 白名单，**仅限项目目录内部匹配**；留空表示无自定义项。
- **安全约束（v2.3.2 起，v2.3.14 加固）**：支持单级目录名与受限相对子路径（S3），逐段拒绝 `..`、绝对路径、盘符与 Windows 保留设备名；非法项由 `IsSafeCleanDirPath` 在**配置解析阶段静默丢弃**（不进入 `Config`，也不会产生删除路径）；若调用方绕过配置直接构造 `Options.ExtraCleanDirs`，engine 会输出三语警告并跳过。删除前 `ResolveCleanTarget` 逐段拒绝符号链接并确认解析结果仍位于项目目录内，防止中间链接把 `RemoveAll` 导向项目外；不会删除 `REPO_ROOT` 顶层项，也不覆盖功能 6 / 7 既有白名单。

**`lang.ini`**：首部 `LANG=` 记录当前语言选择；`[en]` / `[zh]` 两节保存中英文文案参考。Go 程序**不从该节读取文案**（文案在 `internal/i18n` 中定义），此文件为 v1.x 历史保留。`-lang` 参数不得覆盖本文件。

### 5.4 编码要求

- 所有文本文件：**UTF-8**。
- Go：`gofmt` 格式化（Tab 缩进）；文件头注释 `// <相对路径> vX.Y.Z`。
- 缩进：Go 用 `gofmt` 默认（Tab）；TS/JS/CSS/JSON 2 空格；`.bat` 4 空格。详见 `CONTRIBUTING.md` §4。

### 5.5 代码统计（历史数据，仅供追溯）

| 指标 | 原始 | v1.1.0 重构后 |
|------|------|---------------|
| 批处理总行数 | 675 | ~630 |
| 命令行数字分发标签 | 7 个重复 `ARG_RUN_*` | 1 个 `:RUN_ARG_FUNCTION` |
| 语言变量定义 | 2 处重复 | `:LOAD_LANGUAGE` 统一管理 |

> 以上为 v1.1.0 重构时的历史统计，**不代表当前行数**，请勿据此判断现状。

---

## 6. 数据规格

### 6.1 环境变量

| 变量名 | 说明 | 来源 |
|--------|------|------|
| `NODE_PATH` | 全局模块路径 | 功能 1 写入用户环境（Windows：`setx`；macOS / Linux：写 shell profile）；功能 2 删除 |
| `TEMP` | 临时目录 | 系统环境变量，写入 `.npmrc` 的 `tmp=` |
| `REPO_ROOT` / `LANG` / `RECURSIVE` / `EXTRA_CLEAN_DIRS` / `SCAN_DEPTH` | **不是环境变量**，是 `config.ini` 的 5 个配置键（见 §5.3） | `config.ini`；`LANG` 可由 `-lang`、`REPO_ROOT` 可由 CLI 位置路径覆盖 |

### 6.2 生成 / 修改的文件

| 文件 | 位置 | 用途 |
|------|------|------|
| `.npmrc` | 各项目根目录 | 配置 npm 使用全局模块（功能 1 写、功能 2 删） |
| `.next` | 各 Next.js 项目根目录 | 功能 3 创建为带隐藏属性的**文件**以阻止缓存；功能 4 清除属性后删除（属性操作按平台实现） |
| `config.ini` | 可执行文件同目录 | 保存 `REPO_ROOT` / `LANG` / `RECURSIVE` / `EXTRA_CLEAN_DIRS` / `SCAN_DEPTH`（5 键；保存时去重并保留注释与未知行） |
| `repo-manager.log` | 可执行文件同目录 | v2.3.0 起 CLI / GUI 执行日志追加写入，带时间戳；文件权限 0600，达 5 MB 轮转为 `.log.1`；打开失败时降级为仅下游输出，不阻断功能 |

---

## 7. 兼容性规格

### 7.1 路径处理

- 支持带空格的路径：目录枚举用 `os.ReadDir`，路径统一经 `path/filepath` 拼接，无命令行拼接注入风险。
- 支持相对路径与绝对路径。
- `platform.NormalizeRoot` 去除空白与末尾分隔符并转绝对路径；Windows 盘符根（`E:` / `E:\` / `E:/`）保留为文件系统根语义，再由 `ValidateRoot` 拒绝，禁止退化为当前目录。

### 7.2 文件属性

- 功能 3：设置隐藏属性（Windows：`attrib +h +s +r`；macOS：`chflags hidden`；Linux：点前缀 + 只读位）。
- 功能 4：**必须先清除全部隐藏/系统/只读属性**再删除（Windows：`attrib -h -s -r` 后删除；macOS：`chflags nohidden` 后删除；Linux：移除只读位后删除）。

### 7.3 已知限制

| 编号 | 限制 | 影响 |
|------|------|------|
| L1 | ~~`.npmrc` 的 `tmp=` 值未加引号~~ | **v2.0.0 已修复**：`tmp=` 值加引号，兼容含空格的 `TEMP` 路径 |
| L2 | 功能 1 设置 `NODE_PATH` 后需重开终端才对新进程完全生效 | 当前会话已同步设置，新终端需重开 |
| L3 | ~~目录扫描仅覆盖 `REPO_ROOT` 的直接子目录，不递归~~ | **v2.3.0 已修复**：`RECURSIVE=true` / `-recursive` 启用 `ListProjectDirsDeep`（深度 3 层，跳过依赖与产物目录）；默认仍为直接子目录，保持安全边界 |
| L4 | ~~功能 5 不检查 `npm install -g` 的退出码~~ | **v2.1.0 已修复**：逐组检查退出码，结束后汇总失败组并返回错误（CLI 退出码非 0） |
| L5 | ~~功能 6 / 7 使用 `pause` 而非 `Y/N` 二次确认~~ | **v2.0.0 已修复**：GUI 确认弹窗 + CLI `Y/N` |
| L6 | v2.3.2 前 `-h` 帮助的 `-recursive` 说明写「depth 2」、部分代码注释写「2 层」 | v2.3.3 已统一为 **3 层**（§3.0）：帮助、执行日志、代码注释与测试注释一致；帮助固定英文，不随 `-lang` 切换 |
| L7 | v2.3.2 前界面与执行日志仅 `zh` / `en`；CLI 帮助固定英文，不在 `internal/i18n` 字典内 | v2.3.3 补齐繁中：三语词条齐全、优先级简中 → 繁中 → 英文，非法值回落简中；`tw` / `zh-TW` 归一化为 `zh-Hant` |

> 记录限制是为了让规格与实现一致；修复限制时须同步更新本表与 `CHANGELOG.MD`。
> 排障处理见 [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)；未完成事项以 [tasks.md](./tasks.md) 为唯一来源。

---

## 8. 变更记录

**唯一来源：[CHANGELOG.MD](../CHANGELOG.MD)**（按版本倒序记录全部发布版本的完整变更明细）。

本文不再重复维护版本历史，避免两份记录漂移。

---

## 9. 验证与质量门禁

### 9.1 仓库级自动门禁（可在任意平台执行）

在仓库根目录依次执行；命令与 [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) 的 `check` job 对齐：

```bash
npm run check:root-clean                    # 根目录清洁度（CI 首步）
gofmt -l ./cmd ./internal                   # 输出应为空（CI 用 test -z "$(...)" 判定）
go vet -tags nogui ./...                    # 静态检查
go test -tags nogui -count=1 ./...          # 单元 / 临时目录集成测试
go build -tags nogui ./...                  # 编译（nogui 标签排除 GUI 包）
go build -tags ci ./...                     # 编译 GUI 代码（ci software driver，无需 C 工具链）
npm ci                                      # 安装展示页依赖（CI）
npm run check:docs                          # 校验所有 Markdown 相对链接（含大小写）
```

预期：根目录无未登记条目、`gofmt` 无输出、`go vet` 无告警、`go test` 全部通过、`go build` 编译成功、`check:docs` 报告失效链接 0 个。Windows 本机可直接看 `gofmt -l ./cmd ./internal` 的输出，无需 `test -z` 包装。

`-tags nogui` 用于无 OpenGL / C 工具链的环境；CI 另有 `gui-build` job，在 Ubuntu 安装 OpenGL / X11 / Wayland 开发库后以**默认标签**完整编译 Fyne GUI（`go build -trimpath -o .tmp/repo-manager ./cmd/repo-manager`）。`go-gl/glfw v3.4` 在 Linux 默认同时启用 X11 与 Wayland 后端，缺 `libwayland-dev` / `libxkbcommon-dev` 会在 `wl_platform.h` 处编译失败；`-tags x11` 虽可绕过，但产物不支持 Wayland，不用于发布。不得以「本机无 C 工具链」为由跳过 nogui 门禁。`windows-smoke` job 另在 Windows runner 补跑 `go test -tags nogui` 与 `go build -tags ci`；本机可用后者无需 C 工具链验证 `internal/ui`。

`ci.yml` 与 [`release.yml`](../.github/workflows/release.yml) 由同一 tag push 各自触发；`release` job 以 `needs: [version, build, package]` 保证发布工作流自身全绿，并在发布前用 `gh api` 校验同 SHA 的其它工作流（含 `ci.yml` 与今后新增的工作流）全部 `completed|success`，缺失、失败或超时即阻断发布。详见 [MAINTAINERS.md §3](./MAINTAINERS.md) 与 [`CONTRIBUTING.md` §8.4](./CONTRIBUTING.md)。门禁失败定位见 [TROUBLESHOOTING.md §6](./TROUBLESHOOTING.md)。

> 删除类行为通过临时目录集成测试覆盖（`internal/engine` / `internal/platform` 的 `*_test.go`）；`RepoCleaner.bat` 为已弃用旧版，不再纳入自动门禁。

### 9.1a config.ini 跟踪策略（v2.2.0）

- `config.ini` 含开发者本机 `REPO_ROOT` 路径，自 v2.2.0 起 **不入库**（`.gitignore` 排除，历史跟踪已移除）。
- 新环境复制 [`docs/config.example.ini`](./config.example.ini) 为 `config.ini`，或让程序按内部默认值自动生成。

### 9.2 GUI 手动冒烟（跨平台）

`repo-manager` 的 GUI 组件级测试已纳入 CI（`-tags ci`，S4），但对话框与完整事件循环仍须在发版前于**隔离的临时目录**（放 1～2 个含 `package.json` 的假项目）手动验证：帮助信息、`-lang` 写入、语言切换、功能 1 的确认/取消分支、功能 3 → 4 的 `.next` 文件生成与删除、含空格路径、路径不存在重试。完整清单见 [`CONTRIBUTING.md` §9.3](./CONTRIBUTING.md)。

> 严禁在真实仓库根目录执行删除类验证。

### 9.3 覆盖范围说明

- 当前共 **26 个 `*_test.go`**（其中 1 个为测试辅助文件 `internal/engine/testkit_test.go`）、**86 个 `Test*` 函数**（`-tags nogui` 80 个；`-tags ci` 的 GUI 组件测试共 8 个），覆盖 8 个包：`internal/buildinfo`（页脚格式）、`internal/config`（配置读写与新键）、`internal/engine`（功能 1～7、预演、递归、失败汇总、取消上下文与数据安全边界）、`internal/i18n`（字典完整性）、`internal/logs`（日志落盘）、`internal/platform`（目录枚举、路径校验、盘符根与哨兵错误）、`cmd/repo-manager`（参数优先级与 `-json` 契约）、`internal/ui`（有界日志缓冲、进度解析、语言选择、功能按钮与取消按钮、Fyne 补译键注册）。CI 以 `-tags nogui` 运行全部测试，并以 `-tags ci` 运行 GUI 组件测试。
- v2.3.14 回归补强：符号链接越界防护（根目录 / 自定义清理目录 / `.next` 占位）、功能 1 只删除 Node 项目依赖、预演不回写配置、递归深度日志、三语原始字典完整性与 `RECURSIVE` 大小写；数据按当前仓库实算，新增测试后须同步本段。
- v2.3.22 回归补强：功能 1 保留自定义 `.npmrc` 且写入失败不删 `node_modules`、`NODE_PATH` 写入失败立即终止；功能 2 只删除本工具生成的 `.npmrc`；功能 3 / 4 / 6 保留用户自建 `.next` 文件；Windows 盘符根不再退化为当前目录。新增 `internal/engine/data_safety_test.go` 7 个测试。
- `cmd/repo-manager` 与 `internal/ui` 的**入口纯逻辑与关键组件已覆盖**（见上），但完整 GUI 事件循环与对话框流程仍依赖 [§9.2](./CONTRIBUTING.md) 的手动冒烟清单；数据按当前仓库实算，新增测试后须同步本段。
- 历史版本文档中的「功能 1～7 ✅ 通过」是当时的手工验证结论，不作为当前自动化覆盖证据。

---

## 10. 扩展计划

- [x] ~~支持更多框架缓存清理（Angular、Svelte）~~（v2.2.0 已完成，见 §3.7）
- [x] ~~支持自定义清理规则~~（v2.3.0 已完成：`EXTRA_CLEAN_DIRS`，见 §3.6）
- [x] ~~添加日志记录功能~~（v2.3.0 已完成：`internal/logs` 落盘 `repo-manager.log`）
- [x] ~~添加 dry-run 模式预览待删除文件~~（v2.1.0 已完成，见 §4.7）
- [x] ~~功能 5 检查 `npm install -g` 退出码并汇总失败项（对应 L4）~~（v2.1.0 已完成）
- [x] ~~功能 6 / 7 改为 `Y/N` 二次确认~~（v2.0.0 已完成，见 L5）
- [x] ~~支持递归扫描 monorepo 深层项目（对应 L3）~~（v2.3.0 已完成，见 §3.0 / §7.3）
- [x] ~~添加详细进度显示~~（v2.3.3 已完成，见 tasks-done.md 第九节 V5）

---

## 11. 许可证

MIT License，详见 [LICENSE](../LICENSE)。
