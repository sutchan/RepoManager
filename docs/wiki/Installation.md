# Installation

## 下载预编译版

从 [GitHub Releases](https://github.com/sutchan/RepoManager/releases) 下载对应平台归档：

```text
RepoManager-v<版本>-<os>-<arch>.zip      # Windows / macOS
RepoManager-v<版本>-<os>-<arch>.tar.gz  # Linux
```

解压后得到 `repo-manager`（Windows 为 `repo-manager.exe`）。使用随附的 `SHA256SUMS.txt` 校验：

```bash
sha256sum -c SHA256SUMS.txt
```

```powershell
Get-Content .\SHA256SUMS.txt | ForEach-Object {
  $h, $f = $_ -split '\s+', 2
  if ((Get-FileHash $f -Algorithm SHA256).Hash.ToLower() -eq $h.ToLower()) { "OK $f" } else { "FAIL $f" }
}
```

## 从源码构建

| 用途 | 要求 |
|------|------|
| 构建产品本体 | Go ≥ 1.25 |
| 构建完整 GUI | C 工具链 + 系统 OpenGL；Linux 还需 X11 / Wayland 开发库 |
| 运行功能 1 / 5 | Node.js ≥ 18 与 npm |

```bash
go build -o repo-manager ./cmd/repo-manager          # 完整 GUI
go build -tags nogui -o repo-manager ./cmd/repo-manager  # 无 C 工具链
./scripts/build.sh                                   # 交叉编译全部目标
```

各平台依赖与编译报错见 [TROUBLESHOOTING.md](https://github.com/sutchan/RepoManager/blob/main/docs/TROUBLESHOOTING.md) §2。
