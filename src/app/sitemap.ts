// src/app/sitemap.ts v2.3.22
// 站点地图由 PAGES 注册表生成：新增页面只改 src/lib/seo/site.ts，避免 sitemap 与页面脱节。
import type { MetadataRoute } from "next";
import { PAGES, absoluteUrl } from "@/lib/seo/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PAGES.map((page) => ({
    url: absoluteUrl(page.path),
    lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
