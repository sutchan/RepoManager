// internal/engine/nodeconfig.go v2.3.22

package engine

import (
	"errors"
	"os"
	"path/filepath"

	"repo-manager/internal/i18n"
	"repo-manager/internal/platform"
)

// EnableGlobalNodeModules 功能 1：启用全局 node_modules（对齐 OPENSPEC §3.1）。
// DryRun 下仅输出预演日志，不写环境变量 / .npmrc / 删除目录。
// 局部失败逐项记录并继续，结束时统一返回汇总错误（S10）。
func EnableGlobalNodeModules(p platform.Platform, repoRoot string, lang i18n.Lang, opts Options, log Logger) error {
	d := i18n.Logs(lang)
	ctx := opts.ctx()
	var failed failureCollector
	// S5：每个外部副作用前检查取消，避免用户取消后继续删除或写入。
	if err := ctx.Err(); err != nil {
		return err
	}
	log.Logf("%s", d.F1Step1)
	globalPath, err := p.GlobalNodeModulesPath()
	if err != nil {
		return err
	}
	log.Logf(d.F1Path, globalPath)

	log.Logf("%s", d.F1Step2)
	if err := ctx.Err(); err != nil {
		return err
	}
	if opts.DryRun {
		log.Logf(d.DryRunEnv, "NODE_PATH="+globalPath)
	} else if err := p.SetUserEnv("NODE_PATH", globalPath); err != nil {
		log.Logf(d.EnvSetWarn, err)
		failed.add("NODE_PATH: %v", err)
		// 环境变量未落地时继续写 .npmrc / 删本地依赖，会让项目失去可用的
		// 依赖查找路径；此处立即终止，保留项目现场供用户修复。
		return failed.err(lang)
	}

	log.Logf("%s", d.F1Step3)
	dirs, err := listDirs(p, repoRoot, opts)
	if err != nil {
		return err
	}
	// 先筛出 Node 项目，供写 .npmrc 与删本地依赖两阶段复用：
	// 避免对同一目录重复 Stat(package.json)，也保证两阶段作用域严格一致。
	projects := make([]string, 0, len(dirs))
	for _, dir := range dirs {
		if platform.IsNodeProject(dir) {
			projects = append(projects, dir)
		}
	}
	configured := make(map[string]bool, len(projects))
	for _, dir := range projects {
		if err := ctx.Err(); err != nil {
			return err
		}
		npmrc := filepath.Join(dir, ".npmrc")
		if opts.DryRun {
			exists, managed, err := npmrcStatus(npmrc)
			if err != nil {
				log.Logf(d.WriteNpmrcErr, npmrc, err)
				failed.add("%s: %v", npmrc, err)
				continue
			}
			if exists && !managed {
				log.Logf(d.NpmrcSkip, npmrc)
				continue
			}
			log.Logf(d.DryRunWrite, npmrc)
			configured[dir] = true
			continue
		}
		written, err := writeNpmrc(p, dir, globalPath)
		if errors.Is(err, errCustomNpmrc) {
			log.Logf(d.NpmrcSkip, npmrc)
			failed.add("%s: %v", npmrc, err)
			continue
		}
		if err != nil {
			log.Logf(d.WriteNpmrcErr, npmrc, err)
			failed.add("%s: %v", npmrc, err)
			continue
		}
		if written {
			configured[dir] = true
		}
		log.Logf(d.Configured, filepath.Base(dir))
	}

	log.Logf("%s", d.F1Step4)
	for _, dir := range projects {
		if err := ctx.Err(); err != nil {
			return err
		}
		// 与 .npmrc 写入保持一致：只删除 Node 项目的本地依赖，
		// 避免误删 REPO_ROOT 下非前端目录中的同名目录（对齐 OPENSPEC §3.1）。
		nm := filepath.Join(dir, "node_modules")
		if !configured[dir] {
			log.Logf(d.SkipDeleteNoNpmrc, nm)
			continue
		}
		if info, err := os.Stat(nm); err == nil && info.IsDir() {
			if opts.DryRun {
				log.Logf(d.DryRunDelete, nm)
				continue
			}
			log.Logf(d.Cleaning, filepath.Base(dir))
			if err := p.RemoveAll(nm); err != nil {
				log.Logf(d.DeleteErr, err)
				failed.add("%s: %v", nm, err)
			}
		}
	}
	return failed.err(lang)
}

// ResetNodeConfig 功能 2：重置 Node 配置（对齐 OPENSPEC §3.2）。
// DryRun 下仅输出预演日志，不删除环境变量 / .npmrc。
func ResetNodeConfig(p platform.Platform, repoRoot string, lang i18n.Lang, opts Options, log Logger) error {
	d := i18n.Logs(lang)
	ctx := opts.ctx()
	var failed failureCollector
	if err := ctx.Err(); err != nil {
		return err
	}
	log.Logf("%s", d.F2Step1)
	if opts.DryRun {
		log.Logf(d.DryRunEnvDel, "NODE_PATH")
	} else if err := p.RemoveUserEnv("NODE_PATH"); err != nil {
		log.Logf(d.EnvDelWarn, err)
		failed.add("NODE_PATH: %v", err)
	}
	log.Logf("%s", d.F2Step2)
	if err := ctx.Err(); err != nil {
		return err
	}
	dirs, err := listDirs(p, repoRoot, opts)
	if err != nil {
		return err
	}
	for _, dir := range dirs {
		if err := ctx.Err(); err != nil {
			return err
		}
		// 只处理 Node 项目，避免删除普通目录中用户自建的 .npmrc。
		if !platform.IsNodeProject(dir) {
			continue
		}
		npmrc := filepath.Join(dir, ".npmrc")
		exists, managed, err := npmrcStatus(npmrc)
		if err != nil {
			log.Logf(d.WriteNpmrcErr, npmrc, err)
			failed.add("%s: %v", npmrc, err)
			continue
		}
		if !exists {
			continue
		}
		if !managed {
			log.Logf(d.NpmrcSkip, npmrc)
			continue
		}
		if opts.DryRun {
			log.Logf(d.DryRunDelete, npmrc)
			continue
		}
		if err := p.RemoveFile(npmrc); err == nil {
			log.Logf(d.Removed, filepath.Base(dir))
		} else if !os.IsNotExist(err) {
			failed.add("%s: %v", npmrc, err)
		}
	}
	return failed.err(lang)
}
