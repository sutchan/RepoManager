#!/usr/bin/env node
// scripts/version-targets.mjs v2.3.23
// 版本号「全局展示位」规则表（由 scripts/version.mjs 消费）：
//   - 每个 pattern 只捕获版本号本身，sync 时就地替换该子串，不重排其他文本；
//   - 文档标题（首行「# … vX.Y.Z」）自动纳入，新增带版本标题的文档无需改脚本；
//   - 规则见 docs/CONTRIBUTING.md §8.2：源码文件头注释是「文件自版本」，不在本表内。
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

export const SOURCE = "internal/buildinfo/version.go";

export const majorMinor = (version) => version.split(".").slice(0, 2).join(".");

// 文本型全局展示位。
export const TEXT_TARGETS = [
  { file: "README.MD", pattern: /Version-(\d+\.\d+\.\d+)-green/, label: "README 徽章" },
  { file: "README.MD", pattern: /\| 当前版本 \| (\d+\.\d+\.\d+)（以/, label: "README 版本表" },
  { file: "README.MD", pattern: /^Repo Manager v(\d+\.\d+\.\d+) · MIT License/m, label: "README 页脚" },
  { file: "docs/tokens.json", pattern: /^ {2}"version": "(\d+\.\d+\.\d+)",$/m, label: "设计令牌 version" },
  { file: "docs/tasks.md", pattern: /当前 \*\*(\d+\.\d+\.\d+)\*\*/, label: "tasks 当前版本" },
  { file: "docs/INSTALL.md", pattern: /`v(\d+\.\d+\.\d+) · build <10 位数字>`/, label: "INSTALL 版本自检示例" },
  {
    file: ".github/SECURITY.md",
    pattern: /最新 `(\d+\.\d+)\.x`/,
    label: "SECURITY 支持版本",
    expected: majorMinor,
  },
  { file: "landing/assets/version.js", pattern: /"version": "(\d+\.\d+\.\d+)"/, label: "落地页 version.js" },
  { file: "landing/assets/version.js", pattern: /"label": "v(\d+\.\d+\.\d+) · build \d{10}"/, label: "落地页版本标签" },
];

// 文档标题版本：首行匹配即纳入（必须带 m 标志，供整篇读取时定位首行）。
export const TITLE_PATTERN = /^# .+? v(\d+\.\d+\.\d+)\s*$/m;
const TITLE_DIRS = ["docs", ".github"];
const TITLE_EXTRA = ["landing/README.md", "prototype/README.md"];

// JSON 型全局展示位：结构化读写，避免正则误伤依赖条目。
export const JSON_TARGETS = [
  {
    file: "package.json",
    label: "package.json version",
    pick: (json) => json.version,
    apply: (json, version) => {
      json.version = version;
    },
  },
  {
    file: "package-lock.json",
    label: "package-lock 根 version",
    pick: (json) => json.version,
    apply: (json, version) => {
      json.version = version;
    },
  },
  {
    file: "package-lock.json",
    label: 'package-lock packages[""] version',
    pick: (json) => json.packages?.[""]?.version,
    apply: (json, version) => {
      if (json.packages?.[""]) json.packages[""].version = version;
    },
  },
];

// 枚举带标题版本的文档：目录扫描 + 尾部追加，保证新增文档自动纳入校验。
export function titleFiles() {
  const files = [];
  for (const dir of TITLE_DIRS) {
    const full = join(ROOT, dir);
    if (!existsSync(full)) continue;
    for (const name of readdirSync(full)) {
      if (name.endsWith(".md")) files.push(`${dir}/${name}`);
    }
  }
  return files.concat(TITLE_EXTRA);
}

// 合成完整目标列表：固定展示位 + 标题版本（expected 支持常量或函数）。
export function collectTargets(version) {
  const targets = TEXT_TARGETS.map((target) => ({
    ...target,
    expected: (target.expected ?? ((value) => value))(version),
  }));
  for (const file of titleFiles()) {
    const firstLine = readFileSync(join(ROOT, file), "utf8").split("\n", 1)[0];
    if (TITLE_PATTERN.test(firstLine)) {
      targets.push({ file, pattern: TITLE_PATTERN, label: `${file} 标题版本`, expected: version });
    }
  }
  return targets;
}
