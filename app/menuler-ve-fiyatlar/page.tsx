import type { Metadata } from "next";
import SubpageShell, { QuoteSection } from "@/components/SubpageShell";
import { FAQ, PACKAGES, SITE_URL, breadcrumbLd, businessNode, faqLd } from "@/lib/site";

const PATH = "/menuler-ve-fiyatlar/";
const TITLE = "Catering Menüleri ve Kişi Başı Fiyatlar (2026)";
const DESC =
  "Kurumsal tabldot, düğün yemeği ve toplantı ikramı fiyatları. Kişi başı 140 ₺'den başlayan menüleri inceleyin, canlı hesaplayıcı ile bütçenizi hesaplayın.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "catering fiyatları",
    "tabldot yemek fiyatları 2026",
    "düğün yemeği kişi başı fiyat",
    "kurumsal yemek fiyatları",
    "kokteyl catering fiyatları",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: PATH,
    images: [{ url: "/img/p-menu.jpg", width: 1200, height: 800, alt: "Catering menü planlama ve kişi başı fiyatlar" }],
  },
};

export default function MenulerFiyatlarPage() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      businessNode(),
      breadcrumbLd([
        { name: "Ana sayfa", path: "/" },
        { name: "Menü ve fiyatlar", path: PATH },
      ]),
      faqLd(FAQ),
    ],
  };

  return (
    <SubpageShell
      title="Menüler ve kişi başı fiyatlar"
      subtitle="Kurumsal tabldot, düğün-nişan ve toplantı kokteyl paketleri. Kişi sayısına göre adet indirimi ve anlık bütçe hesaplama."
      heroImage="/img/p-menu.jpg"
      heroAlt="Catering menü planlama ve kişi başı fiyat seçenekleri"
      breadcrumbs={[
        { name: "Ana sayfa", path: "/" },
        { name: "Menü ve fiyatlar", path: PATH },
      ]}
      ctaHref="#hesap"
      ctaText="Fiyat hesapla"
      secondaryHref="/kurumsal-yemek/"
      secondaryText="Kurumsal hizmetler"
      jsonLdData={ld}
    >
      <section className="band alt" id="paketler">
        <div className="wrap">
          <div className="head rv">
            <h2>Paketleri seçin ve karşılaştırın</h2>
            <div className="side">
              <p className="lead">
                Fiyatlara KDV dahil değildir. Menüler mevsime göre her hafta değişir; alerjen ve vejetaryen tabak için ek
                ücret almıyoruz.
              </p>
              <div className="tabs" role="tablist" id="tabs"></div>
            </div>
          </div>
          <div className="pks" id="pks"></div>

          <div className="calc rv" id="hesap">
            <div className="in">
              <div>
                <h3>Kaça çıkar?</h3>
                <p className="sample" style={{ marginTop: 4 }}>
                  Tahmini tutardır; kesin fiyatı teklifte veriyoruz.
                </p>
              </div>
              <div>
                <label htmlFor="c-pk">Paket</label>
                <select id="c-pk"></select>
              </div>
              <div>
                <div className="guests">
                  <label htmlFor="c-n">Kişi sayısı</label>
                  <output id="c-nv">150</output>
                </div>
                <input type="range" id="c-n" min={20} max={1500} step={10} defaultValue={150} />
              </div>
              <div>
                <label>Ekstralar</label>
                <div className="chk" id="c-ex"></div>
              </div>
            </div>
            <div className="out">
              <span className="out-kicker">Tahmini hesap · KDV hariç</span>
              <div className="big" id="c-total">
                0 ₺
              </div>
              <div id="c-rows"></div>
              <a className="btn block" href="#teklif" id="c-go" data-ic>
                Bu hesapla teklif iste
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head rv">
            <h2>Tüm paketlerin özet tablosu</h2>
            <div className="side">
              <p className="lead">250 kişide %4, 500 kişide %7, 1.000 kişide %10 adet indirimi uygulanır.</p>
            </div>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table className="loc-table">
              <thead>
                <tr>
                  <th>Kategori</th>
                  <th>Paket</th>
                  <th>Kişi Başı (KDV Hariç)</th>
                  <th>İçerik Özeti</th>
                </tr>
              </thead>
              <tbody>
                {PACKAGES.map((p) => (
                  <tr key={`${p.group}-${p.name}`}>
                    <td>{p.group}</td>
                    <td>
                      <strong>{p.name}</strong>
                    </td>
                    <td className="tm">{p.price.toLocaleString("tr-TR")} ₺</td>
                    <td>{p.items.join(" · ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="band alt">
        <div className="wrap two">
          <div className="rv">
            <h2>Fiyatlandırma hakkında</h2>
            <p className="lead" style={{ marginTop: 14 }}>
              Günlük kurumsal anlaşmalarda ay sonu tek fatura kesilir. Davetlerde %30 kapora ile tarih kesinleşir.
            </p>
            <div className="certs">
              <div>
                <b>250+ Kişi</b>
                <span>%4 adet indirimi</span>
              </div>
              <div>
                <b>500+ Kişi</b>
                <span>%7 adet indirimi</span>
              </div>
              <div>
                <b>1.000+ Kişi</b>
                <span>%10 adet indirimi</span>
              </div>
              <div>
                <b>Alerjen / Vegan</b>
                <span>Ek ücret alınmaz</span>
              </div>
            </div>
          </div>
          <div className="rv">
            <h2>Sık sorulan sorular</h2>
            <div id="faq">
              {FAQ.map(([q, a], i) => (
                <details key={q} open={i === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <QuoteSection />
    </SubpageShell>
  );
}
