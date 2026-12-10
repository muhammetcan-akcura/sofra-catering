import type { Metadata } from "next";
import Link from "next/link";
import AdRails from "@/components/AdRails";
import MorePosts from "@/components/MorePosts";
import SubpageShell, { QuoteSection } from "@/components/SubpageShell";
import { BLOG_POSTS, articleLd } from "@/lib/site";

const post = BLOG_POSTS[1];
const PATH = `/blog/${post.slug}/`;

export const metadata: Metadata = {
  title: post.title,
  description: post.description,
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    title: post.title,
    description: post.description,
    url: PATH,
    images: [{ url: post.image, width: 1200, height: 800, alt: post.imageAlt }],
  },
};

export default function Post2Page() {
  const ld = articleLd({
    title: post.title,
    description: post.description,
    path: PATH,
    datePublished: post.dateIso,
    image: post.image,
    breadcrumbs: [
      { name: "Ana sayfa", path: "/" },
      { name: "Yazılar", path: "/blog/" },
      { name: post.title, path: PATH },
    ],
  });

  return (
    <SubpageShell
      title={post.title}
      subtitle={`${post.date} · ${post.readTime} okuma — ${post.description}`}
      heroImage={post.image}
      heroAlt={post.imageAlt}
      breadcrumbs={[
        { name: "Ana sayfa", path: "/" },
        { name: "Yazılar", path: "/blog/" },
        { name: post.title, path: PATH },
      ]}
      ctaHref="/okul-ve-yurt-yemegi/"
      ctaText="Okul yemek hizmeti"
      secondaryHref="/menuler-ve-fiyatlar/"
      secondaryText="Menü ve fiyatlar"
      jsonLdData={ld}
    >
      <AdRails>
      <article className="band">
        <div className="wrap prose">
          <p>
            Okul ve kreş yemeklerinde en sık yapılan hata, yetişkin tabldot porsiyonlarını küçültmeden veya yaş grubuna
            göre uyarlamadan dağıtmaktır. Oysa 5 yaşındaki bir anaokulu öğrencisi ile 16 yaşındaki bir lise öğrencisinin
            günlük kalori, protein ve demir ihtiyacı tamamen farklıdır.
          </p>
          <h2>Yaş gruplarına göre porsiyon standartları</h2>
          <ul>
            <li>
              <strong>3–6 yaş (Anaokulu):</strong> 150 ml çorba, 70–80 gr pişmiş ana yemek, 100 gr yardımcı yemek ve az
              tuzlu ev yapımı ikindi öğünü.
            </li>
            <li>
              <strong>7–10 yaş (İlkokul):</strong> 200 ml çorba, 100 gr ana yemek, 130 gr pilav/makarna ve mevsim meyvesi.
            </li>
            <li>
              <strong>11–18 yaş (Ortaokul &amp; Lise):</strong> 250 ml çorba, 120–140 gr yüksek proteinli ana yemek,
              salata ve tatlı/ayran.
            </li>
          </ul>
          <h2>Alerjen yönetimi ve veli bilgilendirmesi</h2>
          <p>
            Her ayın sonunda sonraki ayın menüsü okul yönetimi ve velilerle paylaşılır. Laktoz, glüten, yumurta veya
            kuruyemiş alerjisi olan öğrenciler için ayrı kaplarda, isim etiketli tabak hazırlanır.
          </p>
          <div className="callout">
            Okul ve yurtlara özel çözümlerimizi <Link prefetch={false} href="/okul-ve-yurt-yemegi/">Okul ve yurt yemeği</Link>{" "}
            sayfamızda inceleyebilirsiniz.
          </div>
        </div>
      </article>
      </AdRails>
      <MorePosts current={post.slug} />
      <QuoteSection defaultService="Okul / yurt yemeği" />
    </SubpageShell>
  );
}
