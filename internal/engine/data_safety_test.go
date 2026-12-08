// internal/engine/data_safety_test.go v2.3.22

package engine

import (
	"os"
	"path/filepath"
	"strings"
	"testing"

	"repo-manager/internal/i18n"
	"repo-manager/internal/platform"
)

const legacyManagedNpmrc = "prefix=/global\ncache=/global/.npm-cache\ntmp=\"/tmp\"\nglobal=true\nprefer-global=true\n"

// TestEnableGlobalNodeModulesPreservesCustomNpmrc 确认功能 1 不覆盖自定义 .npmrc，
// 也不会删除该项目的本地 node_modules。
func TestEnableGlobalNodeModulesPreservesCustomNpmrc(t *testing.T) {
	s := newStub(t)
	proj := newProject(t, s.root, "app", map[string][]byte{
		"package.json":        []byte("{}"),
		".npmrc":              []byte("registry=https://registry.npmmirror.com\n"),
		"node_modules/lib.js": []byte("x"),
	})
	var log captureLogger

	err := EnableGlobalNodeModules(s, s.root, i18n.Zh, Options{}, &log)
	if err == nil {
		t.Fatal("保留自定义 .npmrc 时应返回局部失败，提示项目未完成配置")
	}
	data, readErr := os.ReadFile(filepath.Join(proj, ".npmrc"))
	if readErr != nil || string(data) != "registry=https://registry.npmmirror.com\n" {
		t.Fatalf("自定义 .npmrc 被修改: %q, %v", data, readErr)
	}
	if !exists(t, filepath.Join(proj, "node_modules")) {
		t.Fatal("未写入 .npmrc 时不得删除本地 node_modules")
	}
	if !strings.Contains(strings.Join(log.lines, "\n"), "保留自定义配置") {
		t.Fatalf("日志应提示保留自定义 .npmrc，实际: %v", log.lines)
	}
}

// TestEnableGlobalNodeModulesKeepsDepsWhenNpmrcUnwritable 确认 .npmrc 写入失败时
// 不会继续删除 node_modules，避免项目失去依赖。
func TestEnableGlobalNodeModulesKeepsDepsWhenNpmrcUnwritable(t *testing.T) {
	s := newStub(t)
	proj := newProject(t, s.root, "app", map[string][]byte{
		"package.json":        []byte("{}"),
		"node_modules/lib.js": []byte("x"),
	})
	if err := os.MkdirAll(filepath.Join(proj, ".npmrc"), 0o755); err != nil {
		t.Fatal(err)
	}
	var log captureLogger

	if err := EnableGlobalNodeModules(s, s.root, i18n.Zh, Options{}, &log); err == nil {
		t.Fatal(".npmrc 无法写入时应返回错误")
	}
	if !exists(t, filepath.Join(proj, "node_modules")) {
		t.Fatal(".npmrc 写入失败时不得删除本地 node_modules")
	}
}

// TestResetNodeConfigOnlyRemovesManagedNpmrc 确认功能 2 只删除本工具生成的 .npmrc，
// 并跳过非 Node 目录中的用户配置。
func TestResetNodeConfigOnlyRemovesManagedNpmrc(t *testing.T) {
	s := newStub(t)
	managed := newProject(t, s.root, "managed", map[string][]byte{
		"package.json": []byte("{}"),
		".npmrc":       []byte(legacyManagedNpmrc),
	})
	custom := newProject(t, s.root, "custom", map[string][]byte{
		"package.json": []byte("{}"),
		".npmrc":       []byte("registry=https://example.com\n"),
	})
	plain := newProject(t, s.root, "docs", map[string][]byte{
		".npmrc": []byte("registry=https://example.com\n"),
	})
	var log captureLogger

	if err := ResetNodeConfig(s, s.root, i18n.Zh, Options{}, &log); err != nil {
		t.Fatal(err)
	}
	if exists(t, filepath.Join(managed, ".npmrc")) {
		t.Fatal("本工具生成的 .npmrc 应被删除")
	}
	for _, dir := range []string{custom, plain} {
		if !exists(t, filepath.Join(dir, ".npmrc")) {
			t.Fatalf("用户 .npmrc 必须保留: %s", dir)
		}
	}
	if !strings.Contains(strings.Join(log.lines, "\n"), "保留自定义配置") {
		t.Fatalf("日志应提示跳过自定义 .npmrc，实际: %v", log.lines)
	}
}

// TestCleanAndRestoreNextCachePreserveUserFile 确认功能 3 / 4 不覆盖、不删除
// 用户自建的 .next 普通文件。
func TestCleanAndRestoreNextCachePreserveUserFile(t *testing.T) {
	s := newStub(t)
	proj := newProject(t, s.root, "web", map[string][]byte{
		"package.json":   []byte("{}"),
		"next.config.ts": []byte("export default {};"),
		".next":          []byte("user-owned\n"),
	})
	next := filepath.Join(proj, ".next")
	var log captureLogger

	if err := CleanNextCache(s, s.root, i18n.Zh, Options{}, &log); err != nil {
		t.Fatal(err)
	}
	if data, err := os.ReadFile(next); err != nil || string(data) != "user-owned\n" {
		t.Fatalf("功能 3 不得覆盖用户 .next 文件: %q, %v", data, err)
	}
	if err := RestoreNextCache(s, s.root, i18n.Zh, Options{}, &log); err != nil {
		t.Fatal(err)
	}
	if !exists(t, next) {
		t.Fatal("功能 4 不得删除用户 .next 文件")
	}
	if !strings.Contains(strings.Join(log.lines, "\n"), "不是本工具") {
		t.Fatalf("日志应提示 .next 非本工具占位，实际: %v", log.lines)
	}
}

// TestRestoreNextCacheRemovesLegacyPlaceholder 确认旧版单换行占位文件仍可恢复。
func TestRestoreNextCacheRemovesLegacyPlaceholder(t *testing.T) {
	s := newStub(t)
	proj := newProject(t, s.root, "web", map[string][]byte{
		"package.json":   []byte("{}"),
		"next.config.ts": []byte("export default {};"),
		".next":          []byte("\n"),
	})
	next := filepath.Join(proj, ".next")
	var log captureLogger

	if err := RestoreNextCache(s, s.root, i18n.Zh, Options{}, &log); err != nil {
		t.Fatal(err)
	}
	if exists(t, next) {
		t.Fatal("旧版占位文件应被功能 4 删除")
	}
}

// TestEnableGlobalNodeModulesEnvFailureKeepsProjects 确认 NODE_PATH 写入失败时
// 立即终止，不写 .npmrc、不删除 node_modules。
func TestEnableGlobalNodeModulesEnvFailureKeepsProjects(t *testing.T) {
	s := newStub(t)
	proj := newProject(t, s.root, "app", map[string][]byte{
		"package.json":        []byte("{}"),
		"node_modules/lib.js": []byte("x"),
	})
	envFail := &envFailPlatform{stubPlatform: s}
	var log captureLogger

	if err := EnableGlobalNodeModules(envFail, s.root, i18n.Zh, Options{}, &log); err == nil {
		t.Fatal("环境变量写入失败时应返回错误")
	}
	if exists(t, filepath.Join(proj, ".npmrc")) {
		t.Fatal("环境变量失败后不得写入 .npmrc")
	}
	if !exists(t, filepath.Join(proj, "node_modules")) {
		t.Fatal("环境变量失败后不得删除 node_modules")
	}
}

// TestCleanAllCachesPreservesUserNextFile 确认功能 6 的白名单仍保留
// 用户自建的 .next 普通文件，只删除本工具占位。
func TestCleanAllCachesPreservesUserNextFile(t *testing.T) {
	s := newStub(t)
	proj := newProject(t, s.root, "web", map[string][]byte{
		"package.json":        []byte("{}"),
		"next.config.ts":      []byte("export default {};"),
		".next":               []byte("user-owned\n"),
		"node_modules/lib.js": []byte("x"),
	})
	next := filepath.Join(proj, ".next")
	var log captureLogger

	if err := CleanAllCaches(s, s.root, i18n.Zh, Options{}, &log); err != nil {
		t.Fatal(err)
	}
	if data, err := os.ReadFile(next); err != nil || string(data) != "user-owned\n" {
		t.Fatalf("功能 6 不得删除用户 .next 文件: %q, %v", data, err)
	}
	if exists(t, filepath.Join(proj, "node_modules")) {
		t.Fatal("功能 6 应删除 node_modules 目录")
	}
	if !strings.Contains(strings.Join(log.lines, "\n"), "不是本工具") {
		t.Fatalf("日志应提示 .next 非本工具占位，实际: %v", log.lines)
	}
}

// 确保测试使用的平台桩仍实现完整接口。
var _ platform.Platform = (*stubPlatform)(nil)
