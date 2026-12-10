"""public/img/*.jpg -> ayni adla .webp (en fazla 1400px), -960.webp (genisse) ve -640.webp (telefon).
Yeni fotograf ekleyince calistirin:  python scripts/optimize-images.py
Genislikler site.js ve lib/img.ts icindeki W tablosuna da yazilmali."""
import glob, os
from PIL import Image
for f in sorted(glob.glob(os.path.join("public", "img", "*.jpg"))):
    base = f[:-4]
    im = Image.open(f).convert("RGB")
    # hero tam ekran ve 1.1 olcekli gosterilir: yuksek kalite + keskin alt ornekleme
    hero = os.path.basename(base).startswith("hero-")
    q_full, q_small = (90, 82) if hero else (74, 72)
    opts = dict(method=6, sharp_yuv=True) if hero else dict(method=6)
    full = im if im.width <= 1400 else im.resize((1400, round(im.height * 1400 / im.width)), Image.LANCZOS)
    full.save(base + ".webp", "WEBP", quality=q_full, **opts)
    if im.width > 960:
        md = im.resize((960, round(im.height * 960 / im.width)), Image.LANCZOS)
        md.save(base + "-960.webp", "WEBP", quality=q_small, **opts)
    sm = im.resize((640, round(im.height * 640 / im.width)), Image.LANCZOS)
    sm.save(base + "-640.webp", "WEBP", quality=q_small, **opts)
    print(os.path.basename(base), full.width, os.path.getsize(f) // 1024, "KB ->", os.path.getsize(base + ".webp") // 1024, "/", os.path.getsize(base + "-640.webp") // 1024, "KB")
