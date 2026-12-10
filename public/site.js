/* Sofra Catering · sayfa etkileşimleri (slider, sayaçlar, galeri, hesaplayıcı, form, şablon paneli).
   Next.js tarafında components/SiteScript.tsx bu dosyayı sayfa hidrasyondan sonra yükler. */
(async()=>{
/* kurulum parça parça yapılır; aralarda tarayıcıya nefes aldırılır (uzun görev / TBT olmasın) */
const breathe=()=>new Promise(r=>setTimeout(r,0));
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const tl=n=>Math.round(n).toLocaleString("tr-TR")+" ₺";
/* görseller: WebP + telefon boyu; dosyalar scripts/optimize-images.py ile üretilir */
const IW={"hero-1":1400,"hero-2":1400,"hero-3":1400,"s-davet":1200,"s-hastane":1000,"s-kurumsal":1000,"s-okul":1000,"s-saha":1000};
const img=(n,sz)=>{const w=IW[n]||900;return 'src="/img/'+n+'.webp" srcset="/img/'+n+'-640.webp 640w, '+(w>960?'/img/'+n+'-960.webp 960w, ':'')+'/img/'+n+'.webp '+w+'w" sizes="'+(sz||'100vw')+'" decoding="async"'};
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const arrow='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

/* ---------- template settings ---------- */
const PRESETS=[
 {id:"domates",label:"Domates",color:"#cf3a20",name:"Sofra Catering",phone:"0555 555 55 55",mail:"teklif@sofracatering.com",city:"İstanbul",addr:"Beylikdüzü Organize Sanayi Bölgesi, 4. Cadde No: 12"},
 {id:"biber",label:"Biber",color:"#9e1b32",name:"Kazan Mutfak",phone:"0555 555 12 34",mail:"merhaba@kazanmutfak.com",city:"İzmir",addr:"Atatürk Sanayi Sitesi, 2. Blok No: 8"},
 {id:"zeytin",label:"Zeytin",color:"#4d6b25",name:"Zeytin Yemek",phone:"0555 555 98 76",mail:"satis@zeytinyemek.com",city:"Bursa",addr:"Nilüfer OSB, Mavi Cadde No: 5"}
];
const KEYS=["name","phone","mail","city","addr"];
const DEF_NAME=PRESETS[0].name;
let cfg;
try{cfg=JSON.parse(localStorage.getItem("catering-tpl-v4"))}catch(e){}
if(!cfg||!cfg.color)cfg={...PRESETS[0]};
const save=()=>{try{localStorage.setItem("catering-tpl-v4",JSON.stringify(cfg))}catch(e){}};
const waNum=()=>"90"+(cfg.phone||"").replace(/\D/g,"").replace(/^0/,"");
const apply=()=>{
  document.documentElement.style.setProperty("--brand",cfg.color);
  KEYS.forEach(k=>$$('[data-k="'+k+'"]').forEach(el=>el.textContent=cfg[k]||""));
  const nm=(cfg.name||"Firma").trim(),sp=nm.indexOf(" ");
  $$('[data-k="logo"]').forEach(el=>{el.textContent=sp>0?nm.slice(0,sp):nm;if(sp>0){const e=document.createElement("em");e.textContent=nm.slice(sp+1);el.append(e)}});
  KEYS.forEach(k=>{const i=$("#t-"+k);if(i&&document.activeElement!==i)i.value=cfg[k]||""});
  if($("#t-color"))$("#t-color").value=cfg.color;
  if($("#t-hex"))$("#t-hex").textContent=cfg.color;
  $$("#presets button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.id===cfg.id));
  if($("#wa"))$("#wa").href="https://wa.me/"+waNum();
  if($("#wiz-send")){const u=new URL($("#wiz-send").href);$("#wiz-send").href="https://wa.me/"+waNum()+u.search}
  if(!window.__t0)window.__t0=document.title;
  document.title=window.__t0.split(DEF_NAME).join(cfg.name||DEF_NAME);
  const c=/^#[0-9a-f]{6}$/i.test(cfg.color)?cfg.color:"#cf3a20";
  const fav='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path d="M5.5 28.5a14.5 14.5 0 0 1 29 0z" fill="'+c+'"/><circle cx="20" cy="13.2" r="2.3" fill="'+c+'"/><rect x="2.5" y="30.6" width="35" height="4" rx="2" fill="'+c+'"/><path d="M20.6 11.4c.3-4.7 3.3-7.7 8.2-8.1-.4 4.7-3.4 7.7-8.2 8.1z" fill="#1b1915"/></svg>';
  const fv=$("#fav")||$('link[rel~="icon"]');if(fv)fv.href="data:image/svg+xml,"+encodeURIComponent(fav);
};
if($("#presets")){
  $("#presets").innerHTML=PRESETS.map(p=>'<button type="button" data-id="'+p.id+'"><i style="background:'+p.color+'"></i>'+esc(p.label)+'</button>').join("");
  $("#presets").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;cfg={...PRESETS.find(p=>p.id===b.dataset.id)};save();apply()});
}
KEYS.forEach(k=>{const i=$("#t-"+k);if(i)i.addEventListener("input",e=>{cfg[k]=e.target.value;cfg.id="custom";save();apply()})});
if($("#t-color"))$("#t-color").addEventListener("input",e=>{cfg.color=e.target.value;cfg.id="custom";save();apply()});
if($("#t-reset"))$("#t-reset").addEventListener("click",()=>{cfg={...PRESETS[0]};save();apply()});
const tpb=$("#tp-btn"),tp=$("#tp");
if(tpb&&tp){
  tpb.addEventListener("click",()=>{const o=tp.classList.toggle("open");tpb.setAttribute("aria-expanded",o)});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&tp.classList.contains("open")){tp.classList.remove("open");tpb.setAttribute("aria-expanded","false");tpb.focus()}});
}

/* ---------- buttons: rolling label + arrow box ---------- */
const enh=()=>$$(".btn:not([data-e])").forEach(b=>{
  b.dataset.e=1;const txt=b.textContent.trim();
  b.textContent="";const l=document.createElement("span");l.className="lbl";l.dataset.t=txt;const s=document.createElement("span");s.textContent=txt;l.append(s);b.append(l);
  if(b.hasAttribute("data-ic")){const i=document.createElement("i");i.className="ic";i.setAttribute("aria-hidden","true");i.innerHTML=arrow;b.append(i);b.classList.add("has-ic")}
});
new MutationObserver(enh).observe(document.body,{childList:true,subtree:true});enh();

/* ---------- nav ---------- */
const nav=$("#nav");
if(nav){
  const onScroll=()=>nav.classList.toggle("solid",scrollY>40);
  addEventListener("scroll",onScroll,{passive:true});onScroll();
  const burger=$("#burger"),mob=$("#mob");
  if(burger)burger.addEventListener("click",()=>{const o=nav.classList.toggle("open");burger.setAttribute("aria-expanded",o)});
  if(mob)mob.addEventListener("click",e=>{if(e.target.closest("a")){nav.classList.remove("open");if(burger)burger.setAttribute("aria-expanded","false")}});
}

/* ---------- hero ---------- */
const SL=[
 ["Öğlen 12.00'de 4.500 tabak masada","Sabah 06.00'da yanan ocaklardan fabrika, okul ve hastane yemekhanelerine; her gün aynı saatte, aynı sıcaklıkta."],
 ["Davetin mutfağını biz düşünelim","Tadımdan son çaya kadar menü, servis ekibi, masa ve ekipman. 20 kişilik toplantıdan 1.500 kişilik düğüne."],
 ["Aynı reçete, aynı gramaj, her gün","Her tencere tartılır, her partiden numune alınır, her araç ısı kaydıyla yola çıkar."]
];
const slides=$$(".slide"),tabs=$$("#hnav .t"),hero=$(".hero");
if(hero&&slides.length&&tabs.length&&$("#h-title")){
  let cur=0;
  const words=s=>s.split(" ").map((w,i)=>'<span class="w" style="animation-delay:'+(i*.05).toFixed(2)+'s">'+esc(w)+'</span>').join(" ");
  const go=i=>{
    cur=(i+SL.length)%SL.length;hero.classList.add("moved");
    slides.forEach((s,k)=>s.classList.toggle("on",k===cur));
    tabs.forEach((t,k)=>{t.classList.toggle("on",k===cur);t.classList.toggle("done",k<cur);const b=t.querySelector(".bar i");b.style.animation="none";b.offsetWidth;b.style.animation=""});
    $("#h-title").innerHTML=words(SL[cur][0]);
    $("#hlab").innerHTML="<b>"+(cur+1)+"/"+SL.length+"</b><span>"+esc(tabs[cur].textContent.trim())+"</span>";
    const sub=$("#h-sub");sub.textContent=SL[cur][1];sub.style.animation="none";sub.offsetWidth;sub.style.animation="";
  };
  tabs.forEach(t=>{t.addEventListener("click",()=>go(+t.dataset.i));t.querySelector(".bar i").addEventListener("animationend",()=>go(cur+1))});
  $("#h-prev").addEventListener("click",()=>go(cur-1));$("#h-next").addEventListener("click",()=>go(cur+1));
  hero.addEventListener("focusin",()=>hero.classList.add("paused"));hero.addEventListener("focusout",()=>hero.classList.remove("paused"));
  const lateSlides=()=>slides.forEach(s=>{const im=s.querySelector("img[data-src]");if(im){im.srcset=im.dataset.srcset;im.src=im.dataset.src;im.removeAttribute("data-src")}});
  if(document.readyState==="complete")setTimeout(lateSlides,1500);else addEventListener("load",()=>setTimeout(lateSlides,1500),{once:true});
  let tx=null;
  hero.addEventListener("touchstart",e=>{tx=e.touches[0].clientX},{passive:true});
  hero.addEventListener("touchend",e=>{if(tx===null)return;const dx=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(dx)>50)go(cur+(dx<0?1:-1))},{passive:true});
}

/* today's menu card (by local weekday; Sunday shows Monday) */
if($("#td-date")&&$("#td-menu")){
  const WEEK=[
   ["Ezogelin çorbası","Etli kuru fasulye","Şehriyeli pirinç pilavı","Cacık"],
   ["Mercimek çorbası","Tavuk sote","Bulgur pilavı","Sütlaç"],
   ["Yayla çorbası","Karnıyarık","Şehriyeli pirinç pilavı","Mevsim salata"],
   ["Domates çorbası","Izgara köfte, közlenmiş biber","Patates püresi","Revani"],
   ["Tarhana çorbası","Fırın tavuk","Sebzeli bulgur","Ayran"],
   ["Mantar çorbası","Etli nohut","Pirinç pilavı","Kemalpaşa tatlısı"]
  ];
  const now=new Date();let dd=new Date(now);if(dd.getDay()===0)dd.setDate(dd.getDate()+1);
  const wm=WEEK[(dd.getDay()+6)%7];
  $("#td-date").textContent=(now.getDay()===0?"Yarın, ":"")+dd.toLocaleDateString("tr-TR",{day:"numeric",month:"long",weekday:"long"});
  $("#td-menu").innerHTML=["Çorba","Ana yemek","Yanında","Tatlı / ek"].map((k,i)=>'<div><dt>'+k+'</dt><dd>'+wm[i]+'</dd></div>').join("");
}

await breathe();
/* ---------- dish ticker ---------- */
if($("#mq1")){
  const DISH=[["Çorba","Mercimek"],["Ana yemek","Etli kuru fasulye"],["Ana yemek","Tavuk sote"],["Zeytinyağlı","Taze fasulye"],["Tatlı","Fırın sütlaç"],["Pilav","İç pilav"],["Ana yemek","Karnıyarık"],["Izgara","Köfte"],["Tatlı","Revani"],["Çorba","Ezogelin"],["Ana yemek","Etli nohut"],["Tatlı","Kemalpaşa"]];
  $("#mq1").innerHTML=[...DISH,...DISH].map(x=>'<span><small>'+x[0]+'</small>'+x[1]+"</span>").join("");
}

await breathe();
/* ---------- accordion stats ---------- */
const ST=[
 [4500,"","Öğün, her gün","Sabah 06.00'da başlayan üretim, öğlen sıcak teslim.","p-uretim","plates","Merkez mutfak porsiyonlama"],
 [18,"","Yıl","2008'de 200 kişilik tek bir fabrika ile başladık.","hero-3","years","Kazanlarda günlük yemek üretimi"],
 [120,"","Kurumsal müşteri","Fabrika, okul, hastane ve plazalarda sürekli hizmet.","s-kurumsal","bars","Kurumsal açık büfe servisi"],
 [96,"%","Sözleşme yenileme","Müşterilerimizin çoğu ikinci yıla devam ediyor.","p-servis","ring","Profesyonel servis ekibi"]
];
const fmt=(n,s)=>(s==="%"?"%":"")+n.toLocaleString("tr-TR");
const count=b=>{if(!b||b.dataset.done)return;b.dataset.done=1;const n=+b.dataset.n,sfx=b.dataset.s;if(RM){b.textContent=fmt(n,sfx);return}const t0=performance.now();const f=t=>{const p=Math.min(1,(t-t0)/1400),e=1-Math.pow(1-p,3);b.textContent=fmt(Math.round(n*e),sfx);if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
let its=[];let accUser=false,accSeen=false;
if($("#acc")){
  $("#acc").innerHTML=ST.map((s,i)=>'<button type="button" class="it'+(i?'':' on')+'" aria-expanded="'+(!i)+'"><img '+img(s[4],'(max-width:640px) 100vw, 45vw')+' alt="'+esc(s[6])+'" loading="lazy"><span class="tint"></span><span class="vl">'+s[2]+'</span><span class="ib"><small>'+s[6]+'</small><span><b data-n="'+s[0]+'" data-s="'+s[1]+'">0</b><h3>'+s[2]+'</h3><p>'+s[3]+'</p></span></span></button>').join("");
  its=$$("#acc .it");
  const openAcc=i=>{its.forEach((x,k)=>{x.classList.toggle("on",k===i);x.setAttribute("aria-expanded",k===i)});if(accSeen)count(its[i].querySelector("b"))};
  its.forEach((x,i)=>{x.addEventListener("click",()=>{accUser=true;openAcc(i)});x.addEventListener("mouseenter",()=>{if(matchMedia("(hover:hover)").matches){accUser=true;openAcc(i)}})});
  let accI=0;setInterval(()=>{if(!accUser&&accSeen&&!RM&&document.visibilityState==="visible"){accI=(accI+1)%its.length;openAcc(accI)}},4000);
}

await breathe();
/* ---------- sectors ---------- */
if($("#bento")){
  const SEC=[
   ["s-davet","Düğün ve davetler","Tadım günü, masa düzeni, servis ekibi ve gece yarısı çorbası dahil.","20 – 1.500 kişi","Düğün / nişan","/dugun-ve-davet-catering/","Düğün ve özel davet catering masa düzeni"],
   ["s-kurumsal","Fabrika ve ofis","Vardiya saatine göre üç öğüne kadar; doyurucu, her hafta değişen tabldot.","Günde 50 kişiden","Kurumsal günlük yemek","/kurumsal-yemek/","Fabrika ve ofis kurumsal günlük yemek servisi"],
   ["s-okul","Okul ve yurt","Yaşa göre porsiyon, diyetisyen onaylı haftalık menü, velilere aylık liste.","MEB ihalelerine uygun","Okul / yurt yemeği","/okul-ve-yurt-yemegi/","Okul ve yurt öğrencileri için günlük yemek"],
   ["s-hastane","Hastane","Hasta, personel ve refakatçi için ayrı etiketli tepsiler.","Tuzsuz, diyabetik, yumuşak","Hastane / diyet menü","/hastane-diyet-yemegi/","Hastane diyet ve personel yemek hizmeti"],
   ["s-saha","Şantiye ve saha","Uzak sahalara sıcak kalan termoboxlarla sabah ve öğle.","Şehir dışı dahil","Şantiye / saha yemeği","/santiye-yemegi/","Şantiye ve saha çalışanları için termobox yemek servisi"]
  ];
  $("#bento").innerHTML=SEC.map(s=>'<a class="card rv" href="'+s[5]+'" data-tur="'+esc(s[4])+'"><img '+img(s[0],'(max-width:560px) 100vw, (max-width:900px) 50vw, 33vw')+' alt="'+esc(s[6])+'" loading="lazy"><div class="tx"><small>'+s[3]+'</small><h3>'+s[1]+'</h3><p>'+s[2]+'</p></div><span class="go">'+arrow+'</span></a>').join("");
}

await breathe();
/* ---------- a day in the kitchen ---------- */
if($("#st-imgs")&&$("#steps")){
  const DAY=[
   ["05.30","Mal kabul","Sebze, et ve kuru gıda tartılır, sıcaklığı ölçülür; uymayan parti kapıdan geri döner.","Kayıt: tartı fişi ve giriş sıcaklığı","p-tedarik","Sabah 05.30 sebze ve et mal kabul kontrolü"],
   ["06.00","Ocaklar yanar","Reçeteler gramajla çıkar; çorba ve ana yemekler büyük kazanlarda pişmeye başlar.","Kayıt: pişirme sıcaklığı en az 75 °C","hero-3","Sabah 06.00 büyük kazanlarda yemek pişirme"],
   ["09.30","Tadım ve numune","Gıda mühendisi her yemekten tadar, 72 saat saklanacak numuneyi ayırır.","Kayıt: numune etiketi","p-kalite","Gıda mühendisi tadım ve şahit numune alma"],
   ["10.30","Porsiyonlama","Termoboxlar müşteri listesine göre dolar, etiketlenir, alerjenli tabaklar ayrılır.","Kayıt: porsiyon ve alerjen listesi","p-uretim","Termoboxlara hijyenik porsiyonlama"],
   ["11.00","Yola çıkış","Isı kayıtlı araçlar rotaya göre çıkar; her teslimde sıcaklık yeniden ölçülür.","Kayıt: araç ısı çıktısı","s-saha","Isı kontrollü araçlarla sıcak yemek sevkiyatı"],
   ["12.00","Servis","Servis ekibimiz dağıtımı yapar, artan yemek miktarını not eder.","Kayıt: teslim ve artan miktar","p-servis","Öğlen 12.00 yemekhanede sıcak servis"],
   ["15.00","Yarının menüsü","Günün geri bildirimi okunur, ertesi günün siparişi ve menüsü kesinleşir.","Kayıt: müşteri geri bildirimi","p-menu","Diyetisyen ve aşçıbaşı ile yarının menü planlaması"]
  ];
  $("#st-imgs").innerHTML=DAY.map((d,i)=>'<img '+img(d[4],'(max-width:860px) 100vw, 50vw')+' alt="'+esc(d[5])+'" loading="lazy"'+(i?'':' class="on"')+'>').join("");
  if($("#ticks"))$("#ticks").innerHTML=Array.from({length:12},(_,i)=>'<line x1="50" y1="'+(i%3?7:6)+'" x2="50" y2="'+(i%3?11:15)+'" stroke="#1b1915" stroke-width="'+(i%3?2:3.5)+'" transform="rotate('+i*30+' 50 50)"/>').join("");
  $("#steps").insertAdjacentHTML("beforeend",DAY.map((d,i)=>'<li class="st'+(i?'':' on')+'" data-i="'+i+'"><time>'+d[0]+'</time><h3>'+d[1]+'</h3><p>'+d[2]+'</p><small>'+d[3]+'</small></li>').join(""));
  const sts=$$("#steps .st"),stImgs=$$("#st-imgs img");let di=-1;
  const setDay=i=>{
    if(i===di)return;di=i;const d=DAY[i],[h,m]=d[0].split(".").map(Number),t=h*60+m;
    if($("#hh"))$("#hh").style.transform="rotate("+(t/2)+"deg)";
    if($("#mh"))$("#mh").style.transform="rotate("+(t*6)+"deg)";
    stImgs.forEach((im,k)=>im.classList.toggle("on",k===i));
    sts.forEach((x,k)=>x.classList.toggle("on",k===i));
    if($("#cap"))$("#cap").innerHTML="<time>"+d[0]+"</time><b>"+esc(d[1])+"</b>";
    if($("#scnt"))$("#scnt").textContent=(i+1)+"/"+DAY.length;
    if($("#sbar"))$("#sbar").style.width=((i+1)/DAY.length*100)+"%";
    const st=sts[i];if($("#rail")&&st)$("#rail").style.height=Math.max(0,st.offsetTop+42-40)+"px";
  };
  sts.forEach((x,i)=>x.addEventListener("click",()=>setDay(i)));
  if("IntersectionObserver" in window){
    const dio=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)setDay(+en.target.dataset.i)}),{rootMargin:"-50% 0px -45% 0px"});
    sts.forEach(x=>dio.observe(x));
  }
  setDay(0);addEventListener("resize",()=>{const k=di;di=-1;setDay(k)});
}

await breathe();
/* ---------- packages + calculator ---------- */
const PK={
 "Kurumsal":[
  {n:"Ekonomik tabldot",p:185,d:"Fabrika ve şantiyeler için doyurucu dört kap.",i:["Çorba, ana yemek, pilav ya da makarna","Salata ya da tatlı (sırayla)","Sınırsız ekmek ve ayran","Taşımalı servis"]},
  {n:"Standart tabldot",p:245,d:"Ofisler için her hafta değişen dengeli menü.",i:["Çorba ve iki ana yemek seçeneği","Zeytinyağlı ve salata bar","Tatlı ya da meyve","Yerinde servis personeli"],hot:1},
  {n:"Yönetici menüsü",p:390,d:"Toplantı salonu ve misafir yemekleri.",i:["Başlangıç, ana yemek, tatlı","Izgara ve balık seçenekleri","Porselen ve cam servis","Garson eşliğinde"]}
 ],
 "Düğün":[
  {n:"Klasik menü",p:950,d:"Masaya servisli dört kap düğün yemeği.",i:["Çorba ve soğuk mezeler","Et sote ya da tavuk şiş","İç pilav ve salata","Baklava ya da kadayıf"]},
  {n:"Açık büfe",p:1250,d:"Davetlinin kendi seçtiği geniş büfe.",i:["12 çeşit meze ve salata","3 sıcak ana yemek","Canlı pişirme istasyonu","Tatlı masası ve meyve"],hot:1},
  {n:"Gala",p:1850,d:"Masaya servis, şefin hazırladığı menü.",i:["Ara sıcak","Kuzu incik ya da bonfile","Düğün pastası","Gece yarısı çorbası"]}
 ],
 "Toplantı":[
  {n:"Kahve arası",p:140,d:"Yarım günlük toplantılar için.",i:["Çay, filtre kahve, su","İki çeşit tuzlu kurabiye","Mini poğaça ve kek","Kurulum ve toplama"]},
  {n:"Ayakta kokteyl",p:420,d:"Açılış ve lansmanlar, 90 dakika.",i:["10 çeşit kanepe","Mini tatlılar","Alkolsüz içecekler","Dolaşan garson servisi"],hot:1},
  {n:"Akşam yemeği",p:980,d:"Kongre ve yıl sonu yemekleri.",i:["Kokteyl ve oturmalı üç kap","Masa örtüsü ve süsleme","Kişiye özel menü kartı","Etkinlik sorumlusu"]}
 ]
};
const GROUPMAP={"Kurumsal":"Kurumsal günlük yemek","Düğün":"Düğün / nişan","Toplantı":"Toplantı / kokteyl"};
const allPk=Object.entries(PK).flatMap(([g,a])=>a.map(p=>({...p,g})));

if($("#tabs")&&$("#pks")){
  let tab=Object.keys(PK)[0];
  const drawTabs=()=>{
    $("#tabs").innerHTML=Object.keys(PK).map(k=>'<button type="button" role="tab" aria-selected="'+(k===tab)+'">'+k+'</button>').join("");
    $("#pks").innerHTML=PK[tab].map(p=>'<div class="pk'+(p.hot?' hot':'')+'">'+(p.hot?'<span class="tag">En çok tercih edilen</span>':'')+'<h3>'+p.n+'</h3><p class="d">'+p.d+'</p><div class="pr"><b>'+tl(p.p)+'</b><span>/ kişi başı</span></div><ul>'+p.i.map(x=>'<li>'+x+'</li>').join("")+'</ul><a class="btn block'+(p.hot?'':' ghost')+'" data-ic href="#hesap" data-pk="'+esc(p.n)+'">Hesapla</a></div>').join("");
  };
  $("#tabs").addEventListener("click",e=>{const b=e.target.closest("button");if(b){tab=b.textContent;drawTabs()}});
  $("#pks").addEventListener("click",e=>{const a=e.target.closest("[data-pk]");if(a&&$("#c-pk")){$("#c-pk").value=a.dataset.pk;calc()}});
  drawTabs();
}

if($("#f-pk")&&!$("#f-pk").dataset.filled){
  $("#f-pk").dataset.filled="1";
  $("#f-pk").insertAdjacentHTML("beforeend",allPk.map(p=>'<option value="'+esc(p.n)+'">'+esc(p.g)+' · '+esc(p.n)+'</option>').join(""));
}

const EX=[["ic","İçecek",35],["per","Ek garson",45],["ek","Masa, örtü, ekipman",60]];
const calc=()=>{
  if(!$("#c-pk")||!$("#c-n"))return;
  const p=allPk.find(x=>x.n===$("#c-pk").value)||allPk[0];
  const n=+$("#c-n").value;$("#c-nv").textContent=n.toLocaleString("tr-TR");
  const ex=$$("#c-ex input:checked").map(i=>EX.find(x=>x[0]===i.value));
  const per=p.p+ex.reduce((a,x)=>a+x[2],0),base=per*n;
  const rate=n>=1000?.1:n>=500?.07:n>=250?.04:0,disc=base*rate,tot=base-disc;
  $("#c-total").textContent=tl(tot);
  $("#c-rows").innerHTML='<div class="row2"><span>'+esc(p.n)+'</span><b>'+tl(p.p)+' × '+n.toLocaleString("tr-TR")+'</b></div>'+
    ex.map(x=>'<div class="row2"><span>'+x[1]+'</span><b>'+tl(x[2]*n)+'</b></div>').join("")+
    '<div class="row2"><span>Adet indirimi '+(rate?'(%'+Math.round(rate*100)+')':'(250 kişiden sonra)')+'</span><b>'+(rate?'−'+tl(disc):'—')+'</b></div>'+
    '<div class="row2"><span>Kişi başı</span><b>'+tl(tot/n)+'</b></div>';
};

if($("#c-pk")&&$("#c-ex")){
  $("#c-pk").innerHTML=Object.entries(PK).map(([g,a])=>'<optgroup label="'+esc(g)+'">'+a.map(p=>'<option value="'+esc(p.n)+'">'+esc(p.n)+' · '+tl(p.p)+'</option>').join("")+'</optgroup>').join("");
  $("#c-pk").value="Standart tabldot";
  $("#c-ex").innerHTML=EX.map(x=>'<label><input type="checkbox" value="'+x[0]+'">'+x[1]+' <span class="sample">+'+x[2]+' ₺</span></label>').join("");
  ["#c-pk","#c-n"].forEach(s=>$(s).addEventListener("input",calc));
  $("#c-ex").addEventListener("change",calc);
  if($("#c-go"))$("#c-go").addEventListener("click",ev=>{
    if(!$("#form")){return}
    const p=allPk.find(x=>x.n===$("#c-pk").value);
    if($("#f-pk"))$("#f-pk").value=p.n;
    if($("#f-kisi"))$("#f-kisi").value=$("#c-n").value;
    if($("#f-tur"))$("#f-tur").value=GROUPMAP[p.g]||"";
    const ex=$$("#c-ex input:checked").map(i=>EX.find(x=>x[0]===i.value)[1]);
    if($("#f-not"))$("#f-not").value=(ex.length?"Ekstralar: "+ex.join(", ")+". ":"")+"Tahmini tutar: "+$("#c-total").textContent;
    setTimeout(()=>$("#f-ad")?.focus({preventScroll:true}),600);
  });
  calc();
}

await breathe();
/* ---------- reviews (Google Reviews continuous marquee) ---------- */
if($("#rev")){
  const G_SVG='<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/></svg>';
  const REV=[
   ["Velilerden gelen yemek şikâyeti neredeyse bitti. Menüyü her ay önceden gönderiyorlar, biz de veli grubuna atıyoruz.","Ayşe Yılmaz","Yerel Rehber · Okul müdürü","2 hafta önce","#1a73e8"],
   ["Üç vardiyada da yemek bir kez bile geç gelmedi. Gece vardiyasına çorbayı ayrıca sıcak bırakıyorlar.","Selin Aksoy","Fabrika İK Müdürü","1 ay önce","#0f9d58"],
   ["Diyabetik ve tuzsuz tepsiler hasta adıyla etiketli geliyor. Denetimlerde bir kez bile not almadık.","Kerem Taş","Yerel Rehber · Hastane idari işler","2 ay önce","#e37400"],
   ["Şehir dışındaki şantiyemize her sabah sıcak geliyor. Ekip büyüyünce ertesi gün porsiyonu artırdılar.","Hakan Demir","Şantiye proje müdürü","3 ay önce","#a142f4"],
   ["Tadımda seçtiğimiz her şey düğünde aynısıydı. Gece yarısı çorbası hâlâ konuşuluyor.","Burak & Elif","Düğün, 320 davetli","4 ay önce","#d93025"]
  ];
  const card=r=>'<article class="g-rev"><div class="g-top"><span class="g-av" style="background:'+r[4]+'">'+esc(r[1].split(" ").map(w=>w[0]).join("").slice(0,2))+'</span><div class="g-who"><b>'+esc(r[1])+'</b><span>'+esc(r[2])+'</span></div>'+G_SVG+'</div><div class="g-meta"><span class="g-stars" aria-label="5 yıldız">★★★★★</span><span class="g-date">'+esc(r[3])+'</span></div><p>'+esc(r[0])+'</p></article>';
  $("#rev").innerHTML='<div class="rev-row">'+REV.map(card).join("")+REV.map(card).join("")+'</div>';
}

await breathe();
/* ---------- gallery + lightbox ---------- */
if($("#gal")){
  const GAL=[["g-1","Kanepeler, kokteyl"],["s-davet","Düğün masası"],["g-3","Açık büfe"],["g-2","Sunum tabağı"],["p-uretim","Gala tabakları"],["g-4","Davet salonu"],["g-5","Masaya servis"],["s-kurumsal","Kurumsal büfe"],["p-tedarik","Sabah mal kabulü"]];
  $("#gal").innerHTML=GAL.map((g,i)=>'<button type="button" data-i="'+i+'" style="--d:'+((i%3)*.12+Math.floor(i/3)*.06).toFixed(2)+'s"><img '+img(g[0],'(max-width:600px) 100vw, 33vw')+' alt="'+esc(g[1])+'" loading="lazy"><small>'+String(i+1).padStart(2,"0")+'</small><span>'+esc(g[1])+'<i aria-hidden="true">+</i></span></button>').join("");
  const gbs=$$("#gal button");
  if(!RM&&"IntersectionObserver" in window){
    const gio=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");gio.unobserve(en.target)}}),{rootMargin:"0px 0px -8% 0px"});
    gbs.forEach(b=>gio.observe(b));
    let gq=0;const par=()=>{gq=0;const vh=innerHeight;gbs.forEach(b=>{const r=b.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;const k=(r.top+r.height/2-vh/2)/vh;b.style.setProperty("--py",(k*-22).toFixed(1)+"px")})};
    addEventListener("scroll",()=>{if(!gq)gq=requestAnimationFrame(par)},{passive:true});par();
  }else gbs.forEach(b=>b.classList.add("in"));
  const lb=$("#lb");let li=0;
  if(lb){
    const show=(i,dir)=>{li=(i+GAL.length)%GAL.length;const im=$("#lb-img");im.removeAttribute("srcset");im.src="/img/"+GAL[li][0]+'.webp';im.alt=GAL[li][1];$("#lb-cap").textContent=GAL[li][1];$("#lb-n2").innerHTML="<b>"+String(li+1).padStart(2,"0")+"</b>/ "+String(GAL.length).padStart(2,"0");if(dir){im.classList.remove("sw","back");void im.offsetWidth;im.classList.add("sw");if(dir<0)im.classList.add("back")}};
    $("#gal").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;show(+b.dataset.i);if(lb.showModal)lb.showModal();else lb.setAttribute("open","")});
    $("#lb-x").addEventListener("click",()=>lb.close());$("#lb-p").addEventListener("click",()=>show(li-1,-1));$("#lb-n").addEventListener("click",()=>show(li+1,1));
    let lx=0;lb.addEventListener("touchstart",e=>{lx=e.touches[0].clientX},{passive:true});lb.addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-lx;if(Math.abs(dx)>50)show(li+(dx<0?1:-1),dx<0?1:-1)});
    lb.addEventListener("click",e=>{if(e.target===lb)lb.close()});
    lb.addEventListener("keydown",e=>{if(e.key==="ArrowRight")show(li+1,1);if(e.key==="ArrowLeft")show(li-1,-1)});
  }
}

await breathe();
/* ---------- faq + blog ---------- */
if($("#faq")&&!$("#faq").children.length){
  const FAQ=[
   ["En az kaç kişiye yemek veriyorsunuz?","Davetlerde 20, günlük kurumsal yemekte 50 kişiden başlıyoruz. Daha küçük gruplar için kutu menümüz var."],
   ["Mutfağımız yok, olur mu?","Olur. Taşımalı çalışırız: yemek bizde pişer, termoboxlarla gelir. Sizden yalnızca masa, sandalye ve bir dağıtım tezgâhı gerekir."],
   ["Ne kadar önceden haber vermeliyim?","Düğün ve galalarda 1–3 ay, kokteyl ve toplantılarda en az 1 hafta. Kurumsal sözleşmeler 5 iş gününde başlar."],
   ["Tadım ücretli mi?","100 kişiyi geçen düğünlerde ve bütün kurumsal sözleşmelerde 4 kişiye kadar tadım ücretsiz."],
   ["Vejetaryen, vegan, glütensiz?","Teklif sırasında söyleyin; ayrı etiketli tabak hazırlarız, ek ücret almayız."],
   ["Ödeme nasıl?","Etkinliklerde %30 kapora ile tarih kesinleşir, kalanı 3 gün önce ödenir. Kurumsal müşterilere ay sonunda fatura keseriz."]
  ];
  $("#faq").innerHTML=FAQ.map((f,i)=>'<details'+(i?'':' open')+'><summary>'+f[0]+'</summary><p>'+f[1]+'</p></details>').join("");
}
if($("#posts")){
  const POSTS=[
   ["p-kalite","3 Aralık 2026","6 dk","Toplu yemekte kişi başı fiyatı ne belirler?","/blog/toplu-yemekte-kisi-basi-fiyati-ne-belirler/","Merkez mutfakta kalite kontrol ve gıda mühendisi denetimi"],
   ["s-okul","18 Kasım 2026","5 dk","Okul menüsünde porsiyonu nasıl hesaplıyoruz","/blog/okul-menusunde-porsiyon-hesaplama/","Okul yemekhanesi için hazırlanan dengeli öğle yemeği menüsü"],
   ["p-tedarik","29 Ekim 2026","4 dk","Yemek firmasıyla sözleşmeden önce sorulacak 10 soru","/blog/yemek-firmasiyla-sozlesmeden-once-sorulacak-10-soru/","Sabah mal kabulünde taze sebze ve et kontrolü"]
  ];
  $("#posts").innerHTML=POSTS.map(p=>'<a class="post rv" href="'+p[4]+'"><div class="im"><img '+img(p[0],'(max-width:900px) 100vw, 33vw')+' alt="'+esc(p[5])+'" loading="lazy"></div><small>'+p[1]+' · '+p[2]+'</small><span><h3>'+p[3]+'</h3></span></a>').join("");
}

await breathe();
/* ---------- 3-step WhatsApp quick quote modal (zero-lag DOM reuse) ---------- */
{
  const W_TYPES=[
    ["Kurumsal günlük yemek","Fabrika, ofis ve plazalar"],
    ["Düğün / nişan","Oturmalı veya açık büfe"],
    ["Toplantı / kokteyl","Açılış, lansman, kahve arası"],
    ["Okul / yurt yemeği","MEB uyumlu günlük menü"],
    ["Hastane / diyet menü","Etiketli hasta ve personel"],
    ["Şantiye / saha yemeği","Termobox sıcak teslimat"]
  ];
  const W_COUNTS=[
    ["20 – 50 kişi","Butik grup & toplantı"],
    ["50 – 150 kişi","Orta ölçekli işletme"],
    ["150 – 300 kişi","Fabrika, okul & davet"],
    ["300 – 500 kişi","Büyük vardiya & organizasyon"],
    ["500+ kişi","Yerinde üretim & kurumsal"]
  ];
  const W_AREAS=[
    ["Beylikdüzü OSB","10–15 dk sıcak teslimat"],
    ["Beylikdüzü (Genel)","Beykent, Yakuplu, Gürpınar"],
    ["Esenyurt / Haramidere","15–25 dk sanayi & depo"],
    ["Büyükçekmece","20–25 dk okul & davet"],
    ["Avcılar / Başakşehir","20–30 dk düzenli rota"],
    ["Diğer İstanbul","Anadolu & Avrupa yakası"]
  ];
  const wState={step:1,type:W_TYPES[0][0],count:W_COUNTS[1][0],area:W_AREAS[0][0],extra:""};
  const wMsg=()=>`Merhaba, hızlı teklif almak istiyorum.\n• Hizmet: ${wState.type}\n• Kişi sayısı: ${wState.count}\n• Bölge: ${wState.area}${wState.extra?`\n• Not: ${wState.extra}`:""}\nFiyat ve örnek menü paylaşabilir misiniz?`;
  const dlg=document.createElement("dialog");
  dlg.className="wiz-modal";
  dlg.id="wiz-modal";
  dlg.setAttribute("aria-label","Hızlı WhatsApp Teklif Sihirbazı");
  const optHtml=(arr,attr)=>arr.map(([t,d])=>`<button type="button" class="wiz-opt" data-${attr}="${esc(t)}"><span><b>${esc(t)}</b><small>${esc(d)}</small></span><i aria-hidden="true">→</i></button>`).join("");
  dlg.innerHTML=`
    <div class="wiz">
      <div class="wiz-prog"><i id="wiz-bar" style="width:33.3%"></i></div>
      <div class="wiz-inner">
        <div class="wiz-top">
          <span class="wiz-kicker" id="wiz-kicker">Hızlı teklif · <b>1 / 3</b></span>
          <button class="wiz-x" type="button" id="wiz-x" aria-label="Kapat"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 5l14 14M19 5L5 19"/></svg></button>
        </div>
        <div class="wiz-pane on" data-pane="1">
          <h3>Hangi hizmet için teklif istiyorsunuz?</h3>
          <p class="wiz-sub">Seçtiğinizde bir sonraki adıma otomatik geçilir.</p>
          <div class="wiz-opts">${optHtml(W_TYPES,"wt")}</div>
        </div>
        <div class="wiz-pane" data-pane="2">
          <h3>Günlük veya etkinlik kişi sayısı?</h3>
          <p class="wiz-sub">Tahmini kişi aralığını seçin.</p>
          <div class="wiz-opts">${optHtml(W_COUNTS,"wc")}</div>
          <div class="wiz-nav"><button type="button" class="wiz-back" data-ws="1">← Hizmet seçimine dön</button></div>
        </div>
        <div class="wiz-pane" data-pane="3">
          <h3>Teslimat bölgeniz neresi?</h3>
          <p class="wiz-sub">Seçiminizle birlikte WhatsApp mesajınız hazır olur.</p>
          <div class="wiz-opts">${optHtml(W_AREAS,"wa")}</div>
          <div class="wiz-sum" id="wiz-sum"></div>
          <div class="wiz-nav">
            <button type="button" class="wiz-back" data-ws="2">← Kişi sayısını değiştir</button>
            <a class="btn wa-btn" id="wiz-send" href="#" target="_blank" rel="noopener" data-ic>WhatsApp'tan Gönder</a>
          </div>
        </div>
      </div>
    </div>`;
  document.body.appendChild(dlg);

  const panes=$$("#wiz-modal .wiz-pane");
  const syncWiz=()=>{
    const s=wState.step;
    $("#wiz-bar").style.width=(s*33.33).toFixed(1)+"%";
    $("#wiz-kicker").innerHTML=`Hızlı teklif · <b>${s} / 3</b>`;
    panes.forEach(p=>p.classList.toggle("on",+p.dataset.pane===s));
    $$("#wiz-modal [data-wt]").forEach(b=>b.classList.toggle("sel",b.dataset.wt===wState.type));
    $$("#wiz-modal [data-wc]").forEach(b=>b.classList.toggle("sel",b.dataset.wc===wState.count));
    $$("#wiz-modal [data-wa]").forEach(b=>b.classList.toggle("sel",b.dataset.wa===wState.area));
    $("#wiz-sum").innerHTML=`<span>Seçiminiz: <b>${esc(wState.type)}</b> · <b>${esc(wState.count)}</b> · <b>${esc(wState.area)}</b></span>${wState.extra?`<span>Not: <b>${esc(wState.extra)}</b></span>`:""}`;
    $("#wiz-send").href="https://wa.me/"+waNum()+"?text="+encodeURIComponent(wMsg());
  };
  const openWiz=(step=1)=>{wState.step=step;syncWiz();if(dlg.showModal)dlg.showModal();else dlg.setAttribute("open","")};
  const closeWiz=()=>{if(dlg.close)dlg.close();else dlg.removeAttribute("open")};
  $("#wiz-x").addEventListener("click",closeWiz);
  dlg.addEventListener("click",e=>{if(e.target===dlg)closeWiz()});
  dlg.addEventListener("click",e=>{
    const ws=e.target.closest("[data-ws]");if(ws){wState.step=+ws.dataset.ws;syncWiz();return}
    const wt=e.target.closest("[data-wt]");if(wt){wState.type=wt.dataset.wt;wState.step=2;syncWiz();return}
    const wc=e.target.closest("[data-wc]");if(wc){wState.count=wc.dataset.wc;wState.step=3;syncWiz();return}
    const wa=e.target.closest("[data-wa]");if(wa){wState.area=wa.dataset.wa;syncWiz();}
  });
  document.addEventListener("click",e=>{
    const a=e.target.closest('a[href="#teklif"],[data-open-wiz]');
    if(!a)return;
    e.preventDefault();
    if(a.id==="c-go"&&$("#c-pk")&&$("#c-n")){
      const p=allPk.find(x=>x.n===$("#c-pk").value);
      if(p)wState.type=GROUPMAP[p.g]||W_TYPES[0][0];
      wState.count=$("#c-n").value+" kişi";
      wState.extra=(p?p.n+" paketi, ":"")+"tahmini "+($("#c-total")?.textContent||"");
      openWiz(3);
    }else{
      wState.extra="";
      openWiz(1);
    }
  });
}

await breathe();
/* ---------- reveal on scroll ---------- */
if("IntersectionObserver" in window&&!RM){
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}}),{rootMargin:"0px 0px -6% 0px"});
  $$(".rv").forEach((el,i)=>{if(el.closest(".bento,.models,.blog"))el.style.transitionDelay=((i%4)*.06)+"s";io.observe(el)});
  if($("#acc")&&its.length){
    const ao=new IntersectionObserver(es=>{if(es[0].isIntersecting){accSeen=true;count(its.find(x=>x.classList.contains("on"))?.querySelector("b"));ao.disconnect()}},{threshold:.3});
    ao.observe($("#acc"));
  }
}else{
  $$(".rv").forEach(el=>el.classList.add("in"));
  accSeen=true;
  its.forEach(x=>count(x.querySelector("b")));
}

/* ---------- quote form ---------- */
if($("#form")&&$("#f-tarih")){
  const d=new Date();d.setDate(d.getDate()+1);
  const ymd=x=>x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0");
  $("#f-tarih").min=ymd(d);
  $("#form").addEventListener("submit",e=>{
    e.preventDefault();
    const v=id=>($("#f-"+id)?.value||"").trim(),errs={};
    if(v("ad").length<3)errs.ad="Adınızı ve soyadınızı yazın.";
    if(v("tel").replace(/\D/g,"").length<10)errs.tel="Telefon numarası eksik görünüyor.";
    if(v("mail")&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v("mail")))errs.mail="E-posta adresinde bir hata var.";
    if(!v("tur"))errs.tur="Hizmeti seçin.";
    if(!v("tarih"))errs.tarih="Tarihi seçin.";else if(v("tarih")<ymd(d))errs.tarih="En erken yarın olabilir.";
    if(!(+v("kisi")>=10))errs.kisi="En az 10 kişi.";
    ["ad","tel","mail","tur","tarih","kisi"].forEach(k=>{if($("#e-"+k))$("#e-"+k).textContent=errs[k]||"";if($("#f-"+k))$("#f-"+k).setAttribute("aria-invalid",!!errs[k])});
    const first=Object.keys(errs)[0];if(first){$("#f-"+first)?.focus();return}
    const [y,m,day]=v("tarih").split("-");
    const lines=["Merhaba, teklif almak istiyorum.","Ad: "+v("ad")+(v("firma")?" ("+v("firma")+")":""),"Telefon: "+v("tel"),"Hizmet: "+v("tur"),"Tarih: "+day+"."+m+"."+y,"Kişi: "+v("kisi"),v("pk")?"Paket: "+v("pk"):"",v("not")?"Not: "+v("not"):""].filter(Boolean);
    const ok=$("#ok");
    ok.innerHTML='<h3>Talebiniz hazır</h3><p>Bu demo sayfada form bir sunucuya gitmez; canlı sitede firmaya e-postayla ulaşır. İsterseniz şimdi WhatsApp ile gönderin:</p><p style="margin-top:10px;font-size:15px;white-space:pre-line" id="ok-sum"></p><div class="cta" style="margin-top:14px"><a class="btn" target="_blank" rel="noopener" id="ok-wa" data-ic>WhatsApp ile gönder</a><button type="button" class="btn ghost" id="ok-copy">Metni kopyala</button></div>';
    $("#ok-sum").textContent=lines.join("\n");
    $("#ok-wa").href="https://wa.me/"+waNum()+"?text="+encodeURIComponent(lines.join("\n"));
    $("#ok-copy").addEventListener("click",async ev=>{const b=ev.currentTarget,set=t=>{const l=b.querySelector(".lbl");if(l){l.dataset.t=t;l.firstChild.textContent=t}else b.textContent=t};try{await navigator.clipboard.writeText(lines.join("\n"));set("Kopyalandı")}catch(x){set("Kopyalanamadı")}});
    ok.classList.add("show");ok.scrollIntoView({block:"nearest",behavior:"smooth"});
  });
}

apply();
})();
