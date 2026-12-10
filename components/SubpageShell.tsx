import { img } from "@/lib/img";
import Link from "next/link";
import SiteScript from "@/components/SiteScript";
import { BUSINESS } from "@/lib/site";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function QuoteSection({
  title = "Kişi sayısını yazın, fiyatı yarın öğlene kadar gönderelim",
  subtitle = "Formu doldurduktan sonra proje sorumlumuz sizi arar. Acelesi olan doğrudan arayabilir ya da WhatsApp'tan yazabilir.",
  defaultService = "",
}: {
  title?: string;
  subtitle?: string;
  defaultService?: string;
}) {
  return (
    <section className="band cband" id="teklif">
      <img {...img("/img/s-davet.jpg")} alt="" aria-hidden="true" loading="lazy" decoding="async" />
      <div className="wrap qgrid">
        <div className="rv">
          <h2>{title}</h2>
          <p className="lead">{subtitle}</p>
          <div className="contact">
            <div>
              <small>Telefon</small>
              <b data-k="phone">{BUSINESS.phone}</b>
            </div>
            <div>
              <small>E-posta</small>
              <b data-k="mail">{BUSINESS.email}</b>
            </div>
            <div>
              <small>Mutfak</small>
              <b>
                <span data-k="addr">{BUSINESS.street}</span>, <span data-k="city">{BUSINESS.city}</span>
              </b>
            </div>
            <div>
              <small>Saatler</small>
              <b>Pazartesi – Cumartesi, 08.00 – 19.00</b>
            </div>
          </div>
        </div>
        <form id="form" noValidate className="rv">
          <div>
            <label htmlFor="f-ad">Ad soyad *</label>
            <input id="f-ad" autoComplete="name" />
            <div className="err" id="e-ad"></div>
          </div>
          <div>
            <label htmlFor="f-firma">Firma / kurum</label>
            <input id="f-firma" autoComplete="organization" />
          </div>
          <div>
            <label htmlFor="f-tel">Telefon *</label>
            <input id="f-tel" type="tel" inputMode="tel" autoComplete="tel" placeholder="05xx xxx xx xx" />
            <div className="err" id="e-tel"></div>
          </div>
          <div>
            <label htmlFor="f-mail">E-posta</label>
            <input id="f-mail" type="email" autoComplete="email" />
            <div className="err" id="e-mail"></div>
          </div>
          <div>
            <label htmlFor="f-tur">Hizmet *</label>
            <select id="f-tur" defaultValue={defaultService}>
              <option value="">Seçin</option>
              <option>Kurumsal günlük yemek</option>
              <option>Düğün / nişan</option>
              <option>Toplantı / kokteyl</option>
              <option>Okul / yurt yemeği</option>
              <option>Hastane / diyet menü</option>
              <option>Şantiye / saha yemeği</option>
              <option>Diğer</option>
            </select>
            <div className="err" id="e-tur"></div>
          </div>
          <div>
            <label htmlFor="f-tarih">Başlangıç ya da etkinlik tarihi *</label>
            <input id="f-tarih" type="date" />
            <div className="err" id="e-tarih"></div>
          </div>
          <div>
            <label htmlFor="f-kisi">Kişi sayısı *</label>
            <input id="f-kisi" type="number" inputMode="numeric" min={10} defaultValue={150} />
            <div className="err" id="e-kisi"></div>
          </div>
          <div>
            <label htmlFor="f-pk">Paket</label>
            <select id="f-pk">
              <option value="">Henüz karar vermedim</option>
            </select>
          </div>
          <div className="full">
            <label htmlFor="f-not">Notlar</label>
            <textarea id="f-not" rows={3} placeholder="Yer, saat, alerjiler, özel istekler"></textarea>
          </div>
          <div className="full">
            <button className="btn block" type="submit" data-ic>
              Teklif iste
            </button>
          </div>
          <div className="ok" id="ok" role="status" aria-live="polite"></div>
        </form>
      </div>
    </section>
  );
}

export default function SubpageShell({
  title,
  subtitle,
  heroImage,
  heroAlt,
  breadcrumbs,
  ctaHref = "#teklif",
  ctaText = "Fiyat isteyin",
  secondaryHref = "/menuler-ve-fiyatlar/",
  secondaryText = "Menü ve fiyatlar",
  jsonLdData,
  children,
}: {
  title: string;
  subtitle: string;
  heroImage: string;
  heroAlt: string;
  breadcrumbs: BreadcrumbItem[];
  ctaHref?: string;
  ctaText?: string;
  secondaryHref?: string;
  secondaryText?: string;
  jsonLdData?: Record<string, unknown>;
  children: React.ReactNode;
}) {
  return (
    <>
      {jsonLdData && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }} />
      )}

      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <symbol id="mark" viewBox="0 0 40 40">
          <g className="dome">
            <path d="M5.5 28.5a14.5 14.5 0 0 1 29 0z" />
            <circle cx="20" cy="13.2" r="2.3" />
            <path
              d="M11.2 25.6a9.2 9.2 0 0 1 6.2-8.6"
              fill="none"
              stroke="#fff"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity=".85"
            />
          </g>
          <rect x="2.5" y="30.6" width="35" height="4" rx="2" fill="var(--brand)" />
          <path className="leaf" d="M20.6 11.4c.3-4.7 3.3-7.7 8.2-8.1-.4 4.7-3.4 7.7-8.2 8.1z" />
        </symbol>
      </svg>

      <nav id="nav">
        <div className="wrap">
          <Link prefetch={false} className="logo" href="/">
            <svg className="mk" viewBox="0 0 40 40" aria-hidden="true">
              <use href="#mark" />
            </svg>
            <span className="wm" data-k="logo">
              Sofra <em>Catering</em>
            </span>
          </Link>
          <div className="menu">
            <Link prefetch={false} href="/hakkimizda/">Biz</Link>
            <Link prefetch={false} href="/kurumsal-yemek/">Kurumsal</Link>
            <Link prefetch={false} href="/dugun-ve-davet-catering/">Davetler</Link>
            <Link prefetch={false} href="/menuler-ve-fiyatlar/">Menü ve fiyat</Link>
            <Link prefetch={false} href="/beylikduzu-catering/">Beylikdüzü</Link>
            <Link prefetch={false} href="/blog/">Yazılar</Link>
            <Link prefetch={false} href="/iletisim/">İletişim</Link>
          </div>
          <a className="ntel" href="#teklif" data-k="phone">
            {BUSINESS.phone}
          </a>
          <a className="btn sm" href="#teklif" data-ic>
            Teklif al
          </a>
          <button className="burger" id="burger" type="button" aria-label="Menüyü aç" aria-expanded="false">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
              <path d="M4 8h16M4 16h16" />
            </svg>
          </button>
        </div>
        <div className="mob" id="mob">
          <Link prefetch={false} href="/hakkimizda/">Biz</Link>
          <Link prefetch={false} href="/kurumsal-yemek/">Kurumsal günlük yemek</Link>
          <Link prefetch={false} href="/dugun-ve-davet-catering/">Düğün ve davet catering</Link>
          <Link prefetch={false} href="/menuler-ve-fiyatlar/">Menü ve fiyatlar</Link>
          <Link prefetch={false} href="/beylikduzu-catering/">Beylikdüzü Catering</Link>
          <Link prefetch={false} href="/blog/">Mutfaktan yazılar</Link>
          <Link prefetch={false} href="/iletisim/">İletişim</Link>
        </div>
      </nav>

      <header className="subhero" id="top">
        <img {...img(heroImage)} alt={heroAlt} fetchPriority="high" />
        <div className="hin">
          <div>
            <nav className="bc" aria-label="İçerik haritası">
              {breadcrumbs.map((b, idx) => (
                <span key={b.path} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  {idx < breadcrumbs.length - 1 ? <Link prefetch={false} href={b.path}>{b.name}</Link> : <span>{b.name}</span>}
                </span>
              ))}
            </nav>
            <h1>{title}</h1>
            <p className="sub">{subtitle}</p>
            <div className="cta">
              <a className="btn light" href={ctaHref} data-ic>
                {ctaText}
              </a>
              <Link prefetch={false} className="btn line" href={secondaryHref}>
                {secondaryText}
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer>
        <div className="wrap">
          <div className="about">
            <Link prefetch={false} className="logo" href="/">
              <svg className="mk" viewBox="0 0 40 40" aria-hidden="true">
                <use href="#mark" />
              </svg>
              <span className="wm" data-k="logo">
                Sofra <em>Catering</em>
              </span>
            </Link>
            <p>Fabrika, okul, hastane, şantiye ve davetler için günlük taze yemek.</p>
          </div>
          <div>
            <h3>Hizmetler</h3>
            <Link prefetch={false} href="/kurumsal-yemek/">Kurumsal yemek</Link>
            <Link prefetch={false} href="/okul-ve-yurt-yemegi/">Okul ve yurt yemeği</Link>
            <Link prefetch={false} href="/hastane-diyet-yemegi/">Hastane diyet yemeği</Link>
            <Link prefetch={false} href="/santiye-yemegi/">Şantiye yemeği</Link>
            <Link prefetch={false} href="/dugun-ve-davet-catering/">Düğün ve davetler</Link>
          </div>
          <div>
            <h3>Firma &amp; Bölgeler</h3>
            <Link prefetch={false} href="/beylikduzu-catering/">Beylikdüzü Catering</Link>
            <Link prefetch={false} href="/menuler-ve-fiyatlar/">Menüler ve fiyatlar</Link>
            <Link prefetch={false} href="/hakkimizda/">Hakkımızda</Link>
            <Link prefetch={false} href="/blog/">Mutfaktan yazılar</Link>
            <Link prefetch={false} href="/iletisim/">İletişim</Link>
          </div>
          <div>
            <h3>İletişim</h3>
            <p data-k="phone">{BUSINESS.phone}</p>
            <p data-k="mail">{BUSINESS.email}</p>
            <p data-k="addr">{BUSINESS.street}</p>
            <p data-k="city">{BUSINESS.city}</p>
          </div>
        </div>
        <div className="copy">
          <span>
            © 2026 <span data-k="name">Sofra Catering</span>
          </span>
          <span>Beylikdüzü &amp; İstanbul Catering · KVKK aydınlatma metni</span>
        </div>
      </footer>

      <a
        className="wa"
        id="wa"
        href={`https://wa.me/${BUSINESS.phoneIntl.replace(/\D/g, "")}`}
        target="_blank"
        rel="noopener"
        aria-label="WhatsApp ile yazın"
      >
        <svg width="30" height="30" viewBox="0 0 32 32" fill="#fff">
          <path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.9 1 1-3.8-.2-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.7c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.9 1 3.9.8a3.3 3.3 0 0 0 2.2-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.4z" />
        </svg>
      </a>

      <button className="tp-btn" id="tp-btn" type="button" aria-label="Şablonu düzenle" aria-expanded="false" aria-controls="tp">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" />
          <circle cx="16" cy="6" r="2" />
          <circle cx="10" cy="12" r="2" />
          <circle cx="18" cy="18" r="2" />
        </svg>
        <span className="tpl">Şablonu düzenle</span>
      </button>
      <div className="tp" id="tp" role="dialog" aria-label="Şablon ayarları">
        <div>
          <h3>Şablon ayarları</h3>
          <p>Firma adını, iletişimi ve rengi değiştirin. Ayarlar bu tarayıcıda saklanır.</p>
        </div>
        <div>
          <label>Hazır tema</label>
          <div className="presets" id="presets"></div>
        </div>
        <div>
          <label htmlFor="t-color">Marka rengi</label>
          <div className="colr">
            <input type="color" id="t-color" defaultValue="#cf3a20" />
            <span className="sample" id="t-hex">
              #cf3a20
            </span>
          </div>
        </div>
        <div>
          <label htmlFor="t-name">Firma adı</label>
          <input id="t-name" />
        </div>
        <div>
          <label htmlFor="t-phone">Telefon</label>
          <input id="t-phone" type="tel" />
        </div>
        <div>
          <label htmlFor="t-mail">E-posta</label>
          <input id="t-mail" type="email" />
        </div>
        <div>
          <label htmlFor="t-city">Şehir</label>
          <input id="t-city" />
        </div>
        <div>
          <label htmlFor="t-addr">Adres</label>
          <input id="t-addr" />
        </div>
        <button className="btn ghost block" type="button" id="t-reset">
          Varsayılana dön
        </button>
      </div>

      <SiteScript />
    </>
  );
}
