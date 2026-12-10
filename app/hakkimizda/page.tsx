import type { Metadata } from "next";
import { img } from "@/lib/img";
import Link from "next/link";
import SubpageShell, { QuoteSection } from "@/components/SubpageShell";
import { breadcrumbLd, businessNode } from "@/lib/site";

const PATH = "/hakkimizda/";
const TITLE = "Hakkımızda ve Merkez Mutfakta Bir Gün";
const DESC =
  "2008'den beri İstanbul ve Beylikdüzü'nde 2.400 m² ISO 22000 belgeli merkez mutfakta her gün 4.500 öğün üretim. 38 aşçı, 2 diyetisyen, 1 gıda mühendisi ve 14 ısı kontrollü araç.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "sofra catering hakkında",
    "merkez mutfak istanbul",
    "iso 22000 yemek firması",
    "beylikdüzü yemek fabrikası",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: PATH,
    images: [{ url: "/img/hero-3.jpg", width: 1200, height: 800, alt: "Merkez mutfakta günlük yemek üretimi" }],
  },
};

const TIMELINE = [
  ["05.30", "Mal kabul", "Sebze, et ve kuru gıda tartılır, sıcaklığı ölçülür; uymayan parti kapıdan geri döner.", "Kayıt: tartı fişi ve giriş sıcaklığı"],
  ["06.00", "Ocaklar yanar", "Reçeteler gramajla çıkar; çorba ve ana yemekler büyük kazanlarda pişmeye başlar.", "Kayıt: pişirme sıcaklığı en az 75 °C"],
  ["09.30", "Tadım ve numune", "Gıda mühendisi her yemekten tadar, 72 saat saklanacak şahit numuneyi ayırır.", "Kayıt: numune etiketi"],
  ["10.30", "Porsiyonlama", "Termoboxlar müşteri listesine göre dolar, etiketlenir, alerjenli tabaklar ayrılır.", "Kayıt: porsiyon ve alerjen listesi"],
  ["11.00", "Yola çıkış", "Isı kayıtlı araçlar rotaya göre çıkar; her teslimde sıcaklık yeniden ölçülür.", "Kayıt: araç ısı çıktısı"],
  ["12.00", "Servis", "Servis ekibimiz dağıtımı yapar, artan yemek miktarını ve geri bildirimleri not eder.", "Kayıt: teslim ve artan miktar"],
  ["15.00", "Yarının menüsü", "Günün geri bildirimi okunur, ertesi günün siparişi ve menüsü kesinleşir.", "Kayıt: müşteri geri bildirimi"],
];

export default function HakkimizdaPage() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      businessNode(),
      breadcrumbLd([
        { name: "Ana sayfa", path: "/" },
        { name: "Hakkımızda", path: PATH },
      ]),
    ],
  };

  return (
    <SubpageShell
      title="2008'den beri öğle yemeği işindeyiz"
      subtitle="Menüyü diyetisyenimiz yazar, tencereyi aşçıbaşımız kontrol eder, aracı kendi şoförümüz sürer. Arada taşeron yok."
      heroImage="/img/hero-3.jpg"
      heroAlt="Sofra Catering merkez mutfağında kazanlarda günlük yemek üretimi"
      breadcrumbs={[
        { name: "Ana sayfa", path: "/" },
        { name: "Hakkımızda", path: PATH },
      ]}
      ctaHref="#teklif"
      ctaText="Mutfak ziyareti isteyin"
      secondaryHref="/beylikduzu-catering/"
      secondaryText="Beylikdüzü merkezimiz"
      jsonLdData={ld}
    >
      <section className="band">
        <div className="wrap ab">
          <div className="rv">
            <h2>Rakamlarla merkez mutfağımız</h2>
            <p className="lead">
              2008 yılında 200 kişilik tek bir fabrika ile yola çıktık. Bugün Beylikdüzü OSB&apos;deki 2.400 m²
              mutfağımızda her gün 120&apos;den fazla kurumsal müşteriye 4.500 öğün üretiyoruz.
            </p>
            <dl className="facts">
              <div>
                <dt>Mutfak</dt>
                <dd>2.400 m², ISO 22000 belgeli</dd>
              </div>
              <div>
                <dt>Ekip</dt>
                <dd>38 aşçı, 2 diyetisyen, 1 gıda mühendisi</dd>
              </div>
              <div>
                <dt>Araçlar</dt>
                <dd>14 ısı kontrollü kamyonet</dd>
              </div>
              <div>
                <dt>Yenileme</dt>
                <dd>%96 kurumsal sözleşme devamlılığı</dd>
              </div>
            </dl>
          </div>
          <div className="rv">
            <img
              {...img("/img/p-kalite.jpg", "(max-width: 900px) 100vw, 50vw")}
              alt="Gıda mühendisi ve mutfak ekibi kalite kontrolü"
              style={{ borderRadius: "var(--r)", aspectRatio: "4/3", objectFit: "cover", width: "100%" }}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="band alt">
        <div className="wrap">
          <div className="head rv">
            <h2>Mutfakta bir günümüz</h2>
            <div className="side">
              <p className="lead">
                Bir kurumsal öğle yemeğinin saat saat yolculuğu. Her adımın kaydı tutulur, isterseniz size de
                gönderilir.
              </p>
            </div>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table className="loc-table">
              <thead>
                <tr>
                  <th>Saat</th>
                  <th>Aşama</th>
                  <th>Süreç</th>
                  <th>Kayıt</th>
                </tr>
              </thead>
              <tbody>
                {TIMELINE.map(([time, stage, desc, rec]) => (
                  <tr key={time}>
                    <td className="tm">{time}</td>
                    <td>
                      <strong>{stage}</strong>
                    </td>
                    <td>{desc}</td>
                    <td style={{ color: "var(--mut)" }}>{rec}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="cta" style={{ marginTop: 28 }}>
            <Link prefetch={false} className="btn" href="/kurumsal-yemek/" data-ic>
              Kurumsal yemek modelleri
            </Link>
            <Link prefetch={false} className="btn ghost" href="/menuler-ve-fiyatlar/">
              Menü ve fiyatlar
            </Link>
          </div>
        </div>
      </section>

      <QuoteSection />
    </SubpageShell>
  );
}
