// src/app/page.tsx v2.3.22
// 首页（服务端组件）：只负责 metadata、结构化数据与首屏编排；交互逻辑在 HomeView。
import type { Metadata } from "next";
import { HomeView } from "@/components/landing/home-view";
import { JsonLd } from "@/components/seo/json-ld";
import { i18n } from "@/lib/i18n";
import { faqPageNode, softwareApplicationNode, websiteNode } from "@/lib/seo/jsonld";
import { OG_IMAGE, absoluteUrl, pageSeo } from "@/lib/seo/site";

const page = pageSeo("/");
const t = i18n.zh;
const VERSION = process.env.NEXT_PUBLIC_APP_VERSION ?? "0.0.0";

const FEATURE_KEYS = ["f1t", "f2t", "f3t", "f4t", "f5t", "f6t", "f7t"] as const;
const FAQ_KEYS = [
  ["q1", "a1"],
  ["q2", "a2"],
  ["q3", "a3"],
  ["q4", "a4"],
] as const;

export const metadata: Metadata = {
  title: { absolute: page.title },
  description: page.description,
  keywords: page.keywords,
  alternates: { canonical: absoluteUrl(page.path) },
  openGraph: {
    type: "website",
    siteName: "Repo Manager",
    locale: "zh_CN",
    alternateLocale: ["zh_TW", "en_US"],
    url: page.path,
    title: page.title,
    description: page.description,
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
    title: page.title,
    description: page.description,
    images: [{ url: OG_IMAGE.path, alt: OG_IMAGE.alt }],
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd id="ld-website" data={websiteNode()} />
      <JsonLd
        id="ld-software"
        data={softwareApplicationNode(
          VERSION,
          FEATURE_KEYS.map((key) => t[key]),
        )}
      />
      <JsonLd
        id="ld-faq"
        data={faqPageNode(
          FAQ_KEYS.map(([question, answer]) => ({ question: t[question], answer: t[answer] })),
        )}
      />
      <HomeView />
    </>
  );
}
