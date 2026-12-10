"use client";

import Script from "next/script";
import { img } from "@/lib/img";
import Link from "next/link";
import { useEffect, useRef } from "react";

/*
  Blog sayfalarında içeriğin iki yanında dikey (160x600) reklam alanları.

  Google AdSense:
    .env.local içine yazın, sonra yeniden build alın:
      NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
      NEXT_PUBLIC_ADSENSE_SLOT_LEFT=1234567890
      NEXT_PUBLIC_ADSENSE_SLOT_RIGHT=1234567890
  Bu değerler yoksa iki yanda firmanın kendi hizmet reklamları (marka reklamı) görünür.
*/

const CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "";
const SLOTS = {
  left: process.env.NEXT_PUBLIC_ADSENSE_SLOT_LEFT ?? "",
  right: process.env.NEXT_PUBLIC_ADSENSE_SLOT_RIGHT ?? "",
};

type Side = "left" | "right";

const HOUSE: Record<Side, { img: string; alt: string; kicker: string; title: string; text: string; price: string; href: string; cta: string }> = {
  left: {
    img: "/img/s-kurumsal.jpg",
    alt: "Kurumsal açık büfe yemek servisi",
    kicker: "Kurumsal yemek",
    title: "Fabrikanıza her gün sıcak tabldot",
    text: "Günde 50 kişiden başlar. Diyetisyen onaylı, gramajı sabit menü.",
    price: "185 ₺",
    href: "/kurumsal-yemek/",
    cta: "Teklif al",
  },
  right: {
    img: "/img/s-davet.jpg",
    alt: "Düğün ve davet catering sunumu",
    kicker: "Düğün ve davet",
    title: "20 kişilik kokteylden 1.500 kişilik düğüne",
    text: "Tadım, servis ekibi, masa ve örtü dahil.",
    price: "950 ₺",
    href: "/dugun-ve-davet-catering/",
    cta: "Tarih sor",
  },
};

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

function AdSenseUnit({ slot }: { slot: string }) {
  const pushed = useRef(false);
  useEffect(() => {
    if (pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* reklam engelleyici vb. */
    }
  }, []);
  return (
    <ins
      className="adsbygoogle"
      style={{ display: "inline-block", width: 160, height: 600 }}
      data-ad-client={CLIENT}
      data-ad-slot={slot}
    />
  );
}

function HouseAd({ side }: { side: Side }) {
  const a = HOUSE[side];
  return (
    <Link prefetch={false} className="hous" href={a.href}>
      <img {...img(a.img, "160px")} alt={a.alt} loading="lazy" decoding="async" />
      <span className="hous-b">
        <small>{a.kicker}</small>
        <b>{a.title}</b>
        <span>{a.text}</span>
        <em>
          kişi başı <strong>{a.price}’den</strong>
        </em>
        <i>
          {a.cta} <span aria-hidden="true">→</span>
        </i>
      </span>
    </Link>
  );
}

function Rail({ side }: { side: Side }) {
  const slot = SLOTS[side];
  return (
    <aside className={`adrail adrail-${side}`} aria-label="Reklam">
      <div className="adrail-in">
        <span className="adrail-lb">Reklam</span>
        {CLIENT && slot ? <AdSenseUnit slot={slot} /> : <HouseAd side={side} />}
      </div>
    </aside>
  );
}

/** İçeriği sarar; iki yandaki boşluğa reklam koyar. wide: içerik 1240px genişliğindeyse (blog listesi). */
export default function AdRails({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <div className={`adzone${wide ? " wide" : ""}`}>
      {CLIENT && (
        <Script
          id="adsense"
          async
          strategy="afterInteractive"
          crossOrigin="anonymous"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${CLIENT}`}
        />
      )}
      {children}
      <Rail side="left" />
      <Rail side="right" />
    </div>
  );
}
