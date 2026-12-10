// next build (output: "export") sonrası: Next, link ön yüklemesi için
// /sayfa/__next.sayfa.__PAGE__.txt adını istiyor ama dosyayı /sayfa/__next.sayfa/__PAGE__.txt olarak yazıyor.
// Bu uyumsuzluk konsolda 404 hatası üretiyor; dosyaları beklenen adla da kopyalıyoruz.
import { readdirSync, statSync, copyFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";
let n = 0;
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      const files = [];
      const collect = (d) => {
        for (const f of readdirSync(d)) {
          const q = join(d, f);
          statSync(q).isDirectory() ? collect(q) : files.push(q);
        }
      };
      collect(p);
      for (const f of files) {
        const flat = relative(dir, f).split(sep).join(".");
        copyFileSync(f, join(dir, flat));
        n++;
      }
    } else walk(p);
  }
};
walk(OUT);
console.log(`fix-export: ${n} RSC segment dosyası kopyalandı`);
