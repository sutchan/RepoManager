# CLI Reference

## 语法

```bash
repo-manager [选项] [功能号] [目录路径]
```

不带功能号时启动 GUI；给出 `1`–`7` 时进入命令行模式。目录路径仅在同时给出功能号时生效。

## 功能号

| 编号 | 功能 |
|------|------|
| 1 | 启用全局 `node_modules`（需先运行功能 5） |
| 2 | 重置 Node 配置 |
| 3 | 禁用 Next.js `.next` 缓存 |
| 4 | 恢复 Next.js 缓存 |
| 5 | 安装常用全局依赖 |
| 6 | 清理所有缓存与锁文件 |
| 7 | 清理 Vite / Turborepo / Angular / Svelte 构建缓存 |

## 常用参数

| 参数 | 说明 |
|------|------|
| `-lang zh\|zh-Hant\|en` | 设置语言并写入 `config.ini` |
| `-dry-run` | 只输出计划操作，不修改文件或环境变量 |
| `-recursive` | 递归扫描 monorepo 深层项目 |
| `-scan-depth N` | 递归深度 1–8 |
| `-json` | CLI 模式输出单个结构化 JSON 对象 |
| `-version` | 输出版本与构建信息 |
| `-h` / `-help` | 帮助信息 |

## 示例

```bash
repo-manager                                                       # 启动 GUI
repo-manager -dry-run 6 "D:\My Projects"                           # 预演清理缓存
repo-manager -lang zh-Hant -dry-run -recursive 6 "D:\My Projects"  # 繁中 + 预演 + 递归
repo-manager 5 E:\Projects                                         # 安装全局依赖
```

完整契约见 [CLI-REFERENCE.md](https://github.com/sutchan/RepoManager/blob/main/docs/CLI-REFERENCE.md)。
