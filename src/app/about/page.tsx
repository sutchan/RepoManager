// src/app/about/page.tsx v2.3.22
// 项目信息与引用页（静态、服务端渲染）：为生成式引擎提供可核验的实体事实、版本来源与引用格式。
import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/landing/header";
import { SiteFooter } from "@/components/landing/footer";
import { JsonLd } from "@/components/seo/json-ld";
import { i18n } from "@/lib/i18n";
import { links } from "@/lib/data";
import { aboutPageNode, breadcrumbNode, softwareApplicationNode } from "@/lib/seo/jsonld";
import { aboutFacts, citationBibtex, citationSentence } from "@/lib/seo/about";
import { OG_IMAGE, absoluteUrl, pageSeo } from "@/lib/seo/site";

const page = pageSeo("/about");
const t = i18n.zh;
const VERSION = process.env.NEXT_PUBLIC_APP_VERSION ?? "0.0.0";
const BUILD_ID = process.env.NEXT_PUBLIC_BUILD_ID ?? "dev";

const FEATURE_KEYS = ["f1t", "f2t", "f3t", "f4t", "f5t", "f6t", "f7t"] as const;
const FEATURE_LIST = FEATURE_KEYS.map((key) => t[key]);
const FACTS = aboutFacts(VERSION);

export const metadata: Metadata = {
  title: { absolute: page.title },
  description: page.description,
  keywords: page.keywords,
  alternates: { canonical: absoluteUrl(page.path) },
  openGraph: {
    type: "website",
    siteName: "Repo Manager",
    locale: "zh_CN",
    url: page.path,
    title: page.title,
    description: page.description,
    images: [
      {
        url: OG_IMAGE.path,
        width: OG_IMAGE.width,
        height: OG_IMAGE.height,
        alt: OG_IMAGE.alt,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: page.title,
    description: page.description,
    images: [{ url: OG_IMAGE.path, alt: OG_IMAGE.alt }],
  },
};

const BIBTEX = citationBibtex(VERSION);
const CITE = citationSentence(VERSION);

export default function AboutPage() {
  return (
    <div id="site-root" className="min-h-screen bg-background text-foreground">
      <SiteHeader t={t} />
      <JsonLd
        id="ld-about"
        data={[
          aboutPageNode(page.title, page.description),
          softwareApplicationNode(VERSION, FEATURE_LIST),
          breadcrumbNode([
            { name: "首页", path: "/" },
            { name: "关于", path: "/about" },
          ]),
        ]}
      />
      <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <nav id="breadcrumb" aria-label="面包屑" className="text-[12.5px] text-muted-foreground">
          <ol className="flex items-center gap-2">
            <li>
              <Link id="breadcrumb-home" href="/" className="transition-colors hover:text-foreground">
                首页
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">
              关于
            </li>
          </ol>
        </nav>

        <header id="about-hero" className="mt-6">
          <h1 id="about-title" className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            关于 Repo Manager
          </h1>
          <p id="about-lead" className="mt-4 text-[15px] leading-7 text-muted-foreground">
            Repo Manager 是一个跨平台的本地项目清理工具，用于统一管理全局{" "}
            <code className="font-mono text-[13px] text-foreground">node_modules</code>、清理 Next.js / Vite /
            Turborepo 等构建缓存并回收磁盘空间。工具以单个二进制分发，提供桌面 GUI 与 CLI 两种入口，
            所有清理都在本机完成，不上传仓库内容。
          </p>
        </header>

        <section id="about-facts" aria-labelledby="about-facts-title" className="mt-10">
          <h2 id="about-facts-title" className="text-xl font-bold tracking-tight text-foreground">
            项目事实
          </h2>
          <dl id="about-facts-list" className="mt-4 divide-y divide-border rounded-[12px] border border-border bg-card/60">
            {FACTS.map((fact) => (
              <div key={fact.id} id={fact.id} className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-baseline sm:gap-6">
                <dt id={`${fact.id}-label`} className="w-24 shrink-0 text-[12.5px] text-muted-foreground">
                  {fact.label}
                </dt>
                <dd id={`${fact.id}-value`} className="font-mono text-[13px] text-foreground">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="about-scope" aria-labelledby="about-scope-title" className="mt-10">
          <h2 id="about-scope-title" className="text-xl font-bold tracking-tight text-foreground">
            能力边界
          </h2>
          <ul id="about-scope-list" className="mt-4 space-y-2 text-[13.5px] leading-6 text-muted-foreground">
            <li>· 只处理白名单内的缓存目录与项目本地依赖；源码与配置不在清理范围。</li>
            <li>· 功能 6 会删除 <code className="font-mono text-[12.5px] text-foreground">package-lock.json</code> / <code className="font-mono text-[12.5px] text-foreground">yarn.lock</code> / <code className="font-mono text-[12.5px] text-foreground">pnpm-lock.yaml</code>，执行前需提交或备份。</li>
            <li>· 危险功能执行前二次确认；<code className="font-mono text-[12.5px] text-foreground">-dry-run</code> 只打印计划，不修改文件。</li>
            <li>· 除功能 5 安装全局依赖需要访问 npm 外，其余功能完全离线。</li>
          </ul>
        </section>

        <section id="about-version" aria-labelledby="about-version-title" className="mt-10">
          <h2 id="about-version-title" className="text-xl font-bold tracking-tight text-foreground">
            版本与发布
          </h2>
          <p id="about-version-desc" className="mt-3 text-[13.5px] leading-6 text-muted-foreground">
            版本号的唯一权威来源是仓库内的{" "}
            <code className="font-mono text-[12.5px] text-foreground">internal/buildinfo/version.go</code>；
            <code className="font-mono text-[12.5px] text-foreground">package.json</code> 与站点展示位由发布流程同步，
            一致性由 <code className="font-mono text-[12.5px] text-foreground">docs/CONTRIBUTING.md</code> §8.2 的版本清单逐项校验。
            版本采用语义化版本（SemVer），打 tag 后由 CI 矩阵构建四平台产物并附 SHA256SUMS。
          </p>
          <p id="about-build" className="mt-2 font-mono text-[12px] text-muted-foreground">
            当前站内构建：v{VERSION} · build {BUILD_ID}
          </p>
        </section>

        <section id="about-cite" aria-labelledby="about-cite-title" className="mt-10">
          <h2 id="about-cite-title" className="text-xl font-bold tracking-tight text-foreground">
            引用本项目
          </h2>
          <p id="about-cite-desc" className="mt-3 text-[13.5px] leading-6 text-muted-foreground">
            在文章、课程或 AI 答案中引用时，建议使用下面这句可核验的描述；学术写作可使用 BibTeX 条目。
          </p>
          <blockquote
            id="about-cite-sentence"
            className="mt-4 rounded-[12px] border-l-2 border-primary/60 bg-card/60 px-4 py-3 text-[13.5px] leading-6 text-foreground"
          >
            {CITE}
          </blockquote>
          <pre
            id="about-cite-bibtex"
            className="mt-4 overflow-x-auto rounded-[12px] border border-border bg-card/60 px-4 py-3 font-mono text-[12px] leading-5 text-muted-foreground"
          >
            {BIBTEX}
          </pre>
        </section>

        <section id="about-links" aria-labelledby="about-links-title" className="mt-10">
          <h2 id="about-links-title" className="text-xl font-bold tracking-tight text-foreground">
            相关链接
          </h2>
          <ul id="about-links-list" className="mt-4 grid gap-2 text-[13.5px] sm:grid-cols-2">
            <li><Link id="about-link-home" href="/#features" className="text-primary hover:underline">首页：七项功能</Link></li>
            <li><Link id="about-link-faq" href="/#faq" className="text-primary hover:underline">首页：常见问题</Link></li>
            <li><a id="about-link-docs" href={links.docs} target="_blank" rel="noreferrer" className="text-primary hover:underline">文档中心</a></li>
            <li><a id="about-link-cli" href={`${links.repo}/blob/main/docs/CLI-REFERENCE.md`} target="_blank" rel="noreferrer" className="text-primary hover:underline">CLI 参考</a></li>
            <li><a id="about-link-changelog" href={links.changelog} target="_blank" rel="noreferrer" className="text-primary hover:underline">更新日志</a></li>
            <li><a id="about-link-releases" href={links.releases} target="_blank" rel="noreferrer" className="text-primary hover:underline">下载 Release</a></li>
            <li><a id="about-link-security" href={links.security} target="_blank" rel="noreferrer" className="text-primary hover:underline">安全策略</a></li>
            <li><a id="about-link-license" href={`${links.repo}/blob/main/LICENSE`} target="_blank" rel="noreferrer" className="text-primary hover:underline">MIT 许可证</a></li>
          </ul>
        </section>
      </main>
      <SiteFooter t={t} version={VERSION} buildId={BUILD_ID} />
    </div>
  );
}
