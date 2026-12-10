// src/app/manifest.ts v2.3.22
// Web App Manifest：让站点具备稳定图标、主题色与名称，移动端添加到桌面时也使用同一实体名。
import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/seo/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — 前端项目清理工具`,
    short_name: SITE_NAME,
    description: "跨平台清理 node_modules 与 Next.js / Vite 构建缓存，释放磁盘空间。",
    start_url: "/",
    display: "browser",
    background_color: "#0a0a0b",
    theme_color: "#0a0a0b",
    lang: "zh-CN",
    icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
  };
}
