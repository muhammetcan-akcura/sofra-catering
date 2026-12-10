// Firma bilgileri: SEO (metadata, JSON-LD, sitemap) buradan okunur.
// Sayfadaki görünen metinler content/page.html ve alt sayfalarda, etkileşimler public/site.js içindedir.

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.sofracatering.com.tr").replace(/\/$/, "");
export const SITE_NAME = "Sofra Catering";
export const SITE_TAGLINE = "İstanbul & Beylikdüzü Kurumsal Yemek ve Catering Firması";
export const SITE_DESCRIPTION =
  "İstanbul ve Beylikdüzü'nde fabrika, ofis, okul, hastane ve şantiyelere günlük tabldot; düğün, toplantı ve kokteyllere catering. Merkez mutfakta her gün 4.500 öğün, kişi başı 140 ₺'den başlayan menüler.";

export const BUSINESS = {
  phone: "0555 555 55 55",
  phoneIntl: "+905555555555",
  email: "teklif@sofracatering.com",
  street: "Beylikdüzü Organize Sanayi Bölgesi, 4. Cadde No: 12",
  district: "Beylikdüzü",
  city: "İstanbul",
  region: "İstanbul",
  postalCode: "34520",
  country: "TR",
  geo: { lat: 41.0048, lng: 28.6416 },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=41.0048,28.6416",
  foundingYear: "2008",
  hours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "08:00",
    closes: "19:00",
  },
  areaServed: [
    "Beylikdüzü",
    "Esenyurt",
    "Büyükçekmece",
    "Avcılar",
    "Başakşehir",
    "İstanbul",
    "Kocaeli",
    "Tekirdağ",
  ],
};

export const KEYWORDS = [
  "catering istanbul",
  "beylikdüzü catering",
  "beylikdüzü yemek firması",
  "kurumsal yemek firması",
  "toplu yemek firması",
  "tabldot yemek",
  "taşımalı yemek",
  "fabrika yemeği",
  "okul yemeği",
  "hastane diyet yemeği",
  "şantiye yemeği",
  "düğün catering",
  "kokteyl catering",
  "toplantı ikramı",
];

export const FAQ: [string, string][] = [
  ["En az kaç kişiye yemek veriyorsunuz?", "Davetlerde 20, günlük kurumsal yemekte 50 kişiden başlıyoruz. Daha küçük gruplar için kutu menümüz var."],
  ["Mutfağımız yok, olur mu?", "Olur. Taşımalı çalışırız: yemek bizde pişer, termoboxlarla gelir. Sizden yalnızca masa, sandalye ve bir dağıtım tezgâhı gerekir."],
  ["Ne kadar önceden haber vermeliyim?", "Düğün ve galalarda 1–3 ay, kokteyl ve toplantılarda en az 1 hafta. Kurumsal sözleşmeler 5 iş gününde başlar."],
  ["Tadım ücretli mi?", "100 kişiyi geçen düğünlerde ve bütün kurumsal sözleşmelerde 4 kişiye kadar tadım ücretsiz."],
  ["Vejetaryen, vegan, glütensiz?", "Teklif sırasında söyleyin; ayrı etiketli tabak hazırlarız, ek ücret almayız."],
  ["Ödeme nasıl?", "Etkinliklerde %30 kapora ile tarih kesinleşir, kalanı 3 gün önce ödenir. Kurumsal müşterilere ay sonunda fatura keseriz."],
];

// Kişi başı fiyatlar (KDV hariç), site.js'deki PK ile aynı.
export const PACKAGES: { group: string; name: string; price: number; desc: string; items: string[]; hot?: boolean }[] = [
  {
    group: "Kurumsal günlük yemek",
    name: "Ekonomik tabldot",
    price: 185,
    desc: "Fabrika ve şantiyeler için doyurucu dört kap.",
    items: ["Çorba, ana yemek, pilav ya da makarna", "Salata ya da tatlı (sırayla)", "Sınırsız ekmek ve ayran", "Taşımalı servis"],
  },
  {
    group: "Kurumsal günlük yemek",
    name: "Standart tabldot",
    price: 245,
    desc: "Ofisler için her hafta değişen dengeli menü.",
    items: ["Çorba ve iki ana yemek seçeneği", "Zeytinyağlı ve salata bar", "Tatlı ya da meyve", "Yerinde servis personeli"],
    hot: true,
  },
  {
    group: "Kurumsal günlük yemek",
    name: "Yönetici menüsü",
    price: 390,
    desc: "Toplantı salonu ve misafir yemekleri.",
    items: ["Başlangıç, ana yemek, tatlı", "Izgara ve balık seçenekleri", "Porselen ve cam servis", "Garson eşliğinde"],
  },
  {
    group: "Düğün / nişan",
    name: "Klasik menü",
    price: 950,
    desc: "Masaya servisli dört kap düğün yemeği.",
    items: ["Çorba ve soğuk mezeler", "Et sote ya da tavuk şiş", "İç pilav ve salata", "Baklava ya da kadayıf"],
  },
  {
    group: "Düğün / nişan",
    name: "Açık büfe",
    price: 1250,
    desc: "Davetlinin kendi seçtiği geniş büfe.",
    items: ["12 çeşit meze ve salata", "3 sıcak ana yemek", "Canlı pişirme istasyonu", "Tatlı masası ve meyve"],
    hot: true,
  },
  {
    group: "Düğün / nişan",
    name: "Gala",
    price: 1850,
    desc: "Masaya servis, şefin hazırladığı menü.",
    items: ["Ara sıcak", "Kuzu incik ya da bonfile", "Düğün pastası", "Gece yarısı çorbası"],
  },
  {
    group: "Toplantı / kokteyl",
    name: "Kahve arası",
    price: 140,
    desc: "Yarım günlük toplantılar için.",
    items: ["Çay, filtre kahve, su", "İki çeşit tuzlu kurabiye", "Mini poğaça ve kek", "Kurulum ve toplama"],
  },
  {
    group: "Toplantı / kokteyl",
    name: "Ayakta kokteyl",
    price: 420,
    desc: "Açılış ve lansmanlar, 90 dakika.",
    items: ["10 çeşit kanepe", "Mini tatlılar", "Alkolsüz içecekler", "Dolaşan garson servisi"],
    hot: true,
  },
  {
    group: "Toplantı / kokteyl",
    name: "Akşam yemeği",
    price: 980,
    desc: "Kongre ve yıl sonu yemekleri.",
    items: ["Kokteyl ve oturmalı üç kap", "Masa örtüsü ve süsleme", "Kişiye özel menü kartı", "Etkinlik sorumlusu"],
  },
];

export const BLOG_POSTS = [
  {
    slug: "toplu-yemekte-kisi-basi-fiyati-ne-belirler",
    title: "Toplu yemekte kişi başı fiyatı ne belirler?",
    description:
      "Tabldot ve toplu yemek fiyatlarını etkileyen 6 temel faktör: porsiyon gramajı, et/tavuk oranı, servis modeli, lojistik mesafe ve kişi sayısı.",
    date: "3 Aralık 2026",
    dateIso: "2026-12-03",
    readTime: "6 dk",
    image: "/img/p-kalite.jpg",
    imageAlt: "Merkez mutfakta kalite kontrol ve gıda mühendisi denetimi",
  },
  {
    slug: "okul-menusunde-porsiyon-hesaplama",
    title: "Okul menüsünde porsiyonu nasıl hesaplıyoruz",
    description:
      "Anaokulu, ilkokul ve lise öğrencileri için yaş grubuna göre kalori, protein ve porsiyon gramajı planlaması nasıl yapılır?",
    date: "18 Kasım 2026",
    dateIso: "2026-11-18",
    readTime: "5 dk",
    image: "/img/s-okul.jpg",
    imageAlt: "Okul yemekhanesi için hazırlanan dengeli öğle yemeği menüsü",
  },
  {
    slug: "yemek-firmasiyla-sozlesmeden-once-sorulacak-10-soru",
    title: "Yemek firmasıyla sözleşmeden önce sorulacak 10 soru",
    description:
      "Kurumsal catering veya tabldot sözleşmesi imzalamadan önce ISO 22000, şahit numune, termobox sıcaklığı ve yedek plan hakkında sormanız gerekenler.",
    date: "29 Ekim 2026",
    dateIso: "2026-10-29",
    readTime: "4 dk",
    image: "/img/p-tedarik.jpg",
    imageAlt: "Sabah mal kabulünde taze sebze ve et kontrolü",
  },
];

export const BEYLIKDUZU_NEIGHBORHOODS = [
  { name: "Beylikdüzü OSB", time: "10 – 15 dk", focus: "Fabrika, üretim tesisi ve vardiya tabldot" },
  { name: "Adnan Kahveci Mahallesi", time: "15 – 20 dk", focus: "Ofis, plaza, özel okul ve site etkinlikleri" },
  { name: "Barış Mahallesi", time: "15 – 20 dk", focus: "Kurumsal öğle yemeği ve toplantı ikramları" },
  { name: "Beykent (Büyükşehir)", time: "15 – 20 dk", focus: "Üniversite, kolej, klinik ve düğün salonları" },
  { name: "Cumhuriyet Mahallesi", time: "15 – 20 dk", focus: "E-5 hattı plazalar ve iş merkezleri" },
  { name: "Yakuplu Mahallesi", time: "15 – 25 dk", focus: "Sanayi siteleri, marina ve davet organizasyonları" },
  { name: "Gürpınar Mahallesi", time: "20 – 25 dk", focus: "Okul, şantiye ve kır düğünü catering" },
  { name: "Kavaklı Mahallesi", time: "15 – 25 dk", focus: "Sahil bölgesi, konut projeleri ve şantiye" },
  { name: "Marmara Mahallesi", time: "15 – 20 dk", focus: "Liman, lojistik depoları ve ofis yemekleri" },
  { name: "Dereağzı & Sahil", time: "20 – 25 dk", focus: "Villa davetleri, nişan ve butik kokteyl" },
  { name: "Haramidere & Esenyurt Sınırı", time: "15 – 25 dk", focus: "Büyük ölçekli fabrika ve depo yemekleri" },
  { name: "Büyükçekmece & Avcılar", time: "20 – 30 dk", focus: "Belediye, hastane, okul ve düğün catering" },
];

export function businessNode(overrides?: { areaServed?: string[]; description?: string }) {
  const id = (k: string) => `${SITE_URL}/#${k}`;
  return {
    "@type": ["FoodEstablishment", "LocalBusiness"],
    "@id": id("business"),
    name: SITE_NAME,
    description: overrides?.description || SITE_DESCRIPTION,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    image: [`${SITE_URL}/img/p-uretim.jpg`, `${SITE_URL}/img/s-kurumsal.jpg`, `${SITE_URL}/img/s-davet.jpg`],
    telephone: BUSINESS.phoneIntl,
    email: BUSINESS.email,
    foundingDate: BUSINESS.foundingYear,
    servesCuisine: "Türk mutfağı",
    priceRange: "₺₺",
    currenciesAccepted: "TRY",
    hasMap: BUSINESS.mapsUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.street,
      addressLocality: BUSINESS.district,
      addressRegion: BUSINESS.region,
      postalCode: BUSINESS.postalCode,
      addressCountry: BUSINESS.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.lat,
      longitude: BUSINESS.geo.lng,
    },
    areaServed: (overrides?.areaServed || BUSINESS.areaServed).map((name) => ({
      "@type": "Place",
      name,
    })),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: BUSINESS.hours.days,
      opens: BUSINESS.hours.opens,
      closes: BUSINESS.hours.closes,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Menüler ve kişi başı fiyatlar",
      itemListElement: PACKAGES.map((p) => ({
        "@type": "Offer",
        name: `${p.group} · ${p.name}`,
        description: p.desc,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: p.price,
          priceCurrency: "TRY",
          unitText: "kişi başı",
          valueAddedTaxIncluded: false,
        },
      })),
    },
  };
}

export function jsonLd() {
  const id = (k: string) => `${SITE_URL}/#${k}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": id("website"),
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: "tr-TR",
        publisher: { "@id": id("business") },
      },
      businessNode(),
      {
        "@type": "FAQPage",
        "@id": id("faq"),
        mainEntity: FAQ.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqLd(faqs: [string, string][]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

export function serviceLd(opts: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  areaServed?: string[];
  faqs?: [string, string][];
  breadcrumbs: { name: string; path: string }[];
}) {
  const graph: Record<string, unknown>[] = [
    businessNode(),
    {
      "@type": "Service",
      name: opts.name,
      serviceType: opts.serviceType,
      description: opts.description,
      url: `${SITE_URL}${opts.path}`,
      provider: { "@id": `${SITE_URL}/#business` },
      areaServed: (opts.areaServed || BUSINESS.areaServed).map((name) => ({ "@type": "Place", name })),
    },
    breadcrumbLd(opts.breadcrumbs),
  ];
  if (opts.faqs?.length) graph.push(faqLd(opts.faqs));
  return { "@context": "https://schema.org", "@graph": graph };
}

export function articleLd(opts: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  image: string;
  breadcrumbs: { name: string; path: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      businessNode(),
      {
        "@type": "Article",
        headline: opts.title,
        description: opts.description,
        image: `${SITE_URL}${opts.image}`,
        datePublished: opts.datePublished,
        dateModified: opts.datePublished,
        inLanguage: "tr-TR",
        author: { "@id": `${SITE_URL}/#business` },
        publisher: { "@id": `${SITE_URL}/#business` },
        mainEntityOfPage: `${SITE_URL}${opts.path}`,
      },
      breadcrumbLd(opts.breadcrumbs),
    ],
  };
}
