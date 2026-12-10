import type { MetadataRoute } from "next";
import { BLOG_POSTS, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const img = (f: string) => `${SITE_URL}/img/${f}.jpg`;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes: { path: string; priority: number; changeFrequency: "weekly" | "monthly"; images?: string[] }[] = [
    {
      path: "/",
      priority: 1.0,
      changeFrequency: "weekly",
      images: ["hero-1", "hero-2", "hero-3", "p-uretim", "s-davet", "s-kurumsal", "g-1", "g-2", "g-3", "g-4", "g-5"].map(img),
    },
    { path: "/beylikduzu-catering/", priority: 0.95, changeFrequency: "weekly", images: [img("hero-1"), img("p-uretim")] },
    { path: "/kurumsal-yemek/", priority: 0.9, changeFrequency: "weekly", images: [img("s-kurumsal")] },
    { path: "/dugun-ve-davet-catering/", priority: 0.9, changeFrequency: "weekly", images: [img("s-davet")] },
    { path: "/menuler-ve-fiyatlar/", priority: 0.9, changeFrequency: "weekly", images: [img("p-menu")] },
    { path: "/okul-ve-yurt-yemegi/", priority: 0.85, changeFrequency: "monthly", images: [img("s-okul")] },
    { path: "/hastane-diyet-yemegi/", priority: 0.85, changeFrequency: "monthly", images: [img("s-hastane")] },
    { path: "/santiye-yemegi/", priority: 0.85, changeFrequency: "monthly", images: [img("s-saha")] },
    { path: "/hakkimizda/", priority: 0.8, changeFrequency: "monthly", images: [img("hero-3"), img("p-kalite")] },
    { path: "/iletisim/", priority: 0.8, changeFrequency: "monthly" },
    { path: "/blog/", priority: 0.75, changeFrequency: "weekly" },
    ...BLOG_POSTS.map((p) => ({
      path: `/blog/${p.slug}/`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
      images: [`${SITE_URL}${p.image}`],
    })),
  ];

  return routes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
    images: r.images,
  }));
}
