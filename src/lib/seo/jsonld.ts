// src/lib/seo/jsonld.ts v2.3.22
// schema.org 结构化数据构造器（纯函数，不依赖 React）：页面只负责把节点交给 <JsonLd>。
// 约束：所有字段必须是页面上可见或仓库内可验证的事实；FAQ 条目必须与正文一一对应。
import { LICENSE_URL, REPO_URL, RELEASES_URL, SITE_NAME, SITE_URL, absoluteUrl } from "./site";

export type JsonLdNode = Record<string, unknown>;

const WEBSITE_ID = `${SITE_URL}/#website`;
const SOFTWARE_ID = `${SITE_URL}/#software`;

/** 站点实体：让生成式引擎把域名、站名与语言集合绑定为一个实体。 */
export function websiteNode(): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    description: "跨平台 Node.js / 前端项目清理工具的官方网站。",
    inLanguage: ["zh-CN", "zh-Hant", "en"],
    publisher: { "@id": SOFTWARE_ID },
  };
}

/** 软件实体：应用类别、平台、许可证、版本与功能清单，供 AI 摘要直接引用。 */
export function softwareApplicationNode(version: string, featureList: string[]): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": SOFTWARE_ID,
    name: SITE_NAME,
    alternateName: "repo-manager",
    applicationCategory: "DeveloperApplication",
    applicationSubCategory: "Disk cleanup and dependency management",
    operatingSystem: "Windows, macOS, Linux",
    softwareVersion: version,
    license: LICENSE_URL,
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    url: SITE_URL,
    downloadUrl: RELEASES_URL,
    codeRepository: REPO_URL,
    programmingLanguage: "Go",
    featureList,
    inLanguage: ["zh-CN", "zh-Hant", "en"],
  };
}

/** FAQ 结构化数据：问题与答案必须逐条出现在页面上，否则视为作弊。 */
export function faqPageNode(items: { question: string; answer: string }[]): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** 面包屑：about 等二级页使用，首页不出现在站点首页的 JSON-LD 中。 */
export function breadcrumbNode(items: { name: string; path: string }[]): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** 二级页实体：声明页面主题与所属站点，并把 mainEntity 指回软件实体。 */
export function aboutPageNode(name: string, description: string): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_URL}/about#page`,
    url: absoluteUrl("/about"),
    name,
    description,
    inLanguage: "zh-CN",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": SOFTWARE_ID },
  };
}
