import { readFileSync } from "node:fs";
import path from "node:path";
import SiteScript from "@/components/SiteScript";
import { FAQ, jsonLd } from "@/lib/site";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// Sayfa iskeleti build sırasında statik HTML olarak üretilir; arama motorları tüm metni JS beklemeden okur.
// Sık sorulan sorular da sunucuda yazılır (FAQPage şemasıyla aynı metin).
function pageHtml() {
  const html = readFileSync(path.join(process.cwd(), "content", "page.html"), "utf8");
  const faq = FAQ.map(([q, a], i) => `<details${i ? "" : " open"}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
  return html.replace('<div id="faq"></div>', `<div id="faq">${faq}</div>`);
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
      <div id="site" style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: pageHtml() }} />
      <SiteScript />
    </>
  );
}
