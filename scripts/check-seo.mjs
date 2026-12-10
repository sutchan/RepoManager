// scripts/check-seo.mjs v2.3.22
// 站点 SEO / GEO 门禁：对 next build 产物做静态断言，避免「改了文案忘了元信息」。
// 前置：先跑 npm run build；本脚本读取 .next/server/app 下的预渲染 HTML 与元数据路由产物。
// 退出码：0 = 全部通过；1 = 有页面缺失、元信息缺失/重复或结构化数据不可解析。
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const APP = join(ROOT, ".next", "server", "app");

const PAGES = [
  { name: "首页", file: "index.html", path: "/", requiredTypes: ["WebSite", "SoftwareApplication", "FAQPage"] },
  { name: "关于页", file: "about.html", path: "/about", requiredTypes: ["AboutPage", "SoftwareApplication", "BreadcrumbList"] },
];

const errors = [];
const fail = (message) => errors.push(message);

function read(relPath, label) {
  const full = join(APP, relPath);
  if (!existsSync(full)) {
    fail(`${label} 缺失：.next/server/app/${relPath}（先执行 npm run build）`);
    return "";
  }
  return readFileSync(full, "utf8");
}

const decode = (value) =>
  value
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .trim();

function meta(html, attr, name) {
  const re = new RegExp(`<meta[^>]*${attr}="${name}"[^>]*content="([^"]*)"`, "i");
  const direct = html.match(re);
  if (direct) return decode(direct[1]);
  // 属性顺序不固定时回退到「整段标签包含 name/content」的写法
  const tag = new RegExp(`<meta[^>]*${attr}="${name}"[^>]*>`, "i").exec(html);
  if (!tag) return "";
  const content = /content="([^"]*)"/i.exec(tag[0]);
  return content ? decode(content[1]) : "";
}

const titles = new Map();
const descriptions = new Map();

for (const page of PAGES) {
  const html = read(page.file, `${page.name} HTML`);
  if (!html) continue;

  const title = decode((html.match(/<title>([\s\S]*?)<\/title>/i) ?? [])[1] ?? "");
  if (!title) fail(`${page.name}: 缺少 <title>`);
  else if (title.length < 10 || title.length > 60) fail(`${page.name}: title 长度 ${title.length}，应在 10–60`);
  if (titles.has(title)) fail(`${page.name}: title 与「${titles.get(title)}」重复`);
  titles.set(title, page.name);

  const description = meta(html, "name", "description");
  if (!description) fail(`${page.name}: 缺少 meta description`);
  else if (description.length < 50 || description.length > 120) {
    fail(`${page.name}: description 长度 ${description.length}，应在 50–120`);
  }
  if (descriptions.has(description)) fail(`${page.name}: description 与「${descriptions.get(description)}」重复`);
  descriptions.set(description, page.name);

  const h1Count = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1Count !== 1) fail(`${page.name}: <h1> 数量为 ${h1Count}，应恰好 1 个`);
  const h2Count = (html.match(/<h2[\s>]/g) ?? []).length;
  if (h2Count < 2) fail(`${page.name}: <h2> 数量为 ${h2Count}，内容页至少 2 个`);

  const canonical = (html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/i) ?? [])[1] ?? "";
  const expectedCanonical = page.path === "/" ? "https://repo.appti.cn" : `https://repo.appti.cn${page.path}`;
  if (canonical !== expectedCanonical) {
    fail(`${page.name}: canonical 为「${canonical}」，应为「${expectedCanonical}」`);
  }

  const ogTitle = meta(html, "property", "og:title");
  const ogImage = meta(html, "property", "og:image");
  const ogDesc = meta(html, "property", "og:description");
  if (!ogTitle || !ogDesc) fail(`${page.name}: 缺少 og:title 或 og:description`);
  if (!/^https:\/\//.test(ogImage)) fail(`${page.name}: og:image 必须是绝对地址，当前「${ogImage}」`);
  if (meta(html, "property", "og:image:width") !== "1280" || meta(html, "property", "og:image:height") !== "640") {
    fail(`${page.name}: og:image 尺寸未声明为 1280×640`);
  }
  if (meta(html, "name", "twitter:card") !== "summary_large_image") {
    fail(`${page.name}: twitter:card 必须为 summary_large_image`);
  }

  const ldBlocks = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  if (ldBlocks.length === 0) fail(`${page.name}: 没有任何 JSON-LD 结构化数据`);
  const types = new Set();
  for (const block of ldBlocks) {
    try {
      const parsed = JSON.parse(block[1]);
      for (const node of Array.isArray(parsed) ? parsed : [parsed]) {
        if (node["@context"] !== "https://schema.org") fail(`${page.name}: JSON-LD @context 不是 schema.org`);
        if (!node["@type"]) fail(`${page.name}: JSON-LD 节点缺少 @type`);
        types.add(node["@type"]);
      }
    } catch (error) {
      fail(`${page.name}: JSON-LD 解析失败（${error.message}）`);
    }
  }
  for (const required of page.requiredTypes) {
    if (!types.has(required)) fail(`${page.name}: 缺少 ${required} 结构化数据`);
  }

  // 页内锚点必须落在真实 id 上，避免导航指向空气。
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));
  const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
  for (const anchor of new Set(anchors)) {
    if (!ids.has(anchor)) fail(`${page.name}: 锚点 #${anchor} 没有对应的 id`);
  }

  if (!/^https:\/\//.test(meta(html, "property", "og:url"))) fail(`${page.name}: og:url 不是绝对地址`);
}

const robots = read("robots.txt.body", "robots.txt");
if (robots) {
  if (!/Sitemap:\s*https:\/\/repo\.appti\.cn\/sitemap\.xml/.test(robots)) fail("robots.txt 未声明 sitemap");
  if (!/Allow:\s*\//.test(robots)) fail("robots.txt 未放行内容页");
}

const sitemap = read("sitemap.xml.body", "sitemap.xml");
if (sitemap) {
  for (const page of PAGES) {
    const loc = page.path === "/" ? "https://repo.appti.cn" : `https://repo.appti.cn${page.path}`;
    if (!sitemap.includes(`<loc>${loc}</loc>`)) fail(`sitemap.xml 缺少 ${loc}`);
  }
}

const manifestRaw = read("manifest.webmanifest.body", "manifest.webmanifest");
if (manifestRaw) {
  try {
    const manifest = JSON.parse(manifestRaw);
    for (const key of ["name", "short_name", "start_url", "icons"]) {
      if (!manifest[key]) fail(`manifest 缺少 ${key}`);
    }
  } catch (error) {
    fail(`manifest 解析失败（${error.message}）`);
  }
}

if (!existsSync(join(ROOT, "public", "og", "repo-manager.png"))) {
  fail("OG 图缺失：public/og/repo-manager.png");
}

if (errors.length > 0) {
  console.error(`[check:seo] 发现 ${errors.length} 个问题：`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exitCode = 1;
} else {
  console.log(`[check:seo] ${PAGES.length} 个页面、robots、sitemap、manifest、OG 图全部合规`);
}
