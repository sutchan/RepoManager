// next.config.ts v2.0.2
import type { NextConfig } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// 参考界面版本号来源：package.json 的 version（产品唯一权威源为 internal/buildinfo/version.go 的 Version）
function readAppVersion(): string {
  try {
    const raw = readFileSync(join(process.cwd(), "package.json"), "utf8");
    const pkg = JSON.parse(raw) as { version?: string };
    return pkg.version ?? "0.0.0";
  } catch {
    return "0.0.0";
  }
}

// build 编号 yymmddhhmm（10 位：2 位年 + 月日时分），dev / build 均自动注入
function makeBuildId(): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  const d = new Date();
  return [
    String(d.getFullYear()).slice(-2),
    pad(d.getMonth() + 1),
    pad(d.getDate()),
    pad(d.getHours()),
    pad(d.getMinutes()),
  ].join("");
}

const nextConfig: NextConfig = {
  // 关闭 X-Powered-By：减少指纹暴露，也少一个响应头字节。
  poweredByHeader: false,
  compress: true,
  env: {
    NEXT_PUBLIC_APP_VERSION: readAppVersion(),
    NEXT_PUBLIC_BUILD_ID: makeBuildId(),
  },
  // 安全与缓存响应头：静态展示页无用户输入，仍保持最小暴露面。
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        // OG 图按构建产物指纹固定：一年强缓存，避免社交平台重复抓取。
        source: "/og/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
