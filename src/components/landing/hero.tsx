// src/components/landing/hero.tsx v2.3.22
import { ArrowRight, BookOpen, Download } from "@/components/icons";
import { buttonClass } from "@/components/ui/button";
import type { Dict } from "@/lib/i18n";
import { links, terminalLines } from "@/lib/data";

const FACTS: ("fact1" | "fact2" | "fact3" | "fact4")[] = ["fact1", "fact2", "fact3", "fact4"];

export function Hero({ t }: { t: Dict }) {
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative overflow-hidden border-b border-border/60">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 left-1/2 h-96 w-[52rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
      />
      <div className="relative mx-auto w-full max-w-6xl px-4 pt-14 pb-12 sm:px-6 sm:pt-20 sm:pb-16">
        <p id="hero-badge" className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          {t.badge}
        </p>

        <h1
          id="hero-title"
          className="mt-5 max-w-3xl text-[2rem] leading-[1.15] font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]"
        >
          {t.heroTitle}
        </h1>
        <p id="hero-desc" className="mt-5 max-w-2xl text-[15px] leading-7 text-muted-foreground sm:text-base">
          {t.heroDesc}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            id="hero-cta-download"
            href={links.releases}
            target="_blank"
            rel="noreferrer"
            className={buttonClass({ variant: "primary", size: "lg" })}
          >
            <Download className="h-4 w-4" />
            {t.ctaDownload}
            <ArrowRight className="h-4 w-4 opacity-70" />
          </a>
          <a
            id="hero-cta-docs"
            href={links.docs}
            target="_blank"
            rel="noreferrer"
            className={buttonClass({ variant: "outline", size: "lg" })}
          >
            <BookOpen className="h-4 w-4" />
            {t.ctaDocs}
          </a>
        </div>

        <ul id="hero-facts" className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
          {FACTS.map((key, index) => (
            <li
              key={key}
              id={`hero-fact-${index + 1}`}
              className="border-l-2 border-primary/40 pl-3 text-[13px] leading-5 text-muted-foreground"
            >
              {t[key]}
            </li>
          ))}
        </ul>

        <div
          id="hero-terminal"
          className="mt-10 max-w-3xl overflow-hidden rounded-[12px] border border-border bg-card/70 shadow-[0_1px_0_rgba(255,255,255,0.03)_inset]"
        >
          <div className="flex items-center gap-1.5 border-b border-border/70 px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
            <span className="ml-2 font-mono text-[11px] text-muted-foreground">{t.termTitle}</span>
          </div>
          <div className="flex flex-col gap-2 overflow-x-auto px-4 py-4 sm:px-5">
            {terminalLines.map((line, index) => (
              <div key={line.cmd} id={`hero-term-line-${index + 1}`} className="flex flex-col gap-x-3 sm:flex-row sm:items-baseline">
                <code className="whitespace-pre font-mono text-[12.5px] text-foreground">
                  <span className="mr-1.5 select-none text-primary">$</span>
                  {line.cmd}
                </code>
                <span className="pl-4 font-mono text-[11.5px] text-muted-foreground sm:pl-0">
                  # {t[line.note]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
