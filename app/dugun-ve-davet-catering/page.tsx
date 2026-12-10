import type { Metadata } from "next";
import ServicePageContent from "@/components/ServicePageContent";
import { serviceLd } from "@/lib/site";

const PATH = "/dugun-ve-davet-catering/";
const TITLE = "Düğün, Nişan ve Özel Davet Catering Hizmeti";
const DESC =
  "İstanbul ve Beylikdüzü'nde 20 kişilik kokteylden 1.500 kişilik düğün ve gala davetlerine catering. Tadım günü, masa düzeni, porselen servis ve garson ekibi dahil.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "düğün catering",
    "nişan catering",
    "kokteyl catering istanbul",
    "davet yemekleri",
    "açık büfe catering",
    "beylikdüzü düğün catering",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: PATH,
    images: [{ url: "/img/s-davet.jpg", width: 1200, height: 800, alt: "Düğün ve özel davet catering masa düzeni" }],
  },
};

const FAQS: [string, string][] = [
  [
    "Düğün ve davetlerde minimum kaç kişi kabul ediyorsunuz?",
    "Kokteyl ve butik davetlerde 20 kişiden, oturmalı düğün ve gala yemeklerinde 80 kişiden başlıyoruz.",
  ],
  [
    "Menü tadımı nasıl ilerliyor?",
    "100 kişiyi geçen tüm düğün ve nişan organizasyonlarında 4 kişiye kadar ücretsiz tadım günü organize ediyoruz.",
  ],
  [
    "Masa, sandalye, tabak ve garson hizmeti fiyata dahil mi?",
    "İhtiyaca göre yalnızca yemek servisi verebileceğimiz gibi porselen takım, masa örtüsü, şamdan ve servis personelini de paket olarak sunuyoruz.",
  ],
  [
    "Ne kadar önceden rezervasyon yapmalıyız?",
    "Yaz sezonu düğün ve kır organizasyonları için 1–3 ay önce, toplantı ve açılış kokteylleri için en az 1 hafta önce tarih kesinleştirilmelidir.",
  ],
];

export default function DugunDavetPage() {
  return (
    <ServicePageContent
      data={{
        slug: PATH,
        title: "Davetin mutfağını biz düşünelim",
        subtitle:
          "Tadım gününden gece yarısı çorbasına kadar menü planlama, porselen servis, masa düzeni ve deneyimli garson ekibi tek elden.",
        heroImage: "/img/s-davet.jpg",
        heroAlt: "Düğün ve özel davetler için hazırlanmış şık catering masası",
        breadcrumbName: "Düğün ve davet catering",
        introTitle: "20 kişilik kokteylden 1.500 kişilik düğüne",
        introLead:
          "Kır düğünleri, tekne ve villa davetleri, şirket yıl sonu galaları ve ürün lansmanları için yerinde kurulumlu sıcak mutfak ve servis ekibi sağlıyoruz.",
        facts: [
          { label: "Kapasite", value: "20 – 1.500 davetli" },
          { label: "Tadım", value: "100+ kişide 4 kişiye ücretsiz" },
          { label: "Servis", value: "Porselen, cam ve eğitimli garsonlar" },
          { label: "Başlangıç", value: "Kişi başı 420 ₺ kokteyl / 950 ₺ yemek" },
        ],
        highlightsTitle: "Davet formatlarımız",
        highlightsLead:
          "Mekânınızın yapısına ve davet akışına göre oturmalı menü, açık büfe veya ayakta kokteyl kurgusu hazırlıyoruz.",
        highlights: [
          {
            no: "1",
            title: "Masaya servis düğün",
            desc: "Başlangıç, ara sıcak, ana yemek ve düğün pastasının şef garson yönetiminde eşzamanlı masaya servisi.",
            meta: [
              { label: "Kişi sayısı", value: "80 – 1.500" },
              { label: "Süre", value: "Tüm gece + çorba" },
              { label: "Ekip", value: "10 kişiye 1 garson" },
            ],
          },
          {
            no: "2",
            title: "Açık büfe & canlı istasyon",
            desc: "12 çeşit meze, salata bar, 3 ana yemek ve şef eşliğinde canlı ızgara veya makarna istasyonu.",
            meta: [
              { label: "Kişi sayısı", value: "50 – 1.000" },
              { label: "Seçenek", value: "Zengin büfe kurulumu" },
              { label: "Özel diyet", value: "Vegan & glütensiz köşe" },
            ],
          },
          {
            no: "3",
            title: "Kokteyl & lansman",
            desc: "Açılışlar, sergi davetleri ve kurumsal toplantılar için 10 çeşit kanepe, mini tatlılar ve içecek barı.",
            meta: [
              { label: "Kişi sayısı", value: "20 – 600" },
              { label: "Süre", value: "90 – 180 dakika" },
              { label: "Hazırlık", value: "En az 5 gün önce" },
            ],
          },
        ],
        packageGroup: "Düğün / nişan",
        faqs: FAQS,
        defaultService: "Düğün / nişan",
        jsonLdData: serviceLd({
          name: TITLE,
          description: DESC,
          path: PATH,
          serviceType: "Düğün, Nişan ve Kokteyl Catering Hizmeti",
          faqs: FAQS,
          breadcrumbs: [
            { name: "Ana sayfa", path: "/" },
            { name: "Düğün ve davet catering", path: PATH },
          ],
        }),
      }}
    />
  );
}
