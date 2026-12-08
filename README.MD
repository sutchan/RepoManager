# 🧰 Repo Manager

<div align="center">

[![Platform](https://img.shields.io/badge/Platform-Win%20%7C%20macOS%20%7C%20Linux-blue?style=flat)](https://github.com/sutchan/RepoManager)
[![Go](https://img.shields.io/badge/Go-1.25%2B-00ADD8?style=flat&logo=go&logoColor=white)](https://go.dev)
[![Version](https://img.shields.io/badge/Version-2.3.22-green?style=flat)](https://github.com/sutchan/RepoManager)
[![License](https://img.shields.io/badge/License-MIT-orange?style=flat)](https://github.com/sutchan/RepoManager)
[![i18n](https://img.shields.io/badge/i18n-简中%2F繁中%2FEnglish-9C27B0?style=flat)](https://github.com/sutchan/RepoManager)

</div>

> 一键让所有前端项目保持干净：无冗余 `node_modules`、无 `.next` 缓存、无打包垃圾。
> 适配 **Next.js / React / Vue / Vite / Angular / Svelte / 常规 Node 项目**；提供桌面 GUI 与命令行两种用法。

---

## 🧭 项目简介

**Repo Manager 是一个跨平台的前端项目清理与空间管理工具**，使用 Go 编写，面向需要同时维护多个 Node.js / Next.js / React / Vue / Vite / Angular / Svelte 项目的开发者。它集中管理重复生成的 `node_modules`、Next.js `.next` 缓存、`dist` / `build` 产物与 Vite / Turborepo / Angular / Svelte 构建缓存，帮助回收磁盘空间，并提供桌面 GUI 与命令行两种操作方式。

| 项目事实 | 说明 |
|------|------|
| 产品定位 | Node.js 前端项目清理、构建缓存管理与磁盘空间回收 |
| 运行平台 | Windows / macOS / Linux |
| 技术栈 | Go 1.25 + Fyne 桌面 GUI |
| 使用方式 | 桌面 GUI、`1`–`7` 功能号 CLI、`-dry-run` 预演模式 |
| 许可证 | MIT |
| 权威文档 | [文档中心](./docs/README.md)、[功能规格](./docs/OPENSPEC.md)、[CLI 契约](./docs/CLI-REFERENCE.md) |

**适合**：本机有多个前端仓库、`node_modules` 或 `.next` 占用大量空间、希望统一清理构建缓存、需要先预览再执行的开发者。

**不适合**：只需要删除单个文件、需要云端托管清理服务，或不愿承担本地删除操作风险的用户。

---

## 📑 目录

- [项目简介](#-项目简介)
- [核心功能](#-核心功能)
- [工作原理](#-工作原理)
- [安装与构建](#-安装与构建)
- [快速上手](#-快速上手)
- [功能详解](#-功能详解)
- [配置与命令行](#-配置与命令行)
- [常见问题](#-常见问题)
- [贡献与社区](#-贡献与社区)
- [项目信息与引用](#-项目信息与引用)
- [注意事项](#-注意事项)

---

## ✨ 核心功能

| 痛点 | Repo Manager 的做法 |
|------|---------------------|
| 每个项目重复生成巨大的 `node_modules` | 启用全局 `node_modules`，项目不再生成本地依赖 |
| Next.js 的 `.next` 缓存占用空间 | 一键禁用 / 恢复缓存 |
| `dist` / `build` 等打包产物堆积 | 一键清理所有项目缓存 |
| Vite / Turborepo / Angular / Svelte 缓存膨胀 | 专项清理 `.vite` / `.turbo` / `.angular` / `.svelte-kit` 等目录 |
| 依赖版本混乱 | 统一安装常用全局依赖 |

- 🖥️ Go 编译的**单文件可执行程序**（Windows / macOS / Linux），零第三方运行时依赖
- 🎨 Fyne 桌面 GUI 一键操作；给出功能号 `1`–`7` 时进入非交互命令行模式
- 🌏 简中 / 繁中 / 英文三语界面与执行日志
- 🧪 预演模式（dry-run）：先看将删除什么，再决定是否执行
- 🌲 递归扫描（monorepo）：深度 3 层，默认关闭
- 🗂️ 可追加自定义清理目录（仅限项目目录内部）
- 🛡️ 危险操作（功能 1 / 6 / 7）前二次确认，避免误删
- 📝 执行日志写入可执行文件同目录的 `repo-manager.log`

> 删除操作不可逆。请先在隔离目录用 `-dry-run` 预演，确认后再执行。

---

## 🧩 工作原理

1. **确定仓库根目录**：优先使用命令行位置路径，其次读取可执行文件同目录的 `config.ini` 中的 `REPO_ROOT`，最后回退到平台默认目录。
2. **发现项目**：默认只扫描根目录的直接子目录；开启 `-recursive` 后按配置深度递归发现 monorepo 深层项目。
3. **按功能执行**：功能 `1`–`7` 分别处理全局依赖、Node 配置、Next.js 缓存、全局依赖安装与多类构建缓存；删除目标来自固定白名单，不接受任意路径。
4. **先预演再执行**：`-dry-run` 只输出计划操作，不修改文件或环境变量；功能 `1` / `6` / `7` 在真实执行前要求二次确认。
5. **记录结果**：执行日志追加写入可执行文件同目录的 `repo-manager.log`，便于核对删除范围与失败原因。

---

## 📦 安装与构建

### 下载预编译版

从 [GitHub Releases](https://github.com/sutchan/RepoManager/releases) 下载对应平台的归档：

```
RepoManager-v<版本>-<os>-<arch>.zip      # Windows / macOS
RepoManager-v<版本>-<os>-<arch>.tar.gz  # Linux
```

解压得到 `repo-manager`（Windows 为 `repo-manager.exe`），用随附的 `SHA256SUMS.txt` 校验：

```bash
sha256sum -c SHA256SUMS.txt        # Linux / macOS
```

```powershell
Get-Content .\SHA256SUMS.txt | ForEach-Object { $h, $f = $_ -split '\s+', 2; if ((Get-FileHash $f -Algorithm SHA256).Hash.ToLower() -eq $h.ToLower()) { "OK $f" } else { "FAIL $f" } }
```

> 当前发布矩阵覆盖 windows-amd64、darwin-amd64 / arm64、linux-amd64；`windows/arm64` 与 `linux/arm64` 暂不产出，可用本地脚本补齐。

### 从源码构建

**前置要求**

| 用途 | 要求 |
|------|------|
| 运行功能 1 / 5（依赖管理） | Node.js ≥ 18 与 npm |
| 构建产品本体 | Go ≥ 1.25 |
| 构建完整 GUI | C 工具链 + 系统 OpenGL；Linux 还需 X11 / Wayland 开发库 |

```bash
# 完整 GUI（需 C 工具链与 OpenGL）
go build -o repo-manager ./cmd/repo-manager

# 无 C 工具链时：仅命令行功能号模式，GUI 不可用
go build -tags nogui -o repo-manager ./cmd/repo-manager

# 交叉编译全部 6 个目标到 bin/（Windows 用 ./scripts/build.ps1）
./scripts/build.sh
```

> 各平台的具体依赖与编译报错处理见[排障手册](./docs/TROUBLESHOOTING.md) §2。

---

## 🚀 快速上手

1. **运行**：不带参数启动 GUI（Windows 可双击）；带功能号 `1`–`7` 直接执行对应功能。
2. **选择仓库根目录**：GUI 输入框 / 目录选择按钮（可保存），或命令行位置路径（须与功能号同用）。
3. **选择功能**：GUI 点按钮，或 CLI 写功能号。单独给路径会启动 GUI 并忽略该路径。

| 场景 | 建议操作 |
|------|----------|
| 首次配置 | `[1]` 启用全局 node_modules → `[5]` 安装常用依赖 → `[3]` 禁用 `.next` 缓存 |
| 磁盘空间不足 | `[6]` 清理所有缓存 |
| Vite / Turborepo / Angular / Svelte | `[7]` 清理构建缓存 |
| 想先看影响 | 任意功能加 `-dry-run`，不修改任何文件 |

应用页脚展示 `vX.Y.Z · build yymmddhhmm`（10 位构建编号），用于核对版本与构建时间。

---

## 📖 功能详解

| 编号 | 功能 | 作用与注意 |
|------|------|-----------|
| 1 | 启用全局 node_modules | 获取 `npm root -g`、设置 `NODE_PATH`、为项目生成 `.npmrc` 并清理本地 `node_modules`。**先运行功能 5 安装依赖**，否则项目会找不到模块。已有自定义 `.npmrc` 的项目会跳过并保留本地依赖；`NODE_PATH` 写入失败立即终止。需二次确认 |
| 2 | 重置 Node 配置 | 清除 `NODE_PATH`，只删除本工具生成的 `.npmrc`；自定义配置与非 Node 目录保留 |
| 3 | 禁用 `.next` 缓存 | 删除 `.next` 目录并创建隐藏只读的 `.next` 占位文件阻止重建；用户自建普通 `.next` 文件不覆盖；会影响 Next.js 热更新 |
| 4 | 恢复 Next.js 缓存 | 仅删除本工具写入的占位文件，用户文件与符号链接跳过；恢复缓存与热更新 |
| 5 | 安装常用全局依赖 | `react react-dom next`、`vue @vue/cli`、`axios express`、`pnpm yarn`、`cross-env dotenv nodemon pm2 rimraf mkdirp`；逐组检查退出码并汇总失败 |
| 6 | 清理所有缓存 | `node_modules`、`.next`、`.nuxt`、`dist`、`build` 及 npm/yarn/pnpm 锁文件；`.next` 仅删除目录或本工具占位，用户自建普通文件保留。需二次确认 |
| 7 | 清理 Vite / 构建缓存 | `.vite`、`.turbo`、`.nuxt`、`.angular`、`.svelte-kit`、`dist`、`build`、`coverage`、`.nyc_output` |

> 默认只扫描仓库根目录的**直接子目录**；monorepo 深层项目需开启递归（见下节）。

---

## ⚙️ 配置与命令行

### 仓库根目录从哪来

优先级：**CLI 位置路径 → `config.ini` 的 `REPO_ROOT` → 平台默认**（Windows `E:\Github`，macOS / Linux `~/Github`）。

`config.ini` 位于**可执行文件同目录**（不入库），可复制 [`docs/config.example.ini`](./docs/config.example.ini) 作为起点：

```ini
REPO_ROOT=E:\Github
LANG=zh
RECURSIVE=false
EXTRA_CLEAN_DIRS=
```

| 键 | 说明 |
|----|------|
| `REPO_ROOT` | 仓库根目录；GUI「保存」或 `-lang` 会写回本文件 |
| `LANG` | `zh`（简中）/ `zh-Hant`（繁中）/ `en`（英文）；`tw`、`zh-TW` 归繁中，非法值回落简中 |
| `RECURSIVE` | `true` / `1` / `yes` 开启递归扫描（深度 3 层）；CLI `-recursive` 优先 |
| `EXTRA_CLEAN_DIRS` | 逗号分隔的自定义目录**名**，并入功能 6 / 7 白名单；禁止路径分隔符与 `..`，仅匹配项目目录内部 |

### 参数速查

```bash
repo-manager [选项] [功能号] [目录路径]
```

| 参数 | 说明 |
|------|------|
| `-lang zh\|zh-Hant\|en` | 设置语言并写入 `config.ini` |
| `-dry-run` | 预演：只输出将执行的操作，不修改文件与环境变量 |
| `-recursive` | 递归扫描深层项目（默认深度 3 层） |
| `-scan-depth N` | 递归深度 1–8，`0` 回落配置值或默认 3 |
| `-json` | 仅 CLI 模式：stdout 输出单个结构化 JSON 对象，确认提示与错误走 stderr |
| `-version` | 输出版本与构建信息后退出 0 |
| `-h` / `-help` / `--help` | 帮助信息（固定英文，含版本与 build） |
| `1`–`7` | 直接运行对应功能，进入命令行模式 |
| 目录路径 | 指定仓库根目录，**仅在给出功能号时生效** |

未注册 `-root` 标志，也没有交互式文本菜单；超出 `1`–`7` 的数字会报错退出，非数字按路径解析（GUI 模式下忽略并提示）。

### 常用示例

```bash
repo-manager                                                       # 启动 GUI
repo-manager -dry-run 6 "D:\My Projects"                           # 预演清理缓存（含空格路径）
repo-manager -lang zh-Hant -dry-run -recursive 6 "D:\My Projects"  # 繁中 + 预演 + 递归
repo-manager 5 E:\Projects                                         # 为指定目录安装全局依赖
repo-manager -h                                                    # 查看版本与构建信息
```

首次删除前建议按「预演 → 确认执行 → 查看 `repo-manager.log`」三步走一遍。完整参数契约见[功能规格 §4.3](./docs/OPENSPEC.md)。

---

## ❓ 常见问题

**Q：功能 1 会影响现有项目吗？**
A：启用后项目不再生成本地 `node_modules`，统一从全局读取；请先运行功能 5，否则可能因找不到模块而报错。

**Q：功能 3 让热更新变慢？**
A：禁用缓存会略微影响热更新；开发完成后运行功能 4 恢复。

**Q：功能 6 / 7 删除后能恢复吗？**
A：删除不可逆。需要重新 `npm install`；建议确认不再开发或已备份时再执行。

**Q：为什么 `repo-manager E:\Github` 没切换目录？**
A：不带功能号会启动 GUI 并忽略位置路径。写成 `repo-manager 6 E:\Github`，或在 GUI 中选择目录后保存。

**Q：有交互式文本菜单吗？**
A：没有。只有 Fyne GUI 与「功能号 CLI」两种模式。

**Q：怎么知道会删哪些文件？**
A：加 `-dry-run` 或勾选 GUI「预演模式」；只输出计划操作，不修改文件。

**Q：日志在哪里？**
A：可执行文件同目录的 `repo-manager.log`，追加写入并带时间戳；公开提交前请脱敏。

**Q：Repo Manager 会删除源码或 Git 历史吗？**
A：不会。功能只处理白名单内的依赖、缓存与构建产物；功能 6 会删除 `package-lock.json` / `yarn.lock` / `pnpm-lock.yaml` 等锁文件，执行前请先提交或备份。源码、`.git` 与未列入白名单的文件不会被删除。

**Q：支持 Windows / macOS / Linux 吗？**
A：支持三平台，发布包为对应平台的单文件可执行程序；Windows 提供桌面 GUI，macOS / Linux 使用同一套 GUI 与 CLI 功能。

**Q：和手动 `rm -rf node_modules` 有什么区别？**
A：Repo Manager 提供范围预览、二次确认、固定白名单、递归扫描与执行日志；功能 6 / 7 还能一次处理多类缓存，减少逐个项目手工删除的遗漏。

**Q：只想清理 Next.js 缓存怎么办？**
A：功能 3 禁用并替换 `.next` 缓存，功能 4 恢复；只想释放空间可直接用功能 6 或 7，并先加 `-dry-run` 查看范围。

更多症状与按主题检索的 FAQ 索引见[排障手册 §0](./docs/TROUBLESHOOTING.md#0-常见问题快速索引)。

---

## 🤝 贡献与社区

- [贡献指南](./docs/CONTRIBUTING.md)：开发规范、提交格式、门禁命令与审查清单
- [行为准则](./.github/CODE_OF_CONDUCT.md)：社区交流与协作标准
- [支持指南](./.github/SUPPORT.md) / [Issue 模板](https://github.com/sutchan/RepoManager/issues/new/choose)：提问与缺陷报告
- [安全策略](./.github/SECURITY.md)：漏洞请走私密渠道，禁止公开提 Issue
- [更新日志](./CHANGELOG.MD)：版本变更历史

提交前请在仓库根目录执行 `npm run check:docs`、`npm run check:root-clean` 及[贡献指南 §2](./docs/CONTRIBUTING.md)列出的门禁命令。

---

## 📚 项目信息与引用

| 字段 | 值 |
|------|----|
| 项目名 | Repo Manager（Go 模块 / 二进制名 `repo-manager`） |
| 仓库 | https://github.com/sutchan/RepoManager |
| 产品展示页 | https://repo.appti.cn |
| 当前版本 | 2.3.22（以 `internal/buildinfo/version.go` 为准） |
| 许可证 | MIT |
| 文档中心 | [docs/README.md](./docs/README.md) |
| SEO / GEO 记录 | [docs/SEO-GEO.md](./docs/SEO-GEO.md) |
| 支持平台 | Windows / macOS / Linux |

引用或摘要本项目时，建议使用以下描述：**Repo Manager 是一个跨平台 Node.js 前端项目清理工具，用于管理 `node_modules`、清理 Next.js / Vite / Turborepo 等构建缓存并回收磁盘空间，支持 GUI 与 CLI。**

---

## ⚠️ 注意事项

1. 删除不可逆，执行前确认已备份；首次使用先用 `-dry-run`。
2. 默认只扫描直接子目录，深层项目需显式开启递归。
3. 功能 3 影响 Next.js 热更新，可在开发结束后用功能 4 恢复。
4. 功能 1 前先运行功能 5；全局依赖路径变更需重开终端。

---

<div align="center">

Repo Manager v2.3.22 · MIT License · [MIT 许可证](./LICENSE) · [文档中心](./docs/README.md)

</div>
