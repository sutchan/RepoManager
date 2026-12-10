// src/components/landing/stack.tsx v2.3.22
import { Layers, Package, ScanLine, Terminal } from "@/components/icons";
import type { Dict } from "@/lib/i18n";
import { stack } from "@/lib/data";

const ICONS: Record<string, typeof Package> = {
  "stack-go": Package,
  "stack-fyne": Layers,
  "stack-build-tags": Terminal,
  "stack-ci": ScanLine,
};

export function Stack({ t }: { t: Dict }) {
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16"
    >
      <div className="max-w-2xl">
        <p id="stack-eyebrow" className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">{t.stackEyebrow}</p>
        <h2 id="stack-title" className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{t.stackTitle}</h2>
        <p id="stack-lead" className="mt-3 text-sm leading-6 text-muted-foreground">{t.stackLead}</p>
      </div>

      <div id="stack-grid" className="mt-8 grid gap-px overflow-hidden rounded-[12px] border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {stack.map((item) => {
          const Icon = ICONS[item.id] ?? Package;
          return (
            <div key={item.id} id={item.id} className="bg-card p-5">
              <div className="flex items-center justify-between">
                <Icon className="h-4 w-4 text-primary" />
                <span className="font-mono text-[10.5px] tracking-wider text-muted-foreground uppercase">
                  {item.label}
                </span>
              </div>
              <h3 id={`${item.id}-title`} className="mt-4 text-sm font-semibold text-foreground">{t[item.title]}</h3>
              <p id={`${item.id}-desc`} className="mt-1.5 text-[12.5px] leading-5 text-muted-foreground">{t[item.desc]}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
