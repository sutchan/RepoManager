// src/components/landing/features.tsx v2.3.22
import { ArrowRight, BookOpen } from "@/components/icons";
import { buttonClass } from "@/components/ui/button";
import type { Dict } from "@/lib/i18n";
import { features, links } from "@/lib/data";

export function Features({ t }: { t: Dict }) {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16"
    >
      <div className="max-w-2xl">
        <p id="features-eyebrow" className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">{t.featuresEyebrow}</p>
        <h2 id="features-title" className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{t.featuresTitle}</h2>
        <p id="features-lead" className="mt-3 text-sm leading-6 text-muted-foreground">{t.featuresLead}</p>
      </div>

      <div id="features-grid" className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((item) => (
          <article
            key={item.id}
            id={item.id}
            className="group rounded-[12px] border border-border bg-card/60 p-5 transition-colors hover:border-primary/40 hover:bg-card"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 id={`${item.id}-title`} className="text-[15px] font-semibold text-foreground">{t[item.title]}</h3>
              <span className="font-mono text-[11px] text-muted-foreground transition-colors group-hover:text-primary">
                {item.no}
              </span>
            </div>
            <p id={`${item.id}-desc`} className="mt-2 text-[13px] leading-6 text-muted-foreground">{t[item.desc]}</p>
          </article>
        ))}

        <div
          id="feature-more"
          className="flex flex-col justify-center rounded-[12px] border border-dashed border-primary/30 bg-primary/5 p-5 sm:col-span-2 lg:col-span-2"
        >
          <div className="flex items-center gap-2 text-primary">
            <BookOpen className="h-4 w-4" />
            <h3 className="text-[15px] font-semibold">{t.moreTitle}</h3>
          </div>
          <p className="mt-2 max-w-xl text-[13px] leading-6 text-muted-foreground">{t.moreDesc}</p>
          <a
            id="feature-more-link"
            href={links.docs}
            target="_blank"
            rel="noreferrer"
            className={buttonClass({ variant: "ghost", size: "sm", className: "mt-3 self-start px-0 text-primary" })}
          >
            {t.ctaDocs}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
