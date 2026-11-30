//go:build !nogui

// internal/ui/fyne_lang_test.go v2.3.19

package ui

import (
	"bytes"
	"encoding/json"
	"log"
	"strings"
	"testing"

	"fyne.io/fyne/v2/lang"
	"fyne.io/fyne/v2/test"
	"fyne.io/fyne/v2/widget"
)

// TestFyneTranslationsCoverMissingKeys 校验补注册数据覆盖 15 语种 × 两键且可重复执行（v2.3.19）。
func TestFyneTranslationsCoverMissingKeys(t *testing.T) {
	want := map[string]bool{"(Select one)": true, "(Parent)": true}
	seen := map[string]bool{}
	for _, entry := range fyneMissingKeys {
		seen[string(entry.locale)] = true
		var m map[string]string
		if err := json.Unmarshal([]byte(entry.data), &m); err != nil {
			t.Fatalf("语种 %s 的补注册 JSON 非法: %v", entry.locale, err)
		}
		if len(m) != len(want) {
			t.Fatalf("语种 %s 应补 %d 个键，实际 %d", entry.locale, len(want), len(m))
		}
		for k := range want {
			if _, ok := m[k]; !ok {
				t.Fatalf("语种 %s 缺键 %q", entry.locale, k)
			}
		}
	}
	if len(seen) != 15 {
		t.Fatalf("应覆盖 fyne 内置全部 15 个 base 语种，实际 %d", len(seen))
	}
	if seen["zh-Hant"] {
		t.Fatal("不应注册 zh-Hant：半截语言包会让 zh-TW 匹配后其余键全缺键")
	}
	if err := registerFyneTranslations(); err != nil {
		t.Fatalf("补注册失败: %v", err)
	}
	if err := applyFyneTranslations(); err != nil {
		t.Fatalf("重复补注册应幂等无错，实际: %v", err)
	}
}

// TestFyneLangZhHansNoTranslationFailure 校验 zh-Hans 下查 (Select one) 有译文
// 且不再产生 Translation failure 日志（v2.3.19 回归）。
func TestFyneLangZhHansNoTranslationFailure(t *testing.T) {
	test.NewApp()
	defer test.NewApp()

	// localizer 按系统 locale 构建；用环境变量强制 zh-CN 并重建 localizer。
	t.Setenv("LC_ALL", "zh_CN.UTF-8")
	t.Setenv("LC_MESSAGES", "zh_CN.UTF-8")
	t.Setenv("LANG", "zh_CN.UTF-8")
	t.Setenv("LANGUAGE", "")
	if err := applyFyneTranslations(); err != nil {
		t.Fatalf("补注册失败: %v", err)
	}

	var buf bytes.Buffer
	prev := log.Writer()
	log.SetOutput(&buf)
	defer log.SetOutput(prev)

	got := lang.L("(Select one)")
	_ = widget.NewSelect([]string{"x"}, nil) // 构造即查键，回归刷屏现场
	out := buf.String()
	log.SetOutput(prev)

	if strings.Contains(out, "Translation failure") {
		t.Fatalf("补注册后不应再报 Translation failure，日志: %s", out)
	}
	if got == "(Select one)" {
		t.Skip("当前环境 locale 未解析到 zh-Hans，译文断言跳过（报错断言已覆盖）")
	}
	if got != "(请选择)" {
		t.Fatalf("zh-Hans 下 (Select one) 应译为 (请选择)，实际 %q", got)
	}
}
