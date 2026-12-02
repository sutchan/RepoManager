// src/components/landing/header.tsx v2.3.22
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

const LANGS: { id: Lang; short: string; full: string }[] = [
  { id: "zh", short: "简中", full: "简体中文" },
  { id: "zh-Hant", short: "繁中", full: "繁體中文" },
  { id: "en", short: "EN", full: "English" },
];

interface SiteHeaderProps {
  t: Dict;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
}

export function SiteHeader({ t, lang, onLangChange }: SiteHeaderProps) {
  return (
    <header
      id="site-header"
      className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70"
    >
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
        <a id="brand-link" href="#top" className="flex shrink-0 items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-[8px] bg-primary/15 text-primary ring-1 ring-primary/30">
            <FolderTree className="h-4 w-4" />
          </span>
          <span className="text-[15px] font-bold tracking-tight text-foreground">Repo Manager</span>
          <span className="hidden rounded-full border border-border bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground sm:inline">
            MIT
          </span>
        </a>

        <nav id="site-nav" aria-label={t.navFeatures} className="ml-auto hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              id={`nav-link-${item.key.replace("nav", "").toLowerCase()}`}
              href={item.href}
              className="rounded-[8px] px-3 py-2 text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {t[item.key]}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-2">
          <div
            role="group"
            aria-label={t.language}
            className="flex items-center rounded-full border border-border bg-card/60 p-0.5"
          >
            {LANGS.map((item) => (
              <button
                key={item.id}
                id={`lang-btn-${item.id.toLowerCase()}`}
                type="button"
                aria-label={item.full}
                aria-pressed={lang === item.id}
                onClick={() => onLangChange(item.id)}
                className={cn(
                  "rounded-full px-2.5 py-1 text-[12px] font-medium transition-colors",
                  lang === item.id
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.short}
              </button>
            ))}
          </div>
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
