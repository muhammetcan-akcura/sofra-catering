import { img } from "@/lib/img";
import Link from "next/link";
import SubpageShell, { QuoteSection } from "@/components/SubpageShell";
import { PACKAGES } from "@/lib/site";

export interface ServicePageData {
  slug: string;
  title: string;
  subtitle: string;
  heroImage: string;
  heroAlt: string;
  breadcrumbName: string;
  introTitle: string;
  introLead: string;
  facts: { label: string; value: string }[];
  highlightsTitle: string;
  highlightsLead: string;
  highlights: { no: string; title: string; desc: string; meta: { label: string; value: string }[] }[];
  packageGroup?: string;
  faqs: [string, string][];
  defaultService: string;
  jsonLdData: Record<string, unknown>;
}

const OTHER_SERVICES = [
  { href: "/kurumsal-yemek/", title: "Kurumsal günlük yemek", desc: "Fabrika, ofis ve plazalar" },
  { href: "/dugun-ve-davet-catering/", title: "Düğün ve davet catering", desc: "Düğün, nişan ve kokteyl" },
  { href: "/okul-ve-yurt-yemegi/", title: "Okul ve yurt yemeği", desc: "MEB uyumlu diyetisyen menüsü" },
  { href: "/hastane-diyet-yemegi/", title: "Hastane diyet yemeği", desc: "Etiketli hasta ve personel tepsisi" },
  { href: "/santiye-yemegi/", title: "Şantiye ve saha yemeği", desc: "Termobox sıcak teslimat" },
  { href: "/beylikduzu-catering/", title: "Beylikdüzü Catering", desc: "OSB ve tüm mahallelere 15 dk" },
];

export default function ServicePageContent({ data }: { data: ServicePageData }) {
  const pkgs = data.packageGroup ? PACKAGES.filter((p) => p.group === data.packageGroup) : [];

  return (
    <SubpageShell
      title={data.title}
      subtitle={data.subtitle}
      heroImage={data.heroImage}
      heroAlt={data.heroAlt}
      breadcrumbs={[
        { name: "Ana sayfa", path: "/" },
        { name: data.breadcrumbName, path: data.slug },
      ]}
      jsonLdData={data.jsonLdData}
    >
      <section className="band">
        <div className="wrap ab">
          <div className="rv">
            <h2>{data.introTitle}</h2>
            <p className="lead">{data.introLead}</p>
            <dl className="facts">
              {data.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="cta">
              <a className="btn" href="#teklif" data-ic>
                Ücretsiz keşif ve teklif al
              </a>
              <Link prefetch={false} className="btn ghost" href="/beylikduzu-catering/">
                Beylikdüzü teslimat ağı
              </Link>
            </div>
          </div>
          <div className="rv">
            <img
              {...img(data.heroImage, "(max-width: 900px) 100vw, 50vw")}
              alt={data.heroAlt}
              style={{ borderRadius: "var(--r)", aspectRatio: "4/3", objectFit: "cover", width: "100%" }}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="band dark">
        <div className="wrap">
          <div className="head rv">
            <h2>{data.highlightsTitle}</h2>
            <div className="side">
              <p className="lead">{data.highlightsLead}</p>
            </div>
          </div>
          <div className="models">
            {data.highlights.map((h) => (
              <article className="md rv" key={h.no}>
                <span className="no">{h.no}</span>
                <h3>{h.title}</h3>
                <p>{h.desc}</p>
                <dl>
                  {h.meta.map((m) => (
                    <div key={m.label}>
                      <dt>{m.label}</dt>
                      <dd>{m.value}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      {pkgs.length > 0 && (
        <section className="band alt">
          <div className="wrap">
            <div className="head rv">
              <h2>Örnek menü paketleri</h2>
              <div className="side">
                <p className="lead">
                  Kişi başı fiyatlara KDV dahil değildir. Kişi sayısına göre adet indirimi ve canlı hesaplama için fiyat
                  hesaplayıcıyı kullanabilirsiniz.
                </p>
                <Link prefetch={false} className="btn ghost" href="/menuler-ve-fiyatlar/#hesap" data-ic>
                  Fiyat hesaplayıcıya git
                </Link>
              </div>
            </div>
            <div className="pks">
              {pkgs.map((p) => (
                <div className={`pk${p.hot ? " hot" : ""}`} key={p.name}>
                  {p.hot && <span className="tag">En çok tercih edilen</span>}
                  <h3>{p.name}</h3>
                  <p className="d">{p.desc}</p>
                  <div className="pr">
                    <b>{p.price.toLocaleString("tr-TR")} ₺</b>
                    <span>/ kişi başı</span>
                  </div>
                  <ul>
                    {p.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <a className={`btn block${p.hot ? "" : " ghost"}`} data-ic href="#teklif">
                    Teklif iste
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="band">
        <div className="wrap two">
          <div className="rv">
            <h2>Belgelerimiz ve standartlar</h2>
            <p className="lead" style={{ marginTop: 14 }}>
              Tüm üretim merkez mutfağımızda gıda mühendisi ve diyetisyen denetiminde gerçekleşir.
            </p>
            <div className="certs">
              <div>
                <b>ISO 22000</b>
                <span>Gıda güvenliği</span>
              </div>
              <div>
                <b>ISO 9001</b>
                <span>Kalite yönetimi</span>
              </div>
              <div>
                <b>HACCP</b>
                <span>Kritik kontrol noktaları</span>
              </div>
              <div>
                <b>TSE Hizmet Yeterlilik</b>
                <span>Toplu yemek</span>
              </div>
              <div>
                <b>72 Saat Şahit Numune</b>
                <span>Her partiden kayıt</span>
              </div>
            </div>
          </div>
          <div className="rv">
            <h2>Sık sorulan sorular</h2>
            <div id="faq">
              {data.faqs.map(([q, a], i) => (
                <details key={q} open={i === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="band alt">
        <div className="wrap">
          <div className="head rv">
            <h2>Diğer catering hizmetlerimiz</h2>
            <div className="side">
              <p className="lead">İhtiyacınıza göre diğer yemek ve organizasyon çözümlerimizi inceleyin.</p>
            </div>
          </div>
          <div className="link-grid">
            {OTHER_SERVICES.filter((s) => s.href !== data.slug).map((s) => (
              <Link prefetch={false} className="link-card" href={s.href} key={s.href}>
                <span>
                  <b>{s.title}</b>
                  <small>{s.desc}</small>
                </span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <QuoteSection defaultService={data.defaultService} />
    </SubpageShell>
  );
}
