// scripts/i18n-parity.test.mjs v2.3.21
// 三语键一致性校验：Dict 类型（src/lib/i18n.ts）↔ 三份语言字典 ↔ 对外展示页 landing/assets/dict.js。
// 字典按语言拆分后，仍以「类型键 = 每个字典键」双向校验，避免任何语言漏键。
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const SRC = 'src/lib/i18n.ts';
const DICTS = {
  zh: 'src/lib/i18n/dict.zh.ts',
  'zh-Hant': 'src/lib/i18n/dict.zh-hant.ts',
  en: 'src/lib/i18n/dict.en.ts',
};
const LANDING_DICT = 'landing/assets/dict.js';

const text = fs.readFileSync(SRC, 'utf8');

// 字典对象字面量顶层键：统一 2 空格缩进，嵌套内容不会被误捕。
function dictKeys(file) {
  const source = fs.readFileSync(file, 'utf8');
  const body = source.slice(source.indexOf('{') + 1, source.lastIndexOf('}'));
  return [...body.matchAll(/^  ([A-Za-z]\w*):/gm)].map((m) => m[1]).sort();
}

// Dict 类型键：`  name: string;` 形式。
function dictTypeKeys() {
  const block = text.match(/export type Dict = \{([\s\S]*?)\n\};/);
  assert.ok(block, '缺少 Dict 类型声明');
  return [...block[1].matchAll(/^\s{2}([A-Za-z]\w*): string;/gm)].map((m) => m[1]).sort();
}

test('Dict 类型与三语字典键集合一致', () => {
  const keys = dictTypeKeys();
  assert.ok(keys.length > 0, 'Dict 类型不应为空');
  for (const [lang, file] of Object.entries(DICTS)) {
    assert.ok(fs.existsSync(file), `缺少语言文件 ${file}`);
    assert.deepEqual(dictKeys(file), keys, `${lang} 字典键与 Dict 类型不一致`);
  }
});

test('SUPPORTED_LANGS 顺序为简中 → 繁中 → 英文', () => {
  const block = text.match(/SUPPORTED_LANGS:\s*Lang\[\]\s*=\s*\[([^\]]+)\]/);
  assert.ok(block, '缺少 SUPPORTED_LANGS 声明');
  const langs = [...block[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(langs, ['zh', 'zh-Hant', 'en']);
});

test('HTML_LANG 映射正确', () => {
  const block = text.match(/HTML_LANG:[\s\S]*?=\s*\{([\s\S]*?)\};/);
  assert.ok(block, '缺少 HTML_LANG 声明');
  assert.match(block[1], /zh:\s*"zh"/);
  assert.match(block[1], /"zh-Hant":\s*"zh-Hant"/);
  assert.match(block[1], /en:\s*"en"/);
});

// landing 是另一条对外页面：沙箱求值后比对三语键集合。
function landingDict() {
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(LANDING_DICT, 'utf8'), sandbox);
  return sandbox.window.LANDING_DICT;
}

test('landing 三语字典键集合一致', () => {
  const dict = landingDict();
  assert.ok(dict && dict.zh && dict['zh-Hant'] && dict.en, 'landing 字典缺少语言块');
  const keys = Object.keys(dict.zh).sort();
  assert.ok(keys.length > 0, 'landing 简中字典不应为空');
  assert.deepEqual(Object.keys(dict['zh-Hant']).sort(), keys);
  assert.deepEqual(Object.keys(dict.en).sort(), keys);
});

test('landing 页面标题与描述三语齐全', () => {
  const dict = landingDict();
  for (const lang of ['zh', 'zh-Hant', 'en']) {
    assert.ok(dict[lang].pageTitle, `${lang} 缺少 pageTitle`);
    assert.ok(dict[lang].pageDesc, `${lang} 缺少 pageDesc`);
  }
});
