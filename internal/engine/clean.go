// internal/engine/clean.go v2.3.22

package engine

import (
	"os"
	"path/filepath"

	"repo-manager/internal/i18n"
	"repo-manager/internal/platform"
)

// nextPlaceholderContent 是功能 3 写入的占位文件内容。
// 旧版占位文件仅含一个换行，仍按占位文件识别，保证升级后可被功能 4 正常恢复。
const nextPlaceholderContent = "repo-manager: .next placeholder; run function 4 to restore\n"

// isNextPlaceholder 只把小体积且内容匹配的 .next 文件视为本工具占位，
// 避免功能 3 / 4 覆盖或删除用户自建的 .next 文件。
func isNextPlaceholder(path string, info os.FileInfo) bool {
	if info.Size() > 1024 {
		return false
	}
	data, err := os.ReadFile(path)
	if err != nil {
		return false
	}
	content := string(data)
	return content == "\n" || content == nextPlaceholderContent
}

// CleanNextCache 功能 3：清理并禁用 .next 缓存（对齐 OPENSPEC §3.3）。
// DryRun 下仅输出预演日志，不删除 / 不写入任何文件。
func CleanNextCache(p platform.Platform, repoRoot string, lang i18n.Lang, opts Options, log Logger) error {
	d := i18n.Logs(lang)
	ctx := opts.ctx()
	var failed failureCollector
	if err := ctx.Err(); err != nil {
		return err
	}
	log.Logf("%s", d.F3Start)
	dirs, err := listDirs(p, repoRoot, opts)
	if err != nil {
		return err
	}
	for _, dir := range dirs {
		if !platform.IsNextProject(dir) {
			continue
		}
		if err := ctx.Err(); err != nil {
			return err
		}
		next := nextCachePath(dir)
		if opts.DryRun {
			if info, err := os.Lstat(next); err == nil {
				if info.Mode()&os.ModeSymlink != 0 || info.IsDir() || isNextPlaceholder(next, info) {
					log.Logf(d.DryRunDelete, next)
				} else {
					log.Logf(d.NextPlaceholderSkip, next)
					continue
				}
			}
			log.Logf(d.DryRunWrite, next)
			continue
		}
		log.Logf(d.Processing, filepath.Base(dir))
		// Lstat 不跟随符号链接：.next 若被替换为链接，只删除链接本身，
		// 避免下面的写入与属性修改破坏链接指向的项目外文件。
		if info, err := os.Lstat(next); err == nil {
			if info.Mode()&os.ModeSymlink != 0 {
				if err := p.RemoveFile(next); err != nil {
					log.Logf(d.RemoveErr, err)
					failed.add("%s: %v", next, err)
					continue
				}
			} else if info.IsDir() {
				if err := p.RemoveAll(next); err != nil {
					log.Logf(d.RemoveDirErr, err)
					failed.add("%s: %v", next, err)
					continue
				}
			} else if !isNextPlaceholder(next, info) {
				// 普通文件不是本工具占位：可能是用户自建文件，禁止覆盖。
				log.Logf(d.NextPlaceholderSkip, next)
				continue
			} else if err := p.ClearHidden(next); err != nil {
				log.Logf(d.ClearAttrWarn, err)
				failed.add("%s ClearHidden: %v", next, err)
				continue
			}
		}
		// 写入同名文件阻止 Next.js 重建缓存目录，再设置隐藏属性
		if err := os.WriteFile(next, []byte(nextPlaceholderContent), 0o644); err != nil {
			log.Logf(d.WriteNextErr, err)
			failed.add("%s: %v", next, err)
			continue
		}
		if err := p.SetHidden(next); err != nil {
			log.Logf(d.SetAttrWarn, err)
			failed.add("%s SetHidden: %v", next, err)
		}
	}
	return failed.err(lang)
}

// RestoreNextCache 功能 4：恢复 Next.js 缓存（对齐 OPENSPEC §3.4）。
// 关键：必须先清除隐藏属性再删除，否则删除静默失败（沿用 v1.2.3 修复约束）。
// DryRun 下仅输出预演日志，不删除任何文件。
func RestoreNextCache(p platform.Platform, repoRoot string, lang i18n.Lang, opts Options, log Logger) error {
	d := i18n.Logs(lang)
	ctx := opts.ctx()
	var failed failureCollector
	if err := ctx.Err(); err != nil {
		return err
	}
	log.Logf("%s", d.F4Start)
	dirs, err := listDirs(p, repoRoot, opts)
	if err != nil {
		return err
	}
	for _, dir := range dirs {
		if !platform.IsNextProject(dir) {
			continue
		}
		if err := ctx.Err(); err != nil {
			return err
		}
		next := nextCachePath(dir)
		// Lstat 不跟随符号链接，避免把链接指向的外部文件当作占位文件处理。
		info, err := os.Lstat(next)
		if err != nil {
			if !os.IsNotExist(err) {
				log.Logf(d.RemoveErr, err)
				failed.add("%s: %v", next, err)
			}
			continue
		}
		if info.IsDir() {
			continue // 正常缓存目录，无需处理
		}
		if info.Mode()&os.ModeSymlink != 0 {
			// 符号链接不是功能 3 的占位文件，可能是用户自建链接；只提示不删除。
			log.Logf(d.NextPlaceholderSkip, next)
			continue
		}
		if !isNextPlaceholder(next, info) {
			log.Logf(d.NextPlaceholderSkip, next)
			continue
		}
		if opts.DryRun {
			log.Logf(d.DryRunDelete, next)
			continue
		}
		log.Logf(d.Restoring, filepath.Base(dir))
		if err := p.ClearHidden(next); err != nil {
			log.Logf(d.ClearAttrWarn, err)
			failed.add("%s ClearHidden: %v", next, err)
		}
		if err := p.RemoveFile(next); err != nil && !os.IsNotExist(err) {
			log.Logf(d.RemoveErr, err)
			failed.add("%s: %v", next, err)
		}
	}
	return failed.err(lang)
}
