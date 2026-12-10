// src/components/landing/faq.tsx v2.3.22
import { ChevronDown } from "@/components/icons";
import type { Dict } from "@/lib/i18n";
import { faq } from "@/lib/data";

export function Faq({ t }: { t: Dict }) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16"
    >
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.4fr] lg:gap-12">
        <div className="max-w-md">
          <p id="faq-eyebrow" className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">{t.faqEyebrow}</p>
          <h2 id="faq-title" className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{t.faqTitle}</h2>
        </div>

        <div id="faq-list" className="flex flex-col gap-2.5">
          {faq.map((item) => (
            <details
              key={item.id}
              id={item.id}
              className="group rounded-[12px] border border-border bg-card/60 px-5 py-4 transition-colors open:border-primary/30 open:bg-card"
            >
              <summary
                id={`${item.id}-summary`}
                className="flex cursor-pointer list-none items-center justify-between gap-4 text-[13.5px] font-semibold text-foreground [&::-webkit-details-marker]:hidden"
              >
                {t[item.question]}
                <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p id={`${item.id}-answer`} className="mt-2.5 text-[13px] leading-6 text-muted-foreground">{t[item.answer]}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
