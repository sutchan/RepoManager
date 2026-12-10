// src/components/landing/safety.tsx v2.3.22
import { AlertCircle, CheckCircle2 } from "@/components/icons";
import type { Dict } from "@/lib/i18n";

const RULES: ("s1" | "s2" | "s3" | "s4")[] = ["s1", "s2", "s3", "s4"];

export function Safety({ t }: { t: Dict }) {
  return (
    <section
      id="safety"
      aria-labelledby="safety-title"
      className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16"
    >
      <div className="max-w-2xl">
        <p id="safety-eyebrow" className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">{t.safetyEyebrow}</p>
        <h2 id="safety-title" className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{t.safetyTitle}</h2>
        <p id="safety-lead" className="mt-3 text-sm leading-6 text-muted-foreground">{t.safetyLead}</p>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <ul id="safety-rules" className="grid gap-3 sm:grid-cols-2">
          {RULES.map((key, index) => (
            <li
              key={key}
              id={`safety-rule-${index + 1}`}
              className="flex items-start gap-2.5 rounded-[12px] border border-border bg-card/60 p-4"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
              <span className="text-[13px] leading-6 text-muted-foreground">{t[key]}</span>
            </li>
          ))}
        </ul>

        <div id="safety-callout" className="flex flex-col rounded-[12px] border border-warning/30 bg-warning/5 p-5">
          <div className="flex items-center gap-2 text-warning">
            <AlertCircle className="h-4 w-4" />
            <h3 id="safety-card-title" className="text-sm font-semibold">{t.safetyCardTitle}</h3>
          </div>
          <p id="safety-card-desc" className="mt-2 text-[13px] leading-6 text-muted-foreground">{t.safetyCardDesc}</p>
          <code id="safety-dryrun-cmd" className="mt-5 block overflow-x-auto rounded-[8px] border border-border bg-background/60 px-3 py-2 font-mono text-[12px] text-foreground">
            <span className="mr-1.5 select-none text-primary">$</span>
            repo-manager -dry-run 1 ~/Github
          </code>
        </div>
      </div>
    </section>
  );
}
