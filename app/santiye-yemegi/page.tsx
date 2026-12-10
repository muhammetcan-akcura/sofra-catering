import type { Metadata } from "next";
import ServicePageContent from "@/components/ServicePageContent";
import { serviceLd } from "@/lib/site";

const PATH = "/santiye-yemegi/";
const TITLE = "Şantiye ve Saha Çalışanları İçin Yemek Hizmeti";
const DESC =
  "İstanbul, Beylikdüzü ve Marmara bölgesindeki şantiye ve saha projelerine termoboxlarla sıcak sabah kahvaltısı, öğle ve akşam yemeği teslimatı.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "şantiye yemeği",
    "saha yemeği catering",
    "inşaat şantiyesi tabldot",
    "termobox yemek servisi",
    "beylikdüzü şantiye yemeği",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: PATH,
    images: [{ url: "/img/s-saha.jpg", width: 1200, height: 800, alt: "Şantiye ve saha çalışanları için termobox yemek servisi" }],
  },
};

const FAQS: [string, string][] = [
  [
    "Şantiyede çalışan sayısı her gün değişiyor, nasıl ayarlıyorsunuz?",
    "Bir gün önceden saat 16.00'ya kadar bildireceğiniz güncel kişi sayısına göre ertesi sabah porsiyonu artırıp azaltabiliyoruz.",
  ],
  [
    "Mutfağımız veya bulaşıkhanemiz yok, tabak ve kaşık getiriyor musunuz?",
    "Evet. Şantiye alanlarında gıdaya uygun tek kullanımlık kaplar veya mobil benmari + bulaşık toplama sistemiyle tam servis veriyoruz.",
  ],
  [
    "Sabah erken saatte kahvaltı ve akşam mesai yemeği veriyor musunuz?",
    "Evet. Şantiye programınıza göre 06.30 kahvaltı, 12.00 öğle yemeği ve fazla mesaiye kalan ekipler için 19.00 akşam yemeği çıkarıyoruz.",
  ],
];

export default function SantiyeYemegiPage() {
  return (
    <ServicePageContent
      data={{
        slug: PATH,
        title: "Şantiye ve sahaya sıcak kalan termobox servisi",
        subtitle:
          "Ağır iş temposuna uygun yüksek kalorili, doyurucu menüler; ısı yalıtımlı termoboxlarla şehir içi ve çevre şantiyelere tam vaktinde teslimat.",
        heroImage: "/img/s-saha.jpg",
        heroAlt: "Şantiye ve saha çalışanları için sıcak yemek teslimatı",
        breadcrumbName: "Şantiye yemeği",
        introTitle: "Saha ekibiniz büyüdükçe esneyen porsiyonlar",
        introLead:
          "İnşaat, altyapı, lojistik ve enerji sahalarında çalışan ekipler için enerjisi yüksek, bol porsiyonlu ve saha koşullarına dayanıklı sıcak yemek servisi sağlıyoruz.",
        facts: [
          { label: "Kalori", value: "2.800 – 3.400 kcal günlük enerji" },
          { label: "Teslimat", value: "Termobox ile 4 saate kadar sıcak" },
          { label: "Esneklik", value: "1 gün önceden kişi sayısı güncelleme" },
          { label: "Bölge", value: "Beylikdüzü, İstanbul, Kocaeli, Tekirdağ" },
        ],
        highlightsTitle: "Şantiye yemek modelleri",
        highlightsLead:
          "Projenizin ölçeğine ve süresine göre paketli servis, benmarili yemekhane veya prefabrik mutfak kurulumu yapıyoruz.",
        highlights: [
          {
            no: "1",
            title: "Termobox taşımalı",
            desc: "Altyapısı olmayan şantiyelere ısı yalıtımlı gastronorm kaplarla sıcak teslimat ve tek kullanımlık servis seti.",
            meta: [
              { label: "Kişi sayısı", value: "50 – 500" },
              { label: "Kurulum", value: "Gerekmez" },
              { label: "Başlangıç", value: "3 – 5 iş günü" },
            ],
          },
          {
            no: "2",
            title: "Mobil benmari dağıtım",
            desc: "Şantiye yemekhanesinde kendi personelimizle benmariden sıcak kepçe servisi ve yemekhane temizliği.",
            meta: [
              { label: "Kişi sayısı", value: "150 – 1.500" },
              { label: "Personel", value: "Garson & temizlik bizden" },
              { label: "Öğün", value: "Kahvaltı, öğle, akşam" },
            ],
          },
          {
            no: "3",
            title: "Kumanya & mesai paketi",
            desc: "Gece çalışması, yol/tünel ekipleri ve hızlı saha geçişleri için soğuk zincir korumalı doyurucu kumanya.",
            meta: [
              { label: "İçerik", value: "Sandviç/börek, meyve, içecek" },
              { label: "Ambalaj", value: "Kişiye özel hijyenik kutu" },
              { label: "Teslim", value: "7/24 programa göre" },
            ],
          },
        ],
        packageGroup: "Kurumsal günlük yemek",
        faqs: FAQS,
        defaultService: "Şantiye / saha yemeği",
        jsonLdData: serviceLd({
          name: TITLE,
          description: DESC,
          path: PATH,
          serviceType: "Şantiye ve Saha Yemek Hizmeti",
          faqs: FAQS,
          breadcrumbs: [
            { name: "Ana sayfa", path: "/" },
            { name: "Şantiye yemeği", path: PATH },
          ],
        }),
      }}
    />
  );
}
