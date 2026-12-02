// src/lib/data/showcase.ts v2.3.21
// 展示页结构化元数据：只放语义 id、编号、文案键与外链，文案本体在 src/lib/i18n/。
// 全部内容来自仓库事实（功能编号、构建目标、发布流程），不含 mock 扫描结果或估算容量。
import type { DictKey } from "@/lib/i18n";

export interface FeatureItem {
  id: string;
  no: string;
  title: DictKey;
  desc: DictKey;
}

export const features: FeatureItem[] = [
  { id: "feature-global-deps", no: "01", title: "f1t", desc: "f1d" },
  { id: "feature-reset-node", no: "02", title: "f2t", desc: "f2d" },
  { id: "feature-next-cache", no: "03", title: "f3t", desc: "f3d" },
  { id: "feature-next-restore", no: "04", title: "f4t", desc: "f4d" },
  { id: "feature-global-install", no: "05", title: "f5t", desc: "f5d" },
  { id: "feature-clean-all", no: "06", title: "f6t", desc: "f6d" },
  { id: "feature-vite-cache", no: "07", title: "f7t", desc: "f7d" },
];

export interface StepItem {
  id: string;
  no: string;
  title: DictKey;
  desc: DictKey;
}

export const steps: StepItem[] = [
  { id: "step-download", no: "1", title: "step1t", desc: "step1d" },
  { id: "step-target", no: "2", title: "step2t", desc: "step2d" },
  { id: "step-run", no: "3", title: "step3t", desc: "step3d" },
];

export interface StackItem {
  id: string;
  label: string;
  title: DictKey;
  desc: DictKey;
}

export const stack: StackItem[] = [
  { id: "stack-go", label: "Go", title: "st1t", desc: "st1d" },
  { id: "stack-fyne", label: "GUI", title: "st2t", desc: "st2d" },
  { id: "stack-build-tags", label: "Tags", title: "st3t", desc: "st3d" },
  { id: "stack-ci", label: "CI", title: "st4t", desc: "st4d" },
];

export interface FaqItem {
  id: string;
  question: DictKey;
  answer: DictKey;
}

export const faq: FaqItem[] = [
  { id: "faq-network", question: "q1", answer: "a1" },
  { id: "faq-platforms", question: "q2", answer: "a2" },
  { id: "faq-language", question: "q3", answer: "a3" },
  { id: "faq-scope", question: "q4", answer: "a4" },
];

export interface TerminalLine {
  cmd: string;
  note: DictKey;
}

// 命令取自 CLI 契约（docs/CLI-REFERENCE.md），注释随语言切换。
export const terminalLines: TerminalLine[] = [
  { cmd: "repo-manager", note: "cmdNote1" },
  { cmd: "repo-manager -dry-run 1 ~/Github", note: "cmdNote2" },
  { cmd: "repo-manager 1 ~/Github", note: "cmdNote3" },
  { cmd: "repo-manager -lang en -recursive 7 ~/Github", note: "cmdNote4" },
];

export const links = {
  repo: "https://github.com/sutchan/RepoManager",
  releases: "https://github.com/sutchan/RepoManager/releases",
  docs: "https://github.com/sutchan/RepoManager/blob/main/docs/README.md",
  changelog: "https://github.com/sutchan/RepoManager/blob/main/CHANGELOG.MD",
  security: "https://github.com/sutchan/RepoManager/blob/main/.github/SECURITY.md",
} as const;
