// src/components/landing/header.tsx v2.3.22
// 顶部导航：首页为区块锚点，二级页自动改为「首页 + 首页锚点」；语言切换仅在传入回调时出现。
"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { FolderTree, Github } from "@/components/icons";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Dict, Lang } from "@/lib/i18n";
import { links } from "@/lib/data";

const NAV: { href: string; key: "navFeatures" | "navSafety" | "navStart" | "navStack" | "navFaq" }[] = [
  { href: "#features", key: "navFeatures" },
  { href: "#safety", key: "navSafety" },
  { href: "#start", key: "navStart" },
  { href: "#stack", key: "navStack" },
  { href: "#faq", key: "navFaq" },
];

const LANGS: { id: Lang; short: string; full: string; tag: string }[] = [
  { id: "zh", short: "简中", full: "简体中文", tag: "zh-Hans" },
  { id: "zh-Hant", short: "繁中", full: "繁體中文", tag: "zh-Hant" },
  { id: "en", short: "EN", full: "English", tag: "en" },
];

interface SiteHeaderProps {
  t: Dict;
  /** 首页传入当前语言；二级页不传则隐藏语言切换（该页为静态中文内容）。 */
  lang?: Lang;
  onLangChange?: (lang: Lang) => void;
}

export function SiteHeader({ t, lang, onLangChange }: SiteHeaderProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const base = isHome ? "" : "/";
  const showSwitcher = lang !== undefined && typeof onLangChange === "function";

  return (
    <header
      id="site-header"
      className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70"
    >
      <div id="header-inner" className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
        <a id="brand-link" href={isHome ? "#top" : "/"} className="flex shrink-0 items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-[8px] bg-primary/15 text-primary ring-1 ring-primary/30">
            <FolderTree className="h-4 w-4" />
          </span>
          <span className="text-[15px] font-bold tracking-tight text-foreground">Repo Manager</span>
          <span className="hidden rounded-full border border-border bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground sm:inline">
            MIT
          </span>
        </a>

        <nav
          id="site-nav"
          aria-label="主导航 / Primary"
          className="ml-auto hidden items-center gap-1 md:flex"
        >
          {NAV.map((item) => (
            <a
              key={item.href}
              id={`nav-link-${item.key.replace("nav", "").toLowerCase()}`}
              href={`${base}${item.href}`}
              className="rounded-[8px] px-3 py-2 text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {t[item.key]}
            </a>
          ))}
          <Link
            id="nav-link-about"
            href="/about"
            aria-current={pathname === "/about" ? "page" : undefined}
            className={cn(
              "rounded-[8px] px-3 py-2 text-[13px] transition-colors hover:bg-muted hover:text-foreground",
              pathname === "/about" ? "text-foreground" : "text-muted-foreground",
            )}
          >
            关于
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-2">
          {showSwitcher ? (
            <div
              id="lang-switcher"
              role="group"
              aria-label={t.language}
              className="flex items-center rounded-full border border-border bg-card/60 p-0.5"
            >
              {LANGS.map((item) => (
                <button
                  key={item.id}
                  id={`lang-btn-${item.id.toLowerCase()}`}
                  type="button"
                  lang={item.tag}
                  aria-label={item.full}
                  aria-pressed={lang === item.id}
                  onClick={() => onLangChange?.(item.id)}
                  className={cn(
                    "rounded-full px-2.5 py-1 text-[12px] font-medium transition-colors",
                    lang === item.id
                      ? "bg-primary/15 text-primary"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.short}
                </button>
              ))}
            </div>
          ) : null}
          <a
            id="header-github"
            href={links.repo}
            target="_blank"
            rel="noreferrer"
            aria-label={t.ctaGithub}
            className={buttonClass({ variant: "outline", size: "sm", className: "hidden sm:inline-flex" })}
          >
            <Github className="h-4 w-4" />
            <span className="hidden lg:inline">GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}
