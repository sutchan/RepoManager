// src/components/landing/start.tsx v2.3.22
import { FolderTree, Terminal } from "@/components/icons";
import { buttonClass } from "@/components/ui/button";
import type { Dict } from "@/lib/i18n";
import { links, steps } from "@/lib/data";

export function Start({ t }: { t: Dict }) {
  return (
    <section
      id="start"
      aria-labelledby="start-title"
      className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16"
    >
      <div className="max-w-2xl">
        <p id="start-eyebrow" className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">{t.startEyebrow}</p>
        <h2 id="start-title" className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{t.startTitle}</h2>
        <p id="start-lead" className="mt-3 text-sm leading-6 text-muted-foreground">{t.startLead}</p>
      </div>

      <ol id="start-steps" className="mt-9 grid gap-6 sm:grid-cols-3 sm:gap-5">
        {steps.map((step) => (
          <li key={step.id} id={step.id} className="relative border-t border-border pt-6">
            <span className="absolute -top-3 left-0 grid h-6 w-6 place-items-center rounded-full border border-primary/30 bg-background font-mono text-[11px] text-primary">
              {step.no}
            </span>
            <h3 id={`${step.id}-title`} className="text-[15px] font-semibold text-foreground">{t[step.title]}</h3>
            <p id={`${step.id}-desc`} className="mt-2 text-[13px] leading-6 text-muted-foreground">{t[step.desc]}</p>
          </li>
        ))}
      </ol>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div id="gui-card" className="rounded-[12px] border border-border bg-card/60 p-5">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-[8px] bg-primary/15 text-primary">
              <FolderTree className="h-4 w-4" />
            </span>
            <h3 id="gui-card-title" className="text-sm font-semibold text-foreground">{t.guiTitle}</h3>
          </div>
          <p id="gui-card-desc" className="mt-3 text-[13px] leading-6 text-muted-foreground">{t.guiDesc}</p>
          <a
            id="start-gui-download"
            href={links.releases}
            target="_blank"
            rel="noreferrer"
            className={buttonClass({ variant: "secondary", size: "sm", className: "mt-4" })}
          >
            {t.ctaDownload}
          </a>
        </div>

        <div id="cli-card" className="rounded-[12px] border border-border bg-card/60 p-5">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-[8px] bg-primary/15 text-primary">
              <Terminal className="h-4 w-4" />
            </span>
            <h3 id="cli-card-title" className="text-sm font-semibold text-foreground">{t.cliTitle}</h3>
          </div>
          <p id="cli-card-desc" className="mt-3 text-[13px] leading-6 text-muted-foreground">{t.cliDesc}</p>
          <code id="start-cli-cmd" className="mt-4 block overflow-x-auto rounded-[8px] border border-border bg-background/60 px-3 py-2 font-mono text-[12px] text-foreground">
            <span className="mr-1.5 select-none text-primary">$</span>
            repo-manager -dry-run 1 ~/Github
          </code>
        </div>
      </div>
    </section>
  );
}
