// src/app/layout.tsx v2.3.22
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { OG_IMAGE, PAGES, REPO_URL, SITE_NAME, SITE_URL } from "@/lib/seo/site";
import GoogleAnalytics from '@/components/google-analytics';

const home = PAGES[0];

// 站点级元信息：页面级 metadata 只覆盖自己需要的字段，其余继承这里。
// canonical / OG / Twitter 全部基于 metadataBase 生成绝对地址，避免相对 URL 被引擎忽略。
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: home.title, template: `%s · ${SITE_NAME}` },
  description: home.description,
  keywords: home.keywords,
  applicationName: SITE_NAME,
  authors: [{ name: "sutchan", url: REPO_URL }],
  creator: "sutchan",
  category: "developer tools",
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "zh_CN",
    alternateLocale: ["zh_TW", "en_US"],
    url: "/",
    title: home.title,
    description: home.description,
    images: [
      {
        url: OG_IMAGE.path,
        width: OG_IMAGE.width,
        height: OG_IMAGE.height,
        alt: OG_IMAGE.alt,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: home.title,
    description: home.description,
    images: [{ url: OG_IMAGE.path, alt: OG_IMAGE.alt }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh" id="root-html">
      <body id="root-body" className="font-sans antialiased">
        <GoogleAnalytics />
        {/* 键盘用户第一个焦点即可跳过导航；视觉上仅在聚焦时出现。 */}
        <a
          id="skip-to-content"
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-[8px] focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:text-foreground focus:ring-1 focus:ring-primary"
        >
          跳到主要内容 / Skip to content
        </a>
        <div id="app-shell" className="min-h-screen bg-background text-foreground">
          {children}
        </div>
      </body>
    </html>
  );
}
