// /img/x.jpg -> WebP + telefon boyu (srcset). Dosyalar: scripts/optimize-images.py
// Orijinal .jpg'ler yalnızca sosyal medya (Open Graph) görselleri için durur.
const W: Record<string, number> = {
  "hero-1": 1400, "hero-2": 1400, "hero-3": 1400,
  "s-davet": 1200, "s-hastane": 1000, "s-kurumsal": 1000, "s-okul": 1000, "s-saha": 1000,
};

export function img(src: string, sizes = "100vw") {
  const base = src.replace(/\.(jpe?g|webp)$/, "");
  const name = base.split("/").pop() ?? "";
  const w = W[name] ?? 900;
  const mid = w > 960 ? `, ${base}-960.webp 960w` : "";
  return { src: `${base}.webp`, srcSet: `${base}-640.webp 640w${mid}, ${base}.webp ${w}w`, sizes };
}
