import type { Metadata } from "next";
import { img } from "@/lib/img";
import Link from "next/link";
import SubpageShell, { QuoteSection } from "@/components/SubpageShell";
import {
  BEYLIKDUZU_NEIGHBORHOODS,
  BUSINESS,
  SITE_URL,
  breadcrumbLd,
  businessNode,
  faqLd,
} from "@/lib/site";

const PATH = "/beylikduzu-catering/";
const TITLE = "Beylikdüzü Catering & Toplu Yemek Firması | Tabldot ve Davet";
const DESC =
  "Beylikdüzü OSB merkez mutfağımızdan Adnan Kahveci, Beykent, Yakuplu, Gürpınar ve Kavaklı'ya 15-25 dakikada sıcak tabldot ve davet catering hizmeti. Ücretsiz tadım ve keşif.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "beylikdüzü catering",
    "beylikdüzü yemek firması",
    "beylikdüzü toplu yemek",
    "beylikdüzü tabldot",
    "beylikdüzü osb fabrika yemeği",
    "beykent catering",
    "yakuplu catering",
    "adnan kahveci catering",
    "esenyurt catering",
    "büyükçekmece catering",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: PATH,
    images: [{ url: "/img/p-uretim.jpg", width: 1400, height: 934, alt: "Beylikdüzü OSB merkez mutfağında catering hazırlığı" }],
  },
};

const BEYLIKDUZU_FAQ: [string, string][] = [
  [
    "Beylikdüzü içinde yemek teslimatı kaç dakikada yapılıyor?",
    "Merkez mutfağımız Beylikdüzü Organize Sanayi Bölgesi'ndedir. Beylikdüzü OSB'ye 10-15 dakika, Adnan Kahveci, Beykent, Yakuplu ve Gürpınar mahallelerine 15-25 dakika içinde termoboxlarla sıcak teslimat yapıyoruz.",
  ],
  [
    "Beylikdüzü OSB ve Yakuplu'daki fabrikalara vardiya yemeği veriyor musunuz?",
    "Evet. Gündüz, akşam ve gece vardiyalarına göre günde 3 öğüne kadar sıcak tabldot servisi ve yerinde yemekhane dağıtım ekibi sağlıyoruz.",
  ],
  [
    "Beylikdüzü'ndeki merkez mutfağınızı sözleşme öncesi gezebilir miyiz?",
    "Elbette. Hafta içi ve cumartesi günleri 08.00 – 19.00 arası Beylikdüzü OSB 4. Cadde'deki 2.400 m² mutfağımızı ziyaret edebilir, ücretsiz tadım yapabilirsiniz.",
  ],
  [
    "Esenyurt, Haramidere, Büyükçekmece ve Avcılar'a da hizmetiniz var mı?",
    "Evet. Beylikdüzü merkezli filomuzla E-5 ve TEM hattı üzerindeki Haramidere, Esenyurt, Büyükçekmece, Avcılar ve Hadımköy bölgelerine günlük düzenli servisimiz vardır.",
  ],
  [
    "Beylikdüzü'nde düğün, nişan veya şirket açılışı için catering alabilir miyiz?",
    "Evet. Yakuplu Marina, Gürpınar ve Dereağzı kır/villa davetleri ile Beylikdüzü'ndeki iş merkezlerinin açılış kokteyllerine ekipman ve garson dahil tam catering hizmeti veriyoruz.",
  ],
];

export default function BeylikduzuCateringPage() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      businessNode({
        areaServed: [
          "Beylikdüzü",
          "Beylikdüzü OSB",
          "Adnan Kahveci Mahallesi",
          "Barış Mahallesi",
          "Beykent",
          "Büyükşehir Mahallesi",
          "Cumhuriyet Mahallesi",
          "Yakuplu Mahallesi",
          "Gürpınar Mahallesi",
          "Kavaklı Mahallesi",
          "Marmara Mahallesi",
          "Dereağzı Mahallesi",
          "Haramidere",
          "Esenyurt",
          "Büyükçekmece",
          "Avcılar",
        ],
        description: DESC,
      }),
      {
        "@type": "Service",
        name: "Beylikdüzü Catering ve Toplu Yemek Hizmeti",
        serviceType: "Yerel Catering ve Kurumsal Tabldot",
        description: DESC,
        url: `${SITE_URL}${PATH}`,
        provider: { "@id": `${SITE_URL}/#business` },
        areaServed: { "@type": "AdministrativeArea", name: "Beylikdüzü, İstanbul" },
      },
      breadcrumbLd([
        { name: "Ana sayfa", path: "/" },
        { name: "Beylikdüzü Catering", path: PATH },
      ]),
      faqLd(BEYLIKDUZU_FAQ),
    ],
  };

  return (
    <SubpageShell
      title="Beylikdüzü'nde sıcak, dakik ve belgeli catering"
      subtitle="Beylikdüzü OSB'deki 2.400 m² merkez mutfağımızdan Beylikdüzü'nün tüm mahallelerine, Haramidere, Esenyurt ve Büyükçekmece'ye 15–25 dakikada sıcak teslimat."
      heroImage="/img/p-uretim.jpg"
      heroAlt="Beylikdüzü merkez mutfağında günlük kurumsal yemek hazırlığı"
      breadcrumbs={[
        { name: "Ana sayfa", path: "/" },
        { name: "Beylikdüzü Catering", path: PATH },
      ]}
      ctaHref="#teklif"
      ctaText="Beylikdüzü için teklif al"
      secondaryHref="/menuler-ve-fiyatlar/"
      secondaryText="Menü ve fiyatlar"
      jsonLdData={ld}
    >
      <section className="band">
        <div className="wrap ab">
          <div className="rv">
            <h2>Beylikdüzü merkez mutfaktan aracısız servis</h2>
            <p className="lead">
              Uzak ilçelerden gelen yemeklerin aksine, üretimimiz doğrudan Beylikdüzü Organize Sanayi Bölgesi&apos;ndedir.
              Bu sayede yemekler pişirildikten dakikalar sonra termoboxlarla masanıza ulaşır; lezzet ve sıcaklık kaybı
              yaşanmaz.
            </p>
            <dl className="facts">
              <div>
                <dt>Konum</dt>
                <dd>{BUSINESS.street}, Beylikdüzü</dd>
              </div>
              <div>
                <dt>Teslimat</dt>
                <dd>Beylikdüzü içi ortalama 15 – 25 dakika</dd>
              </div>
              <div>
                <dt>Kapasite</dt>
                <dd>Günlük 4.500 öğün · 14 ısı kayıtlı araç</dd>
              </div>
              <div>
                <dt>Tadım</dt>
                <dd>Beylikdüzü mutfağımızda ücretsiz tadım ve keşif</dd>
              </div>
            </dl>
            <div className="cta">
              <a className="btn" href="#teklif" data-ic>
                Ücretsiz tadım randevusu
              </a>
              <a className="btn ghost" href={BUSINESS.mapsUrl} target="_blank" rel="noopener">
                Google Harita&apos;da aç
              </a>
            </div>
          </div>
          <div className="rv">
            <img
              {...img("/img/p-uretim.jpg", "(max-width: 900px) 100vw, 50vw")}
              alt="Beylikdüzü OSB merkez mutfağında hijyenik porsiyonlama"
              style={{ borderRadius: "var(--r)", aspectRatio: "4/3", objectFit: "cover", width: "100%" }}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="band alt">
        <div className="wrap">
          <div className="head rv">
            <h2>Beylikdüzü mahalleleri ve teslimat süreleri</h2>
            <div className="side">
              <p className="lead">
                10 mahallenin tamamına ve komşu ilçelere kendi ısı kontrollü araçlarımızla düzenli rota üzerinden
                teslimat yapıyoruz.
              </p>
            </div>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table className="loc-table">
              <thead>
                <tr>
                  <th>Bölge / Mahalle</th>
                  <th>Ortalama Teslimat</th>
                  <th>Öne Çıkan Hizmetler</th>
                </tr>
              </thead>
              <tbody>
                {BEYLIKDUZU_NEIGHBORHOODS.map((n) => (
                  <tr key={n.name}>
                    <td>{n.name}</td>
                    <td className="tm">{n.time}</td>
                    <td>{n.focus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="band dark">
        <div className="wrap">
          <div className="head rv">
            <h2>Beylikdüzü&apos;nde hangi sektörlere hizmet veriyoruz?</h2>
            <div className="side">
              <p className="lead">
                Sanayi tesislerinden özel okullara, plazalardan sahil davetlerine kadar ilçenin her ihtiyacına özel
                çözüm.
              </p>
            </div>
          </div>
          <div className="models">
            <article className="md rv">
              <span className="no">1</span>
              <h3>OSB &amp; Yakuplu Fabrikaları</h3>
              <p>
                Beylikdüzü OSB, Mermerciler ve Bakır-Pirinç sanayi sitelerindeki tesislere 3 vardiya sıcak tabldot ve
                yerinde yemekhane yönetimi.
              </p>
              <dl>
                <div>
                  <dt>Başlangıç</dt>
                  <dd>5 iş günü</dd>
                </div>
                <div>
                  <dt>Kişi başı</dt>
                  <dd>185 ₺&apos;den itibaren</dd>
                </div>
              </dl>
            </article>
            <article className="md rv">
              <span className="no">2</span>
              <h3>Beykent &amp; E-5 Plazalar</h3>
              <p>
                Adnan Kahveci, Cumhuriyet ve Barış mahallelerindeki ofis, klinik ve eğitim kurumlarına diyetisyen onaylı
                dengeli öğle menüsü.
              </p>
              <dl>
                <div>
                  <dt>Menü</dt>
                  <dd>Seçmeli 4 kap tabldot</dd>
                </div>
                <div>
                  <dt>Özel tabak</dt>
                  <dd>Vegan &amp; alerjen ayrı</dd>
                </div>
              </dl>
            </article>
            <article className="md rv">
              <span className="no">3</span>
              <h3>Marina &amp; Kır Davetleri</h3>
              <p>
                West İstanbul Marina, Gürpınar ve Dereağzı&apos;nda düğün, nişan, lansman ve şirket toplantıları için
                tam ekipmanlı catering.
              </p>
              <dl>
                <div>
                  <dt>Kapasite</dt>
                  <dd>20 – 1.500 davetli</dd>
                </div>
                <div>
                  <dt>Tadım</dt>
                  <dd>Ücretsiz ön tadım</dd>
                </div>
              </dl>
            </article>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head rv">
            <h2>Merkez mutfak konumu ve Google Harita</h2>
            <div className="side">
              <p className="lead">
                Yerel SEO ve Google Harita doğruluğu için tüm platformlarda aynı NAP (Ad, Adres, Telefon) bilgileri
                kullanılır.
              </p>
            </div>
          </div>
          <div className="map-box rv">
            <div className="map-info">
              <h3 style={{ font: "700 semi-condensed 28px/1.1 var(--serif)" }}>
                <span data-k="name">Sofra Catering</span> · Beylikdüzü Merkez
              </h3>
              <p style={{ color: "var(--mut)" }}>
                <strong style={{ color: "var(--ink)" }}>Adres:</strong> <span data-k="addr">{BUSINESS.street}</span>,{" "}
                {BUSINESS.postalCode} {BUSINESS.district} / <span data-k="city">{BUSINESS.city}</span>
              </p>
              <p style={{ color: "var(--mut)" }}>
                <strong style={{ color: "var(--ink)" }}>Telefon:</strong> <span data-k="phone">{BUSINESS.phone}</span>
              </p>
              <p style={{ color: "var(--mut)" }}>
                <strong style={{ color: "var(--ink)" }}>E-posta:</strong> <span data-k="mail">{BUSINESS.email}</span>
              </p>
              <p style={{ color: "var(--mut)" }}>
                <strong style={{ color: "var(--ink)" }}>Çalışma saatleri:</strong> Pazartesi – Cumartesi, 08.00 – 19.00
              </p>
              <div className="cta" style={{ marginTop: 8 }}>
                <a className="btn sm" href={BUSINESS.mapsUrl} target="_blank" rel="noopener" data-ic>
                  Yol tarifi al
                </a>
                <Link prefetch={false} className="btn sm ghost" href="/kurumsal-yemek/">
                  Kurumsal detaylar
                </Link>
              </div>
            </div>
            <iframe
              className="map-frame"
              title="Beylikdüzü Catering Merkez Mutfak Haritası"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.openstreetmap.org/export/embed.html?bbox=28.615%2C40.985%2C28.675%2C41.025&layer=mapnik&marker=41.0048%2C28.6416"
            />
          </div>
        </div>
      </section>

      <section className="band alt">
        <div className="wrap two">
          <div className="rv">
            <h2>Beylikdüzü yerel hizmet belgeleri</h2>
            <p className="lead" style={{ marginTop: 14 }}>
              Beylikdüzü ve komşu ilçe ihaleleri için tüm gıda güvenliği ve yeterlilik belgelerimiz günceldir.
            </p>
            <div className="certs">
              <div>
                <b>ISO 22000</b>
                <span>Gıda güvenliği</span>
              </div>
              <div>
                <b>ISO 9001</b>
                <span>Kalite yönetimi</span>
              </div>
              <div>
                <b>HACCP</b>
                <span>Kritik kontrol noktaları</span>
              </div>
              <div>
                <b>TSE Hizmet Yeterlilik</b>
                <span>Toplu yemek</span>
              </div>
              <div>
                <b>Tarım Bakanlığı Kayıt</b>
                <span>Beylikdüzü üretim tesisi</span>
              </div>
            </div>
          </div>
          <div className="rv">
            <h2>Beylikdüzü catering hakkında sorular</h2>
            <div id="faq">
              {BEYLIKDUZU_FAQ.map(([q, a], i) => (
                <details key={q} open={i === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <QuoteSection
        title="Beylikdüzü ve çevresi için aynı gün keşif"
        subtitle="İşletmenizin veya davetinizin konumunu ve kişi sayısını yazın, Beylikdüzü proje sorumlumuz aynı gün dönüş yapsın."
      />
    </SubpageShell>
  );
}
