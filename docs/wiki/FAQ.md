# FAQ

**Repo Manager 会删除源码或 Git 历史吗？**

不会。功能只处理白名单内的依赖、缓存与构建产物；功能 6 会删除 `package-lock.json` / `yarn.lock` / `pnpm-lock.yaml` 等锁文件，执行前请先提交或备份。源码、`.git` 与未列入白名单的文件不会被删除。

**支持哪些平台？**

Windows / macOS / Linux。发布包为对应平台的单文件可执行程序；Windows 提供桌面 GUI，macOS / Linux 使用同一套 GUI 与 CLI 功能。

**和手动 `rm -rf node_modules` 有什么区别？**

Repo Manager 提供范围预览、二次确认、固定白名单、递归扫描与执行日志；功能 6 / 7 可一次处理多类缓存，减少逐个项目手工删除的遗漏。

**功能 1 会影响现有项目吗？**

启用后项目不再生成本地 `node_modules`，统一从全局读取；请先运行功能 5 安装依赖，否则可能因找不到模块而报错。

**功能 3 会让热更新变慢吗？**

禁用缓存会略微影响热更新；开发完成后运行功能 4 恢复。

**删除后能恢复吗？**

删除不可逆。需要重新 `npm install`；建议确认不再开发或已备份时再执行。

**日志在哪里？**

可执行文件同目录的 `repo-manager.log`，追加写入并带时间戳。公开提交前请脱敏。

更多排障见 [TROUBLESHOOTING.md](https://github.com/sutchan/RepoManager/blob/main/docs/TROUBLESHOOTING.md)。
