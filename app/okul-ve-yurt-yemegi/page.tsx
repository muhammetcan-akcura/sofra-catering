import type { Metadata } from "next";
import ServicePageContent from "@/components/ServicePageContent";
import { serviceLd } from "@/lib/site";

const PATH = "/okul-ve-yurt-yemegi/";
const TITLE = "Okul, Kreş ve Öğrenci Yurdu Yemek Hizmeti";
const DESC =
  "MEB standartlarına uygun, diyetisyen onaylı okul ve yurt yemekleri. Anaokulu, ilkokul, lise ve üniversite yurtları için yaş grubuna özel porsiyonlama.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "okul yemeği firması",
    "kreş yemek hizmeti",
    "öğrenci yurdu catering",
    "meb uyumlu yemek",
    "beylikdüzü okul yemeği",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: PATH,
    images: [{ url: "/img/s-okul.jpg", width: 1200, height: 800, alt: "Okul ve yurt öğrencileri için günlük yemek servisi" }],
  },
};

const FAQS: [string, string][] = [
  [
    "Menüler MEB ve Sağlık Bakanlığı kriterlerine uygun mu?",
    "Evet. Tüm okul menülerimiz yaş grubuna göre kalori ve protein dengesi gözetilerek diyetisyenimiz tarafından hazırlanır, işlenmiş gıda içermez.",
  ],
  [
    "Veliler aylık yemek listesini önceden görebiliyor mu?",
    "Her ayın 25'inde gelecek ayın menüsünü alerjen tablosu ve kalori bilgisiyle birlikte okul yönetimine PDF olarak iletiyoruz.",
  ],
  [
    "Alerjisi olan öğrenciler için nasıl bir önlem alıyorsunuz?",
    "Yumurta, süt, kuruyemiş veya glüten alerjisi bulunan öğrenciler için ayrı kapta, öğrenci ismi ve sınıfı yazılı etiketli tabaklar gönderiyoruz.",
  ],
];

export default function OkulYemegiPage() {
  return (
    <ServicePageContent
      data={{
        slug: PATH,
        title: "Okul ve yurtlara yaşa göre dengeli menü",
        subtitle:
          "Anaokulundan üniversite yurduna kadar her yaş grubunun gelişim ihtiyacına göre diyetisyen onaylı, katkısız ve taze yemekler.",
        heroImage: "/img/s-okul.jpg",
        heroAlt: "Okul ve öğrenci yurtları için hijyenik yemek servisi",
        breadcrumbName: "Okul ve yurt yemeği",
        introTitle: "Velilerin ve okul yönetiminin içi rahat",
        introLead:
          "Kızartma ve hazır sos kullanmadan, mevsim sebzeleri ve günlük taze etle pişirilen menülerimiz okul yemekhanelerinde hijyen kurallarına tam uygun şekilde servis edilir.",
        facts: [
          { label: "Yaş grupları", value: "3-6, 7-10, 11-14 ve 15+ yaş porsiyon" },
          { label: "Denetim", value: "2 diyetisyen + 1 gıda mühendisi" },
          { label: "Belgeler", value: "ISO 22000, HACCP, TSE" },
          { label: "Veli paylaşımı", value: "Aylık PDF menü + alerjen listesi" },
        ],
        highlightsTitle: "Eğitim kurumlarına özel yaklaşım",
        highlightsLead:
          "Sabah kahvaltısı, öğle yemeği ve ikindi kahvaltısı dahil tam gün eğitim veren kurumlara kesintisiz hizmet veriyoruz.",
        highlights: [
          {
            no: "1",
            title: "Anaokulu & kreş",
            desc: "Az tuzlu, baharatsız, çiğnemesi kolay ve çocukların sevdiği sunumlarla 3 öğün beslenme.",
            meta: [
              { label: "Öğünler", value: "Kahvaltı, öğle, ikindi" },
              { label: "Porsiyon", value: "Okul öncesi gramaj" },
              { label: "Alerjen", value: "İsim etiketli tabak" },
            ],
          },
          {
            no: "2",
            title: "İlkokul, ortaokul & lise",
            desc: "Büyüme çağındaki öğrenciler için yüksek proteinli, mevsim meyveli ve ev yapımı tatlılı öğle menüleri.",
            meta: [
              { label: "Kapasite", value: "50 – 2.500 öğrenci" },
              { label: "Servis", value: "Taşımalı veya yerinde" },
              { label: "Onay", value: "Diyetisyen & okul komisyonu" },
            ],
          },
          {
            no: "3",
            title: "Öğrenci yurtları",
            desc: "Haftanın 7 günü kahvaltı ve akşam yemeği dahil, bütçe dostu ve doyurucu yurt menüleri.",
            meta: [
              { label: "Günler", value: "Haftanın 7 günü" },
              { label: "Çeşit", value: "4 kap akşam + kahvaltı" },
              { label: "Sözleşme", value: "Dönemlik veya yıllık" },
            ],
          },
        ],
        packageGroup: "Kurumsal günlük yemek",
        faqs: FAQS,
        defaultService: "Okul / yurt yemeği",
        jsonLdData: serviceLd({
          name: TITLE,
          description: DESC,
          path: PATH,
          serviceType: "Okul ve Yurt Yemek Hizmeti",
          faqs: FAQS,
          breadcrumbs: [
            { name: "Ana sayfa", path: "/" },
            { name: "Okul ve yurt yemeği", path: PATH },
          ],
        }),
      }}
    />
  );
}
