"use client";

import { useEffect } from "react";

// public/site.js'i React hidrasyonu bittikten sonra bir kez yükler.
// Böylece script'in DOM'a yaptığı değişiklikler (slider, sayaçlar, galeri...) React ile çakışmaz.
export default function SiteScript() {
  useEffect(() => {
    if (document.getElementById("site-js")) return;
    const s = document.createElement("script");
    s.id = "site-js";
    s.src = "/site.js?v=9";
    document.body.appendChild(s);
  }, []);
  return null;
}
