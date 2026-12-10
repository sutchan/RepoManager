// src/lib/seo/site.ts v2.3.22
// 站点级 SEO 常量与页面注册表（唯一来源）：metadata、robots、sitemap 与 check:seo 都读取这里。
// 只放可公开、可验证的事实；不写 star 数、下载量等易失社会证明。

export const SITE_URL = "https://repo.appti.cn";
export const SITE_NAME = "Repo Manager";
export const REPO_URL = "https://github.com/sutchan/RepoManager";
export const RELEASES_URL = `${REPO_URL}/releases`;
export const LICENSE_URL = "https://opensource.org/licenses/MIT";

// OG 图沿用仓库社交预览资产（1280×640，118 KB，低于各平台 1 MB 限制）。
export const OG_IMAGE = {
  path: "/og/repo-manager.png",
  width: 1280,
  height: 640,
  alt: "Repo Manager — 清理 node_modules 与构建缓存，回收磁盘空间",
} as const;

export interface PageSeo {
  /** 站内绝对路径，同时作为 canonical 与 sitemap loc 的来源 */
  path: "/" | "/about";
  /** 完整标题（不含「· Repo Manager」后缀，避免重复品牌词） */
  title: string;
  /** 60–80 个汉字，首句即结论，便于生成式引擎直接摘引 */
  description: string;
  /** 每页 6–10 个，覆盖检索意图而非堆砌同义词 */
  keywords: string[];
  priority: number;
  changeFrequency: "weekly" | "monthly";
}

export const PAGES: PageSeo[] = [
  {
    path: "/",
    title: "Repo Manager｜清理 node_modules 与 Next.js 缓存",
    description:
      "跨平台 Node.js 项目清理工具：统一管理全局 node_modules，清理 .next、Vite 与 Turborepo 构建缓存，释放磁盘空间。GUI + CLI，执行前可预演。",
    keywords: [
      "Repo Manager",
      "node_modules 清理",
      "node_modules cleaner",
      "清理 .next 缓存",
      "Next.js 缓存清理",
      "Vite 缓存清理",
      "前端项目清理工具",
      "释放磁盘空间",
      "跨平台清理工具",
      "Windows node_modules",
    ],
    priority: 1,
    changeFrequency: "weekly",
  },
  {
    path: "/about",
    title: "关于 Repo Manager｜项目信息、许可证与引用方式",
    description:
      "Repo Manager 项目信息页：版本权威来源、支持平台、技术栈、MIT 许可证、发布流程，以及可复制的 APA / BibTeX 引用格式与文档入口。",
    keywords: [
      "Repo Manager",
      "Repo Manager 是什么",
      "Repo Manager 许可证",
      "MIT License",
      "开源项目引用格式",
      "BibTeX 引用",
      "Go Fyne 桌面工具",
      "Repo Manager 版本",
    ],
    priority: 0.7,
    changeFrequency: "monthly",
  },
];

/**
 * 相对路径转绝对 URL；canonical、OG、JSON-LD 统一走这里，避免各写一份域名。
 * 站点根输出不带结尾斜杠，与 Next 序列化 canonical 的结果保持一致（sitemap 同源）。
 */
export function absoluteUrl(path: string): string {
  const url = new URL(path, SITE_URL);
  return url.pathname === "/" ? url.origin : url.toString();
}

export function pageSeo(path: PageSeo["path"]): PageSeo {
  const found = PAGES.find((page) => page.path === path);
  if (!found) throw new Error(`unknown page path: ${path}`);
  return found;
}
