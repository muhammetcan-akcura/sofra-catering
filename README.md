# Sofra Catering · Next.js

Catering demo sitesinin Next.js 16 (App Router) sürümü. Tasarım, HTML demosuyla birebir aynıdır. Statik export alınır (`out/`) ve Netlify'a hazırdır.

## Komutlar

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # out/ klasörüne statik site üretir
npm run preview   # out/ klasörünü yerelde sunar
```

## Klasörler

| Yol | Ne var |
|---|---|
| `app/layout.tsx` | Fontlar (Archivo + Instrument Sans, `next/font`), title/description/OG/Twitter/robots metadata |
| `app/page.tsx` | Sayfa: `content/page.html` build sırasında statik HTML olarak basılır, SSS sunucuda yazılır, JSON-LD eklenir |
| `app/globals.css` | Tüm stiller |
| `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`, `app/icon.svg` | sitemap.xml (görsellerle), robots.txt, web manifest, favicon |
| `content/page.html` | Sayfanın bütün bölümleri (metinler burada) |
| `public/site.js` | Etkileşimler: hero slider, sayaçlar, mutfakta bir gün, galeri, hesaplayıcı, form, şablon paneli |
| `components/SiteScript.tsx` | `site.js`'i React hidrasyonundan sonra yükler |
| `lib/site.ts` | Firma bilgileri, anahtar kelimeler, SSS, paket fiyatları ve JSON-LD şeması |

## Yayına almadan önce

1. Alan adını `.env.local` içine yazın: `NEXT_PUBLIC_SITE_URL=https://www.firmaniz.com.tr` (canonical, sitemap, OG bunu kullanır).
2. Firma bilgilerini üç yerde güncelleyin: `lib/site.ts`, `content/page.html` ve `public/site.js` içindeki `PRESETS[0]`.
3. SSS ve paket fiyatları hem `lib/site.ts` (SEO/JSON-LD) hem `public/site.js` (ekranda) içinde. İkisini aynı tutun.
4. Yorumlar, referans adları ve blog başlıkları örnektir. Gerçekleriyle değiştirin.
5. "Şablonu düzenle" paneli demo içindir. Gerçek müşteride kaldırmak için `content/page.html`'den `#tp-btn` ve `#tp`'yi, `site.js`'ten "template settings" bölümündeki panel olaylarını silin.

## SEO'da neler var

- Türkçe `title`, `description`, `keywords`, canonical, Open Graph ve Twitter kartı
- `robots` meta (max-image-preview: large) + `robots.txt`
- Görsel içeren `sitemap.xml`
- JSON-LD: `WebSite`, `FoodEstablishment`/`LocalBusiness` (adres, telefon, çalışma saatleri, hizmet bölgesi, kişi başı fiyat kataloğu), `FAQPage`
- Tek `h1`, bölüm başlıkları `h2`, galeride `alt` metinleri
- Bütün metin statik HTML'de, JS beklemeden okunur
- `next/font` ile kendi sunucunuzdan font (Google'a istek yok, layout kayması az)
