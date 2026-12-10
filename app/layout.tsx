import type { Metadata, Viewport } from "next";
import { Courier_Prime } from "next/font/google";
import localFont from "next/font/local";
import { KEYWORDS, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";
import "./globals.css";

// Fontlar Google Fonts'tan yalnızca sitede kullanılan aralık ve Türkçe karakter seti olarak alındı (app/fonts),
// tek dosya: Archivo 700–800 kalınlık, %75–100 genişlik (font-stretch); Libre Franklin 400–700. Lisans: SIL OFL.
const archivo = localFont({
  src: "./fonts/archivo-tr.woff2",
  weight: "700 800",
  style: "normal",
  display: "swap",
  variable: "--font-archivo",
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
  adjustFontFallback: "Arial",
  fallback: ["Arial Narrow", "Arial", "sans-serif"],
});
// Libre Franklin: Franklin Gothic soyundan, tabela ve gazete grotesk; metin ve arayüz
const franklin = localFont({
  src: "./fonts/libre-franklin-tr.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  variable: "--font-franklin",
  adjustFontFallback: "Arial",
  fallback: ["system-ui", "sans-serif"],
});
// Courier Prime: daktilo; sadece hero'daki "günün menüsü" kağıdında
const typewriter = Courier_Prime({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
  display: "swap",
  preload: false,
  variable: "--font-type",
});

const TITLE = `${SITE_NAME} | ${SITE_TAGLINE}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  keywords: KEYWORDS,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "food",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "/",
    siteName: SITE_NAME,
    title: TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: "/img/p-uretim.jpg", width: 1400, height: 934, alt: `${SITE_NAME} merkez mutfağında servis hazırlığı` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: SITE_DESCRIPTION,
    images: ["/img/p-uretim.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: true, email: true, address: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#cf3a20",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="tr"
      className={`${archivo.variable} ${franklin.variable} ${typewriter.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Animasyonlu içerik yalnızca JS varken gizlenir; JS kapalıysa her şey görünür kalır. */}
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
