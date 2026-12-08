// internal/engine/npmrc.go v2.3.22

package engine

import (
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"

	"repo-manager/internal/platform"
)

// errCustomNpmrc 表示项目已有非本工具生成的 .npmrc；为保留用户配置，
// 功能 1 不覆盖该文件，也不删除该项目的本地 node_modules。
var errCustomNpmrc = errors.New("custom .npmrc preserved; project not configured")

// maxNpmrcBytes 限制识别时的读取体积；超大文件一律视为用户配置，避免整文件读入内存。
const maxNpmrcBytes = 64 * 1024

// npmrcStatus 判断 .npmrc 是否存在、是否由本工具生成。
// 符号链接通过 ReadFile 跟随读取内容，但删除时只删除链接本身。
func npmrcStatus(path string) (exists, managed bool, err error) {
	if _, err := os.Lstat(path); os.IsNotExist(err) {
		return false, false, nil
	} else if err != nil {
		return false, false, err
	}
	if info, err := os.Stat(path); err == nil && info.Size() > maxNpmrcBytes {
		return true, false, nil
	}
	data, err := os.ReadFile(path)
	if err != nil {
		return false, false, err
	}
	return true, isManagedNpmrcContent(string(data)), nil
}

// isManagedNpmrcContent 识别旧版与当前功能 1 生成的 5 行配置。
// 只要出现自定义行（如 registry、//npm 认证），就视为用户配置，禁止覆盖 / 删除。
func isManagedNpmrcContent(content string) bool {
	lines := strings.Split(strings.ReplaceAll(content, "\r\n", "\n"), "\n")
	seen := make(map[string]bool, 5)
	var prefix, cache, tmp string
	for _, raw := range lines {
		line := strings.TrimSpace(raw)
		if line == "" {
			continue
		}
		key := ""
		switch {
		case strings.HasPrefix(line, "prefix="):
			key = "prefix"
			prefix = strings.TrimSpace(strings.TrimPrefix(line, "prefix="))
		case strings.HasPrefix(line, "cache="):
			key = "cache"
			cache = strings.TrimSpace(strings.TrimPrefix(line, "cache="))
		case strings.HasPrefix(line, "tmp="):
			key = "tmp"
			tmp = strings.TrimSpace(strings.TrimPrefix(line, "tmp="))
		case line == "global=true":
			key = "global"
		case line == "prefer-global=true":
			key = "prefer-global"
		default:
			return false
		}
		if seen[key] {
			return false
		}
		seen[key] = true
	}
	// 只凭 5 个键名不足以证明是本工具生成：要求 prefix 非空、
	// cache 与 prefix 的结构一致、tmp 仍保留 %q 引号（v2.0.0 起）。
	cacheOK := cache == filepath.Join(prefix, ".npm-cache") ||
		filepath.ToSlash(filepath.Clean(cache)) ==
			filepath.ToSlash(filepath.Clean(filepath.Join(prefix, ".npm-cache")))
	return len(seen) == 5 &&
		prefix != "" &&
		cacheOK &&
		strings.HasPrefix(tmp, `"`) && strings.HasSuffix(tmp, `"`)
}

// writeNpmrc 写入 .npmrc；tmp= 值已加引号（v2.0.0 修复 L1，见 OPENSPEC §7.3）。
// 已有非本工具生成的 .npmrc 时返回 errCustomNpmrc，调用方必须保留文件与 node_modules。
func writeNpmrc(p platform.Platform, projectDir, globalPath string) (bool, error) {
	path := filepath.Join(projectDir, ".npmrc")
	exists, managed, err := npmrcStatus(path)
	if err != nil {
		return false, err
	}
	if exists && !managed {
		return false, errCustomNpmrc
	}
	if exists {
		// 符号链接会跟随写到项目外文件；先删除链接再写普通文件。
		if info, err := os.Lstat(path); err == nil && info.Mode()&os.ModeSymlink != 0 {
			if err := p.RemoveFile(path); err != nil {
				return false, err
			}
		}
	}
	content := fmt.Sprintf("prefix=%s\ncache=%s\ntmp=%q\nglobal=true\nprefer-global=true\n",
		globalPath, filepath.Join(globalPath, ".npm-cache"), p.TempDir())
	if err := os.WriteFile(path, []byte(content), 0o644); err != nil {
		return false, err
	}
	return true, nil
}
