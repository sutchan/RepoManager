# Repo Manager Wiki

**Repo Manager 是一个跨平台 Node.js 前端项目清理与空间管理工具**：统一管理 `node_modules`、清理 Next.js `.next` / Vite / Turborepo / Angular / Svelte 构建缓存，释放磁盘空间。支持 Windows / macOS / Linux，提供桌面 GUI 与 CLI。

## 快速开始

1. 从 [Releases](https://github.com/sutchan/RepoManager/releases) 下载对应平台归档。
2. 解压得到 `repo-manager`（Windows 为 `repo-manager.exe`）。
3. 先预演：`repo-manager -dry-run 6 "D:\Projects"`。
4. 确认范围后再执行：`repo-manager 6 "D:\Projects"`。

> 删除不可逆。首次使用请先备份，并始终先用 `-dry-run` 查看计划操作。

## 页面导航

- [[Installation]]：下载、校验与源码构建。
- [[CLI-Reference]]：功能号、参数与常用示例。
- [[FAQ]]：安全边界、平台支持与常见问题。

## 项目入口

- 仓库：https://github.com/sutchan/RepoManager
- 文档中心：https://github.com/sutchan/RepoManager/blob/main/docs/README.md
- 功能规格：https://github.com/sutchan/RepoManager/blob/main/docs/OPENSPEC.md
- 产品展示页：https://repo.appti.cn

许可证：[MIT](https://github.com/sutchan/RepoManager/blob/main/LICENSE)
