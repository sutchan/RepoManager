//go:build !nogui

// internal/ui/fyne_lang.go v2.3.19

// 本文件向 Fyne 语言包补注册其内置翻译缺失的键，消除构造组件时的 Translation failure 报错。
package ui

import (
	"fmt"
	"sync"

	"fyne.io/fyne/v2"
	"fyne.io/fyne/v2/lang"
)

// fyneMissingKeys 为 Fyne v2.8.2 全部 15 个 base 语种补注册缺失的两个键。
// 背景：widget.NewSelect 构造即调用 lang.L("(Select one)")，而 fyne 内置语言包
// 全部缺 (Select one) / (Parent) 两键；go-i18n 对非默认语言缺键一律返回
// MessageNotFoundErr（仅 en 走 defaultLanguage 分支静默兜底），于是每次构造
// Select 都打一条 "Fyne error: Translation failure" 日志。
// 文案取值：zh_Hans 给出中文译文；其余语种沿用英文原文——与缺键时的回退显示
// 一致，不改变任何可见文案。刻意不注册 zh-Hant：fyne 无 base.zh_Hant.json，
// 新增半截语言包会让 zh-TW 系统改匹配 zh-Hant，反而造成其余键缺键报错。
var fyneMissingKeys = []struct {
	locale fyne.Locale
	data   string
}{
	{"cs", `{"(Select one)": "(Select one)", "(Parent)": "(Parent)"}`},
	{"de", `{"(Select one)": "(Select one)", "(Parent)": "(Parent)"}`},
	{"el", `{"(Select one)": "(Select one)", "(Parent)": "(Parent)"}`},
	{"en", `{"(Select one)": "(Select one)", "(Parent)": "(Parent)"}`},
	{"es", `{"(Select one)": "(Select one)", "(Parent)": "(Parent)"}`},
	{"fr", `{"(Select one)": "(Select one)", "(Parent)": "(Parent)"}`},
	{"ja", `{"(Select one)": "(Select one)", "(Parent)": "(Parent)"}`},
	{"pl", `{"(Select one)": "(Select one)", "(Parent)": "(Parent)"}`},
	{"pt", `{"(Select one)": "(Select one)", "(Parent)": "(Parent)"}`},
	{"pt_BR", `{"(Select one)": "(Select one)", "(Parent)": "(Parent)"}`},
	{"ru", `{"(Select one)": "(Select one)", "(Parent)": "(Parent)"}`},
	{"sv", `{"(Select one)": "(Select one)", "(Parent)": "(Parent)"}`},
	{"ta", `{"(Select one)": "(Select one)", "(Parent)": "(Parent)"}`},
	{"uk", `{"(Select one)": "(Select one)", "(Parent)": "(Parent)"}`},
	{"zh_Hans", `{"(Select one)": "(请选择)", "(Parent)": "(父目录)"}`},
}

var fyneLangOnce sync.Once
var fyneLangErr error

// registerFyneTranslations 幂等补注册缺失翻译键；必须先于任何 widget.Select 构造调用。
func registerFyneTranslations() error {
	fyneLangOnce.Do(func() {
		fyneLangErr = applyFyneTranslations()
	})
	return fyneLangErr
}

// applyFyneTranslations 执行补注册本体（不带 Once，便于回归测试重建 localizer）。
// 每次 AddTranslationsForLocale 都会 defer updateLocalizer()，按当前系统 locale
// 重建 go-i18n localizer，因此必须在强制 locale 环境变量生效后再调用。
func applyFyneTranslations() error {
	for _, entry := range fyneMissingKeys {
		if err := lang.AddTranslationsForLocale([]byte(entry.data), entry.locale); err != nil {
			err = fmt.Errorf("补注册 Fyne 翻译 %s 失败: %w", entry.locale, err)
			fyne.LogError("注册 Fyne 补充翻译失败", err)
			return err
		}
	}
	return nil
}
