// src/components/landing/footer.tsx v2.3.22
import { Github } from "@/components/icons";
import Link from "next/link";
import type { Dict } from "@/lib/i18n";
import { links } from "@/lib/data";

export function SiteFooter({ t, version, buildId }: { t: Dict; version: string; buildId: string }) {
  return (
    <footer id="app-footer" className="border-t border-border bg-card/30">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div>
          <p id="footer-brand" className="flex items-center gap-2 text-sm font-semibold text-foreground">{t.appTitle}</p>
          <p id="footer-version" className="mt-2 font-mono text-[11.5px] text-muted-foreground">
            v{version} · build {buildId}
          </p>
          <p id="footer-note" className="mt-1 text-[12px] text-muted-foreground">{t.footerNote}</p>
        </div>

        <nav id="footer-nav" aria-label={t.linkDocs} className="flex flex-wrap items-start gap-x-6 gap-y-2 text-[12.5px]">
          <Link id="footer-link-about" href="/about" className="text-muted-foreground transition-colors hover:text-foreground">
            关于 / About
          </Link>
          <a id="footer-link-docs" href={links.docs} target="_blank" rel="noreferrer" className="text-muted-foreground transition-colors hover:text-foreground">
            {t.linkDocs}
          </a>
          <a id="footer-link-changelog" href={links.changelog} target="_blank" rel="noreferrer" className="text-muted-foreground transition-colors hover:text-foreground">
            {t.linkChangelog}
          </a>
          <a id="footer-link-releases" href={links.releases} target="_blank" rel="noreferrer" className="text-muted-foreground transition-colors hover:text-foreground">
            {t.linkReleases}
          </a>
          <a id="footer-link-security" href={links.security} target="_blank" rel="noreferrer" className="text-muted-foreground transition-colors hover:text-foreground">
            {t.linkSecurity}
          </a>
          <a
            id="footer-link-github"
            href={links.repo}
            target="_blank"
            rel="noreferrer"
            aria-label={t.ctaGithub}
            className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
