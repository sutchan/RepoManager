#!/usr/bin/env node
// scripts/version.mjs v2.3.23
// 版本号唯一来源（internal/buildinfo/version.go）的读取 / 同步 / 一致性校验。
//
// 用法：
//   node scripts/version.mjs check   # 校验全部全局展示位（CI 门禁，npm run check:version）
//   node scripts/version.mjs sync    # 把权威版本写回全部全局展示位（npm run version:sync）
//
// 规则见 docs/CONTRIBUTING.md §8.2：
//   - 全局展示位（含可机器读取的 package.json / package-lock.json / tokens.json）必须等于权威版本；
//   - 源码文件头注释是「文件自身版本」，未改动即保留旧值，不参与本校验；
//   - CHANGELOG 与 tasks-done 中的历史版本属于事实记录，不参与本校验。
// 展示位规则表见 scripts/version-targets.mjs。
// 退出码：0 = 全部一致；1 = 存在漂移或规则失效（某展示位已匹配不到）。
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { ROOT, SOURCE, JSON_TARGETS, collectTargets } from "./version-targets.mjs";

const MODE = process.argv[2] ?? "check";

function readVersion() {
  const source = readFileSync(join(ROOT, SOURCE), "utf8");
  const matched = source.match(/const Version = "(\d+\.\d+\.\d+)"/);
  if (!matched) {
    console.error(`[check:version] 版本权威源解析失败：${SOURCE} 缺少 const Version = "x.y.z"`);
    process.exit(1);
  }
  return matched[1];
}

function check() {
  const version = readVersion();
  const problems = [];
  let checked = 0;

  for (const target of collectTargets(version)) {
    checked += 1;
    const text = readFileSync(join(ROOT, target.file), "utf8");
    const matched = text.match(target.pattern);
    if (!matched) {
      problems.push(`${target.file}：${target.label} 未匹配到规则（标注被改写或删除，需更新 scripts/version-targets.mjs）`);
      continue;
    }
    if (matched[1] !== target.expected) {
      problems.push(`${target.file}：${target.label} 为 ${matched[1]}，应为 ${target.expected}`);
    }
  }

  for (const target of JSON_TARGETS) {
    checked += 1;
    let json;
    try {
      json = JSON.parse(readFileSync(join(ROOT, target.file), "utf8"));
    } catch (error) {
      problems.push(`${target.file}：解析失败（${error.message}）`);
      continue;
    }
    const actual = target.pick(json);
    if (actual !== version) problems.push(`${target.file}：${target.label} 为 ${actual ?? "缺失"}，应为 ${version}`);
  }

  if (problems.length > 0) {
    console.error(`[check:version] 权威版本 ${version}，发现 ${problems.length} 处漂移：`);
    for (const problem of problems) console.error(`  - ${problem}`);
    console.error("  处理：执行 npm run version:sync 自动写回，或修正规则本身。");
    process.exitCode = 1;
    return;
  }
  console.log(`[check:version] 权威版本 ${version}，${checked} 处全局展示位全部一致`);
}

function sync() {
  const version = readVersion();
  const written = [];

  for (const target of collectTargets(version)) {
    const file = join(ROOT, target.file);
    const text = readFileSync(file, "utf8");
    const matched = text.match(target.pattern);
    if (!matched) {
      console.error(`[version:sync] 跳过：${target.file} 的 ${target.label} 未匹配到规则`);
      process.exitCode = 1;
      continue;
    }
    if (matched[1] === target.expected) continue;
    // 捕获组只圈住版本号，因此只在命中的片段内替换该子串，不重排其他文本。
    const updated = text.replace(target.pattern, (hit, current) => hit.replace(current, target.expected));
    writeFileSync(file, updated, "utf8");
    written.push(`${target.file}（${target.label}）：${matched[1]} → ${target.expected}`);
  }

  const jsonFiles = new Map();
  for (const target of JSON_TARGETS) {
    const file = join(ROOT, target.file);
    if (!jsonFiles.has(file)) jsonFiles.set(file, JSON.parse(readFileSync(file, "utf8")));
  }
  for (const target of JSON_TARGETS) {
    target.apply(jsonFiles.get(join(ROOT, target.file)), version);
  }
  for (const [file, json] of jsonFiles) {
    const original = readFileSync(file, "utf8");
    const updated = `${JSON.stringify(json, null, 2)}\n`;
    if (updated !== original) {
      writeFileSync(file, updated, "utf8");
      written.push(`${file.slice(ROOT.length + 1)}：version → ${version}`);
    }
  }

  if (written.length === 0) {
    console.log(`[version:sync] 权威版本 ${version}，无需改动`);
    return;
  }
  console.log(`[version:sync] 权威版本 ${version}，已写回 ${written.length} 处：`);
  for (const item of written) console.log(`  - ${item}`);
}

if (MODE === "check") check();
else if (MODE === "sync") sync();
else {
  console.error(`[check:version] 未知子命令 ${MODE}，可用：check | sync`);
  process.exit(1);
}
