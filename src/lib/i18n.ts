// src/lib/i18n.ts v2.3.21
// 三语字典按语言拆分到 src/lib/i18n/ 下（单文件 ≤200 行），此处只保留类型契约与聚合出口。
// 键集合一致性由 scripts/i18n-parity.test.mjs 在 CI 校验（Dict 类型同时兜底编译期）。
import { en } from "./i18n/dict.en";
import { zh } from "./i18n/dict.zh";
import { zhHant } from "./i18n/dict.zh-hant";

export type Lang = "zh" | "zh-Hant" | "en";

export type Dict = {
  appTitle: string;
  language: string;
  navFeatures: string;
  navSafety: string;
  navStart: string;
  navStack: string;
  navFaq: string;
  badge: string;
  heroTitle: string;
  heroDesc: string;
  ctaDownload: string;
  ctaDocs: string;
  ctaGithub: string;
  fact1: string;
  fact2: string;
  fact3: string;
  fact4: string;
  termTitle: string;
  cmdNote1: string;
  cmdNote2: string;
  cmdNote3: string;
  cmdNote4: string;
  featuresEyebrow: string;
  featuresTitle: string;
  featuresLead: string;
  moreTitle: string;
  moreDesc: string;
  f1t: string;
  f1d: string;
  f2t: string;
  f2d: string;
  f3t: string;
  f3d: string;
  f4t: string;
  f4d: string;
  f5t: string;
  f5d: string;
  f6t: string;
  f6d: string;
  f7t: string;
  f7d: string;
  safetyEyebrow: string;
  safetyTitle: string;
  safetyLead: string;
  s1: string;
  s2: string;
  s3: string;
  s4: string;
  safetyCardTitle: string;
  safetyCardDesc: string;
  startEyebrow: string;
  startTitle: string;
  startLead: string;
  step1t: string;
  step1d: string;
  step2t: string;
  step2d: string;
  step3t: string;
  step3d: string;
  guiTitle: string;
  guiDesc: string;
  cliTitle: string;
  cliDesc: string;
  stackEyebrow: string;
  stackTitle: string;
  stackLead: string;
  st1t: string;
  st1d: string;
  st2t: string;
  st2d: string;
  st3t: string;
  st3d: string;
  st4t: string;
  st4d: string;
  faqEyebrow: string;
  faqTitle: string;
  q1: string;
  a1: string;
  q2: string;
  a2: string;
  q3: string;
  a3: string;
  q4: string;
  a4: string;
  footerNote: string;
  linkDocs: string;
  linkChangelog: string;
  linkReleases: string;
  linkSecurity: string;
};

/** 文案键：组件只接收键名，避免文案散落到 JSX 里。 */
export type DictKey = keyof Dict;

// 语言优先级：简中 → 繁中 → 英文；支持列表供 localStorage 枚举校验。
export const SUPPORTED_LANGS: Lang[] = ["zh", "zh-Hant", "en"];

// html lang 取值：简中 zh、繁中 zh-Hant、英文 en。
export const HTML_LANG: Record<Lang, string> = {
  zh: "zh",
  "zh-Hant": "zh-Hant",
  en: "en",
};

export const i18n: Record<Lang, Dict> = { zh, "zh-Hant": zhHant, en };
