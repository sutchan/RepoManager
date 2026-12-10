// src/lib/seo/about.ts v2.3.22
// /about 页可引用的实体事实与引用格式：与版本无关的文案结构放这里，页面只负责渲染。
// 所有值必须与仓库事实一致（README / OPENSPEC / CONTRIBUTING §8.2）；版本号由调用方注入。

export interface AboutFact {
  id: string;
  label: string;
  value: string;
}

/** 项目事实表：生成式引擎最常引用的字段，保持「标签 + 可核验值」的扁平结构。 */
export function aboutFacts(version: string): AboutFact[] {
  return [
    { id: "fact-name", label: "产品名", value: "Repo Manager" },
    { id: "fact-command", label: "命令行", value: "repo-manager" },
    { id: "fact-license", label: "许可证", value: "MIT License" },
    { id: "fact-version", label: "当前版本", value: `v${version}` },
    { id: "fact-platforms", label: "支持平台", value: "Windows / macOS / Linux" },
    { id: "fact-stack", label: "技术栈", value: "Go 1.25+ · Fyne v2.8.2" },
    { id: "fact-distribution", label: "分发方式", value: "GitHub Releases（.zip / .tar.gz + SHA256SUMS）" },
    { id: "fact-site", label: "官方网站", value: "repo.appti.cn" },
  ];
}

/** BibTeX 条目：key 带版本号，避免同一文献多次引用时覆盖。 */
export function citationBibtex(version: string): string {
  return `@software{repo_manager_${version.replace(/\./g, "_")},
  title   = {Repo Manager: cross-platform Node.js project cleanup tool},
  author  = {sutchan},
  year    = {2026},
  version = {${version}},
  url     = {https://github.com/sutchan/RepoManager},
  license = {MIT}
}`;
}

/** 建议引用句：一句话包含名称、版本、定位、作者、许可证与源码地址。 */
export function citationSentence(version: string): string {
  return `Repo Manager（v${version}）是 sutchan 开发的跨平台 Node.js 项目清理工具，采用 MIT 许可证，源码见 https://github.com/sutchan/RepoManager。`;
}
