import type { Metadata } from "next";
import Link from "next/link";
import AdRails from "@/components/AdRails";
import MorePosts from "@/components/MorePosts";
import SubpageShell, { QuoteSection } from "@/components/SubpageShell";
import { BLOG_POSTS, articleLd } from "@/lib/site";

const post = BLOG_POSTS[2];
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

export default function Post3Page() {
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
      ctaHref="#teklif"
      ctaText="Teklif ve tadım iste"
      secondaryHref="/hakkimizda/"
      secondaryText="Mutfakta bir günümüz"
      jsonLdData={ld}
    >
      <AdRails>
      <article className="band">
        <div className="wrap prose">
          <p>
            Bir yemek firmasıyla kurumsal sözleşme imzalamadan önce yalnızca kişi başı fiyata bakmak, ilerleyen
            aylarda porsiyon düşüşü veya teslimat gecikmesi gibi sorunlara yol açabilir. Karar vermeden önce şu 10
            soruyu mutlaka sorun:
          </p>
          <ul>
            <li>1. Üretim kendi merkez mutfağınızda mı yapılıyor, taşeron kullanıyor musunuz?</li>
            <li>2. ISO 22000, HACCP ve Tarım Bakanlığı İşletme Kayıt Belgesi güncel mi?</li>
            <li>3. Her partiden 72 saat şahit numune alınıp saklanıyor mu?</li>
            <li>4. Pişmiş ana yemek gramajı sözleşmede net olarak yazılıyor mu?</li>
            <li>5. Taşımalı serviste araçların sıcaklık kayıtları takip ediliyor mu?</li>
            <li>6. Merkez mutfağınızı habersiz denetleyebilir miyiz?</li>
            <li>7. Vejetaryen, diyabetik veya alerjili personel için ek ücret alınıyor mu?</li>
            <li>8. Bir gün önceden kişi sayısı artırma/azaltma esnekliği var mı?</li>
            <li>9. Elektrik, su veya trafik kaynaklı aksaklıklarda B planınız nedir?</li>
            <li>10. Sözleşme öncesi 4 kişilik ücretsiz tadım yapabilir miyiz?</li>
          </ul>
          <div className="callout">
            Merkez mutfağımızdaki günlük üretim ve kalite kontrol adımlarını{" "}
            <Link prefetch={false} href="/hakkimizda/">Hakkımızda &amp; Mutfakta Bir Gün</Link> sayfasında şeffaf biçimde
            inceleyebilirsiniz.
          </div>
        </div>
      </article>
      </AdRails>
      <MorePosts current={post.slug} />
      <QuoteSection />
    </SubpageShell>
  );
}
