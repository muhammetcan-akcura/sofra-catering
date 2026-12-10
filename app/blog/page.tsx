import type { Metadata } from "next";
import { img } from "@/lib/img";
import Link from "next/link";
import AdRails from "@/components/AdRails";
import SubpageShell, { QuoteSection } from "@/components/SubpageShell";
import { BLOG_POSTS, breadcrumbLd, businessNode } from "@/lib/site";

const PATH = "/blog/";
const TITLE = "Mutfaktan Yazılar | Catering ve Toplu Yemek Rehberleri";
const DESC =
  "Toplu yemek fiyatları nasıl belirlenir, okul menüsü porsiyon hesaplama ve yemek firmasıyla sözleşme öncesi sorulacak 10 kritik soru.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "catering rehberi",
    "toplu yemek fiyatları",
    "okul menüsü porsiyon",
    "yemek firması seçimi",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: PATH,
    images: [{ url: "/img/p-kalite.jpg", width: 1200, height: 800, alt: "Mutfaktan yazılar ve catering rehberleri" }],
  },
};

export default function BlogIndexPage() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      businessNode(),
      breadcrumbLd([
        { name: "Ana sayfa", path: "/" },
        { name: "Mutfaktan yazılar", path: PATH },
      ]),
    ],
  };

  return (
    <SubpageShell
      title="Mutfaktan yazılar"
      subtitle="Toplu yemek fiyatlandırması, porsiyon planlaması ve kurumsal sözleşme süreçleri hakkında pratik rehberler."
      heroImage="/img/p-kalite.jpg"
      heroAlt="Merkez mutfakta gıda mühendisi denetimi ve kalite kontrol"
      breadcrumbs={[
        { name: "Ana sayfa", path: "/" },
        { name: "Mutfaktan yazılar", path: PATH },
      ]}
      ctaHref="#teklif"
      ctaText="Teklif isteyin"
      secondaryHref="/menuler-ve-fiyatlar/"
      secondaryText="Menü ve fiyatlar"
      jsonLdData={ld}
    >
      <AdRails wide>
      <section className="band alt">
        <div className="wrap">
          <div className="head rv">
            <h2>Tüm rehber yazılar</h2>
            <div className="side">
              <p className="lead">Satın alma yöneticileri, okul müdürleri ve etkinlik planlayıcıları için saha notları.</p>
            </div>
          </div>
          <div className="blog">
            {BLOG_POSTS.map((post) => (
              <Link prefetch={false} className="post rv" href={`/blog/${post.slug}/`} key={post.slug}>
                <div className="im">
                  <img {...img(post.image, "(max-width: 900px) 100vw, 33vw")} alt={post.imageAlt} loading="lazy" decoding="async" />
                </div>
                <small>
                  {post.date} · {post.readTime}
                </small>
                <span>
                  <h3>{post.title}</h3>
                </span>
                <p style={{ color: "var(--mut)", fontSize: 15.5 }}>{post.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      </AdRails>

      <QuoteSection />
    </SubpageShell>
  );
}
