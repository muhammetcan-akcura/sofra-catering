import type { Metadata } from "next";

export const metadata: Metadata = { title: "Sayfa bulunamadı", robots: { index: false } };

export default function NotFound() {
  return (
    <main style={{ minHeight: "100svh", display: "grid", placeContent: "center", gap: 18, padding: 24, textAlign: "center" }}>
      <h1 style={{ fontSize: "clamp(40px,7vw,80px)" }}>Bu sayfa menüde yok</h1>
      <p className="lead">Aradığınız sayfa taşınmış ya da silinmiş olabilir.</p>
      <p><a className="btn" href="/">Ana sayfaya dön</a></p>
    </main>
  );
}
