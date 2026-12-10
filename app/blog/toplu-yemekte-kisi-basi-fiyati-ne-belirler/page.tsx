import type { Metadata } from "next";
import Link from "next/link";
import AdRails from "@/components/AdRails";
import MorePosts from "@/components/MorePosts";
import SubpageShell, { QuoteSection } from "@/components/SubpageShell";
import { BLOG_POSTS, articleLd } from "@/lib/site";

const post = BLOG_POSTS[0];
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

export default function Post1Page() {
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
      ctaHref="/menuler-ve-fiyatlar/#hesap"
      ctaText="Fiyat hesapla"
      secondaryHref="/kurumsal-yemek/"
      secondaryText="Kurumsal yemek"
      jsonLdData={ld}
    >
      <AdRails>
      <article className="band">
        <div className="wrap prose">
          <p>
            Kurumsal bir işletme için toplu yemek teklifi isterken aynı 4 kap tabldot menü için firmalar arasında %25&apos;e
            varan fiyat farkları görmek mümkündür. Bu fark çoğu zaman yalnızca kâr marjından değil, doğrudan porsiyon
            gramajı, et kalitesi ve servis modelinden kaynaklanır.
          </p>
          <h2>1. Ana yemek gramajı ve et / tavuk dengesi</h2>
          <p>
            Tabldot maliyetinin yaklaşık %55&apos;ini ana yemek oluşturur. Aylık menüde kırmızı et günlerinin sayısı,
            pişmiş et gramajının 100 gr mı yoksa 130 gr mı olduğu ve sebze yemeklerinde et oranı fiyatı doğrudan
            değiştirir.
          </p>
          <h2>2. Kişi sayısı ve vardiya düzeni</h2>
          <p>
            50 kişilik bir ofise taşımalı servis yapmakla 400 kişilik bir fabrikaya tek vardiyada servis vermek arasında
            lojistik ve işçilik maliyeti farkı vardır. İşletmemizde 250, 500 ve 1.000 kişi eşiklerinde adet indirimi
            uygulanır.
          </p>
          <h2>3. Taşımalı servis mi, yerinde üretim mi?</h2>
          <ul>
            <li>
              <strong>Taşımalı yemek:</strong> 50–500 kişi arası işletmelerde mutfak yatırımı gerektirmediği için en
              ekonomik seçenektir.
            </li>
            <li>
              <strong>Yerinde üretim:</strong> 500 kişi üzeri tesislerde lojistik maliyetini ortadan kaldırır, yerinde
              sıcak servis avantajı sağlar.
            </li>
          </ul>
          <h2>4. Mesafe ve teslimat sıklığı</h2>
          <p>
            Örneğin <Link prefetch={false} href="/beylikduzu-catering/">Beylikdüzü OSB ve çevresi</Link> gibi merkez mutfağa 15–25 dakika
            mesafedeki bölgelerde araç ve yakıt maliyeti düşük kaldığı için birim fiyat daha rekabetçidir.
          </p>
          <div className="callout">
            <strong>Hızlı kontrol:</strong> Kendi kişi sayınıza ve paket tercihinize göre tahmini bütçeyi görmek için{" "}
            <Link prefetch={false} href="/menuler-ve-fiyatlar/#hesap">canlı fiyat hesaplayıcımızı</Link> kullanabilirsiniz.
          </div>
        </div>
      </article>
      </AdRails>
      <MorePosts current={post.slug} />
      <QuoteSection />
    </SubpageShell>
  );
}
