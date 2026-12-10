// src/components/landing/home-view.tsx v2.3.22
// 产品展示页编排（三语实时切换）：内容全部来自仓库事实，不展示虚构扫描结果。
// 由 src/app/page.tsx（服务端组件）包裹，以便页面导出 metadata 与 JSON-LD。
"use client";

import { useEffect, useState } from "react";
import { HTML_LANG, SUPPORTED_LANGS, i18n, type Lang } from "@/lib/i18n";
import { SiteHeader } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { Features } from "@/components/landing/features";
import { Safety } from "@/components/landing/safety";
import { Start } from "@/components/landing/start";
import { Stack } from "@/components/landing/stack";
import { Faq } from "@/components/landing/faq";
import { SiteFooter } from "@/components/landing/footer";

const APP_VERSION = process.env.NEXT_PUBLIC_APP_VERSION ?? "0.0.0";
const BUILD_ID = process.env.NEXT_PUBLIC_BUILD_ID ?? "dev";
const STORAGE_KEY = "repo-manager-lang";

function isLang(value: string | null): value is Lang {
  return value !== null && (SUPPORTED_LANGS as string[]).includes(value);
}

function readStoredLang(): Lang | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isLang(stored) ? stored : null;
  } catch {
    return null;
  }
}

export function HomeView() {
  const [lang, setLang] = useState<Lang>("zh");

  // 首次挂载恢复上次选择：推迟到下一帧，避免同步 setState 触发级联渲染。
  useEffect(() => {
    const stored = readStoredLang();
    if (!stored) return;
    const frame = window.requestAnimationFrame(() => setLang(stored));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
  }, [lang]);

  const changeLang = (next: Lang) => {
    setLang(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* 忽略写入失败，页面仍可切换 */
    }
  };

  const t = i18n[lang];

  return (
    <div id="site-root" className="min-h-screen bg-background text-foreground">
      <span id="top" aria-hidden="true" />
      <SiteHeader t={t} lang={lang} onLangChange={changeLang} />
      <main id="main-content" tabIndex={-1}>
        <Hero t={t} />
        <Features t={t} />
        <div className="border-y border-border/50 bg-card/20">
          <Safety t={t} />
        </div>
        <Start t={t} />
        <Stack t={t} />
        <Faq t={t} />
      </main>
      <SiteFooter t={t} version={APP_VERSION} buildId={BUILD_ID} />
    </div>
  );
}
