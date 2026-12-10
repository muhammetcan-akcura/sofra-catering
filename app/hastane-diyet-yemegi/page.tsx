import type { Metadata } from "next";
import ServicePageContent from "@/components/ServicePageContent";
import { serviceLd } from "@/lib/site";

const PATH = "/hastane-diyet-yemegi/";
const TITLE = "Hastane, Klinik ve Diyet Yemek Hizmeti";
const DESC =
  "Hastane, tıp merkezi ve bakım evleri için HACCP standartlarında hasta diyet yemekleri (tuzsuz, diyabetik, yumuşak) ve personel tabldot servisi.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "hastane yemek firması",
    "hasta diyet yemeği",
    "klinik catering",
    "tuzsuz diyabetik yemek",
    "sağlık kurumu toplu yemek",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: PATH,
    images: [{ url: "/img/s-hastane.jpg", width: 1200, height: 800, alt: "Hastane diyet ve personel yemek tepsileri" }],
  },
};

const FAQS: [string, string][] = [
  [
    "Hangi diyet türlerini hazırlayabiliyorsunuz?",
    "Tuzsuz, diyabetik, böbrek/karaciğer koruyucu, yumuşak/püre (R1-R2-R3) ve düşük yağlı hasta rejimlerini hekim order'ına göre hazırlıyoruz.",
  ],
  [
    "Hasta tepsileri karışma riskine karşı nasıl etiketleniyor?",
    "Her hasta tepsisinde hasta adı, oda/yatak numarası, diyet kodu ve alerjen uyarısı yer alan barkodlu etiket bulunur.",
  ],
  [
    "Hastane personeli için ayrı menü çıkıyor mu?",
    "Evet. Doktor, hemşire ve idari personel için gece nöbetleri dahil 3 öğün standart kurumsal tabldot servisi veriyoruz.",
  ],
];

export default function HastaneYemegiPage() {
  return (
    <ServicePageContent
      data={{
        slug: PATH,
        title: "Hastanelere etiketli hasta ve personel tepsileri",
        subtitle:
          "Hasta güvenliğini merkeze alan HACCP üretim hattı, diyetisyen kontrolünde rejim yemekleri ve 24 saat kesintisiz nöbet servisi.",
        heroImage: "/img/s-hastane.jpg",
        heroAlt: "Hastane ve klinikler için etiketli diyet yemek servisi",
        breadcrumbName: "Hastane diyet yemeği",
        introTitle: "Sıfır hata payı ile diyet mutfağı",
        introLead:
          "Hastane ve tıp merkezlerinde hasta, refakatçi ve sağlık personeli için ayrı hatlarda hazırlanan öğünler, kapaklı termal tepsilerle sıcaklığını koruyarak servis edilir.",
        facts: [
          { label: "Diyetler", value: "Tuzsuz, diyabetik, yumuşak, R1-R3" },
          { label: "Etiketleme", value: "Hasta adı, oda no ve diyet kodu" },
          { label: "Nöbet", value: "7/24 sabah, öğle, akşam ve gece" },
          { label: "Hijyen", value: "ISO 22000 & HACCP kritik kontrol" },
        ],
        highlightsTitle: "Sağlık kurumlarına özel çözümler",
        highlightsLead:
          "Hastane mutfağında yerinde üretim veya merkez mutfaktan termal kapaklı taşımalı sistem ile çalışıyoruz.",
        highlights: [
          {
            no: "1",
            title: "Hasta rejim yemekleri",
            desc: "Klinik diyetisyenin onayladığı order listesine göre her hastaya özel gramajda ve tek kullanımlık veya termal tepside sunum.",
            meta: [
              { label: "Öğün", value: "Kahvaltı + 2 ana + ara öğün" },
              { label: "Kontrol", value: "Çift aşamalı tepsi kontrolü" },
              { label: "Sıcaklık", value: "65 °C+ servis garantisi" },
            ],
          },
          {
            no: "2",
            title: "Personel & nöbet yemeği",
            desc: "Sağlık çalışanlarının yoğun temposuna uygun, yüksek enerjili ve gece nöbetlerini kapsayan 4 kap tabldot.",
            meta: [
              { label: "Vardiya", value: "Gündüz + gece nöbeti" },
              { label: "Çeşit", value: "Seçmeli ana yemek + salata" },
              { label: "Hız", value: "Hızlı yemekhane akışı" },
            ],
          },
          {
            no: "3",
            title: "Bakım evi & rehabilitasyon",
            desc: "Yaşlı ve bakım hastalarına uygun kolay sindirilebilir, çiğnemesi rahat ve vitamin dengeli günlük beslenme.",
            meta: [
              { label: "Özel kıvam", value: "Püre & yumuşak diyet" },
              { label: "Besin değeri", value: "Diyetisyen takibi" },
              { label: "Numune", value: "72 saat şahit saklama" },
            ],
          },
        ],
        faqs: FAQS,
        defaultService: "Hastane / diyet menü",
        jsonLdData: serviceLd({
          name: TITLE,
          description: DESC,
          path: PATH,
          serviceType: "Hastane ve Klinik Diyet Yemek Hizmeti",
          faqs: FAQS,
          breadcrumbs: [
            { name: "Ana sayfa", path: "/" },
            { name: "Hastane diyet yemeği", path: PATH },
          ],
        }),
      }}
    />
  );
}
