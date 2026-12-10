import type { Metadata } from "next";
import ServicePageContent from "@/components/ServicePageContent";
import { serviceLd } from "@/lib/site";

const PATH = "/kurumsal-yemek/";
const TITLE = "Kurumsal Günlük Yemek ve Fabrika Tabldot Hizmeti";
const DESC =
  "İstanbul ve Beylikdüzü'nde fabrika, ofis ve plazalara taşımalı veya yerinde üretim günlük kurumsal yemek. 50 kişiden 2.000 kişiye 185 ₺'den başlayan tabldot menüleri.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "kurumsal yemek firması",
    "fabrika yemeği",
    "tabldot yemek istanbul",
    "taşımalı yemek hizmeti",
    "yerinde yemek üretimi",
    "beylikdüzü kurumsal yemek",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: PATH,
    images: [{ url: "/img/s-kurumsal.jpg", width: 1200, height: 800, alt: "Kurumsal fabrika ve ofis yemek servisi" }],
  },
};

const FAQS: [string, string][] = [
  [
    "Kurumsal günlük yemekte minimum kişi sayısı nedir?",
    "Taşımalı tabldot hizmetinde günde 50 kişiden başlıyoruz. Yerinde üretim için 500 kişi ve üzeri tesisler uygundur.",
  ],
  [
    "Gece vardiyasına da yemek bırakıyor musunuz?",
    "Evet. Fabrikalarda 2 veya 3 vardiya düzenine göre sıcak termobox teslimatı veya yerinde sıcak tutma çözümü sunuyoruz.",
  ],
  [
    "Sözleşme başlamadan önce tadım yapabilir miyiz?",
    "Tüm kurumsal sözleşmelerde karar verici ekibiniz için 4 kişiye kadar ücretsiz tadım ve merkez mutfak gezisi düzenliyoruz.",
  ],
  [
    "Alerjen ve vejetaryen personel için ayrı tabak çıkıyor mu?",
    "Evet, personel listenize göre vejetaryen, glütensiz veya özel diyet tabakları isim etiketli olarak ek ücret almadan hazırlıyoruz.",
  ],
];

export default function KurumsalYemekPage() {
  return (
    <ServicePageContent
      data={{
        slug: PATH,
        title: "Fabrika ve ofislere günlük sıcak tabldot",
        subtitle:
          "Vardiya saatine göre üç öğüne kadar; diyetisyen onaylı, gramajı sabit ve her hafta yenilenen kurumsal yemek hizmeti.",
        heroImage: "/img/s-kurumsal.jpg",
        heroAlt: "Kurumsal fabrika ve ofis yemekhanesinde günlük tabldot servisi",
        breadcrumbName: "Kurumsal yemek",
        introTitle: "Taşeron yok, gecikme yok, aynı reçete",
        introLead:
          "2.400 m² merkez mutfağımızda pişen yemekler kendi ısı kontrollü araçlarımızla doğrudan yemekhanenize ulaşır. Her partiden 72 saat şahit numune alınır ve aylık denetim raporları paylaşılır.",
        facts: [
          { label: "Minimum", value: "Günde 50 kişiden itibaren" },
          { label: "Başlangıç", value: "Sözleşme sonrası 5 iş günü" },
          { label: "Modeller", value: "Taşımalı, yerinde üretim, karma" },
          { label: "Fiyatlar", value: "185 ₺'den başlayan 4 kap tabldot" },
        ],
        highlightsTitle: "Üç çalışma modeli",
        highlightsLead:
          "Tesisinizin mutfak altyapısına ve günlük kişi sayısına göre ilk keşifte en ekonomik modeli birlikte seçiyoruz.",
        highlights: [
          {
            no: "1",
            title: "Taşımalı yemek",
            desc: "Yemek merkez mutfağımızda pişer, termoboxlarla öğün saatinde gelir. Sizden yalnızca bir yemekhane gerekir.",
            meta: [
              { label: "Kişi sayısı", value: "50 – 2.000" },
              { label: "Kimler için", value: "Ofis, fabrika, plaza" },
              { label: "Başlangıç", value: "5 iş günü" },
            ],
          },
          {
            no: "2",
            title: "Yerinde üretim",
            desc: "Sizin mutfağınızda bizim aşçılarımız pişirir. Ekipman bakımı, stok yönetimi ve personel bizde.",
            meta: [
              { label: "Kişi sayısı", value: "500 ve üzeri" },
              { label: "Kimler için", value: "Büyük fabrika, kampüs" },
              { label: "Başlangıç", value: "3 – 4 hafta" },
            ],
          },
          {
            no: "3",
            title: "Karma model",
            desc: "Ana yemek merkez mutfakta pişer; salata bar, ızgara ve sıcak servis sizin mekânınızda tamamlanır.",
            meta: [
              { label: "Kişi sayısı", value: "200 – 1.500" },
              { label: "Kimler için", value: "Plaza, AVM, lojistik" },
              { label: "Başlangıç", value: "2 hafta" },
            ],
          },
        ],
        packageGroup: "Kurumsal günlük yemek",
        faqs: FAQS,
        defaultService: "Kurumsal günlük yemek",
        jsonLdData: serviceLd({
          name: TITLE,
          description: DESC,
          path: PATH,
          serviceType: "Kurumsal Toplu Yemek ve Tabldot Hizmeti",
          faqs: FAQS,
          breadcrumbs: [
            { name: "Ana sayfa", path: "/" },
            { name: "Kurumsal yemek", path: PATH },
          ],
        }),
      }}
    />
  );
}
