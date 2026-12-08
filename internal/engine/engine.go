// internal/engine/engine.go v2.3.22

// Package engine 实现功能 1 ～ 7 的平台无关业务逻辑；OS 差异一律经 platform.Platform。
package engine

import (
	"fmt"
	"path/filepath"
)

// nextCachePath 返回 Next.js 项目目录的缓存路径；功能 3/4 共用，避免重复拼接。
func nextCachePath(projectDir string) string { return filepath.Join(projectDir, ".next") }

// Logger 由 UI / CLI 注入，用于输出执行日志。
type Logger interface {
	Logf(format string, args ...any)
}

// StdLogger 默认输出到 stdout（命令行模式）。
type StdLogger struct{}

// Logf 实现 Logger。
func (StdLogger) Logf(format string, args ...any) { fmt.Printf(format+"\n", args...) }

// 功能 6 清理白名单（对齐 OPENSPEC §3.6）。
var cleanDirsF6 = []string{"node_modules", ".next", ".nuxt", "dist", "build"}

// 功能 6 清理锁文件白名单。
var lockFilesF6 = []string{"package-lock.json", "yarn.lock", "pnpm-lock.yaml"}

// 功能 7 清理白名单（对齐 OPENSPEC §3.7；v2.2.0 起含 Angular / Svelte 缓存）。
var cleanDirsF7 = []string{".vite", ".turbo", ".nuxt", ".angular", ".svelte-kit", "dist", "build", "coverage", ".nyc_output"}

// npmGroups 功能 5 安装分组（对齐 OPENSPEC §3.5）。
var npmGroups = [][]string{
	{"react", "react-dom", "next"},
	{"vue", "@vue/cli"},
	{"axios", "express"},
	{"pnpm", "yarn"},
	{"cross-env", "dotenv", "nodemon", "pm2", "rimraf", "mkdirp"},
}
