# GitHub Wiki 内容与发布说明

本目录保存 GitHub Wiki 的源内容，页面文件与 Wiki 页面一一对应：

| 文件 | Wiki 页面 |
|------|-----------|
| `Home.md` | Home |
| `Installation.md` | Installation |
| `CLI-Reference.md` | CLI-Reference |
| `FAQ.md` | FAQ |
| `_Sidebar.md` | 侧边栏 |
| `_Footer.md` | 页脚 |

## 首次初始化（必须网页操作）

仓库已启用 Wiki（`has_wiki: true`），但尚未创建首页，因此 `RepoManager.wiki.git` 返回 `Repository not found`。GitHub 没有创建 Wiki 页面的 REST / GraphQL API，首次初始化必须在网页完成：

1. 打开 https://github.com/sutchan/RepoManager/wiki
2. 点击 **Create the first page**
3. 标题填 `Home`，正文可先填 `# Repo Manager Wiki` 并保存

## 推送源内容

初始化后：

```bash
git clone https://github.com/sutchan/RepoManager.wiki.git .tmp/repo-manager-wiki
for f in Home.md Installation.md CLI-Reference.md FAQ.md _Sidebar.md _Footer.md; do
  cp "docs/wiki/$f" .tmp/repo-manager-wiki/
done
cd .tmp/repo-manager-wiki
git add .
git commit -m "docs(wiki): 初始化 Repo Manager Wiki"
git push origin master
```

Wiki 默认分支可能是 `master` 或 `main`，以克隆后的 `git branch` 为准。`_Sidebar.md` 与 `_Footer.md` 会被 GitHub Wiki 自动识别为导航与页脚。
