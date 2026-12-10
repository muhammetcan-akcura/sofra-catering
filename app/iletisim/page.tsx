import type { Metadata } from "next";
import Link from "next/link";
import SubpageShell, { QuoteSection } from "@/components/SubpageShell";
import { BUSINESS, breadcrumbLd, businessNode } from "@/lib/site";

const PATH = "/iletisim/";
const TITLE = "İletişim ve Hızlı Catering Teklifi Al";
const DESC =
  "Sofra Catering iletişim bilgileri, Beylikdüzü OSB merkez mutfak adresi, telefon, WhatsApp ve hızlı catering fiyat teklif formu.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: ["catering teklif al", "sofra catering iletişim", "beylikdüzü catering telefon", "yemek firması iletişim"],
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: PATH,
    images: [{ url: "/img/s-davet.jpg", width: 1200, height: 800, alt: "Sofra Catering iletişim ve teklif" }],
  },
};

export default function IletisimPage() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      businessNode(),
      breadcrumbLd([
        { name: "Ana sayfa", path: "/" },
        { name: "İletişim", path: PATH },
      ]),
    ],
  };

  return (
    <SubpageShell
      title="İletişim ve hızlı teklif"
      subtitle="Kişi sayısını ve hizmeti yazın, proje sorumlumuz aynı gün içinde dönüş yapsın."
      heroImage="/img/s-davet.jpg"
      heroAlt="Catering iletişim ve teklif alma"
      breadcrumbs={[
        { name: "Ana sayfa", path: "/" },
        { name: "İletişim", path: PATH },
      ]}
      ctaHref="#teklif"
      ctaText="Formu doldur"
      secondaryHref="/beylikduzu-catering/"
      secondaryText="Beylikdüzü merkezimiz"
      jsonLdData={ld}
    >
      <section className="band">
        <div className="wrap">
          <div className="head rv">
            <h2>Merkez mutfak ve harita konumu</h2>
            <div className="side">
              <p className="lead">
                Tadım ve mutfak ziyareti için randevu alabilir, hafta içi ve cumartesi 08.00 – 19.00 arası doğrudan
                ziyaret edebilirsiniz.
              </p>
            </div>
          </div>
          <div className="map-box rv">
            <div className="map-info">
              <h3 style={{ font: "700 semi-condensed 28px/1.1 var(--serif)" }}>
                <span data-k="name">Sofra Catering</span>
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
                <strong style={{ color: "var(--ink)" }}>Hizmet bölgesi:</strong> {BUSINESS.areaServed.join(", ")}
              </p>
              <div className="cta" style={{ marginTop: 8 }}>
                <a className="btn sm" href={BUSINESS.mapsUrl} target="_blank" rel="noopener" data-ic>
                  Google Harita&apos;da aç
                </a>
                <Link prefetch={false} className="btn sm ghost" href="/menuler-ve-fiyatlar/">
                  Fiyat hesapla
                </Link>
              </div>
            </div>
            <iframe
              className="map-frame"
              title="Sofra Catering Beylikdüzü Merkez Mutfak Haritası"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.openstreetmap.org/export/embed.html?bbox=28.615%2C40.985%2C28.675%2C41.025&layer=mapnik&marker=41.0048%2C28.6416"
            />
          </div>
        </div>
      </section>

      <QuoteSection />
    </SubpageShell>
  );
}
