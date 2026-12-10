// src/components/seo/json-ld.tsx v2.3.22
// 结构化数据输出：统一转义 "<"，避免正文中的尖括号提前闭合 script。
import type { JsonLdNode } from "@/lib/seo/jsonld";

export function JsonLd({ id, data }: { id: string; data: JsonLdNode | JsonLdNode[] }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script id={id} type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
