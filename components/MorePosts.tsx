import { img } from "@/lib/img";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/site";

/** Blog yazısının sonunda: bir sonraki yazı büyük, kalanlar fihrist satırı olarak. */
export default function MorePosts({ current }: { current: string }) {
  const i = BLOG_POSTS.findIndex((p) => p.slug === current);
  const others = BLOG_POSTS.filter((p) => p.slug !== current);
  if (!others.length) return null;
  const next = BLOG_POSTS[(i + 1) % BLOG_POSTS.length];
  const rest = others.filter((p) => p.slug !== next.slug);

  return (
    <section className="band alt more" aria-labelledby="more-h">
      <div className="wrap">
        <div className="head rv">
          <h2 id="more-h">Okumaya devam</h2>
          <div className="side">
            <p className="lead">Yemek firması seçerken, menü planlarken işinize yarayacak diğer notlarımız.</p>
          </div>
        </div>

        <Link prefetch={false} className="nx rv" href={`/blog/${next.slug}/`}>
          <span className="im">
            <img {...img(next.image, "(max-width: 820px) 100vw, 55vw")} alt={next.imageAlt} loading="lazy" decoding="async" />
          </span>
          <span className="nx-b">
            <small>
              Sıradaki yazı · {next.readTime} okuma
            </small>
            <b>{next.title}</b>
            <span>{next.description}</span>
            <i>
              Okumaya başla <span aria-hidden="true">→</span>
            </i>
          </span>
        </Link>

        <ol className="ix rv">
          {rest.map((p) => (
            <li key={p.slug}>
              <Link prefetch={false} href={`/blog/${p.slug}/`}>
                <time dateTime={p.dateIso}>{p.date}</time>
                <b>{p.title}</b>
                <span>{p.readTime}</span>
                <i aria-hidden="true">→</i>
              </Link>
            </li>
          ))}
          <li className="ix-all">
            <Link prefetch={false} href="/blog/">
              <time>Tüm yazılar</time>
              <b>Mutfaktan yazıların hepsi</b>
              <span>{BLOG_POSTS.length} yazı</span>
              <i aria-hidden="true">→</i>
            </Link>
          </li>
        </ol>
      </div>
    </section>
  );
}
