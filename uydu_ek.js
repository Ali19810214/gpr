/* UYDU EK (s159, 15.12.2026) — ORBİTRA GİBİ ve UYDU ANALİZ GİBİ'nin ortak ek araçları.
   Sayfanın kendi kodundan SONRA yüklenir; sayfanın H (UY.Harita) nesnesini kullanır.
   Araçlar: 🔎 koordinat / yer ara + işaret · 🏷 yer adları + bulunduğun yerin adı · 🕰 eski yıllar (1975–bugün) + perde / oynat ·
   ⛰ kabartma (gölge, eğim, yükseklik, yerel kabartma, eş yükselti) · 🖼 eski harita bindir (resim / GeoTIFF / KMZ, 3 nokta) ·
   🎨 görüntü filtreleri · ⌖ çizgi + daire bul · 📏 ölçü (mesafe, alan, yön, buradan git, profil) · 🌍 KML / KMZ / GPX / GeoJSON ·
   📍 çekimler haritada (GPR / RADAR+ / PORTAL+ / KÜRE+ / Çekim Haritası) · 🔊 sesli yönlendirme · 🧭 pusula ile hedefe yürü · 🧾 rapor (PNG / PDF).
   Kaynaklar: Landsat GLS 1975-2010 (USGS / Esri ImageServer), Esri World Imagery Wayback 2014→, Sentinel-2 cloudless (EOX) 2016→,
   Terrarium yükseklik karoları (AWS), Esri yer adı / yol katmanı, OpenStreetMap Nominatim. */
"use strict";
(() => {
const EK = window.EK = {};
const SAYFA = /ORB/i.test(document.title) ? "orb" : "ua";
const $e = id => document.getElementById(id);
const esc = s => String(s == null ? "" : s).replace(/[<>&"]/g, c => ({"<": "&lt;", ">": "&gt;", "&": "&amp;", "\"": "&quot;"}[c]));
const oku = (k, v) => UY.oku("ek_" + k, v), yaz = (k, v) => UY.kaydet("ek_" + k, v);
const AYR = Object.assign({ad: true, yol: false, yerY: true, ses: false, cek: false, katSay: 100, demSay: 70, demAbart: 4, demMod: "golge", demEs: 5, fx: "", harSay: 70}, oku("ayar", {}));
const kayA = () => yaz("ayar", AYR);
const MB = 156543.03392;
const yon = (a, b, c, d) => { const r = Math.PI / 180, y = Math.sin((d - b) * r) * Math.cos(c * r), x = Math.cos(a * r) * Math.sin(c * r) - Math.sin(a * r) * Math.cos(c * r) * Math.cos((d - b) * r); return (Math.atan2(y, x) / r + 360) % 360; };
const hedefNokta = (la, lo, az, m) => { const R = 6371000, r = Math.PI / 180, d = m / R, t = az * r, p1 = la * r, l1 = lo * r, p2 = Math.asin(Math.sin(p1) * Math.cos(d) + Math.cos(p1) * Math.sin(d) * Math.cos(t)), l2 = l1 + Math.atan2(Math.sin(t) * Math.sin(d) * Math.cos(p1), Math.cos(d) - Math.sin(p1) * Math.sin(p2)); return [p2 / r, l2 / r]; };
const YONAD = a => ["kuzey", "kuzeydoğu", "doğu", "güneydoğu", "güney", "güneybatı", "batı", "kuzeybatı"][Math.round(((a % 360) + 360) % 360 / 45) % 8];
const mFmt = m => m >= 1000 ? (m / 1000).toFixed(2) + " km" : m >= 10 ? m.toFixed(0) + " m" : m.toFixed(1) + " m";
const alanFmt = a => a >= 10000 ? (a / 10000).toFixed(2) + " ha (" + Math.round(a).toLocaleString("tr-TR") + " m²)" : a.toFixed(1) + " m²";
function bildir(t, sn) { if (typeof bilgi === "function") return bilgi(t, sn); const b = $e("ekBildir"); b.innerHTML = t; b.style.display = "block"; clearTimeout(bildir.z); bildir.z = setTimeout(() => b.style.display = "none", (sn || 6) * 1000); }
function indir(ad, veri, tip) { const a = document.createElement("a"); a.href = URL.createObjectURL(veri instanceof Blob ? veri : new Blob([veri], {type: tip || "text/plain"})); a.download = ad; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); }
function dosyaSec(accept, coklu) { return new Promise(ok => { const i = document.createElement("input"); i.type = "file"; i.accept = accept; i.multiple = !!coklu; i.onchange = () => ok([...i.files]); i.click(); }); }

// ======================= STİL + ARAYÜZ =======================
const st = document.createElement("style");
st.textContent = `
#ekB,#ekL{position:absolute;z-index:4;display:grid;grid-auto-flow:column;gap:5px 6px;pointer-events:none}#ekB{right:10px;direction:rtl}#ekL{left:10px}
#ekB>*,#ekL>*{pointer-events:auto;direction:ltr;box-sizing:border-box;width:100%!important;height:100%!important;min-width:0;border-radius:11px!important;border:1px solid #4d7c0f!important;background:rgba(12,18,24,.9);color:#fff;font:400 18px/1 system-ui!important;display:flex;align-items:center;justify-content:flex-start;gap:8px;padding:0 11px 0 9px!important;cursor:pointer;user-select:none;touch-action:manipulation}
#ekB>* span.ya,#ekL>* span.ya{font:700 13px/1.05 system-ui;white-space:nowrap;letter-spacing:0}#ekB .ekY.ac{background:#65a30d}#ekL .yuv.ac{background:#2563eb}
#ekB.dar>*,#ekL.dar>*{flex-direction:column;justify-content:center;gap:2px;padding:0 1px!important;font-size:16px!important}#ekB.dar span.ya,#ekL.dar span.ya{font-size:9.5px}
.ekUst{flex-wrap:wrap;right:10px;pointer-events:none}.ekUst>*{pointer-events:auto;white-space:nowrap}
@media(max-width:700px){.ekUst{gap:5px!important}.ekUst .cip{padding:6px 9px;font-size:12px}}
#ekYer{position:absolute;left:50%;transform:translateX(-50%);top:6px;z-index:4;background:rgba(10,14,10,.82);color:#fff;border-radius:999px;padding:4px 12px;font:600 12px system-ui;max-width:70%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none;display:none}
#ekPan{position:absolute;left:0;right:0;bottom:0;max-height:72%;overflow:auto;background:#141a10;border-top:2px solid #65a30d;border-radius:16px 16px 0 0;z-index:9;display:none;padding:10px 12px 16px;color:#eef2e6;font:13px system-ui}
#ekPan h3{margin:2px 0 8px;font-size:16px;color:#d9f99d;display:flex;align-items:center;gap:8px}#ekPan h3 .ekK{margin-left:auto}
#ekPan .ekKutu{background:#1c2416;border:1px solid #39432a;border-radius:12px;padding:9px;margin:7px 0}
#ekPan .ekSat{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:5px 0}
#ekPan button,.ekBtn{background:#262e1c;color:#eef2e6;border:1px solid #4d5a37;border-radius:9px;padding:8px 11px;font:600 13px system-ui;cursor:pointer}
#ekPan button.m,.ekBtn.m{background:#3f6212;border-color:#65a30d}#ekPan button.ac{background:#65a30d;border-color:#65a30d}
#ekPan input,#ekPan select{background:#0f130b;border:1px solid #39432a;color:#eef2e6;border-radius:8px;padding:8px;font:inherit;min-width:0}
#ekPan input[type=range]{flex:1;padding:0}
#ekPan .ekNot{color:#b5c19f;font-size:12px;line-height:1.45}
#ekPan .ekIzg{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
#ekPan .ekIzg button{display:flex;flex-direction:column;align-items:center;gap:3px;padding:10px 4px;font-size:11px}
#ekPan .ekIzg button span{font-size:22px}
#ekPan .ekL{padding:8px;border:1px solid #39432a;border-radius:10px;margin:5px 0;cursor:pointer}
#ekYil{position:absolute;left:8px;right:62px;bottom:8px;z-index:5;background:rgba(10,14,10,.92);border:1px solid #65a30d;border-radius:12px;padding:6px 10px;display:none;color:#fff;font:12px system-ui}
#ekYil .ekYilU{display:flex;align-items:center;gap:6px}#ekYil input{flex:1}
#ekYil b{color:#fde047;font-size:14px}#ekYil button{background:#262e1c;color:#fff;border:1px solid #4d5a37;border-radius:8px;padding:5px 8px;font:600 12px system-ui}
#ekYil button.ac{background:#65a30d}
#ekPerde{position:absolute;top:0;bottom:0;width:4px;background:#fde047;z-index:4;display:none;cursor:ew-resize;box-shadow:0 0 6px #000}
#ekPerde i{position:absolute;top:50%;left:-16px;width:36px;height:36px;margin-top:-18px;border-radius:50%;background:#fde047;color:#000;display:flex;align-items:center;justify-content:center;font:900 14px system-ui;font-style:normal;touch-action:none}
#ekPerde span{position:absolute;top:8px;white-space:nowrap;background:rgba(0,0,0,.75);color:#fff;font:700 11px system-ui;padding:2px 6px;border-radius:6px}
#ekBildir{position:absolute;left:10px;right:10px;bottom:70px;z-index:8;background:rgba(10,14,10,.92);border:1px solid #65a30d;border-radius:10px;padding:8px 10px;display:none;color:#fff;font-size:12px}
#ekKart{position:absolute;left:10px;right:10px;top:60px;z-index:8;background:#141a10;border:1px solid #65a30d;border-radius:12px;padding:10px;display:none;color:#fff;font-size:13px;max-width:460px;margin:auto}
#ekPus{position:fixed;inset:0;z-index:50;background:#050805;color:#fff;display:none;flex-direction:column;align-items:center;justify-content:center;font-family:system-ui;text-align:center}
#ekPus .ok{width:62vmin;height:62vmin;border-radius:50%;border:4px solid #3f6212;position:relative;display:flex;align-items:center;justify-content:center}
#ekPus .ok i{position:absolute;width:0;height:0;border-left:9vmin solid transparent;border-right:9vmin solid transparent;border-bottom:30vmin solid #84cc16;top:2vmin;transform-origin:50% 29vmin;filter:drop-shadow(0 0 8px #84cc16)}
#ekPus .ok b{font-size:9vmin;z-index:1;text-shadow:0 2px 6px #000}
#ekPus .ust{font-size:18px;margin-bottom:16px;color:#d9f99d}#ekPus .alt{margin-top:16px;font-size:15px;color:#c7d2b5}
#ekPus button{margin:8px;background:#3f6212;color:#fff;border:0;border-radius:12px;padding:12px 20px;font:700 15px system-ui}
#ekProf{width:100%;height:150px;background:#0f130b;border-radius:8px}
`;
document.head.appendChild(st);
const GOV = H.cv.parentElement;
GOV.insertAdjacentHTML("beforeend", `<div id="ekB"><div class="ekY" id="ekAraB" title="Koordinat / yer ara">🔎</div><div class="ekY" id="ekYilB" title="Eski yıllar">🕰</div><div class="ekY" id="ekAdB" title="Yer adları">🏷</div><div class="ekY" id="ekAPB" title="Analiz perdesi: kaydır, altındaki yer görünsün">⇔</div><div class="ekY" id="ekArtiB" title="Araçlar" style="background:#3f6212">✚</div></div>
<div id="ekYer"></div><div id="ekAP" style="position:absolute;top:0;bottom:0;width:4px;background:#22d3ee;z-index:6;display:none;box-shadow:0 0 6px #000"><i style="position:absolute;top:32%;left:-18px;width:40px;height:40px;border-radius:50%;background:#22d3ee;color:#000;display:flex;align-items:center;justify-content:center;font:900 16px system-ui;font-style:normal;touch-action:none;cursor:ew-resize">⇔</i><span style="position:absolute;top:8px;right:8px;white-space:nowrap;background:rgba(0,0,0,.75);color:#22d3ee;font:700 11px system-ui;padding:2px 6px;border-radius:6px">analiz</span><span style="position:absolute;top:8px;left:8px;white-space:nowrap;background:rgba(0,0,0,.75);color:#fff;font:700 11px system-ui;padding:2px 6px;border-radius:6px">yer</span></div><div id="ekPerde"><i>⇔</i><span id="ekPerdeY"></span></div>
<div id="ekYil"><div class="ekYilU"><b id="ekYilAd">—</b><span id="ekYilK" style="flex:1;color:#c7d2b5;overflow:hidden;white-space:nowrap;text-overflow:ellipsis"></span><button id="ekYilOyn">▶</button><button id="ekYilMod">Perde</button><button id="ekYilAyr">⚙</button><button id="ekYilX">✕</button></div>
<div class="ekYilU"><button id="ekYilG">◀</button><input type="range" id="ekYilS" min="0" max="0" value="0"><button id="ekYilI">▶▶</button></div><div class="ekYilU" id="ekYilSay" style="display:none">Saydamlık <input type="range" id="ekYilSS" min="5" max="100" value="100"></div></div>
<div id="ekFxP" style="position:absolute;top:0;bottom:0;width:4px;background:#e879f9;z-index:6;display:none;box-shadow:0 0 6px #000"><i style="position:absolute;top:22%;left:-20px;width:44px;height:44px;border-radius:50%;background:#e879f9;color:#000;display:flex;align-items:center;justify-content:center;font:900 17px system-ui;font-style:normal;touch-action:none;cursor:ew-resize;box-shadow:0 0 8px #000">⇔</i><span style="position:absolute;top:8px;right:8px;white-space:nowrap;background:rgba(0,0,0,.78);color:#f5d0fe;font:700 11px system-ui;padding:2px 6px;border-radius:6px" id="ekFxPa">filtre</span><span style="position:absolute;top:8px;left:8px;white-space:nowrap;background:rgba(0,0,0,.78);color:#fff;font:700 11px system-ui;padding:2px 6px;border-radius:6px">normal</span></div><div id="ekBildir"></div><div id="ekKart"></div><div id="ekPan"></div>`);
document.body.insertAdjacentHTML("beforeend", `<div id="ekPus"><div class="ust" id="ekPusAd">Hedef</div><div class="ok"><i id="ekPusOk"></i><b id="ekPusM">—</b></div><div class="alt" id="ekPusY">Telefonu düz tut</div><div><button id="ekPusIzin">🧭 Pusulayı aç</button><button id="ekPusSes">🔔 Ses: açık</button><button id="ekPusX" style="background:#7f1d1d">✕ Kapat</button></div></div>`);
// düğme sütununun yeri: sayfanın kendi düğmelerinin altına
(() => { const b = $e("ekB"); if (SAYFA === "orb") $e("ekYil").style.bottom = "56px"; else {
  const ky = $e("konumY"); if (ky) { const y = $e("ekYer"); y.removeAttribute("style"); y.style.cssText = "position:static;transform:none;max-width:none;background:none;border-radius:0;padding:0;pointer-events:none;color:#bef264;font:600 12px system-ui;margin:-3px 0 5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:none"; ky.after(y); } } })();
// s350: yan düğmeler — hepsinin adı yazar, ekranın boyuna göre küçülür, sığmazsa yan sıraya geçer (kısa ekranda alttakiler ekranın dışında kalıyordu)
(() => { const AD = {bKonum: "Konumum", bAra: "Yer ara", bKaydet: "Kaydet", bResim: "Resim indir", ekAraB: "Koordinat", ekYilB: "Eski yıllar", ekAdB: "Yer adları", ekAPB: "Perde", spB: "Isı, nem", ekArtiB: "Ek araçlar", bCiz: "Alan çiz", bKare: "Kare çiz", bGeri: "Geri al", bSil: "Temizle", bBitir: "Analiz et", ekDon: "Çevir", ekKuz: "Kuzey"};
  const S = $e("ekB"), L = document.createElement("div"); L.id = "ekL"; GOV.appendChild(L); const sg = $e("sagB"), sl = $e("solB"), dn = GOV.querySelector(".uyDon"), us = $e("c2d") && $e("c2d").parentElement; if (us) us.classList.add("ekUst");
  if (sg) { S.prepend(...sg.children); sg.remove(); } if (sl) { L.append(...sl.children); sl.remove(); } if ($e("bAra")) $e("ekAraB").style.display = "none";   /* ikisi aynı pencereyi açıyordu */ if (dn) { dn.children[0].id = "ekDon"; dn.children[1].id = "ekKuz"; L.append(...dn.children); dn.remove(); }
  const kon = (k, ust, alt, dar) => { const E = [...k.children].filter(e => e.style.display !== "none"); for (const e of E) if (!e.querySelector(".ya")) { const s = document.createElement("span"); s.className = "ya"; s.textContent = AD[e.id] || e.title; e.appendChild(s); } const n = E.length, yer = Math.max(40, GOV.clientHeight - ust - alt), enaz = dar ? 38 : 31, sat = Math.max(1, Math.min(n, Math.floor((yer + 5) / (enaz + 5)))), y = Math.min(dar ? 48 : 40, Math.floor((yer - 5 * (sat - 1)) / sat)); k.classList.toggle("dar", dar); k.style.top = ust + "px"; k.style.gridTemplateRows = `repeat(${sat},${y}px)`; k.style.gridAutoColumns = dar ? "56px" : "max-content"; };
  const kutu = e => e && e.offsetParent && e.offsetHeight ? e.getBoundingClientRect() : null; let bekle = 0;
  const diz = () => { bekle = 0; if (!GOV.clientHeight) return; const g = GOV.getBoundingClientRect(), dar = GOV.clientWidth < 700 || GOV.clientWidth < 950 && GOV.clientHeight < 340, altK = Q => Math.max(4, ...Q.map(kutu).filter(Boolean).map(r => r.bottom - g.top)) + 6, ustK = Q => Math.max(4, ...Q.map(kutu).filter(Boolean).map(r => g.bottom - r.top)) + 6, us2 = altK([us, $e("nav")]);
    kon(S, Math.max(us2, altK([$e("pusula")])), ustK([$e("bilgi")]), dar); kon(L, us2, ustK([$e("bilgi"), $e("nokta")]), dar); const w = S.offsetWidth, w2 = L.offsetWidth; $e("ekYil").style.right = w + 18 + "px"; $e("ekYil").style.left = dar ? "8px" : w2 + 18 + "px"; $e("ekBildir").style.right = w + 18 + "px"; $e("ekBildir").style.left = w2 + 18 + "px"; if ($e("skala")) { $e("skala").style.right = w + 20 + "px"; $e("skalaY").style.right = w + 42 + "px"; } if (us) { $e("ekYer").style.top = us2 + "px"; $e("ekYer").style.maxWidth = `calc(100% - ${2 * Math.max(w, w2) + 36}px)`; } };
  const iste = () => { if (!bekle) bekle = requestAnimationFrame(diz); }, ro = new ResizeObserver(iste); for (const e of [GOV, us, $e("nav"), $e("pusula"), $e("bilgi")]) if (e) ro.observe(e); const mo = new MutationObserver(iste); mo.observe(S, {childList: true}); mo.observe(L, {childList: true, subtree: true, attributes: true, attributeFilter: ["style"]}); if (us) mo.observe(us, {childList: true}); diz(); })();
const PAN = $e("ekPan");
function panAc(bas, html, olay) { PAN.style.maxHeight = ""; PAN.innerHTML = `<h3>${bas}<button class="ekK" id="ekPanX">✕</button></h3>` + html; PAN.style.display = "block"; $e("ekPanX").onclick = panKapat; olay && olay(); }
function panKapat() { PAN.style.display = "none"; if (OLC.mod) olcuBit(); if (HAR.ref) refBit(); }
EK.panKapat = panKapat;

// ======================= KARO KATMANLARI =======================
const KC = new Map();   // kaynak|fx|z/x/y → {img|cv, hazir}
function karoAl(src, fx, z, x, y) {
  const n = 2 ** z; x = ((x % n) + n) % n; const k = src.id + "|" + (fx || "") + "|" + z + "/" + x + "/" + y; let t = KC.get(k);
  if (t) { KC.delete(k); KC.set(k, t); return t; }
  t = {hazir: false}; KC.set(k, t); if (KC.size > 700) KC.delete(KC.keys().next().value);
  const ham = src.id + "||" + z + "/" + x + "/" + y;
  const bitir = im => { if (!fx) { t.c = im; t.hazir = true; H.yenile(); return; } try { t.c = FX.uygula(fx, im, src); t.hazir = true; } catch (e) { t.c = im; t.hazir = true; } H.yenile(); };
  if (fx && KC.get(ham) && KC.get(ham).hazir && KC.get(ham).c instanceof HTMLImageElement) { bitir(KC.get(ham).c); return t; }
  if (src.id === "esri" && KC.get(ham) && KC.get(ham).yok) { t.yok = true; if (z > 3) karoAl(src, fx, z - 1, x >> 1, y >> 1); return t; }   // s161: bu karonun fotoğrafı yok (önceden öğrenildi) → hemen alt yakınlık, filtre değişince bekleme olmaz
  if (src.ozel) { src.ozel(z, x, y).then(c => { if (c) { t.c = c; t.hazir = true; t.veri = c._veri; H.yenile(); } else t.yok = true; }).catch(() => t.yok = true); return t; }
  const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => { if (!KC.get(ham) || !KC.get(ham).hazir) KC.set(ham, {hazir: true, c: im}); bitir(im); if (fx && !FX.stat && !src.ozel) FX.sonra(); };
  // s160: Esri'de o yakınlıkta fotoğraf yoksa (köyler) gri "Map data not yet available" karosu yerine hata gelir → bir alt yakınlık yüklenir, onun parçası büyütülerek çizilir (filtre bembeyaz olmaz)
  im.onerror = () => { t.yok = true; if (src.id === "esri" && !KC.get(ham)) KC.set(ham, {yok: true}); if (src.id === "esri" && z > 3) karoAl(src, fx, z - 1, x >> 1, y >> 1); }; im.src = src.url(z, x, y) + (src.id === "esri" ? "?blankTile=false" : ""); return t;
}
function karolariCiz(g, K, src, fx, alfa, kesX) {
  const W = H.cv.width, Hh = H.cv.height, zi = Math.min(src.maxZ, Math.max(src.minZ || 2, Math.floor(H.z))), sc = 2 ** (H.z - zi);
  const cx = UY.lon2x(H.lon, zi), cy = UY.lat2y(H.lat, zi), ts = 256 * sc * K;
  const x0 = Math.floor((cx - W / 2 / K / sc) / 256), x1 = Math.floor((cx + W / 2 / K / sc) / 256), y0 = Math.floor((cy - Hh / 2 / K / sc) / 256), y1 = Math.floor((cy + Hh / 2 / K / sc) / 256);
  g.save(); g.globalAlpha = alfa; if (kesX != null) { H.kes(g, kesX); g.clip(); } g.imageSmoothingEnabled = true;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (y < 0 || y >= 2 ** zi) continue; const X = W / 2 + (x * 256 - cx) * sc * K, Y = Hh / 2 + (y * 256 - cy) * sc * K;
    const t = karoAl(src, fx, zi, x, y); if (t.hazir && t.c) { g.drawImage(t.c, X, Y, ts + 1, ts + 1); continue; }
    for (let d = 1; d <= 6 && zi - d >= 1; d++) { const p = KC.get(src.id + "|" + (fx || "") + "|" + (zi - d) + "/" + (((x >> d) % 2 ** (zi - d)) + 2 ** (zi - d)) % 2 ** (zi - d) + "/" + (y >> d)); if (p && p.hazir && p.c) { const f = 256 / 2 ** d, sx = (x - ((x >> d) << d)) * f, sy = (y - ((y >> d) << d)) * f; g.drawImage(p.c, sx, sy, f, f, X, Y, ts + 1, ts + 1); break; } } }
  g.restore();
}
const ESRI = {id: "esri", ad: "Bugün (Esri)", url: (z, x, y) => `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`, maxZ: 19};
const ADLAR = {id: "adlar", url: (z, x, y) => `https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/${z}/${y}/${x}`, maxZ: 19};
const YOLLAR = {id: "yollar", url: (z, x, y) => `https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/${z}/${y}/${x}`, maxZ: 19};

// ======================= ⇔ ANALİZ PERDESİ =======================
// sayfanın kendi çizimleri (analiz renkleri, adaylar, izler) perdenin SOLUNDA görünür; sağında altındaki uydu görüntüsü (yer) çıplak görünür
const AP = {aktif: false, x: 0.5};
for (let i = 0; i < H.ciz.length; i++) { const f = H.ciz[i]; H.ciz[i] = (g, K) => { if (!AP.aktif) return f(g, K); g.save(); H.kes(g, AP.x); g.clip(); f(g, K); g.restore(); }; }
(() => { const p = $e("ekAP"), tut = p.querySelector("i"); let s = false;
  const yerles = () => { p.style.left = AP.x * 100 + "%"; };
  tut.addEventListener("pointerdown", e => { s = true; tut.setPointerCapture(e.pointerId); e.stopPropagation(); });
  tut.addEventListener("pointermove", e => { if (!s) return; const r = GOV.getBoundingClientRect(); AP.x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); yerles(); H.yenile(); e.stopPropagation(); });
  tut.addEventListener("pointerup", () => s = false);
  $e("ekAPB").onclick = () => { AP.aktif = !AP.aktif; if (AP.aktif) AP.x = 0.5; p.style.display = AP.aktif ? "block" : "none"; $e("ekAPB").classList.toggle("ac", AP.aktif); yerles(); H.yenile(); if (AP.aktif) bildir("⇔ Perdeyi parmakla sağa-sola kaydırın: solda analiz, sağda altındaki yer", 5); }; })();

// ======================= ÇİZİM SIRASI =======================
// 1) görüntü katmanı (eski yıl ve/veya filtre) — sayfanın analiz katmanlarının ALTINDA
H.ciz.unshift((g, K) => {
  const yilS = YIL.aktif ? YIL.L[YIL.i] : null, fx = AYR.fx || "";
  if (yilS && YIL.mod === "perde") { const kx = YIL.perde; karolariCiz(g, K, yilS, fx, 1, kx);
    if (fx) { g.save(); H.kes(g, kx, true); g.clip(); karolariCiz(g, K, ESRI, fx, 1); g.restore(); } }   // perdenin solu: eski yıl, sağı: bugün
  else if (yilS) karolariCiz(g, K, yilS, fx, YIL.mod === "sayd" ? AYR.katSay / 100 : 1, fx && FXP.on ? FXP.x : null);
  else if (fx) karolariCiz(g, K, ESRI, fx, FXP.alfa, FXP.on ? FXP.x : null);
  if (DEM.aktif) karolariCiz(g, K, DEM.src(), "", AYR.demSay / 100);
  for (const o of HAR.L) if (o.gor && o.cv) harCiz(g, K, o);
  if (HAR.ref && HAR.ref.o && !HAR.ref.o.gor) harCiz(g, K, HAR.ref.o);
});
// 2) üst katmanlar — sayfanın çizimlerinin ÜSTÜNDE
H.ciz.push((g, K) => {
  if (AYR.yol) karolariCiz(g, K, YOLLAR, "", 1);
  if (AYR.ad) karolariCiz(g, K, ADLAR, "", 1);
  cekimCiz(g, K); ithalCiz(g, K); bulguCiz(g, K); olcuCiz(g, K); isaretCiz(g, K);
  if (EK.HEDEF && SAYFA === "orb") { const c = H.px(EK.HEDEF.lat, EK.HEDEF.lon); g.strokeStyle = "#f97316"; g.lineWidth = 3 * K; g.beginPath(); g.arc(c[0], c[1], 11 * K, 0, 7); g.moveTo(c[0] - 17 * K, c[1]); g.lineTo(c[0] + 17 * K, c[1]); g.moveTo(c[0], c[1] - 17 * K); g.lineTo(c[0], c[1] + 17 * K); g.stroke();
    g.fillStyle = "#f97316"; g.font = `700 ${11 * K}px system-ui`; g.fillText(EK.HEDEF.ad || "Hedef", c[0] + 14 * K, c[1] - 12 * K); }
  if (EK.BEN && (typeof BEN === "undefined" || !BEN)) { const c = H.px(EK.BEN.lat, EK.BEN.lon); g.fillStyle = "#65a30d"; g.strokeStyle = "#fff"; g.lineWidth = 3 * K; g.beginPath(); g.arc(c[0], c[1], 7 * K, 0, 7); g.fill(); g.stroke(); }
});

// ======================= GPS + PUSULA (ortak) =======================
EK.BEN = null; EK.YON = null; let ekGps = null;
function benAl() { try { if (typeof BEN !== "undefined" && BEN) return BEN; } catch (e) {} return EK.BEN; }
function gpsBasla() { try { if (typeof gpsAc === "function") gpsAc(); } catch (e) {} if (ekGps == null) ekGps = UY.gps(p => { EK.BEN = p; sesKontrol(); pusGuncel(); }); }
addEventListener("deviceorientationabsolute", e => { if (e.alpha != null) { EK.YON = (360 - e.alpha) % 360; pusGuncel(); } }, true);
addEventListener("deviceorientation", e => { if (e.webkitCompassHeading != null) { EK.YON = e.webkitCompassHeading; pusGuncel(); } else if (e.absolute && e.alpha != null) { EK.YON = (360 - e.alpha) % 360; pusGuncel(); } }, true);
// sayfanın hedefi: UA → tarama sıradaki nokta / HEDEF; ORB → seçili aday; ortak → EK.HEDEF
function aktifHedef() {
  try { if (SAYFA === "ua") { if (typeof TARAMA !== "undefined" && TARAMA && TARAMA.P[TARAMA.sira]) { const p = TARAMA.P[TARAMA.sira]; return {lat: p.lat, lon: p.lon, ad: `Nokta ${TARAMA.sira + 1}`, yak: TARAMA.yak || 1.5}; }
      if (typeof HEDEF !== "undefined" && HEDEF) return {lat: HEDEF.lat, lon: HEDEF.lon, ad: EK.HEDEF && Math.abs(EK.HEDEF.lat - HEDEF.lat) < 1e-7 ? EK.HEDEF.ad : "Hedef", yak: 1.5}; return null; }
    else { if (EK.HEDEF) return EK.HEDEF; if (typeof SON !== "undefined" && SON && typeof SECILI !== "undefined" && SECILI != null && SON.ad[SECILI]) { const t = SON.ad[SECILI]; return {lat: t.lat, lon: t.lon, ad: `#${SECILI + 1} ${t.tur}`, yak: 1.5}; } } } catch (e) {}
  return EK.HEDEF || null; }
EK.hedefYap = (lat, lon, ad) => { EK.HEDEF = {lat, lon, ad: ad || "Hedef", yak: 1.5}; yaz("hedef", EK.HEDEF); try { if (SAYFA === "ua" && typeof navYaz === "function") { HEDEF = {lat, lon}; UY.kaydet("uaHedef", HEDEF); navYaz(); } } catch (e) {} H.yenile(); };
EK.HEDEF = oku("hedef", null);

// ======================= 🔎 KOORDİNAT / YER ARA + İŞARETLER =======================
let ISARET = oku("isaret", []);
function koordCoz(s) { s = s.trim(); let m;
  if ((m = s.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/)) || (m = s.match(/[?&](?:q|ll|query)=(-?\d+\.\d+),\s*(-?\d+\.\d+)/))) return [+m[1], +m[2]];
  const dms = [...s.matchAll(/(\d+(?:[.,]\d+)?)\s*[°º\s]\s*(?:(\d+(?:[.,]\d+)?)\s*['′’\s]\s*)?(?:(\d+(?:[.,]\d+)?)\s*(?:["″”]|'')?\s*)?([NSEWKGDBnsewkgdb])?/g)].filter(x => x[0].trim());
  if (/[°º'′"″]/.test(s) && dms.length >= 2) { const v = dms.slice(0, 2).map(x => { let d = +x[1].replace(",", ".") + (x[2] ? +x[2].replace(",", ".") / 60 : 0) + (x[3] ? +x[3].replace(",", ".") / 3600 : 0); if (/[SWGBswgb]/.test(x[4] || "")) d = -d; return d; }); return v; }
  if ((m = s.match(/^(-?\d+(?:[.,]\d+)?)\s*[,; ]\s*(-?\d+(?:[.,]\d+)?)$/))) return [+m[1].replace(",", "."), +m[2].replace(",", ".")];
  if ((m = s.match(/^(\d+)\s+(\d+)\s+(\d+(?:[.,]\d+)?)\s+(\d+)\s+(\d+)\s+(\d+(?:[.,]\d+)?)$/))) return [+m[1] + m[2] / 60 + m[3].replace(",", ".") / 3600, +m[4] + m[5] / 60 + m[6].replace(",", ".") / 3600];
  return null; }
function git(lat, lon, z) { H.lat = lat; H.lon = lon; H.z = z || Math.max(H.z, 17); H.oynadi && H.oynadi(); H.yenile(); yerAdiSor(true); }
function araPan() {
  const son = oku("sonAra", []);
  panAc("🔎 Koordinat / yer ara", `<div class="ekKutu"><div class="ekSat"><input id="ekAraI" style="flex:1" placeholder="41.3111, 69.2797 · 41°18'40&quot;N 69°16'47&quot;E · köy / ilçe adı · Google Maps linki" autocomplete="off"><button class="m" id="ekAraG">ARA</button></div>
    <div class="ekSat"><button id="ekAraBen">📍 Konumum</button><button id="ekAraMer">⌖ Ekranın ortası</button><button id="ekAraKay">📌 İşaret ekle</button></div><div id="ekAraS"></div></div>
    <div class="ekKutu"><b>📌 İşaretlerim</b> <span class="ekNot">(${ISARET.length})</span><div id="ekIsL"></div></div>
    ${son.length ? `<div class="ekKutu"><b>Son aramalar</b>${son.map((s, i) => `<div class="ekL" data-son="${i}">${esc(s.ad)}<div class="ekNot">${s.lat.toFixed(6)}, ${s.lon.toFixed(6)}</div></div>`).join("")}</div>` : ""}`, () => {
    const I = $e("ekAraI"); setTimeout(() => I.focus(), 60);
    const sonEkle = (ad, lat, lon) => { const L = oku("sonAra", []).filter(x => x.ad !== ad); L.unshift({ad, lat, lon}); yaz("sonAra", L.slice(0, 8)); };
    const sonuc = L => { $e("ekAraS").innerHTML = L.map((r, i) => `<div class="ekL"><b>${esc(r.ad)}</b><div class="ekNot">${r.lat.toFixed(6)}, ${r.lon.toFixed(6)}</div><div class="ekSat"><button class="m" data-g="${i}">Git</button><button data-h="${i}">🎯 Hedef yap</button><button data-k="${i}">📌 İşaret</button></div></div>`).join("") || `<div class="ekNot">Bulunamadı.</div>`;
      $e("ekAraS").querySelectorAll("[data-g]").forEach(b => b.onclick = () => { const r = L[+b.dataset.g]; sonEkle(r.ad, r.lat, r.lon); EK.ARANAN = r; panKapat(); git(r.lat, r.lon, r.z || 17); });
      $e("ekAraS").querySelectorAll("[data-h]").forEach(b => b.onclick = () => { const r = L[+b.dataset.h]; EK.hedefYap(r.lat, r.lon, r.ad.slice(0, 30)); panKapat(); git(r.lat, r.lon, 18); });
      $e("ekAraS").querySelectorAll("[data-k]").forEach(b => b.onclick = () => { const r = L[+b.dataset.k]; isaretEkle(r.lat, r.lon, r.ad.slice(0, 40)); }); };
    const ara = async () => { const q = I.value.trim(); if (!q) return; const k = koordCoz(q);
      if (k && Math.abs(k[0]) <= 90 && Math.abs(k[1]) <= 180) { sonuc([{ad: `${k[0].toFixed(6)}, ${k[1].toFixed(6)}`, lat: k[0], lon: k[1], z: 18}]); return; }
      $e("ekAraS").innerHTML = `<div class="ekNot">Aranıyor…</div>`;
      try { const j = await (await fetch("https://nominatim.openstreetmap.org/search?format=json&limit=8&addressdetails=1&accept-language=uz,tr,ru&q=" + encodeURIComponent(q))).json();
        sonuc(j.map(r => ({ad: r.display_name, lat: +r.lat, lon: +r.lon, z: r.type === "village" || r.type === "hamlet" ? 16 : r.class === "boundary" ? 12 : 15}))); } catch (e) { $e("ekAraS").innerHTML = `<div class="ekNot">Arama için internet gerekli.</div>`; } };
    $e("ekAraG").onclick = ara; I.onkeydown = e => { if (e.key === "Enter") ara(); };
    $e("ekAraBen").onclick = () => { gpsBasla(); const b = benAl(); if (b) { panKapat(); git(b.lat, b.lon, 18); } else bildir("Konum bekleniyor… (izin verin)"); };
    $e("ekAraMer").onclick = () => sonuc([{ad: "Ekranın ortası", lat: H.lat, lon: H.lon, z: H.z}]);
    $e("ekAraKay").onclick = () => { const k = koordCoz(I.value || ""); const la = k ? k[0] : H.lat, lo = k ? k[1] : H.lon; const ad = prompt("İşaret adı", "İşaret " + (ISARET.length + 1)); if (ad) { isaretEkle(la, lo, ad); araPan(); } };
    PAN.querySelectorAll("[data-son]").forEach(d => d.onclick = () => { const s = son[+d.dataset.son]; panKapat(); git(s.lat, s.lon, 17); });
    isaretListe(); });
}
function isaretEkle(lat, lon, ad, not) { ISARET.push({lat, lon, ad: ad || "İşaret", not: not || "", t: Date.now()}); yaz("isaret", ISARET); try { if (SAYFA === "ua") { const L = UY.oku("uaNokta", []); L.push({ad: ad || "İşaret", lat, lon, arac: false, t: Date.now()}); UY.kaydet("uaNokta", L); } } catch (e) {} bildir("📌 " + esc(ad) + " kaydedildi"); H.yenile(); }
function isaretListe() { const d = $e("ekIsL"); if (!d) return;
  d.innerHTML = ISARET.map((n, i) => `<div class="ekL"><b>📌 ${esc(n.ad)}</b><div class="ekNot">${n.lat.toFixed(6)}, ${n.lon.toFixed(6)}${n.not ? " · " + esc(n.not) : ""}</div><div class="ekSat"><button data-ig="${i}">Git</button><button data-ih="${i}">🎯 Hedef</button><button data-ip="${i}">🧭 Yürü</button><button data-is="${i}">Sil</button></div></div>`).join("") || `<div class="ekNot">İşaret yok. Haritada bir yere gidip “📌 İşaret ekle” deyin.</div>`;
  d.querySelectorAll("[data-ig]").forEach(b => b.onclick = () => { const n = ISARET[+b.dataset.ig]; panKapat(); git(n.lat, n.lon, 18); });
  d.querySelectorAll("[data-ih]").forEach(b => b.onclick = () => { const n = ISARET[+b.dataset.ih]; EK.hedefYap(n.lat, n.lon, n.ad); bildir("🎯 Hedef: " + esc(n.ad)); });
  d.querySelectorAll("[data-ip]").forEach(b => b.onclick = () => { const n = ISARET[+b.dataset.ip]; EK.hedefYap(n.lat, n.lon, n.ad); panKapat(); pusAc(); });
  d.querySelectorAll("[data-is]").forEach(b => b.onclick = () => { ISARET.splice(+b.dataset.is, 1); yaz("isaret", ISARET); isaretListe(); H.yenile(); }); }
function isaretCiz(g, K) { for (const n of ISARET) { const c = H.px(n.lat, n.lon); g.fillStyle = "#ec4899"; g.beginPath(); g.moveTo(c[0], c[1]); g.arc(c[0], c[1] - 14 * K, 7 * K, Math.PI * 0.8, Math.PI * 2.2); g.closePath(); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 1.5 * K; g.stroke();
    if (H.z >= 14) { g.font = `700 ${11 * K}px system-ui`; g.lineWidth = 3 * K; g.strokeStyle = "rgba(0,0,0,.8)"; g.strokeText(n.ad, c[0] + 9 * K, c[1] - 12 * K); g.fillStyle = "#fff"; g.fillText(n.ad, c[0] + 9 * K, c[1] - 12 * K); } }
  if (EK.ARANAN) { const c = H.px(EK.ARANAN.lat, EK.ARANAN.lon); g.strokeStyle = "#22d3ee"; g.lineWidth = 3 * K; g.beginPath(); g.arc(c[0], c[1], 9 * K, 0, 7); g.stroke(); } }
$e("ekAraB").onclick = araPan;
if (SAYFA === "orb" && $e("bAra")) $e("bAra").onclick = araPan;   // ORBİTRA'nın 🔍 düğmesi de aynı arama penceresini açar

// ======================= 🏷 YER ADLARI + BULUNDUĞUN YERİN ADI =======================
let yerZ = 0, yerSon = "";
async function yerAdiSor(hemen) { if (!AYR.yerY) { $e("ekYer").style.display = "none"; return; } clearTimeout(yerZ); yerZ = setTimeout(async () => {
  const k = H.lat.toFixed(3) + "," + H.lon.toFixed(3) + "," + Math.round(Math.min(H.z, 16)); if (k === yerSon) return; yerSon = k;
  try { const j = await (await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&zoom=${H.z >= 14 ? 16 : H.z >= 11 ? 12 : 8}&accept-language=uz,tr,ru&lat=${H.lat}&lon=${H.lon}`)).json(); const a = j.address || {};
    const p = [a.hamlet || a.village || a.neighbourhood || a.suburb || a.quarter, a.town || a.city_district, a.county || a.district, a.city || a.state, a.country].filter(Boolean);
    const s = [...new Set(p)].slice(0, 4).join(" · "); $e("ekYer").textContent = s || j.display_name || ""; $e("ekYer").style.display = s ? "block" : "none"; } catch (e) {} }, hemen ? 50 : 1200); }
const eskiOyn = H.oynadi; H.oynadi = () => { eskiOyn && eskiOyn(); yerAdiSor(); };
function adlarPan() { panAc("🏷 Yer adları", `<div class="ekKutu"><div class="ekSat"><button id="ekAd1" class="${AYR.ad ? "ac" : ""}">🏷 İl / ilçe / köy adları</button><button id="ekAd2" class="${AYR.yol ? "ac" : ""}">🛣 Yollar</button><button id="ekAd3" class="${AYR.yerY ? "ac" : ""}">📍 Üstte bulunduğum yer</button></div>
  <div class="ekNot">Adlar ve sınırlar haritanın üstüne yazılır (Esri yer adları). Üstteki satır ekranın ortasının köy / mahalle, ilçe, il adını gösterir (OpenStreetMap).</div></div>`, () => {
  $e("ekAd1").onclick = () => { AYR.ad = !AYR.ad; kayA(); $e("ekAdB").classList.toggle("ac", AYR.ad); adlarPan(); H.yenile(); };
  $e("ekAd2").onclick = () => { AYR.yol = !AYR.yol; kayA(); adlarPan(); H.yenile(); };
  $e("ekAd3").onclick = () => { AYR.yerY = !AYR.yerY; kayA(); yerSon = ""; yerAdiSor(true); adlarPan(); }; }); }
$e("ekAdB").onclick = () => { AYR.ad = !AYR.ad; kayA(); $e("ekAdB").classList.toggle("ac", AYR.ad); H.yenile(); bildir(AYR.ad ? "🏷 Yer adları açık (uzun bas: ayarlar)" : "Yer adları kapalı"); };
$e("ekAdB").oncontextmenu = e => { e.preventDefault(); adlarPan(); };
$e("ekAdB").classList.toggle("ac", AYR.ad);

// ======================= 🕰 ESKİ YILLAR =======================
const GLSB = "https://landsat2.arcgis.com/arcgis/rest/services/LandsatGLS/MS/ImageServer";
const merc = (z, x, y) => { const R = 20037508.342789244, s = 2 * R / 2 ** z; return [-R + x * s, R - (y + 1) * s, -R + (x + 1) * s, R - y * s]; };
const glsKaynak = (yil, ds, maxZ, gorsel) => ({id: "gls" + yil + (gorsel || ""), tur: "Landsat", tarih: yil + "-07-01", ad: String(yil), maxZ, minZ: 3, ds,
  url: (z, x, y) => `${GLSB}/exportImage?bbox=${merc(z, x, y).join(",")}&bboxSR=3857&imageSR=3857&size=256,256&format=jpg&f=image&mosaicRule=${encodeURIComponent(JSON.stringify({mosaicMethod: "esriMosaicAttribute", sortField: "Best", sortValue: "0", ascending: true, where: `dataset_id='${ds}'`}))}&renderingRule=${encodeURIComponent(JSON.stringify({rasterFunction: gorsel || "Natural Color"}))}`});
const casusKaynak = h => ({id: "cas" + h.n, tur: "Casus uydu", tarih: h.t, ad: h.ad, maxZ: 17, minZ: 9, url: (z, x, y) => { const m = merc(z, x, y); return h.url3857(m[0], m[1], m[2], m[3], 256, 256); }});
const EOXY = [2016, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
const eoxKaynak = yil => ({id: "eox" + yil, tur: "Sentinel-2", tarih: yil + "-07-01", ad: String(yil), maxZ: 16, minZ: 3, url: (z, x, y) => `https://tiles.maps.eox.at/wmts/1.0.0/${yil === 2016 ? "s2cloudless" : "s2cloudless-" + yil}_3857/default/g/${z}/${y}/${x}.jpg`});
const wbKaynak = (rel, tarih) => ({id: "wb" + rel, tur: "Esri arşiv", tarih, ad: tarih, maxZ: 19, minZ: 3, rel, url: (z, x, y) => `https://wayback.maptiles.arcgis.com/arcgis/rest/services/World_Imagery/WMTS/1.0.0/default028mm/MapServer/tile/${rel}/${z}/${y}/${x}`});
const YIL = {aktif: false, L: [], i: 0, mod: "perde", perde: 0.5, wb: null, kaynakF: oku("yilF", "hepsi"), oyn: 0, analizde: false, glsBilgi: {}};
async function wbYukle() { if (YIL.wb) return YIL.wb; try { const j = await (await fetch("https://s3-us-west-2.amazonaws.com/config.maptiles.arcgis.com/waybackconfig.json")).json();
  YIL.wb = Object.entries(j).map(([rel, v]) => { const m = (v.itemTitle || "").match(/(\d{4}-\d{2}-\d{2})/); return m ? wbKaynak(rel, m[1]) : null; }).filter(Boolean).sort((a, b) => a.tarih.localeCompare(b.tarih)); } catch (e) { YIL.wb = []; } return YIL.wb; }
function listeKur() { const F = YIL.kaynakF, L = [];
  if (F === "hepsi" || F === "landsat") [[1975, "GLS-1975", 13], [1990, "GLS-1990", 14], [2000, "GLS-2000", 14], [2005, "GLS-2005", 14], [2010, "GLS-2010", 14]].forEach(([y, d, z]) => L.push(glsKaynak(y, d, z)));
  if (F === "hepsi" || F === "casus") L.push(...(YIL.casus || []));
  if (F === "hepsi" || F === "sentinel") EOXY.forEach(y => L.push(eoxKaynak(y)));
  if (F === "hepsi" || F === "esri") { const W = YIL.farkli || (YIL.wb || []).filter((s, i, A) => !A[i + 1] || A[i + 1].tarih.slice(0, 4) !== s.tarih.slice(0, 4)); L.push(...W); }
  if (F === "esriHepsi") L.push(...(YIL.wb || []));
  L.sort((a, b) => a.tarih.localeCompare(b.tarih)); const eskiId = YIL.L[YIL.i] && YIL.L[YIL.i].id; YIL.L = L; const j = L.findIndex(s => s.id === eskiId); YIL.i = j >= 0 ? j : 0;
  $e("ekYilS").max = Math.max(0, L.length - 1); $e("ekYilS").value = YIL.i; yilYaz(); }
function yilYaz() { const s = YIL.L[YIL.i]; if (!s) { $e("ekYilAd").textContent = "—"; $e("ekYilK").textContent = YIL.kaynakF === "casus" ? "Bu yerde casus uydu fotoğrafı yok" : ""; $e("ekPerdeY").textContent = "bugün"; H.yenile(); return; }
  const gb = s.ds && YIL.glsBilgi[s.ds]; $e("ekYilAd").textContent = s.tur === "Esri arşiv" ? s.tarih : s.ad;
  $e("ekYilK").textContent = `${s.tur}${gb ? " · çekim " + gb.tarih + " · " + gb.uydu : ""}${s.tur === "Landsat" ? (s.ds === "GLS-1975" ? " · 60 m" : " · 30 m") : s.tur === "Sentinel-2" ? " · 10 m" : s.tur === "Casus uydu" ? " · CORONA, 2–3 m" : ""}`;
  $e("ekPerdeY").textContent = (s.tur === "Esri arşiv" ? s.tarih : s.ad) + "  |  bugün"; H.yenile(); }
async function glsBilgiAl() { try { const j = await (await fetch(`${GLSB}/query?where=Category%3D1&geometry=${H.lon},${H.lat}&geometryType=esriGeometryPoint&inSR=4326&spatialRel=esriSpatialRelIntersects&outFields=AcquisitionDate,SensorName,dataset_id,Best&returnGeometry=false&f=json`)).json();
  const B = {}; for (const f of j.features || []) { const a = f.attributes; if (!B[a.dataset_id] || a.Best < B[a.dataset_id].best) B[a.dataset_id] = {tarih: new Date(a.AcquisitionDate).toISOString().slice(0, 10), uydu: (a.SensorName || "").replace("LANDSAT-", "Landsat-"), best: a.Best}; } YIL.glsBilgi = B; yilYaz(); } catch (e) {} }
const casusAl = async () => { const la = H.lat, lo = H.lon, L = (await CASUS.bul(la, lo)).map(casusKaynak); if (la === H.lat && lo === H.lon) YIL.casus = L; };
// s387: başka koordinata gidince casus listesi ve Landsat çekim tarihi o yere göre yenilenir
let yilZ = 0; const yilOyn = H.oynadi; H.oynadi = () => { yilOyn && yilOyn(); if (!YIL.aktif) return; clearTimeout(yilZ); yilZ = setTimeout(async () => { if (!YIL.aktif) return; const e = (YIL.casus || []).map(s => s.id).join(); try { if (window.CASUS) await casusAl(); } catch (x) {} if (!YIL.aktif) return; if (e !== (YIL.casus || []).map(s => s.id).join()) listeKur();
  const y = YIL.yer; if (!y || Math.abs(y[0] - H.lat) > 0.02 || Math.abs(y[1] - H.lon) > 0.02) { YIL.yer = [H.lat, H.lon]; YIL.glsBilgi = {}; glsBilgiAl(); } }, 500); };
async function yilAc() { YIL.aktif = true; $e("ekYil").style.display = "block"; $e("ekYilB").classList.add("ac"); await wbYukle(); try { if (!window.CASUS) await new Promise((ok, h) => { const s = document.createElement("script"); s.src = "casus.js?v=387"; s.onload = ok; s.onerror = h; document.head.appendChild(s); }); await casusAl(); } catch (e) {} YIL.yer = [H.lat, H.lon]; listeKur(); $e("ekYilS").value = YIL.i; modUygula(); glsBilgiAl(); yilYaz(); }
function yilKapat() { YIL.aktif = false; clearInterval(YIL.oyn); YIL.oyn = 0; $e("ekYil").style.display = "none"; $e("ekPerde").style.display = "none"; $e("ekYilB").classList.remove("ac"); H.yenile(); }
function modUygula() { const p = $e("ekPerde"); p.style.display = YIL.aktif && YIL.mod === "perde" ? "block" : "none"; p.style.left = (YIL.perde * 100) + "%"; $e("ekYilMod").textContent = {perde: "⇔ Perde", sayd: "◐ Saydam", tam: "▣ Tam"}[YIL.mod]; $e("ekYilSay").style.display = YIL.mod === "sayd" ? "flex" : "none"; $e("ekYilSS").value = AYR.katSay; H.yenile(); }
$e("ekYilB").onclick = () => { if (YIL.aktif) yilPan(); else yilAc(); };
$e("ekYilX").onclick = yilKapat;
$e("ekYilS").oninput = e => { YIL.i = +e.target.value; yilYaz(); };
$e("ekYilG").onclick = () => { YIL.i = Math.max(0, YIL.i - 1); $e("ekYilS").value = YIL.i; yilYaz(); };
$e("ekYilI").onclick = () => { YIL.i = Math.min(YIL.L.length - 1, YIL.i + 1); $e("ekYilS").value = YIL.i; yilYaz(); };
$e("ekYilMod").onclick = () => { YIL.mod = {perde: "sayd", sayd: "tam", tam: "perde"}[YIL.mod]; modUygula(); };
$e("ekYilAyr").onclick = () => yilPan();
$e("ekYilSS").oninput = e => { AYR.katSay = +e.target.value; kayA(); H.yenile(); };
$e("ekYilOyn").onclick = () => { if (YIL.oyn) { clearInterval(YIL.oyn); YIL.oyn = 0; $e("ekYilOyn").textContent = "▶"; return; } $e("ekYilOyn").textContent = "⏸"; if (YIL.mod === "perde") { YIL.mod = "tam"; modUygula(); }
  YIL.oyn = setInterval(() => { YIL.i = (YIL.i + 1) % YIL.L.length; $e("ekYilS").value = YIL.i; yilYaz(); }, 1600); };
(() => { const p = $e("ekPerde"), tut = p.querySelector("i"); let s = false;
  tut.addEventListener("pointerdown", e => { s = true; tut.setPointerCapture(e.pointerId); e.stopPropagation(); });
  tut.addEventListener("pointermove", e => { if (!s) return; const r = GOV.getBoundingClientRect(); YIL.perde = Math.min(0.98, Math.max(0.02, (e.clientX - r.left) / r.width)); p.style.left = YIL.perde * 100 + "%"; H.yenile(); e.stopPropagation(); });
  tut.addEventListener("pointerup", () => s = false); })();
function yilPan() { panAc("🕰 Eski yıllar", `<div class="ekKutu"><div class="ekSat">Kaynak: ${[["hepsi", "Hepsi"], ["casus", "🛰 Casus uydu 1964–1971"], ["landsat", "Landsat 1975–2010"], ["sentinel", "Sentinel-2 2016–2024"], ["esri", "Esri yıl yıl"], ["esriHepsi", "Esri tüm sürümler"]].map(([k, a]) => `<button data-yk="${k}" class="${YIL.kaynakF === k ? "ac" : ""}">${a}</button>`).join("")}</div>
  <div class="ekSat"><button id="ekFark" class="m">🔍 Bu yerde değişen Esri görüntülerini bul</button><span class="ekNot" id="ekFarkY">${YIL.farkli ? YIL.farkli.length + " farklı görüntü" : ""}</span></div>
  <div class="ekSat">Görünüm: <button data-ym="perde" class="${YIL.mod === "perde" ? "ac" : ""}">⇔ Perde</button><button data-ym="sayd" class="${YIL.mod === "sayd" ? "ac" : ""}">◐ Saydam</button><button data-ym="tam" class="${YIL.mod === "tam" ? "ac" : ""}">▣ Tam</button></div>
  <div class="ekSat">Saydamlık <input type="range" id="ekKatS" min="10" max="100" value="${AYR.katSay}"></div>
  <div class="ekSat"><label><input type="checkbox" id="ekYilAn" ${YIL.analizde ? "checked" : ""}> Analizler / çizgi-daire bulma seçili yılın görüntüsünde yapılsın</label></div>
  <div class="ekSat"><button id="ekGorsel">🌿 Landsat: kızılötesi (bitki / nem farkı)</button></div></div>
  <div class="ekKutu ekNot">Landsat GLS: 1975 (60 m), 1990, 2000, 2005, 2010 (30 m) — bir tarla, yol, kanal, yerleşim ölçeğinde görünür. Sentinel-2: 2016–2024 yıllık bulutsuz görüntü (10 m). Esri arşivi: 2014’ten bugüne yüksek çözünürlüklü görüntü sürümleri. Casus uydu: CORONA 1964–1971 (2–3 m), yalnız çekilmiş yerlerde çıkar. Kendi eski haritanızı 🖼 Eski harita bindir ile kendi dosyanızdan koyabilirsiniz.</div>`, () => {
  PAN.querySelectorAll("[data-yk]").forEach(b => b.onclick = async () => { YIL.kaynakF = b.dataset.yk; yaz("yilF", YIL.kaynakF); await wbYukle(); listeKur(); yilPan(); });
  PAN.querySelectorAll("[data-ym]").forEach(b => b.onclick = () => { YIL.mod = b.dataset.ym; modUygula(); yilPan(); });
  $e("ekKatS").oninput = e => { AYR.katSay = +e.target.value; kayA(); if (YIL.mod !== "sayd") { YIL.mod = "sayd"; modUygula(); } H.yenile(); };
  $e("ekYilAn").onchange = e => { YIL.analizde = e.target.checked; };
  $e("ekGorsel").onclick = () => { const s = YIL.L[YIL.i]; if (!s || s.tur !== "Landsat") { bildir("Önce kaydırıcıda bir Landsat yılı (1975–2010) seçin"); return; } const yeni = glsKaynak(+s.ad, s.ds, s.maxZ, s.id.includes("Color Infrared") ? "" : "Color Infrared"); YIL.L[YIL.i] = yeni; yilYaz(); };
  $e("ekFark").onclick = farkBul; }); }
async function farkBul() { const W = await wbYukle(); if (!W.length) { bildir("Esri arşiv listesi alınamadı (internet)"); return; }
  const z = Math.min(17, Math.max(12, Math.floor(H.z))), x = Math.floor(UY.lon2x(H.lon, z) / 256), y = Math.floor(UY.lat2y(H.lat, z) / 256); const sonuc = []; let onceki = null, n = 0;
  const Y = $e("ekFarkY"); const parmak = async u => { try { const b = await (await fetch(u)).arrayBuffer(); const a = new Uint8Array(b); let h = 2166136261; for (let i = 0; i < a.length; i += 7) { h ^= a[i]; h = Math.imul(h, 16777619) >>> 0; } return a.length + ":" + h; } catch (e) { return null; } };
  const P = await Promise.all(W.map(async (s, i) => { await new Promise(r => setTimeout(r, (i % 40) * 30)); const p = await parmak(s.url(z, x, y)); n++; if (Y) Y.textContent = `Bakılıyor ${n}/${W.length}`; return p; }));
  W.forEach((s, i) => { if (P[i] && P[i] !== onceki) { sonuc.push(s); onceki = P[i]; } });
  YIL.farkli = sonuc; YIL.kaynakF = "hepsi"; listeKur(); if (Y) Y.textContent = `${sonuc.length} farklı görüntü (${W.length} sürümden)`; bildir(`Bu yerde Esri arşivinde ${sonuc.length} farklı görüntü var: ${sonuc.map(s => s.tarih).join(", ")}`, 12); }
// analiz kaynağı: seçili yıl
EK.analizKaynak = () => YIL.aktif && YIL.analizde && YIL.L[YIL.i] ? YIL.L[YIL.i] : null;
EK.alanResmi = async (A, z, ilerle, src) => { src = src || ESRI; z = Math.min(z || 18, src.maxZ); const x0 = UY.lon2x(A.b, z), x1 = UY.lon2x(A.d, z), y0 = UY.lat2y(A.k, z), y1 = UY.lat2y(A.g, z);
  if ((x1 - x0) * (y1 - y0) > 1400 * 1400 && z > 10) return EK.alanResmi(A, z - 1, ilerle, src);
  const W = Math.max(8, Math.round(x1 - x0)), Hh = Math.max(8, Math.round(y1 - y0)), c = document.createElement("canvas"); c.width = W; c.height = Hh; const g = c.getContext("2d"); const L = [];
  for (let ty = Math.floor(y0 / 256); ty <= Math.floor(y1 / 256); ty++) for (let tx = Math.floor(x0 / 256); tx <= Math.floor(x1 / 256); tx++) L.push([tx, ty]); let n = 0;
  let eksik = 0; await Promise.all(L.map(([tx, ty]) => new Promise(ok => { const i = new Image(); i.crossOrigin = "anonymous"; i.onload = () => { g.drawImage(i, tx * 256 - x0, ty * 256 - y0); ilerle && ilerle(++n / L.length); ok(); }; i.onerror = () => { eksik++; ilerle && ilerle(++n / L.length); ok(); }; i.src = src.url(z, tx, ty) + (src.id === "esri" ? "?blankTile=false" : ""); })));
  if (eksik && z > 12) return EK.alanResmi(A, z - 1, ilerle, src);
  return {d: g.getImageData(0, 0, W, Hh).data, W, H: Hh, z, mpp: UY.mpp((A.k + A.g) / 2, z), A, resim: c}; };
(() => { const asil = UY.alanResmi; UY.alanResmi = (A, z, f) => { const s = EK.analizKaynak(); return s ? EK.alanResmi(A, z, f, s) : asil(A, z, f); }; })();

// ======================= ⛰ KABARTMA (Terrarium yükseklik) =======================
const DEM = {aktif: false, aralik: null};
const demHam = new Map();
async function demKaro(z, x, y) { const k = z + "/" + x + "/" + y; if (demHam.has(k)) return demHam.get(k);
  const p = new Promise((ok, no) => { const i = new Image(); i.crossOrigin = "anonymous"; i.onload = () => { const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d"); g.drawImage(i, 0, 0); const d = g.getImageData(0, 0, 256, 256).data, h = new Float32Array(65536);
      for (let j = 0; j < 65536; j++) h[j] = d[4 * j] * 256 + d[4 * j + 1] + d[4 * j + 2] / 256 - 32768; ok(h); }; i.onerror = () => no(new Error("yükseklik yok")); i.src = `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`; });
  demHam.set(k, p); if (demHam.size > 300) demHam.delete(demHam.keys().next().value); p.catch(() => demHam.delete(k)); return p; }
EK.rakim = async (lat, lon) => { const z = Math.min(15, Math.max(10, Math.floor(H.z))), X = UY.lon2x(lon, z), Y = UY.lat2y(lat, z), h = await demKaro(z, Math.floor(X / 256), Math.floor(Y / 256)); return h[Math.min(255, Math.floor(Y % 256)) * 256 + Math.min(255, Math.floor(X % 256))]; };
DEM.src = () => ({id: "dem_" + AYR.demMod + "_" + AYR.demAbart + "_" + AYR.demEs + "_" + (DEM.aralik ? DEM.aralik.join("_") : ""), maxZ: 15, minZ: 5, ozel: async (z, x, y) => { const h = await demKaro(z, x, y), c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d"), im = g.createImageData(256, 256), D = im.data;
  const mpp = UY.mpp(UY.y2lat((y + 0.5) * 256, z), z), ex = AYR.demAbart, mod = AYR.demMod, H2 = (i, j) => h[Math.min(255, Math.max(0, j)) * 256 + Math.min(255, Math.max(0, i))];
  let lrm = null; if (mod === "lrm") { const r = Math.max(3, Math.round(40 / mpp)), t = new Float32Array(65536), u = new Float32Array(65536);
    for (let j = 0; j < 256; j++) { let s = 0; for (let i = -r; i <= r; i++) s += H2(i, j); for (let i = 0; i < 256; i++) { t[j * 256 + i] = s / (2 * r + 1); s += H2(i + r + 1, j) - H2(i - r, j); } }
    for (let i = 0; i < 256; i++) { let s = 0; for (let j = -r; j <= r; j++) s += t[Math.min(255, Math.max(0, j)) * 256 + i]; for (let j = 0; j < 256; j++) { u[j * 256 + i] = s / (2 * r + 1); s += t[Math.min(255, Math.max(0, j + r + 1)) * 256 + i] - t[Math.min(255, Math.max(0, j - r)) * 256 + i]; } } lrm = u; }
  const [lo, hi] = DEM.aralik || [0, 3000];
  for (let j = 0; j < 256; j++) for (let i = 0; i < 256; i++) { const o = j * 256 + i, dzdx = (H2(i + 1, j) - H2(i - 1, j)) / (2 * mpp) * ex, dzdy = (H2(i, j + 1) - H2(i, j - 1)) / (2 * mpp) * ex; let r, gg, b, a = 255;
    if (mod === "golge" || mod === "renkli") { const sl = Math.atan(Math.hypot(dzdx, dzdy)), as = Math.atan2(dzdy, -dzdx), zen = 45 * Math.PI / 180, az = (360 - 315 + 90) * Math.PI / 180;
      let hs = Math.cos(zen) * Math.cos(sl) + Math.sin(zen) * Math.sin(sl) * Math.cos(az - as); hs = Math.max(0, hs);
      if (mod === "golge") { r = gg = b = Math.round(255 * hs); } else { const c = UY.JET((h[o] - lo) / Math.max(1, hi - lo)); const k = 0.45 + 0.75 * hs; r = Math.min(255, c[0] * k); gg = Math.min(255, c[1] * k); b = Math.min(255, c[2] * k); } }
    else if (mod === "egim") { const d = Math.atan(Math.hypot(dzdx, dzdy) / ex) * 180 / Math.PI, c = UY.JET(Math.min(1, d / 30)); [r, gg, b] = c; }
    else if (mod === "lrm") { const v = (h[o] - lrm[o]) * ex / 4, t = Math.max(-1, Math.min(1, v)); if (t >= 0) { r = 255; gg = b = Math.round(255 * (1 - t)); } else { b = 255; r = gg = Math.round(255 * (1 + t)); } }
    else if (mod === "es") { const e = AYR.demEs, k = Math.floor(h[o] / e), kn = Math.floor(H2(i + 1, j) / e), ks = Math.floor(H2(i, j + 1) / e); if (k !== kn || k !== ks) { const ana = k % 5 === 0; r = ana ? 255 : 250; gg = ana ? 200 : 230; b = ana ? 0 : 120; a = 255; } else a = 0; }
    D[4 * o] = r; D[4 * o + 1] = gg; D[4 * o + 2] = b; D[4 * o + 3] = a; }
  g.putImageData(im, 0, 0); c._veri = h; return c; }});
async function demAralik() { try { const z = Math.min(15, Math.max(5, Math.floor(H.z))), x = Math.floor(UY.lon2x(H.lon, z) / 256), y = Math.floor(UY.lat2y(H.lat, z) / 256); let lo = 1e9, hi = -1e9;
  for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) { try { const h = await demKaro(z, x + dx, y + dy); for (let i = 0; i < h.length; i += 7) { if (h[i] < lo) lo = h[i]; if (h[i] > hi) hi = h[i]; } } catch (e) {} }
  if (hi > lo) DEM.aralik = [Math.floor(lo), Math.ceil(hi)]; H.yenile(); } catch (e) {} }
function demPan() { panAc("⛰ Kabartma (arazi yüksekliği)", `<div class="ekKutu"><div class="ekSat"><button id="ekDemA" class="${DEM.aktif ? "ac" : "m"}">${DEM.aktif ? "✓ Açık — kapat" : "Aç"}</button></div>
  <div class="ekSat">${[["golge", "Gölgeli kabartma"], ["renkli", "Yükseklik renkli"], ["lrm", "Yerel kabartma (tümsek / çukur)"], ["egim", "Eğim"], ["es", "Eş yükselti eğrileri"]].map(([k, a]) => `<button data-dm="${k}" class="${AYR.demMod === k ? "ac" : ""}">${a}</button>`).join("")}</div>
  <div class="ekSat">Abartma ×<b id="ekAbY">${AYR.demAbart}</b> <input type="range" id="ekAb" min="1" max="20" value="${AYR.demAbart}"></div>
  <div class="ekSat">Eğri aralığı <b id="ekEsY">${AYR.demEs} m</b> <input type="range" id="ekEs" min="1" max="50" value="${AYR.demEs}"></div>
  <div class="ekSat">Saydamlık <input type="range" id="ekDemS" min="10" max="100" value="${AYR.demSay}"></div>
  <div class="ekSat"><button id="ekRak">📍 Ekranın ortasının rakımı</button><b id="ekRakY"></b></div>
  <div class="ekNot">Yükseklik: SRTM / Terrarium (yaklaşık 30 m çözünürlük). Yerel kabartma: her yerin çevresindeki ortalamaya göre yüksek (kırmızı) ya da çukur (mavi) olduğu — höyük, tepe, hendek, eski kanal izleri belirginleşir. 📏 Ölçü → Profil ile bir hat boyunca yükseklik grafiği çıkar.</div></div>`, () => {
  $e("ekDemA").onclick = () => { DEM.aktif = !DEM.aktif; $e("ekArtiB").classList.toggle("ac", DEM.aktif); if (DEM.aktif) demAralik(); demPan(); H.yenile(); };
  PAN.querySelectorAll("[data-dm]").forEach(b => b.onclick = () => { AYR.demMod = b.dataset.dm; kayA(); if (!DEM.aktif) DEM.aktif = true; demAralik(); demPan(); H.yenile(); });
  $e("ekAb").oninput = e => { AYR.demAbart = +e.target.value; $e("ekAbY").textContent = AYR.demAbart; kayA(); H.yenile(); };
  $e("ekEs").oninput = e => { AYR.demEs = +e.target.value; $e("ekEsY").textContent = AYR.demEs + " m"; kayA(); H.yenile(); };
  $e("ekDemS").oninput = e => { AYR.demSay = +e.target.value; kayA(); H.yenile(); };
  $e("ekRak").onclick = async () => { try { $e("ekRakY").textContent = Math.round(await EK.rakim(H.lat, H.lon)) + " m"; } catch (e) { $e("ekRakY").textContent = "alınamadı"; } }; }); }

// ======================= 🎨 FİLTRELER =======================
const FX = {stat: null, ADLAR: [["", "Yok (normal)"], ["germe", "Kontrast germe"], ["esit", "Histogram eşitleme"], ["dstr", "Renk ayrıştırma (DStretch)"], ["yesil", "Yeşillik indeksi (bitki izi)"], ["toprak", "Toprak / nem izi"], ["sahte", "Sahte renk"], ["kir", "Kırmızı kanal"], ["yes", "Yeşil kanal"], ["mav", "Mavi kanal"], ["keskin", "Gri + keskin"], ["kenar", "Kenar (çizgi)"], ["ters", "Ters renk"]]};
// s160: istatistik yalnız şu an ekranda görünen ham karolardan (başka yerlerin / boş karoların değerleri filtreyi bembeyaz yapıyordu)
FX.gorunen = () => { const src = (YIL.aktif && YIL.L[YIL.i]) || ESRI, KK = H.cv.width / Math.max(1, H.cv.clientWidth || H.cv.width) || 1, s = new Set(); for (let d = 0; d <= 6; d++) { const zi = Math.min(src.maxZ || 19, Math.floor(H.z)) - d; if (zi < 1) break; const cx = UY.lon2x(H.lon, zi), cy = UY.lat2y(H.lat, zi), sc = 2 ** (H.z - zi), W = H.cv.width / 2 / KK / sc, Hh = H.cv.height / 2 / KK / sc;
  for (let y = Math.floor((cy - Hh) / 256); y <= Math.floor((cy + Hh) / 256); y++) for (let x = Math.floor((cx - W) / 256); x <= Math.floor((cx + W) / 256); x++) s.add(src.id + "||" + zi + "/" + ((x % 2 ** zi) + 2 ** zi) % 2 ** zi + "/" + y); } return s; };
EK.FX = FX; EK.KC = KC;
// s160: filtre açıkken ekrandaki ham karolar geldikçe istatistik bir kez kurulur, filtreli karolar yeniden yapılır
FX.sonra = () => { clearTimeout(FX._z); FX._z = setTimeout(() => { if (FX.stat || !AYR.fx) return; const s = FX.istatistik(); if (!s) return; FX.stat = s; for (const k of [...KC.keys()]) if (!k.includes("||")) KC.delete(k); H.yenile(); }, 700); };
FX.istatistik = () => { const v = [[], [], []], gor = FX.gorunen(); for (const [k, t] of KC) { if (!t.hazir || !(t.c instanceof HTMLImageElement) || !k.includes("||") || !gor.has(k)) continue; try { const c = document.createElement("canvas"); c.width = c.height = 48; const g = c.getContext("2d"); g.drawImage(t.c, 0, 0, 48, 48); const d = g.getImageData(0, 0, 48, 48).data; for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 250) continue; v[0].push(d[i]); v[1].push(d[i + 1]); v[2].push(d[i + 2]); } } catch (e) {} if (v[0].length > 60000) break; }
  if (!v[0].length) return null; const p = (a, q) => { a.sort((x, y) => x - y); return a[Math.floor(a.length * q)]; }; const lo = v.map(a => p(a.slice(), 0.02)), hi = v.map(a => p(a.slice(), 0.98)); if (v[0].length < 500 || hi.some((h, i) => h - lo[i] < 8)) return null;   // s160: yazı/boş karolardan istatistik çıkmaz (bembeyaz ekran)
  const cdf = v.map(a => { const h = new Float32Array(256); a.forEach(x => h[x]++); for (let i = 1; i < 256; i++) h[i] += h[i - 1]; return h.map(x => x / a.length * 255); }); return {lo, hi, cdf}; };
FX.uygula = (fx, im) => { const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d"); g.drawImage(im, 0, 0, 256, 256); const I = g.getImageData(0, 0, 256, 256), d = I.data, n = 65536, S = FX.stat || {lo: [0, 0, 0], hi: [255, 255, 255], cdf: null};
  const gri = new Float32Array(n); for (let i = 0; i < n; i++) gri[i] = 0.3 * d[4 * i] + 0.59 * d[4 * i + 1] + 0.11 * d[4 * i + 2];
  for (let i = 0; i < n; i++) { const o = 4 * i, r = d[o], gg = d[o + 1], b = d[o + 2]; let R = r, G = gg, B = b;
    if (fx === "germe") { R = (r - S.lo[0]) / Math.max(1, S.hi[0] - S.lo[0]) * 255; G = (gg - S.lo[1]) / Math.max(1, S.hi[1] - S.lo[1]) * 255; B = (b - S.lo[2]) / Math.max(1, S.hi[2] - S.lo[2]) * 255; }
    else if (fx === "esit") { if (S.cdf) { R = S.cdf[0][r]; G = S.cdf[1][gg]; B = S.cdf[2][b]; } }
    else if (fx === "dstr") { const q = UY.lab(r, gg, b); const L = q[0], a = q[1] * 3.2, bb = q[2] * 3.2; const y = (L + 16) / 116, x = a / 500 + y, z = y - bb / 200, f = t => t ** 3 > 0.008856 ? t ** 3 : (t - 16 / 116) / 7.787; const X = f(x) * 0.95047, Y = f(y), Z = f(z) * 1.08883;
      const lin = [3.2406 * X - 1.5372 * Y - 0.4986 * Z, -0.9689 * X + 1.8758 * Y + 0.0415 * Z, 0.0557 * X - 0.204 * Y + 1.057 * Z].map(v => 255 * (v > 0.0031308 ? 1.055 * Math.pow(Math.max(0, v), 1 / 2.4) - 0.055 : 12.92 * v)); [R, G, B] = lin; }
    else if (fx === "yesil") { const v = (gg - r) / Math.max(1, gg + r - b), t = Math.max(0, Math.min(1, (v + 0.25) / 0.6)); [R, G, B] = UY.JET(t); }
    else if (fx === "toprak") { const v = (r - b) / Math.max(1, r + b), t = Math.max(0, Math.min(1, (v + 0.1) / 0.5)); [R, G, B] = UY.SICAK(t); }
    else if (fx === "sahte") { R = gg; G = b; B = r; }
    else if (fx === "kir") { R = G = B = (r - S.lo[0]) / Math.max(1, S.hi[0] - S.lo[0]) * 255; }
    else if (fx === "yes") { R = G = B = (gg - S.lo[1]) / Math.max(1, S.hi[1] - S.lo[1]) * 255; }
    else if (fx === "mav") { R = G = B = (b - S.lo[2]) / Math.max(1, S.hi[2] - S.lo[2]) * 255; }
    else if (fx === "keskin" || fx === "kenar") { const x = i & 255, y = i >> 8; if (x > 0 && y > 0 && x < 255 && y < 255) { const gx = gri[i - 255] + 2 * gri[i + 1] + gri[i + 257] - gri[i - 257] - 2 * gri[i - 1] - gri[i + 255], gy = gri[i + 255] + 2 * gri[i + 256] + gri[i + 257] - gri[i - 257] - 2 * gri[i - 256] - gri[i - 255];
        if (fx === "kenar") { R = G = B = Math.min(255, Math.hypot(gx, gy) * 1.2); } else { const l = gri[i] * 5 - gri[i - 1] - gri[i + 1] - gri[i - 256] - gri[i + 256]; R = G = B = l; } } else R = G = B = gri[i]; }
    else if (fx === "ters") { R = 255 - r; G = 255 - gg; B = 255 - b; }
    d[o] = R; d[o + 1] = G; d[o + 2] = B; }
  g.putImageData(I, 0, 0); return c; };
// s163: filtre perdesi — kaydırınca solda filtre, sağda haritanın normal hali; saydamlık
const FXP = {on: false, x: 0.5, alfa: 1};
function fxpYerles() { const p = $e("ekFxP"); p.style.display = FXP.on && AYR.fx ? "block" : "none"; p.style.left = FXP.x * 100 + "%"; const a = (FX.ADLAR.find(f => f[0] === AYR.fx) || [0, ""])[1]; $e("ekFxPa").textContent = a; }
(() => { const p = $e("ekFxP"), tut = p.querySelector("i"); let s = false;
  tut.addEventListener("pointerdown", e => { s = true; tut.setPointerCapture(e.pointerId); e.stopPropagation(); e.preventDefault(); });
  tut.addEventListener("pointermove", e => { if (!s) return; const r = GOV.getBoundingClientRect(); FXP.x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); fxpYerles(); H.yenile(); e.stopPropagation(); });
  const bit = () => s = false; tut.addEventListener("pointerup", bit); tut.addEventListener("pointercancel", bit); })();
EK.FXP = FXP;
function filtrePan() { panAc("🎨 Görüntü filtreleri", `<div class="ekKutu"><div class="ekSat">${FX.ADLAR.map(([k, a]) => `<button data-fx="${k}" class="${AYR.fx === k ? "ac" : ""}">${a}</button>`).join("")}</div>
  <div class="ekSat"><button id="ekFxPB" class="${FXP.on ? "ac" : ""}">⇔ Perde (kaydır: normal harita görünsün)</button><button id="ekFxAyar">↻ Ekrana göre yeniden ayarla</button></div>
  <div class="ekSat">Saydamlık <input type="range" id="ekFxS" min="0" max="100" value="${Math.round(FXP.alfa * 100)}"><b id="ekFxSY" style="min-width:40px">${Math.round(FXP.alfa * 100)}%</b></div>
  <div class="ekNot">Filtre o an görünen uydu görüntüsüne (ya da 🕰 seçili yıla) uygulanır. Renk ayrıştırma (DStretch) ve histogram eşitleme toprak lekelerini, eski duvar / yol / mezar izlerini belirginleştirir. Yeşillik indeksi: bitki büyümesindeki farklar (altında taş / boşluk olan yerde bitki farklı büyür).</div></div>`, () => {
  $e("ekFxPB").onclick = () => { FXP.on = !FXP.on; if (FXP.on && (FXP.x < 0.05 || FXP.x > 0.95)) FXP.x = 0.5; fxpYerles(); filtrePan(); H.yenile(); };
  $e("ekFxS").oninput = e => { FXP.alfa = e.target.value / 100; $e("ekFxSY").textContent = e.target.value + "%"; H.yenile(); };
  PAN.querySelectorAll("[data-fx]").forEach(b => b.onclick = () => { AYR.fx = b.dataset.fx; kayA(); if (AYR.fx && !FXP.on) { FXP.on = true; FXP.x = 0.5; } fxpYerles(); FX.stat = FX.istatistik(); for (const k of [...KC.keys()]) if (!k.includes("||")) KC.delete(k); filtrePan(); H.yenile(); });
  $e("ekFxAyar").onclick = () => { FX.stat = FX.istatistik(); for (const k of [...KC.keys()]) if (!k.includes("||")) KC.delete(k); H.yenile(); }; }); }
setTimeout(() => { if (AYR.fx) FX.stat = FX.istatistik(); }, 2500);

// ======================= 🖼 ESKİ HARİTA BİNDİR =======================
const HAR = {L: [], ref: null};
const hdb = () => new Promise((ok, no) => { const r = indexedDB.open("uyduEk", 1); r.onupgradeneeded = () => r.result.createObjectStore("harita", {keyPath: "id"}); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const hdbIs = async (mod, f) => { const d = await hdb(); return new Promise((ok, no) => { const t = d.transaction("harita", mod), s = t.objectStore("harita"); let v; const q = f(s); if (q) q.onsuccess = () => v = q.result; t.oncomplete = () => { d.close(); ok(v); }; t.onerror = () => { d.close(); no(t.error); }; }); };
const W20 = (lat, lon) => [UY.lon2x(lon, 20), UY.lat2y(lat, 20)];
function harCiz(g, K, o) { const A = o.A; if (!A) return; const s = 2 ** (H.z - 20) * K, cx = UY.lon2x(H.lon, 20), cy = UY.lat2y(H.lat, 20);
  g.save(); g.globalAlpha = (o.say ?? AYR.harSay) / 100; g.setTransform(s * A[0], s * A[1], s * A[2], s * A[3], s * (A[4] - cx) + H.cv.width / 2, s * (A[5] - cy) + H.cv.height / 2); g.imageSmoothingEnabled = true; g.drawImage(o.cv, 0, 0); g.restore(); }
function afin(P) { // P: [[ix,iy,wx,wy]×3+] → [a,b,c,d,e,f] (canvas transform: wx=a*ix+c*iy+e, wy=b*ix+d*iy+f) — en küçük kareler
  const n = P.length; const M = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], vx = [0, 0, 0], vy = [0, 0, 0];
  for (const [ix, iy, wx, wy] of P) { const r = [ix, iy, 1]; for (let i = 0; i < 3; i++) { for (let j = 0; j < 3; j++) M[i][j] += r[i] * r[j]; vx[i] += r[i] * wx; vy[i] += r[i] * wy; } }
  const coz = v => { const A = M.map((r, i) => [...r, v[i]]); for (let i = 0; i < 3; i++) { let p = i; for (let k = i + 1; k < 3; k++) if (Math.abs(A[k][i]) > Math.abs(A[p][i])) p = k; [A[i], A[p]] = [A[p], A[i]]; for (let k = 0; k < 3; k++) if (k !== i) { const f = A[k][i] / A[i][i]; for (let j = i; j < 4; j++) A[k][j] -= f * A[i][j]; } } return A.map((r, i) => r[3] / r[i]); };
  const X = coz(vx), Y = coz(vy); if (n < 3 || X.some(isNaN) || Y.some(isNaN)) return null; return [X[0], Y[0], X[1], Y[1], X[2], Y[2]]; }
async function harYukle() { try { const L = await hdbIs("readonly", s => s.getAll()); HAR.L = []; for (const o of L || []) { const im = await createImageBitmap(o.blob); const c = document.createElement("canvas"); c.width = im.width; c.height = im.height; c.getContext("2d").drawImage(im, 0, 0); HAR.L.push(Object.assign({}, o, {cv: c})); } H.yenile(); } catch (e) {} }
async function harKaydet(o) { const {cv, ...k} = o; await hdbIs("readwrite", s => s.put(k)); }
async function resimdenHarita(blob, ad, A) { const im = await createImageBitmap(blob); let W = im.width, Hh = im.height; const mx = 4096, f = Math.min(1, mx / Math.max(W, Hh)); W = Math.round(W * f); Hh = Math.round(Hh * f); const c = document.createElement("canvas"); c.width = W; c.height = Hh; c.getContext("2d").drawImage(im, 0, 0, W, Hh);
  const kb = await new Promise(ok => c.toBlob(ok, "image/jpeg", 0.88));
  if (!A) { const [a, b] = W20(...H.ll(H.cv.width * 0.1, H.cv.height * 0.1)), [e] = W20(...H.ll(H.cv.width * 0.9, H.cv.height * 0.1)); const s = (e - a) / W; A = [s, 0, 0, s, a, b]; }
  const o = {id: "h" + Date.now(), ad, blob: kb, A, say: AYR.harSay, gor: true, t: Date.now(), cv: c}; HAR.L.push(o); await harKaydet(o); H.yenile(); return o; }
// GeoTIFF (geotiff.js, gerekince yüklenir) — EPSG:4326, 3857 ve UTM (326xx / 327xx)
function utm2ll(E, N, zon, guney) { const a = 6378137, f = 1 / 298.257223563, k0 = 0.9996, e2 = f * (2 - f), ep2 = e2 / (1 - e2), x = E - 500000, y = guney ? N - 10000000 : N, M = y / k0, mu = M / (a * (1 - e2 / 4 - 3 * e2 * e2 / 64 - 5 * e2 ** 3 / 256)), e1 = (1 - Math.sqrt(1 - e2)) / (1 + Math.sqrt(1 - e2));
  const p1 = mu + (3 * e1 / 2 - 27 * e1 ** 3 / 32) * Math.sin(2 * mu) + (21 * e1 * e1 / 16 - 55 * e1 ** 4 / 32) * Math.sin(4 * mu) + 151 * e1 ** 3 / 96 * Math.sin(6 * mu), N1 = a / Math.sqrt(1 - e2 * Math.sin(p1) ** 2), T1 = Math.tan(p1) ** 2, C1 = ep2 * Math.cos(p1) ** 2, R1 = a * (1 - e2) / (1 - e2 * Math.sin(p1) ** 2) ** 1.5, D = x / (N1 * k0);
  const lat = p1 - N1 * Math.tan(p1) / R1 * (D * D / 2 - (5 + 3 * T1 + 10 * C1 - 4 * C1 * C1 - 9 * ep2) * D ** 4 / 24 + (61 + 90 * T1 + 298 * C1 + 45 * T1 * T1 - 252 * ep2 - 3 * C1 * C1) * D ** 6 / 720), lon = (D - (1 + 2 * T1 + C1) * D ** 3 / 6 + (5 - 2 * C1 + 28 * T1 - 3 * C1 * C1 + 8 * ep2 + 24 * T1 * T1) * D ** 5 / 120) / Math.cos(p1);
  return [lat * 180 / Math.PI, (zon - 1) * 6 - 180 + 3 + lon * 180 / Math.PI]; }
const betik = u => new Promise((ok, no) => { if (betik[u]) return ok(); const s = document.createElement("script"); s.src = u; s.onload = () => { betik[u] = 1; ok(); }; s.onerror = no; document.head.appendChild(s); });
async function geotiffAc(f) { await betik("https://cdn.jsdelivr.net/npm/geotiff@2.1.3/dist-browser/geotiff.js"); const t = await GeoTIFF.fromBlob(f), im = await t.getImage(), W0 = im.getWidth(), H0 = im.getHeight(), f2 = Math.min(1, 3000 / Math.max(W0, H0)), W = Math.round(W0 * f2), Hh = Math.round(H0 * f2);
  const rgb = await im.readRGB({width: W, height: Hh, interleave: true}).catch(async () => { const r = await im.readRasters({width: W, height: Hh, interleave: true}); return r; }), spp = rgb.length / (W * Hh);
  const c = document.createElement("canvas"); c.width = W; c.height = Hh; const g = c.getContext("2d"), I = g.createImageData(W, Hh); let lo = 0, hi = 255; if (spp === 1) { const s = Array.from(rgb.filter((v, i) => i % 37 === 0)).sort((a, b) => a - b); lo = s[Math.floor(s.length * .01)]; hi = s[Math.floor(s.length * .99)]; }
  for (let i = 0; i < W * Hh; i++) { if (spp >= 3) { I.data[4 * i] = rgb[i * spp]; I.data[4 * i + 1] = rgb[i * spp + 1]; I.data[4 * i + 2] = rgb[i * spp + 2]; } else { const v = (rgb[i] - lo) / Math.max(1, hi - lo) * 255; I.data[4 * i] = I.data[4 * i + 1] = I.data[4 * i + 2] = v; } I.data[4 * i + 3] = 255; }
  g.putImageData(I, 0, 0); const bb = im.getBoundingBox(), gk = im.getGeoKeys() || {}, epsg = gk.ProjectedCSTypeGeoKey || gk.GeographicTypeGeoKey || 4326;
  const ll = (x, y) => { if (epsg === 3857 || epsg === 900913) return [UY.y2lat(UY.lat2y(0, 0) - y / 20037508.342789244 * 128, 0), x / 20037508.342789244 * 180]; if (epsg >= 32601 && epsg <= 32660) return utm2ll(x, y, epsg - 32600, false); if (epsg >= 32701 && epsg <= 32760) return utm2ll(x, y, epsg - 32700, true); return [y, x]; };
  const P = [[0, 0, ...W20(...ll(bb[0], bb[3]))], [W, 0, ...W20(...ll(bb[2], bb[3]))], [0, Hh, ...W20(...ll(bb[0], bb[1]))], [W, Hh, ...W20(...ll(bb[2], bb[1]))]];
  const blob = await new Promise(ok => c.toBlob(ok, "image/jpeg", 0.9)); return resimdenHarita(blob, f.name, afin(P)); }
// KMZ / KML (GroundOverlay) — küçük ZIP okuyucu
async function zipAc(buf) { const v = new DataView(buf), u = new Uint8Array(buf), out = {}; let e = buf.byteLength - 22; while (e > 0 && v.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) throw new Error("zip değil");
  let p = v.getUint32(e + 16, true); const n = v.getUint16(e + 10, true);
  for (let i = 0; i < n; i++) { const yon = v.getUint16(p + 10, true), cs = v.getUint32(p + 20, true), al = v.getUint16(p + 28, true), ex = v.getUint16(p + 30, true), cm = v.getUint16(p + 32, true), lo = v.getUint32(p + 42, true), ad = new TextDecoder().decode(u.subarray(p + 46, p + 46 + al));
    const la = v.getUint16(lo + 26, true), le = v.getUint16(lo + 28, true), bas = lo + 30 + la + le, veri = u.subarray(bas, bas + cs);
    out[ad] = yon === 0 ? veri : new Uint8Array(await new Response(new Blob([veri]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()); p += 46 + al + ex + cm; } return out; }
async function kmlOverlay(xml, dosyalar, ad) { const d = new DOMParser().parseFromString(xml, "text/xml"), G = [...d.getElementsByTagName("GroundOverlay")]; let n = 0;
  for (const go of G) { const t = k => +(go.getElementsByTagName(k)[0] || {}).textContent, href = ((go.getElementsByTagName("href")[0] || {}).textContent || "").trim(); const N = t("north"), S = t("south"), E = t("east"), Wt = t("west"), rot = t("rotation") || 0; if (!isFinite(N)) continue;
    let blob = null; if (dosyalar && dosyalar[href]) blob = new Blob([dosyalar[href]]); else try { blob = await (await fetch(href)).blob(); } catch (e) {} if (!blob) continue;
    const im = await createImageBitmap(blob), [a, b] = W20(N, Wt), [c, dd] = W20(S, E), cxw = (a + c) / 2, cyw = (b + dd) / 2, r = -rot * Math.PI / 180, P = [];
    for (const [ix, iy, wx, wy] of [[0, 0, a, b], [im.width, 0, c, b], [0, im.height, a, dd]]) { const dx = wx - cxw, dy = wy - cyw; P.push([ix, iy, cxw + dx * Math.cos(r) - dy * Math.sin(r), cyw + dx * Math.sin(r) + dy * Math.cos(r)]); }
    await resimdenHarita(blob, ((go.getElementsByTagName("name")[0] || {}).textContent || ad).trim(), afin(P)); n++; } return n; }
function harPan() { panAc("🖼 Eski harita / görüntü bindir", `<div class="ekKutu"><div class="ekSat"><button class="m" id="ekHarEk">＋ Dosya ekle</button><span class="ekNot">resim (JPG/PNG) · GeoTIFF (.tif) · KMZ / KML</span></div>
  <div class="ekSat">Saydamlık <input type="range" id="ekHarS" min="5" max="100" value="${AYR.harSay}"></div>
  <div id="ekHarL"></div></div>
  <div class="ekKutu ekNot"><b>Nasıl oturtulur?</b> GeoTIFF ve KMZ kendi yerine kendiliğinden oturur. Düz resim (CORONA taraması, Sovyet topografik harita, eski kadastro) önce ekranın ortasına konur; “📍 3 noktayla oturt” deyin: resimde bir köşe / yol kavşağı / kuyuya dokunun, sonra haritada aynı yere dokunun — 3 (ya da daha çok) nokta yeter. İnce ayar düğmeleri ile kaydırıp çevirebilirsiniz.</div>`, () => {
  $e("ekHarEk").onclick = async () => { const F = await dosyaSec(".jpg,.jpeg,.png,.webp,.gif,.tif,.tiff,.kmz,.kml,image/*", true); for (const f of F) { try { bildir("Açılıyor: " + esc(f.name), 20);
      if (/\.tiff?$/i.test(f.name)) { try { await geotiffAc(f); } catch (e) { await resimdenHarita(f, f.name); bildir("Konum bilgisi okunamadı, resim ekranın ortasına kondu: 3 noktayla oturtun", 8); } }
      else if (/\.kmz$/i.test(f.name)) { const Z = await zipAc(await f.arrayBuffer()), k = Object.keys(Z).find(a => /\.kml$/i.test(a)); const n = await kmlOverlay(new TextDecoder().decode(Z[k]), Z, f.name); if (!n) { await ithalEt(f.name, new TextDecoder().decode(Z[k])); } }
      else if (/\.kml$/i.test(f.name)) { const t = await f.text(); const n = await kmlOverlay(t, null, f.name); if (!n) await ithalEt(f.name, t); }
      else await resimdenHarita(f, f.name.replace(/\.[^.]+$/, ""));
      bildir("Eklendi: " + esc(f.name)); } catch (e) { bildir("Açılamadı: " + esc(f.name) + " · " + esc(e.message), 8); } } harPan(); };
  $e("ekHarS").oninput = e => { AYR.harSay = +e.target.value; kayA(); HAR.L.forEach(o => o.say = AYR.harSay); H.yenile(); };
  const L = $e("ekHarL"); L.innerHTML = HAR.L.map((o, i) => `<div class="ekL"><b>${esc(o.ad)}</b> <span class="ekNot">${o.cv ? o.cv.width + "×" + o.cv.height : ""}</span><div class="ekSat"><button data-hg="${i}" class="${o.gor ? "ac" : ""}">${o.gor ? "👁 Görünür" : "Gizli"}</button><button data-hb="${i}">⌖ Git</button><button data-hr="${i}" class="m">📍 3 noktayla oturt</button><button data-hs="${i}">Sil</button></div>
    <div class="ekSat">${[["←", -1, 0, 0, 1], ["→", 1, 0, 0, 1], ["↑", 0, -1, 0, 1], ["↓", 0, 1, 0, 1], ["⟲", 0, 0, -1, 1], ["⟳", 0, 0, 1, 1], ["－", 0, 0, 0, 0.95], ["＋", 0, 0, 0, 1.05]].map(([t, dx, dy, dr, ds]) => `<button data-hi="${i}" data-m="${dx},${dy},${dr},${ds}">${t}</button>`).join("")}</div></div>`).join("") || `<div class="ekNot">Henüz eklenmedi.</div>`;
  L.querySelectorAll("[data-hg]").forEach(b => b.onclick = async () => { const o = HAR.L[+b.dataset.hg]; o.gor = !o.gor; await harKaydet(o); harPan(); H.yenile(); });
  L.querySelectorAll("[data-hb]").forEach(b => b.onclick = () => { const o = HAR.L[+b.dataset.hb], A = o.A, wx = A[0] * o.cv.width / 2 + A[2] * o.cv.height / 2 + A[4], wy = A[1] * o.cv.width / 2 + A[3] * o.cv.height / 2 + A[5]; git(UY.y2lat(wy, 20), UY.x2lon(wx, 20), H.z); });
  L.querySelectorAll("[data-hs]").forEach(b => b.onclick = async () => { const o = HAR.L[+b.dataset.hs]; if (!confirm(o.ad + " silinsin mi?")) return; await hdbIs("readwrite", s => s.delete(o.id)); HAR.L.splice(+b.dataset.hs, 1); harPan(); H.yenile(); });
  L.querySelectorAll("[data-hi]").forEach(b => b.onclick = async () => { const o = HAR.L[+b.dataset.hi], [dx, dy, dr, ds] = b.dataset.m.split(",").map(Number), A = o.A, adim = 2 ** (20 - H.z) * 10;
    const cx = A[0] * o.cv.width / 2 + A[2] * o.cv.height / 2 + A[4], cy = A[1] * o.cv.width / 2 + A[3] * o.cv.height / 2 + A[5]; let M = [A[0], A[1], A[2], A[3], A[4] - cx, A[5] - cy];
    if (dr) { const r = dr * 0.5 * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); M = [c * M[0] - s * M[1], s * M[0] + c * M[1], c * M[2] - s * M[3], s * M[2] + c * M[3], c * M[4] - s * M[5], s * M[4] + c * M[5]]; }
    if (ds !== 1) M = M.map(v => v * ds); o.A = [M[0], M[1], M[2], M[3], M[4] + cx + dx * adim, M[5] + cy + dy * adim]; await harKaydet(o); H.yenile(); });
  L.querySelectorAll("[data-hr]").forEach(b => b.onclick = () => refBasla(HAR.L[+b.dataset.hr])); }); }
// 3 nokta ile oturtma: resimde dokun → haritada dokun
function refBasla(o) { HAR.ref = {o, P: [], bekleyen: null}; refPan(); }
function refPan() { const R = HAR.ref, o = R.o, w = Math.min(PAN.clientWidth || 360, 520) - 30, s = w / o.cv.width;
  panAc("📍 3 noktayla oturt: " + esc(o.ad), `<div class="ekNot" id="ekRefY">${R.bekleyen ? "Şimdi HARİTADA aynı yere dokunun (panel kapanmaz, haritayı sürükleyebilirsiniz)" : `Resimde belirgin bir noktaya dokunun (${R.P.length}/3+ nokta)`}</div>
  <canvas id="ekRefC" width="${Math.round(w)}" height="${Math.round(o.cv.height * s)}" style="width:${Math.round(w)}px;touch-action:none;border-radius:8px;border:1px solid #39432a"></canvas>
  <div class="ekSat"><button id="ekRefG">↶ Son noktayı sil</button><button class="m" id="ekRefB" ${R.P.length >= 3 ? "" : "disabled"}>✓ Uygula (${R.P.length} nokta)</button><button id="ekRefX">Vazgeç</button></div>`, () => {
  PAN.style.maxHeight = "48%"; const c = $e("ekRefC"), g = c.getContext("2d"); g.drawImage(o.cv, 0, 0, c.width, c.height);
  R.P.forEach((p, i) => { g.fillStyle = "#facc15"; g.beginPath(); g.arc(p[0] * s, p[1] * s, 6, 0, 7); g.fill(); g.fillStyle = "#000"; g.font = "bold 11px system-ui"; g.fillText(i + 1, p[0] * s - 3, p[1] * s + 4); });
  if (R.bekleyen) { g.strokeStyle = "#ef4444"; g.lineWidth = 3; g.beginPath(); g.arc(R.bekleyen[0] * s, R.bekleyen[1] * s, 8, 0, 7); g.stroke(); }
  c.onclick = e => { const r = c.getBoundingClientRect(); R.bekleyen = [(e.clientX - r.left) / s, (e.clientY - r.top) / s]; refPan(); };
  $e("ekRefG").onclick = () => { R.P.pop(); R.bekleyen = null; refPan(); H.yenile(); };
  $e("ekRefB").onclick = async () => { const A = afin(R.P); if (!A) { bildir("Noktalar bir doğru üzerinde olmasın"); return; } o.A = A; o.gor = true; await harKaydet(o); refBit(); harPan(); H.yenile(); bildir("Oturtuldu ✓"); };
  $e("ekRefX").onclick = () => { refBit(); harPan(); }; });
  if (!R.eskiDokun) { R.eskiDokun = H.dokun; H.dokun = (ll) => { if (!HAR.ref) return; if (!HAR.ref.bekleyen) { bildir("Önce RESİMDE bir noktaya dokunun"); return; } const w = W20(ll[0], ll[1]); HAR.ref.P.push([...HAR.ref.bekleyen, ...w]); HAR.ref.bekleyen = null; refPan(); H.yenile(); }; } }
function refBit() { const R = HAR.ref; if (R && R.eskiDokun) H.dokun = R.eskiDokun; HAR.ref = null; PAN.style.maxHeight = ""; }
H.ciz.push((g, K) => { const R = HAR.ref; if (!R) return; R.P.forEach((p, i) => { const c = H.px(UY.y2lat(p[3], 20), UY.x2lon(p[2], 20)); g.fillStyle = "#facc15"; g.beginPath(); g.arc(c[0], c[1], 7 * K, 0, 7); g.fill(); g.fillStyle = "#000"; g.font = `700 ${11 * K}px system-ui`; g.fillText(i + 1, c[0] - 3 * K, c[1] + 4 * K); }); });

// ======================= ⌖ ÇİZGİ + DAİRE BUL =======================
let BULGU = {L: [], C: [], A: null};
async function cizgiDaireBul() { const [k, b] = H.ll(0, 0), [g, d] = H.ll(H.cv.width, H.cv.height); let A = {k, b, g, d}; const gen = UY.mesafe(k, b, k, d), yuk = UY.mesafe(k, b, g, b);
  if (Math.max(gen, yuk) > 800) { const f = 400; const dl = f / 111320, dn = f / (111320 * Math.cos(H.lat * Math.PI / 180)); A = {k: H.lat + dl, g: H.lat - dl, b: H.lon - dn, d: H.lon + dn}; }
  bildir("⌖ Çizgi ve daire aranıyor…", 30); const src = EK.analizKaynak() || ESRI; let R;
  try { R = await EK.alanResmi(A, Math.min(19, Math.floor(H.z) + 1), null, src); } catch (e) { bildir("Görüntü alınamadı: " + esc(e.message)); return; }
  const sc = Math.min(1, 480 / Math.max(R.W, R.H)), W = Math.max(16, Math.round(R.W * sc)), Hh = Math.max(16, Math.round(R.H * sc)), c = document.createElement("canvas"); c.width = W; c.height = Hh; const cg = c.getContext("2d"); cg.drawImage(R.resim, 0, 0, W, Hh); const d0 = cg.getImageData(0, 0, W, Hh).data;
  const n = W * Hh, L = new Float32Array(n); for (let i = 0; i < n; i++) L[i] = 0.3 * d0[4 * i] + 0.59 * d0[4 * i + 1] + 0.11 * d0[4 * i + 2];
  const B = new Float32Array(n); for (let y = 1; y < Hh - 1; y++) for (let x = 1; x < W - 1; x++) { let s = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) s += L[(y + j) * W + x + i] * (i === 0 && j === 0 ? 4 : i === 0 || j === 0 ? 2 : 1); B[y * W + x] = s / 16; }
  const M = new Float32Array(n), GX = new Float32Array(n), GY = new Float32Array(n); let mags = [];
  for (let y = 1; y < Hh - 1; y++) for (let x = 1; x < W - 1; x++) { const o = y * W + x, gx = B[o - W + 1] + 2 * B[o + 1] + B[o + W + 1] - B[o - W - 1] - 2 * B[o - 1] - B[o + W - 1], gy = B[o + W - 1] + 2 * B[o + W] + B[o + W + 1] - B[o - W - 1] - 2 * B[o - W] - B[o - W + 1]; GX[o] = gx; GY[o] = gy; M[o] = Math.hypot(gx, gy); if (x % 3 === 0 && y % 3 === 0) mags.push(M[o]); }
  mags.sort((a, b) => a - b); const esik = mags[Math.floor(mags.length * 0.88)] || 1, E = [];
  for (let y = 2; y < Hh - 2; y++) for (let x = 2; x < W - 2; x++) { const o = y * W + x; if (M[o] < esik) continue; const a = Math.atan2(GY[o], GX[o]), dx = Math.round(Math.cos(a)), dy = Math.round(Math.sin(a)); if (M[o] >= M[o + dy * W + dx] && M[o] >= M[o - dy * W - dx]) E.push(o); }
  // Hough çizgi
  const NT = 180, diag = Math.ceil(Math.hypot(W, Hh)), NR = 2 * diag + 1, acc = new Uint16Array(NT * NR), cs = [], sn = []; for (let t = 0; t < NT; t++) { cs.push(Math.cos(t * Math.PI / NT)); sn.push(Math.sin(t * Math.PI / NT)); }
  for (const o of E) { const x = o % W, y = (o / W) | 0; for (let t = 0; t < NT; t++) acc[t * NR + Math.round(x * cs[t] + y * sn[t]) + diag]++; }
  const tepe = []; const minOy = Math.max(18, Math.round(Math.min(W, Hh) * 0.18));
  for (let t = 0; t < NT; t++) for (let r = 0; r < NR; r++) { const v = acc[t * NR + r]; if (v < minOy) continue; let mx = true; for (let dt = -3; dt <= 3 && mx; dt++) for (let dr = -4; dr <= 4; dr++) { const tt = (t + dt + NT) % NT, rr = r + dr; if ((dt || dr) && rr >= 0 && rr < NR && acc[tt * NR + rr] > v) { mx = false; break; } } if (mx) tepe.push([v, t, r - diag]); }
  tepe.sort((a, b) => b[0] - a[0]); const cizgi = [];
  const kenarVar = new Uint8Array(n); for (const o of E) { kenarVar[o] = 1; }
  for (const [v, t, r] of tepe.slice(0, 40)) { const c0 = cs[t], s0 = sn[t], P = []; // doğru boyunca kenar olan parçalar
    for (let s = -diag; s <= diag; s++) { const x = Math.round(r * c0 - s * s0), y = Math.round(r * s0 + s * c0); if (x < 1 || y < 1 || x >= W - 1 || y >= Hh - 1) continue; let var_ = 0; for (let j = -1; j <= 1 && !var_; j++) for (let i = -1; i <= 1; i++) if (kenarVar[(y + j) * W + x + i]) { var_ = 1; break; } P.push([x, y, var_]); }
    let en = null, bas = -1, bos = 0, say = 0; for (let i = 0; i <= P.length; i++) { const p = P[i]; if (p && p[2]) { if (bas < 0) { bas = i; say = 0; } say++; bos = 0; } else if (bas >= 0) { bos++; if (bos > 6 || !p) { const son = i - bos; if (son - bas > 0 && (!en || son - bas > en[1] - en[0]) && say > (son - bas) * 0.5) en = [bas, son]; bas = -1; } } }
    if (!en) continue; const a = P[en[0]], b = P[en[1]], uz = Math.hypot(b[0] - a[0], b[1] - a[1]); if (uz < minOy * 1.2) continue;
    if (cizgi.some(c => Math.abs(c.t - t) < 6 && Math.abs(c.r - r) < 8)) continue; cizgi.push({t, r, a, b}); if (cizgi.length >= 14) break; }
  // Hough daire (eğim yönlü oy)
  const mpp = R.mpp / sc, rmin = Math.max(3, Math.round(1.5 / mpp)), rmax = Math.min(Math.round(Math.min(W, Hh) / 3), Math.round(40 / mpp)), daire = [];
  if (rmax > rmin) { const adim = Math.max(1, Math.round((rmax - rmin) / 24)), RL = []; for (let r = rmin; r <= rmax; r += adim) RL.push(r); const ac2 = RL.map(() => new Uint16Array(n));
    for (const o of E) { const x = o % W, y = (o / W) | 0, m = M[o] || 1, ux = GX[o] / m, uy = GY[o] / m; RL.forEach((r, k) => { for (const sgn of [1, -1]) { const cx = Math.round(x + sgn * ux * r), cy = Math.round(y + sgn * uy * r); if (cx >= 0 && cy >= 0 && cx < W && cy < Hh) ac2[k][cy * W + cx]++; } }); }
    const aday = []; RL.forEach((r, k) => { const A = ac2[k], gerek = Math.max(10, Math.round(2 * Math.PI * r * 0.42)); for (let y = 1; y < Hh - 1; y++) for (let x = 1; x < W - 1; x++) { const v = A[y * W + x] + 0.5 * (A[y * W + x + 1] + A[y * W + x - 1] + A[(y + 1) * W + x] + A[(y - 1) * W + x]); if (v >= gerek) aday.push([v / (2 * Math.PI * r), x, y, r]); } });
    aday.sort((a, b) => b[0] - a[0]); for (const q of aday) { if (daire.some(c => Math.hypot(c[1] - q[1], c[2] - q[2]) < Math.max(c[3], q[3]) * 0.8)) continue; daire.push(q); if (daire.length >= 12) break; } }
  const px2ll = (x, y) => [A.k - (A.k - A.g) * (y / sc + .5) / R.H, A.b + (A.d - A.b) * (x / sc + .5) / R.W];
  BULGU = {A, L: cizgi.map(c => { const p = px2ll(c.a[0], c.a[1]), q = px2ll(c.b[0], c.b[1]); return {a: p, b: q, m: UY.mesafe(p[0], p[1], q[0], q[1]), az: yon(p[0], p[1], q[0], q[1]) % 180}; }), C: daire.map(c => { const p = px2ll(c[1], c[2]); return {c: p, r: c[3] * mpp, guc: c[0]}; })};
  H.yenile(); bildir(`⌖ ${BULGU.L.length} düz çizgi, ${BULGU.C.length} daire bulundu (${src.ad || "bugün"})`, 10); bulguPan(); }
function bulguCiz(g, K) { if (!BULGU.A) return; for (const [i, l] of BULGU.L.entries()) { const a = H.px(...l.a), b = H.px(...l.b); g.strokeStyle = "#fde047"; g.lineWidth = 3 * K; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
    g.font = `700 ${11 * K}px system-ui`; g.fillStyle = "#000"; g.fillText(`Ç${i + 1} ${mFmt(l.m)}`, (a[0] + b[0]) / 2 + 5 * K + 1, (a[1] + b[1]) / 2 + 1); g.fillStyle = "#fde047"; g.fillText(`Ç${i + 1} ${mFmt(l.m)}`, (a[0] + b[0]) / 2 + 5 * K, (a[1] + b[1]) / 2); }
  for (const [i, c] of BULGU.C.entries()) { const p = H.px(...c.c), r = c.r / UY.mpp(c.c[0], H.z) * K; g.strokeStyle = "#f0abfc"; g.lineWidth = 3 * K; g.beginPath(); g.arc(p[0], p[1], Math.max(3 * K, r), 0, 7); g.stroke(); g.fillStyle = "#f0abfc"; g.font = `700 ${11 * K}px system-ui`; g.fillText(`D${i + 1} Ø${(2 * c.r).toFixed(1)} m`, p[0] + r + 4 * K, p[1]); } }
function bulguPan() { panAc("⌖ Çizgi ve daire bul", `<div class="ekKutu"><div class="ekSat"><button class="m" id="ekBulB">⌖ Ekrandaki alanda ara</button><button id="ekBulX">Temizle</button></div>
  <div class="ekNot">Uydu görüntüsündeki düz çizgileri (duvar, yol, sınır, hendek izi) ve yuvarlak şekilleri (kuyu, höyük, harman yeri) bulur. Yakınlaştırdığınız alanda arar (en çok 800 m). 🕰’da “analizler seçili yılda yapılsın” açıksa eski görüntüde arar; 🎨 filtreden bağımsızdır.</div></div>
  ${BULGU.L.length || BULGU.C.length ? `<div class="ekKutu">${BULGU.L.map((l, i) => `<div class="ekL" data-bl="${i}"><b style="color:#fde047">Ç${i + 1}</b> düz çizgi · ${mFmt(l.m)} · yön ${l.az.toFixed(0)}°</div>`).join("")}${BULGU.C.map((c, i) => `<div class="ekL" data-bc="${i}"><b style="color:#f0abfc">D${i + 1}</b> daire · çap ${(2 * c.r).toFixed(1)} m · ${c.c[0].toFixed(6)}, ${c.c[1].toFixed(6)} <button data-bh="${i}">🎯</button></div>`).join("")}</div>` : ""}`, () => {
  $e("ekBulB").onclick = () => { panKapat(); cizgiDaireBul(); }; $e("ekBulX").onclick = () => { BULGU = {L: [], C: [], A: null}; bulguPan(); H.yenile(); };
  PAN.querySelectorAll("[data-bl]").forEach(d => d.onclick = () => { const l = BULGU.L[+d.dataset.bl]; git((l.a[0] + l.b[0]) / 2, (l.a[1] + l.b[1]) / 2, H.z); });
  PAN.querySelectorAll("[data-bc]").forEach(d => d.onclick = e => { const c = BULGU.C[+d.dataset.bc]; if (e.target.dataset.bh != null) { EK.hedefYap(c.c[0], c.c[1], "D" + (+d.dataset.bc + 1)); bildir("🎯 Hedef yapıldı"); return; } git(c.c[0], c.c[1], Math.max(H.z, 18)); }); }); }

// ======================= 📏 ÖLÇÜ =======================
const OLC = {mod: null, P: [], kayit: oku("olcu", [])};
function olcuBit() { if (OLC.eskiDokun) { H.dokun = OLC.eskiDokun; OLC.eskiDokun = null; } OLC.mod = null; H.yenile(); }
function olcuBasla(mod) { if (!OLC.eskiDokun) OLC.eskiDokun = H.dokun; OLC.mod = mod; OLC.P = []; H.dokun = ll => { OLC.P.push(ll); if (OLC.mod === "yon" && OLC.P.length > 2) OLC.P = OLC.P.slice(-2); olcuYaz(); H.yenile(); }; olcuPan(); }
const uzunluk = P => P.reduce((s, p, i) => i ? s + UY.mesafe(P[i - 1][0], P[i - 1][1], p[0], p[1]) : 0, 0);
const alanHesap = P => { if (P.length < 3) return 0; const o = P[0], k = 111320 * Math.cos(o[0] * Math.PI / 180), Q = P.map(p => [(p[1] - o[1]) * k, (p[0] - o[0]) * 111320]); let s = 0; for (let i = 0; i < Q.length; i++) { const a = Q[i], b = Q[(i + 1) % Q.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s) / 2; };
function olcuOzet(mod, P) { if (mod === "mesafe" || mod === "profil") return P.length > 1 ? `Toplam: <b>${mFmt(uzunluk(P))}</b> · ${P.length} nokta` : "Haritaya dokunarak noktaları koyun";
  if (mod === "alan") return P.length > 2 ? `Alan: <b>${alanFmt(alanHesap(P))}</b> · çevre ${mFmt(uzunluk([...P, P[0]]))}` : "Köşelere dokunun (en az 3)";
  if (mod === "yon") return P.length === 2 ? `Mesafe <b>${mFmt(uzunluk(P))}</b> · yön <b>${yon(P[0][0], P[0][1], P[1][0], P[1][1]).toFixed(1)}°</b> (${YONAD(yon(P[0][0], P[0][1], P[1][0], P[1][1]))})` : "Başlangıç ve bitiş noktasına dokunun"; return ""; }
function olcuYaz() { const d = $e("ekOlcY"); if (d) d.innerHTML = olcuOzet(OLC.mod, OLC.P); const b = $e("ekOlcProfB"); if (b) b.disabled = OLC.P.length < 2; }
function olcuCiz(g, K) { const ciz = (mod, P, renk, kapali) => { if (!P.length) return; g.strokeStyle = renk; g.lineWidth = 3 * K; g.setLineDash(mod === "yon" ? [8 * K, 5 * K] : []); g.beginPath(); P.forEach((p, i) => { const c = H.px(...p); i ? g.lineTo(c[0], c[1]) : g.moveTo(c[0], c[1]); }); if (kapali && P.length > 2) { g.closePath(); g.fillStyle = "rgba(56,189,248,.15)"; g.fill(); } g.stroke(); g.setLineDash([]);
    P.forEach((p, i) => { const c = H.px(...p); g.fillStyle = "#fff"; g.beginPath(); g.arc(c[0], c[1], 4.5 * K, 0, 7); g.fill(); if (i && mod !== "alan") { const q = H.px(...P[i - 1]), m = uzunluk(P.slice(0, i + 1)); g.font = `700 ${11 * K}px system-ui`; g.lineWidth = 3 * K; g.strokeStyle = "rgba(0,0,0,.8)"; g.strokeText(mFmt(m), c[0] + 6 * K, c[1] - 6 * K); g.fillStyle = "#fff"; g.fillText(mFmt(m), c[0] + 6 * K, c[1] - 6 * K); g.strokeStyle = renk; } }); };
  for (const o of OLC.kayit) if (o.gor !== false) ciz(o.mod, o.P, "#a78bfa", o.mod === "alan");
  if (OLC.mod) ciz(OLC.mod, OLC.P, "#38bdf8", OLC.mod === "alan");
  if (OLC.git) { const c = H.px(...OLC.git.b), a = H.px(...OLC.git.a); g.strokeStyle = "#f97316"; g.setLineDash([6 * K, 4 * K]); g.lineWidth = 3 * K; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(c[0], c[1]); g.stroke(); g.setLineDash([]); } }
function olcuPan() { panAc("📏 Ölçü", `<div class="ekKutu"><div class="ekSat">${[["mesafe", "📏 Mesafe"], ["alan", "⬠ Alan"], ["yon", "🧭 Yön / azimut"], ["profil", "⛰ Yükseklik profili"]].map(([k, a]) => `<button data-om="${k}" class="${OLC.mod === k ? "ac" : ""}">${a}</button>`).join("")}<button data-om="git">➤ Buradan git</button></div>
  <div id="ekOlcY" class="ekNot" style="font-size:14px;color:#fff">${OLC.mod ? olcuOzet(OLC.mod, OLC.P) : "Bir araç seçin, sonra haritaya dokunun."}</div>
  ${OLC.mod === "profil" ? `<div class="ekSat"><button class="m" id="ekOlcProfB" ${OLC.P.length < 2 ? "disabled" : ""}>Profili çiz</button></div><canvas id="ekProf"></canvas><div class="ekNot" id="ekProfY"></div>` : ""}
  ${OLC.mod ? `<div class="ekSat"><button id="ekOlcG">↶ Geri</button><button id="ekOlcT">Temizle</button><button class="m" id="ekOlcK">💾 Kaydet</button><button id="ekOlcBit">✓ Bitir</button></div>` : ""}</div>
  <div class="ekKutu"><b>Kayıtlı ölçüler</b>${OLC.kayit.map((o, i) => `<div class="ekL"><b>${esc(o.ad)}</b> · ${olcuOzet(o.mod, o.P).replace(/<[^>]+>/g, "")}<div class="ekSat"><button data-og="${i}">Git</button><button data-ov="${i}">${o.gor === false ? "Göster" : "Gizle"}</button><button data-os="${i}">Sil</button></div></div>`).join("") || `<div class="ekNot">Yok.</div>`}</div>`, () => {
  if (OLC.mod) PAN.style.maxHeight = OLC.mod === "profil" ? "55%" : "38%";
  PAN.querySelectorAll("[data-om]").forEach(b => b.onclick = () => { if (b.dataset.om === "git") return gitPan(); olcuBasla(b.dataset.om); });
  const bb = (id, f) => $e(id) && ($e(id).onclick = f);
  bb("ekOlcG", () => { OLC.P.pop(); olcuYaz(); H.yenile(); }); bb("ekOlcT", () => { OLC.P = []; olcuYaz(); H.yenile(); }); bb("ekOlcBit", () => { olcuBit(); olcuPan(); });
  bb("ekOlcK", () => { if (OLC.P.length < 2) return; const ad = prompt("Ölçü adı", {mesafe: "Mesafe", alan: "Alan", yon: "Yön", profil: "Profil"}[OLC.mod] + " " + (OLC.kayit.length + 1)); if (!ad) return; OLC.kayit.push({ad, mod: OLC.mod, P: OLC.P.slice(), t: Date.now()}); yaz("olcu", OLC.kayit); OLC.P = []; olcuPan(); H.yenile(); });
  bb("ekOlcProfB", profilCiz);
  PAN.querySelectorAll("[data-og]").forEach(b => b.onclick = () => { const o = OLC.kayit[+b.dataset.og]; git(o.P[0][0], o.P[0][1], H.z); });
  PAN.querySelectorAll("[data-ov]").forEach(b => b.onclick = () => { const o = OLC.kayit[+b.dataset.ov]; o.gor = o.gor === false; yaz("olcu", OLC.kayit); olcuPan(); H.yenile(); });
  PAN.querySelectorAll("[data-os]").forEach(b => b.onclick = () => { OLC.kayit.splice(+b.dataset.os, 1); yaz("olcu", OLC.kayit); olcuPan(); H.yenile(); }); }); }
async function profilCiz() { const P = OLC.P; if (P.length < 2) return; const top = uzunluk(P), N = 120, S = []; let acc = 0;
  for (let i = 1; i < P.length; i++) { const d = UY.mesafe(P[i - 1][0], P[i - 1][1], P[i][0], P[i][1]); for (let k = 0; k < Math.max(2, Math.round(N * d / top)); k++) { const t = k / Math.max(2, Math.round(N * d / top)); S.push([acc + d * t, P[i - 1][0] + (P[i][0] - P[i - 1][0]) * t, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * t]); } acc += d; } S.push([top, ...P[P.length - 1]]);
  $e("ekProfY").textContent = "Yükseklikler alınıyor…"; const Z = []; for (const s of S) { try { Z.push(await EK.rakim(s[1], s[2])); } catch (e) { Z.push(NaN); } }
  const c = $e("ekProf"); if (!c) return; const K = devicePixelRatio || 1; c.width = c.clientWidth * K; c.height = c.clientHeight * K; const g = c.getContext("2d"), W = c.width, Hh = c.height, ok = Z.filter(isFinite), lo = Math.min(...ok), hi = Math.max(...ok), pad = 26 * K;
  g.fillStyle = "#0f130b"; g.fillRect(0, 0, W, Hh); g.strokeStyle = "#84cc16"; g.lineWidth = 2 * K; g.beginPath(); S.forEach((s, i) => { const x = pad + (W - 2 * pad) * s[0] / top, y = Hh - pad - (Hh - 2 * pad) * (Z[i] - lo) / Math.max(1, hi - lo); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke();
  g.fillStyle = "#c7d2b5"; g.font = `${10 * K}px system-ui`; g.fillText(Math.round(hi) + " m", 2, pad); g.fillText(Math.round(lo) + " m", 2, Hh - pad); g.fillText(mFmt(top), W - pad * 2, Hh - 6 * K);
  $e("ekProfY").textContent = `En yüksek ${Math.round(hi)} m · en alçak ${Math.round(lo)} m · fark ${Math.round(hi - lo)} m · ${mFmt(top)}`; }
function gitPan() { const b = benAl(); panAc("➤ Buradan git", `<div class="ekKutu"><label>Başlangıç</label><div class="ekSat"><select id="ekGitBas"><option value="orta">Ekranın ortası</option>${b ? `<option value="ben" selected>Konumum</option>` : ""}${EK.HEDEF ? `<option value="hedef">Hedef (${esc(EK.HEDEF.ad)})</option>` : ""}</select></div>
  <div class="ekSat">Yön (°, kuzey = 0) <input id="ekGitY" type="number" value="0" style="width:90px"> Mesafe (m) <input id="ekGitM" type="number" value="10" style="width:90px"></div>
  <div class="ekSat"><button class="m" id="ekGitH">Hesapla</button><button id="ekGitHd">🎯 Hedef yap</button><button id="ekGitP">🧭 Yürü</button></div><div id="ekGitS" class="ekNot"></div></div>`, () => {
  const hes = () => { const s = $e("ekGitBas").value, o = s === "ben" && benAl() ? [benAl().lat, benAl().lon] : s === "hedef" && EK.HEDEF ? [EK.HEDEF.lat, EK.HEDEF.lon] : [H.lat, H.lon], p = hedefNokta(o[0], o[1], +$e("ekGitY").value || 0, +$e("ekGitM").value || 0); OLC.git = {a: o, b: p}; $e("ekGitS").innerHTML = `Varış: <b>${p[0].toFixed(6)}, ${p[1].toFixed(6)}</b>`; H.yenile(); return p; };
  $e("ekGitH").onclick = () => { const p = hes(); git(p[0], p[1], H.z); }; $e("ekGitHd").onclick = () => { const p = hes(); EK.hedefYap(p[0], p[1], `${$e("ekGitY").value}° ${$e("ekGitM").value} m`); bildir("🎯 Hedef yapıldı"); };
  $e("ekGitP").onclick = () => { const p = hes(); EK.hedefYap(p[0], p[1], `${$e("ekGitY").value}° ${$e("ekGitM").value} m`); panKapat(); pusAc(); }; }); }

// ======================= 🌍 KML / KMZ / GPX / GeoJSON =======================
let ITHAL = oku("ithal", []);
function ithalCiz(g, K) { for (const L of ITHAL) { if (L.gor === false) continue; for (const f of L.F) { if (f.t === "nokta") { const c = H.px(...f.c[0]); g.fillStyle = "#facc15"; g.strokeStyle = "#000"; g.lineWidth = 1.5 * K; g.beginPath(); g.arc(c[0], c[1], 5 * K, 0, 7); g.fill(); g.stroke(); if (f.ad && H.z >= 15) { g.font = `600 ${10 * K}px system-ui`; g.lineWidth = 3 * K; g.strokeStyle = "rgba(0,0,0,.8)"; g.strokeText(f.ad, c[0] + 7 * K, c[1] - 6 * K); g.fillStyle = "#fef08a"; g.fillText(f.ad, c[0] + 7 * K, c[1] - 6 * K); } }
    else { g.strokeStyle = f.t === "alan" ? "#fb923c" : "#facc15"; g.lineWidth = 2.5 * K; g.beginPath(); f.c.forEach((p, i) => { const c = H.px(...p); i ? g.lineTo(c[0], c[1]) : g.moveTo(c[0], c[1]); }); if (f.t === "alan") { g.closePath(); g.fillStyle = "rgba(251,146,60,.12)"; g.fill(); } g.stroke(); } } } }
async function ithalEt(ad, metin) { const F = []; const tl = s => s.trim().split(/\s+/).map(x => x.split(",").map(Number)).filter(a => a.length >= 2 && isFinite(a[0])).map(a => [a[1], a[0]]);
  if (/^\s*[{[]/.test(metin)) { const j = JSON.parse(metin), ek = (geo, p) => { if (!geo) return; const n = (p && (p.name || p.ad || p.title)) || ""; if (geo.type === "Point") F.push({t: "nokta", ad: n, c: [[geo.coordinates[1], geo.coordinates[0]]]}); else if (geo.type === "LineString") F.push({t: "cizgi", ad: n, c: geo.coordinates.map(a => [a[1], a[0]])}); else if (geo.type === "Polygon") F.push({t: "alan", ad: n, c: geo.coordinates[0].map(a => [a[1], a[0]])}); else if (/^Multi/.test(geo.type)) geo.coordinates.forEach(c => ek({type: geo.type.slice(5), coordinates: c}, p)); else if (geo.type === "GeometryCollection") geo.geometries.forEach(x => ek(x, p)); };
    (j.features || [j]).forEach(f => ek(f.geometry || f, f.properties)); }
  else { const d = new DOMParser().parseFromString(metin, "text/xml");
    if (d.getElementsByTagName("gpx").length) { for (const w of d.getElementsByTagName("wpt")) F.push({t: "nokta", ad: (w.getElementsByTagName("name")[0] || {}).textContent || "", c: [[+w.getAttribute("lat"), +w.getAttribute("lon")]]});
      for (const tr of [...d.getElementsByTagName("trkseg"), ...d.getElementsByTagName("rte")]) F.push({t: "cizgi", ad: "", c: [...tr.querySelectorAll("trkpt,rtept")].map(p => [+p.getAttribute("lat"), +p.getAttribute("lon")])}); }
    else for (const pm of d.getElementsByTagName("Placemark")) { const n = ((pm.getElementsByTagName("name")[0] || {}).textContent || "").trim();
      for (const p of pm.getElementsByTagName("Point")) F.push({t: "nokta", ad: n, c: tl(p.getElementsByTagName("coordinates")[0].textContent)});
      for (const l of pm.getElementsByTagName("LineString")) F.push({t: "cizgi", ad: n, c: tl(l.getElementsByTagName("coordinates")[0].textContent)});
      for (const p of pm.getElementsByTagName("Polygon")) { const o = p.getElementsByTagName("outerBoundaryIs")[0] || p; F.push({t: "alan", ad: n, c: tl(o.getElementsByTagName("coordinates")[0].textContent)}); } } }
  if (!F.length) throw new Error("içinde nokta / çizgi bulunamadı");
  ITHAL.push({ad, F, gor: true, t: Date.now()}); try { yaz("ithal", ITHAL); } catch (e) {} const p = F[0].c[0]; git(p[0], p[1], 16); bildir(`🌍 ${esc(ad)}: ${F.length} öğe yüklendi`); }
function disaKml() { const Pm = []; const nok = (ad, la, lo, ac) => Pm.push(`<Placemark><name>${esc(ad)}</name>${ac ? `<description>${esc(ac)}</description>` : ""}<Point><coordinates>${lo},${la},0</coordinates></Point></Placemark>`);
  const hat = (ad, P, alan) => Pm.push(`<Placemark><name>${esc(ad)}</name>${alan ? `<Polygon><outerBoundaryIs><LinearRing><coordinates>${[...P, P[0]].map(p => `${p[1]},${p[0]},0`).join(" ")}</coordinates></LinearRing></outerBoundaryIs></Polygon>` : `<LineString><coordinates>${P.map(p => `${p[1]},${p[0]},0`).join(" ")}</coordinates></LineString>`}</Placemark>`);
  ISARET.forEach(n => nok(n.ad, n.lat, n.lon, n.not)); if (EK.HEDEF) nok("Hedef: " + EK.HEDEF.ad, EK.HEDEF.lat, EK.HEDEF.lon);
  try { if (SAYFA === "ua") { UY.oku("uaNokta", []).forEach(n => nok(n.ad, n.lat, n.lon)); if (typeof TARAMA !== "undefined" && TARAMA) { hat(TARAMA.ad + " (tarama yolu)", TARAMA.P.map(p => [p.lat, p.lon])); TARAMA.P.forEach((p, i) => nok(`${TARAMA.ad} ${i + 1}`, p.lat, p.lon, `hat ${p.hat}, nokta ${p.no}${p.ok ? ", ölçüldü" : ""}`)); }
      if (typeof ANALIZLER !== "undefined") ANALIZLER.forEach(a => a.ad2.forEach((t, i) => nok(`${a.ad} ${i + 1} ${t.tur}`, t.lat, t.lon))); }
    else { if (typeof SON !== "undefined" && SON) SON.ad.forEach((t, i) => nok(`#${i + 1} ${t.tur}`, t.lat, t.lon, `güç ${t.guc}/100`)); if (typeof POLI !== "undefined" && POLI.length > 2) hat("Analiz alanı", POLI, true); } } catch (e) {}
  OLC.kayit.forEach(o => hat(o.ad, o.P, o.mod === "alan")); BULGU.L.forEach((l, i) => hat("Çizgi " + (i + 1), [l.a, l.b])); BULGU.C.forEach((c, i) => nok(`Daire ${i + 1} Ø${(2 * c.r).toFixed(1)} m`, c.c[0], c.c[1]));
  ITHAL.forEach(L => L.F.forEach(f => f.t === "nokta" ? nok(f.ad || L.ad, f.c[0][0], f.c[0][1]) : hat(f.ad || L.ad, f.c, f.t === "alan")));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>${SAYFA === "orb" ? "ORBİTRA GİBİ" : "UYDU ANALİZ GİBİ"} ${new Date().toLocaleString("tr-TR")}</name>\n${Pm.join("\n")}\n</Document></kml>\n`; }
function disaGpx() { const d = new DOMParser().parseFromString(disaKml(), "text/xml"), W = [], T = [];
  for (const pm of d.getElementsByTagName("Placemark")) { const n = esc((pm.getElementsByTagName("name")[0] || {}).textContent || ""), c = (pm.getElementsByTagName("coordinates")[0] || {}).textContent || "", P = c.trim().split(/\s+/).map(x => x.split(",").map(Number));
    if (pm.getElementsByTagName("Point").length) W.push(`<wpt lat="${P[0][1]}" lon="${P[0][0]}"><name>${n}</name></wpt>`); else T.push(`<trk><name>${n}</name><trkseg>${P.map(p => `<trkpt lat="${p[1]}" lon="${p[0]}"/>`).join("")}</trkseg></trk>`); }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="GPR OTOMATIK" xmlns="http://www.topografix.com/GPX/1/1">\n${W.join("\n")}\n${T.join("\n")}\n</gpx>\n`; }
function kmlPan() { panAc("🌍 Google Earth / GPS dosyaları", `<div class="ekKutu"><b>Dışa ver</b> <span class="ekNot">(işaretler, hedef, ölçüler, bulunan çizgi/daireler, tarama yolu, analiz izleri, içe alınanlar)</span>
  <div class="ekSat"><button class="m" id="ekKml">⇩ KML (Google Earth)</button><button id="ekGpx">⇩ GPX (GPS cihazı)</button><button id="ekGjs">⇩ GeoJSON</button><button id="ekPay">📤 Paylaş</button></div></div>
  <div class="ekKutu"><b>İçe al</b><div class="ekSat"><button class="m" id="ekIc">＋ KML / KMZ / GPX / GeoJSON aç</button></div>${ITHAL.map((L, i) => `<div class="ekL"><b>${esc(L.ad)}</b> · ${L.F.length} öğe<div class="ekSat"><button data-lg="${i}">Git</button><button data-lv="${i}">${L.gor === false ? "Göster" : "Gizle"}</button><button data-ls="${i}">Sil</button></div></div>`).join("")}</div>`, () => {
  const ad = (SAYFA === "orb" ? "orbitra_" : "uydu_analiz_") + new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-");
  $e("ekKml").onclick = () => indir(ad + ".kml", disaKml(), "application/vnd.google-earth.kml+xml"); $e("ekGpx").onclick = () => indir(ad + ".gpx", disaGpx(), "application/gpx+xml");
  $e("ekGjs").onclick = () => { const d = new DOMParser().parseFromString(disaKml(), "text/xml"), F = []; for (const pm of d.getElementsByTagName("Placemark")) { const n = (pm.getElementsByTagName("name")[0] || {}).textContent, P = ((pm.getElementsByTagName("coordinates")[0] || {}).textContent || "").trim().split(/\s+/).map(x => x.split(",").slice(0, 2).map(Number)); F.push({type: "Feature", properties: {name: n}, geometry: pm.getElementsByTagName("Point").length ? {type: "Point", coordinates: P[0]} : pm.getElementsByTagName("Polygon").length ? {type: "Polygon", coordinates: [P]} : {type: "LineString", coordinates: P}}); } indir(ad + ".geojson", JSON.stringify({type: "FeatureCollection", features: F}), "application/geo+json"); };
  $e("ekPay").onclick = async () => { const f = new File([disaKml()], ad + ".kml", {type: "application/vnd.google-earth.kml+xml"}); if (navigator.canShare && navigator.canShare({files: [f]})) navigator.share({files: [f], title: ad}).catch(() => {}); else indir(f.name, f); };
  $e("ekIc").onclick = async () => { const F = await dosyaSec(".kml,.kmz,.gpx,.geojson,.json", true); for (const f of F) { try { if (/\.kmz$/i.test(f.name)) { const Z = await zipAc(await f.arrayBuffer()), k = Object.keys(Z).find(a => /\.kml$/i.test(a)), t = new TextDecoder().decode(Z[k]); const n = await kmlOverlay(t, Z, f.name); try { await ithalEt(f.name, t); } catch (e) { if (!n) throw e; } } else { const t = await f.text(); if (/\.kml$/i.test(f.name)) { const n = await kmlOverlay(t, null, f.name); try { await ithalEt(f.name, t); } catch (e) { if (!n) throw e; } } else await ithalEt(f.name, t); } } catch (e) { bildir("Açılamadı: " + esc(f.name) + " · " + esc(e.message), 8); } } kmlPan(); };
  PAN.querySelectorAll("[data-lg]").forEach(b => b.onclick = () => { const p = ITHAL[+b.dataset.lg].F[0].c[0]; git(p[0], p[1], 16); });
  PAN.querySelectorAll("[data-lv]").forEach(b => b.onclick = () => { const L = ITHAL[+b.dataset.lv]; L.gor = L.gor === false; yaz("ithal", ITHAL); kmlPan(); H.yenile(); });
  PAN.querySelectorAll("[data-ls]").forEach(b => b.onclick = () => { ITHAL.splice(+b.dataset.ls, 1); yaz("ithal", ITHAL); kmlPan(); H.yenile(); }); }); }

// ======================= 📍 ÇEKİMLER HARİTADA =======================
let CEKIM = [];
async function dbVarMi(ad) { try { if (!indexedDB.databases) return false; return (await indexedDB.databases()).some(d => d.name === ad); } catch (e) { return false; } }
async function dbHepsi(ad, depo) { if (!(await dbVarMi(ad))) return []; return new Promise(ok => { const r = indexedDB.open(ad); r.onsuccess = () => { const d = r.result; if (!d.objectStoreNames.contains(depo)) { d.close(); return ok([]); } const q = d.transaction(depo).objectStore(depo).getAll(); q.onsuccess = () => { d.close(); ok(q.result || []); }; q.onerror = () => { d.close(); ok([]); }; }; r.onerror = () => ok([]); r.onupgradeneeded = e => { try { e.target.transaction.abort(); } catch (x) {} ok([]); }; }); }
const ll0 = g => { if (!g) return null; if (Array.isArray(g)) { const a = g.find(x => x && (Array.isArray(x) ? isFinite(x[0]) : isFinite(x.lat))); if (!a) return null; return Array.isArray(a) ? [+a[0], +a[1]] : [+a.lat, +(a.lon ?? a.lng)]; } if (isFinite(g.lat)) return [+g.lat, +(g.lon ?? g.lng)]; return null; };
async function cekimYukle() { const L = [];
  for (const k of await dbHepsi("gprCekimHaritasi", "taramalar")) { const p = ll0(k.konum); if (p) L.push({p, ad: k.ad || "Çekim", tarih: k.tarih, cihaz: k.cihaz || "GPR", renk: /GR-4/i.test(k.cihaz || "") ? "#22c55e" : "#f97316", sayfa: "harita.html"}); }
  for (const k of await dbHepsi("radarArti", "kayit")) { const g = (k.gps || []).filter(Boolean), p = ll0(g.length ? g[Math.floor(g.length / 2)] ? [g[Math.floor(g.length / 2)]] : g : null); if (p) L.push({p, ad: (k.ad || k.dosya || "RADAR+") + ".sgy", tarih: k.t, cihaz: "RADAR+ (Tork GPR)", renk: "#f97316", sayfa: "tork_birlesik.html", hat: g.map(x => [+x[0], +x[1]])}); }
  for (const k of await dbHepsi("portal_arti", "dosyalar")) { const p = ll0(k.konum); if (p) L.push({p, ad: k.ad || "PORTAL+", tarih: k.tarih, cihaz: "PORTAL+ (GR-4)", renk: "#22c55e", sayfa: "gportal_birlesik.html"}); }
  for (const k of await dbHepsi("proton_telefon", "kayit")) { const p = ll0(k.gps); if (p) L.push({p, ad: k.ad || "KÜRE+", tarih: k.tarih, cihaz: "KÜRE+ / PROTON", renk: "#a855f7", sayfa: "tepegoz_birlesik.html"}); }
  CEKIM = L; H.yenile(); return L; }
function cekimCiz(g, K) { if (!AYR.cek) return; for (const c of CEKIM) { if (c.hat && c.hat.length > 1) { g.strokeStyle = c.renk; g.lineWidth = 3 * K; g.beginPath(); c.hat.forEach((p, i) => { const q = H.px(...p); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.stroke(); }
    const q = H.px(...c.p); g.fillStyle = c.renk; g.strokeStyle = "#fff"; g.lineWidth = 2 * K; g.beginPath(); g.rect(q[0] - 7 * K, q[1] - 7 * K, 14 * K, 14 * K); g.fill(); g.stroke();
    if (H.z >= 15) { g.font = `700 ${10 * K}px system-ui`; g.lineWidth = 3 * K; g.strokeStyle = "rgba(0,0,0,.85)"; g.strokeText(c.ad, q[0] + 10 * K, q[1] + 4 * K); g.fillStyle = "#fff"; g.fillText(c.ad, q[0] + 10 * K, q[1] + 4 * K); } } }
function cekimPan() { panAc("📍 Çekimlerim haritada", `<div class="ekKutu"><div class="ekSat"><button id="ekCekA" class="${AYR.cek ? "ac" : "m"}">${AYR.cek ? "✓ Haritada görünüyor — gizle" : "Haritada göster"}</button><button id="ekCekY">↻ Yenile</button></div>
  <div class="ekNot">Bu telefondaki GPR / Çekim Haritası, RADAR+, PORTAL+ ve KÜRE+ kayıtlarının yerleri (GPS’i olanlar). Turuncu = GPR, yeşil = GR-4, mor = Proton.</div></div><div class="ekKutu" id="ekCekL"><div class="ekNot">Yükleniyor…</div></div>`, async () => {
  $e("ekCekA").onclick = () => { AYR.cek = !AYR.cek; kayA(); cekimPan(); H.yenile(); }; $e("ekCekY").onclick = () => cekimPan();
  const L = await cekimYukle(); const d = $e("ekCekL"); if (!d) return; L.sort((a, b) => (+new Date(b.tarih || 0)) - (+new Date(a.tarih || 0)));
  d.innerHTML = L.map((c, i) => `<div class="ekL"><b style="color:${c.renk}">■</b> <b>${esc(c.ad)}</b><div class="ekNot">${esc(c.cihaz)} · ${c.tarih ? new Date(c.tarih).toLocaleString("tr-TR") : ""} · ${c.p[0].toFixed(6)}, ${c.p[1].toFixed(6)}</div><div class="ekSat"><button data-cg="${i}">Git</button><button data-ch="${i}">🎯 Hedef</button><button data-cp="${i}">Programda aç</button></div></div>`).join("") || `<div class="ekNot">GPS’li kayıt bulunamadı.</div>`;
  d.querySelectorAll("[data-cg]").forEach(b => b.onclick = () => { const c = L[+b.dataset.cg]; AYR.cek = true; kayA(); panKapat(); git(c.p[0], c.p[1], 18); });
  d.querySelectorAll("[data-ch]").forEach(b => b.onclick = () => { const c = L[+b.dataset.ch]; EK.hedefYap(c.p[0], c.p[1], c.ad); bildir("🎯 Hedef: " + esc(c.ad)); });
  d.querySelectorAll("[data-cp]").forEach(b => b.onclick = () => { location.href = L[+b.dataset.cp].sayfa; }); }); }
if (AYR.cek) setTimeout(cekimYukle, 800);
// haritada çekim kutusuna dokununca kart
H.cv.addEventListener("pointerup", e => { if (!AYR.cek || !CEKIM.length || OLC.mod || HAR.ref) return; const K = H.cv.width / H.cv.clientWidth, [x, y] = H.yerel(e.clientX, e.clientY);
  const c = CEKIM.find(c => { const q = H.px(...c.p); return Math.abs(q[0] - x) < 14 * K && Math.abs(q[1] - y) < 14 * K; }); if (!c) return;
  const kt = $e("ekKart"); kt.innerHTML = `<b style="color:${c.renk}">■</b> <b>${esc(c.ad)}</b><div class="ekNot" style="color:#c7d2b5">${esc(c.cihaz)} · ${c.tarih ? new Date(c.tarih).toLocaleString("tr-TR") : ""}<br>${c.p[0].toFixed(6)}, ${c.p[1].toFixed(6)}</div><div style="display:flex;gap:6px;margin-top:8px"><button class="ekBtn m" id="ekKP">Programda aç</button><button class="ekBtn" id="ekKH">🎯 Hedef</button><button class="ekBtn" id="ekKX">✕</button></div>`;
  kt.style.display = "block"; $e("ekKP").onclick = () => location.href = c.sayfa; $e("ekKH").onclick = () => { EK.hedefYap(c.p[0], c.p[1], c.ad); kt.style.display = "none"; }; $e("ekKX").onclick = () => kt.style.display = "none"; });

// ======================= 🔊 SESLİ YÖNLENDİRME =======================
let sesSon = 0, sesHedefK = "";
function soyle(t) { try { if (!window.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = "tr-TR"; u.rate = 1.02; const v = speechSynthesis.getVoices().find(v => /^tr/i.test(v.lang)); if (v) u.voice = v; speechSynthesis.speak(u); } catch (e) {} }
function yonTarif(b, h) { if (EK.YON == null) return YONAD(b) + " yönünde"; let d = ((b - EK.YON) + 540) % 360 - 180; if (Math.abs(d) < 20) return "düz ileri"; if (Math.abs(d) > 150) return "arkanda, geri dön"; const saat = Math.round(((d + 360) % 360) / 30) || 12; return (d > 0 ? "sağa" : "sola") + ", saat " + saat + " yönünde"; }
function sesKontrol(zorla) { if (!AYR.ses) return; const b = benAl(), h = aktifHedef(); if (!b || !h) return; const now = Date.now(), d = UY.mesafe(b.lat, b.lon, h.lat, h.lon), k = h.ad + "|" + h.lat.toFixed(6);
  if (d <= (h.yak || 1.5)) { if (sesHedefK !== k + "|geldi") { sesHedefK = k + "|geldi"; soyle(`${h.ad}. Geldin.`); navigator.vibrate && navigator.vibrate([150, 80, 150]); } return; }
  const aralik = d > 50 ? 15000 : d > 10 ? 8000 : 4000; if (!zorla && k === sesHedefK && now - sesSon < aralik) return; sesSon = now; sesHedefK = k;
  soyle(`${h.ad}. ${d >= 10 ? Math.round(d) : d.toFixed(1).replace(".", " virgül ")} metre. ${yonTarif(yon(b.lat, b.lon, h.lat, h.lon))}.`); }
setInterval(() => sesKontrol(), 2000);
function sesPan() { panAc("🔊 Sesli yönlendirme", `<div class="ekKutu"><div class="ekSat"><button id="ekSesA" class="${AYR.ses ? "ac" : "m"}">${AYR.ses ? "✓ Açık — kapat" : "Aç"}</button><button id="ekSesD">🔈 Şimdi söyle</button></div>
  <div class="ekNot">Hedefe (${SAYFA === "ua" ? "yüzeysel taramada sıradaki nokta, yoksa 🎯 hedef" : "seçili aday ya da 🎯 hedef"}) kaç metre kaldığını ve sağa / sola dönmeyi söyler; yaklaştıkça daha sık söyler, gelince “Geldin” der ve titrer. Pusula açık olursa “sağa, saat 2 yönünde” der.</div><div class="ekNot" id="ekSesY"></div></div>`, () => {
  $e("ekSesA").onclick = () => { AYR.ses = !AYR.ses; kayA(); if (AYR.ses) { gpsBasla(); soyle("Sesli yönlendirme açık"); } sesPan(); };
  $e("ekSesD").onclick = () => { gpsBasla(); const h = aktifHedef(); if (!h) { $e("ekSesY").textContent = "Hedef yok: haritada uzun basın → Hedef yap, ya da 🔎’den işaret seçin."; return; } if (!benAl()) { $e("ekSesY").textContent = "Konum bekleniyor…"; return; } const a = AYR.ses; AYR.ses = true; sesKontrol(true); AYR.ses = a; }; }); }

// ======================= 🧭 PUSULA İLE HEDEFE YÜRÜ =======================
let pusSes = true, pusAC = null, pusBip = 0;
function pusAc() { const h = aktifHedef(); if (!h) { bildir("Önce bir hedef seçin (haritada uzun bas → Hedef yap, ya da 🔎 / 📍 listesinden 🎯)"); return; } gpsBasla(); $e("ekPus").style.display = "flex"; pusGuncel(); bipDongu(); }
function pusKapat() { $e("ekPus").style.display = "none"; clearTimeout(pusBip); }
function pusGuncel() { if ($e("ekPus").style.display !== "flex") return; const h = aktifHedef(), b = benAl(); $e("ekPusAd").textContent = h ? "🎯 " + h.ad : "Hedef yok"; if (!h || !b) { $e("ekPusM").textContent = "…"; $e("ekPusY").textContent = b ? "" : "Konum bekleniyor (GPS)"; return; }
  const d = UY.mesafe(b.lat, b.lon, h.lat, h.lon), az = yon(b.lat, b.lon, h.lat, h.lon); $e("ekPusM").textContent = d >= 100 ? Math.round(d) + " m" : d.toFixed(1) + " m";
  $e("ekPusOk").style.transform = `rotate(${EK.YON == null ? az : az - EK.YON}deg)`; $e("ekPusOk").style.borderBottomColor = d <= (h.yak || 1.5) ? "#22c55e" : d < 5 ? "#facc15" : "#84cc16";
  $e("ekPusY").textContent = `${EK.YON == null ? "Ok kuzeye göre (pusula yok) · " : ""}${YONAD(az)} ${az.toFixed(0)}° · GPS ±${Math.round(b.acc || 0)} m${d <= (h.yak || 1.5) ? " · GELDİN" : ""}`; }
function bipDongu() { clearTimeout(pusBip); if ($e("ekPus").style.display !== "flex") return; const h = aktifHedef(), b = benAl(); let ara = 1500;
  if (h && b && pusSes) { const d = UY.mesafe(b.lat, b.lon, h.lat, h.lon); ara = d <= (h.yak || 1.5) ? 150 : Math.max(180, Math.min(2000, d * 60)); try { pusAC = pusAC || new (window.AudioContext || window.webkitAudioContext)(); const o = pusAC.createOscillator(), g = pusAC.createGain(); o.frequency.value = d <= (h.yak || 1.5) ? 1500 : 900; g.gain.value = 0.15; o.connect(g); g.connect(pusAC.destination); o.start(); o.stop(pusAC.currentTime + 0.07); } catch (e) {} if (d <= (h.yak || 1.5) && navigator.vibrate) navigator.vibrate(60); }
  pusGuncel(); pusBip = setTimeout(bipDongu, ara); }
$e("ekPusX").onclick = pusKapat; $e("ekPusSes").onclick = () => { pusSes = !pusSes; $e("ekPusSes").textContent = "🔔 Ses: " + (pusSes ? "açık" : "kapalı"); };
$e("ekPusIzin").onclick = async () => { try { if (typeof DeviceOrientationEvent !== "undefined" && DeviceOrientationEvent.requestPermission) await DeviceOrientationEvent.requestPermission(); } catch (e) {} try { pusAC = pusAC || new (window.AudioContext || window.webkitAudioContext)(); pusAC.resume(); } catch (e) {} gpsBasla(); };

// ======================= 🧾 RAPOR (PNG / PDF) =======================
async function raporYap() { const W = 1240, Hh = 1754, c = document.createElement("canvas"); c.width = W; c.height = Hh; const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, W, Hh);
  g.fillStyle = "#1a2e05"; g.fillRect(0, 0, W, 110); g.fillStyle = "#fff"; g.font = "bold 40px system-ui"; g.fillText((SAYFA === "orb" ? "ORBİTRA GİBİ" : "UYDU ANALİZ GİBİ") + " — Saha raporu", 40, 62); g.font = "22px system-ui"; g.fillText(new Date().toLocaleString("tr-TR"), 40, 96);
  let y = 150; g.fillStyle = "#111"; g.font = "bold 24px system-ui"; g.fillText(`Merkez: ${H.lat.toFixed(6)}, ${H.lon.toFixed(6)}   ·   yakınlık ${H.z.toFixed(1)}`, 40, y); y += 32;
  g.font = "20px system-ui"; const yer = $e("ekYer").textContent; if (yer) { g.fillText("Yer: " + yer, 40, y); y += 28; }
  const kat = [YIL.aktif && YIL.L[YIL.i] ? `Görüntü: ${YIL.L[YIL.i].tur} ${YIL.L[YIL.i].ad} (${YIL.mod})` : "Görüntü: bugün (Esri)", AYR.fx ? "Filtre: " + (FX.ADLAR.find(f => f[0] === AYR.fx) || [0, AYR.fx])[1] : "", DEM.aktif ? "Kabartma: " + AYR.demMod : ""].filter(Boolean).join("   ·   "); g.fillText(kat, 40, y); y += 20;
  const mw = W - 80, mh = Math.round(mw * H.cv.height / H.cv.width), mh2 = Math.min(mh, 900); try { g.drawImage(H.cv, 0, 0, H.cv.width, H.cv.height * mh2 / mh, 40, y + 10, mw, mh2); } catch (e) { g.fillText("(harita resmi alınamadı)", 40, y + 40); } g.strokeStyle = "#333"; g.lineWidth = 2; g.strokeRect(40, y + 10, mw, mh2);
  // ölçek çubuğu
  const mppE = UY.mpp(H.lat, H.z) / (H.cv.width / H.cv.clientWidth) * H.cv.width / mw; let sm = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000].find(v => v / mppE > 120) || 5000; const sp = sm / mppE;
  g.fillStyle = "#fff"; g.fillRect(56, y + mh2 - 34, sp + 20, 28); g.fillStyle = "#000"; g.fillRect(66, y + mh2 - 16, sp, 6); g.font = "bold 16px system-ui"; g.fillText(mFmt(sm), 66 + sp + 6 > 56 + sp + 20 ? 70 : 70, y + mh2 - 20);
  g.fillStyle = "#000"; g.font = "bold 26px system-ui"; g.fillText("K ↑", W - 100, y + 50); y += mh2 + 50;
  const sat = []; try { if (SAYFA === "ua" && typeof ANALIZLER !== "undefined") ANALIZLER.forEach(a => sat.push(`${a.ad}: ${a.ad2.map((t, i) => `${i + 1} ${t.tur} (${t.lat.toFixed(6)}, ${t.lon.toFixed(6)})`).join("; ") || "iz yok"}`));
    if (SAYFA === "orb" && typeof SON !== "undefined" && SON) SON.ad.forEach((t, i) => sat.push(`#${i + 1} ${t.tur} · güç ${t.guc}/100 · ${t.w.toFixed(1)}×${t.h.toFixed(1)} m · ${t.lat.toFixed(6)}, ${t.lon.toFixed(6)}`));
    if (SAYFA === "ua" && typeof TARAMA !== "undefined" && TARAMA) sat.push(`Tarama: ${TARAMA.ad} · ${TARAMA.P.filter(p => p.ok).length}/${TARAMA.P.length} nokta · ${TARAMA.gen}×${TARAMA.uz} m`); } catch (e) {}
  OLC.kayit.forEach(o => sat.push(`Ölçü ${o.ad}: ${olcuOzet(o.mod, o.P).replace(/<[^>]+>/g, "")}`)); BULGU.L.forEach((l, i) => sat.push(`Çizgi Ç${i + 1}: ${mFmt(l.m)}, yön ${l.az.toFixed(0)}°`)); BULGU.C.forEach((cc, i) => sat.push(`Daire D${i + 1}: çap ${(2 * cc.r).toFixed(1)} m · ${cc.c[0].toFixed(6)}, ${cc.c[1].toFixed(6)}`));
  ISARET.forEach(n => sat.push(`İşaret ${n.ad}: ${n.lat.toFixed(6)}, ${n.lon.toFixed(6)}`)); if (EK.HEDEF) sat.push(`Hedef ${EK.HEDEF.ad}: ${EK.HEDEF.lat.toFixed(6)}, ${EK.HEDEF.lon.toFixed(6)}`);
  const not = prompt("Rapora not (isteğe bağlı)", "") || ""; if (not) sat.unshift("Not: " + not);
  g.font = "bold 24px system-ui"; g.fillText("Kayıtlar", 40, y); y += 34; g.font = "19px system-ui";
  for (const s of sat) { const kel = s.split(" "); let l = ""; for (const k of kel) { if (g.measureText(l + k).width > W - 90) { g.fillText(l, 50, y); y += 26; l = ""; } l += k + " "; } g.fillText("• " + l, 40, y); y += 30; if (y > Hh - 40) break; }
  return c; }
function pdfYap(jpgBytes, W, Hh) { // tek sayfa A4, içinde JPEG
  const enc = s => new TextEncoder().encode(s), parca = [], ofs = []; let n = 0; const ekle = b => { parca.push(b); n += b.length; };
  ekle(enc("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n")); const obj = (i, s, bin) => { ofs[i] = n; ekle(enc(`${i} 0 obj\n${s}`)); if (bin) { ekle(bin); ekle(enc("\nendstream")); } ekle(enc("\nendobj\n")); };
  const pw = 595.28, ph = 841.89, icerik = `q ${pw} 0 0 ${ph} 0 0 cm /Im0 Do Q`;
  obj(1, "<< /Type /Catalog /Pages 2 0 R >>"); obj(2, "<< /Type /Pages /Kids [3 0 R] /Count 1 >>"); obj(3, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);
  obj(4, `<< /Type /XObject /Subtype /Image /Width ${W} /Height ${Hh} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpgBytes.length} >>\nstream\n`, jpgBytes); obj(5, `<< /Length ${icerik.length} >>\nstream\n`, enc(icerik));
  const xr = n; let x = `xref\n0 6\n0000000000 65535 f \n`; for (let i = 1; i <= 5; i++) x += String(ofs[i]).padStart(10, "0") + " 00000 n \n"; ekle(enc(x + `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF\n`)); return new Blob(parca, {type: "application/pdf"}); }
function raporPan() { panAc("🧾 Rapor", `<div class="ekKutu"><div class="ekSat"><button class="m" id="ekRapPdf">⇩ PDF</button><button id="ekRapPng">⇩ Resim (PNG)</button><button id="ekRapPay">📤 Paylaş</button></div>
  <div class="ekNot">Ekrandaki harita (eski yıl, filtre, kabartma, analiz renkleri, işaretler dahil), ölçek, kuzey, yer adı, koordinat ve bütün kayıtlar (analiz izleri / adaylar, ölçüler, çizgi-daireler, işaretler, hedef) tek sayfa A4.</div></div>`, () => {
  const ad = (SAYFA === "orb" ? "orbitra_rapor_" : "uydu_rapor_") + new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-");
  $e("ekRapPng").onclick = async () => { const c = await raporYap(); c.toBlob(b => indir(ad + ".png", b), "image/png"); };
  $e("ekRapPdf").onclick = async () => { const c = await raporYap(); const b = await new Promise(ok => c.toBlob(ok, "image/jpeg", 0.9)); indir(ad + ".pdf", pdfYap(new Uint8Array(await b.arrayBuffer()), c.width, c.height)); };
  $e("ekRapPay").onclick = async () => { const c = await raporYap(); const b = await new Promise(ok => c.toBlob(ok, "image/jpeg", 0.9)); const f = new File([pdfYap(new Uint8Array(await b.arrayBuffer()), c.width, c.height)], ad + ".pdf", {type: "application/pdf"}); if (navigator.canShare && navigator.canShare({files: [f]})) navigator.share({files: [f]}).catch(() => {}); else indir(f.name, f); }; }); }

// ======================= ✚ ARAÇLAR MENÜSÜ =======================
function artiPan() { panAc("✚ Araçlar", `<div class="ekIzg">
  <button id="a1"><span>🕰</span>Eski yıllar</button><button id="a2"><span>⛰</span>Kabartma</button><button id="a3"><span>🖼</span>Eski harita bindir</button><button id="a4"><span>🎨</span>Filtreler</button>
  <button id="a5"><span>⌖</span>Çizgi + daire bul</button><button id="a6"><span>📏</span>Ölçü</button><button id="a7"><span>🌍</span>KML / GPX</button><button id="a8"><span>📍</span>Çekimlerim</button>
  <button id="a9"><span>🔊</span>Sesli yön</button><button id="a10"><span>🧭</span>Hedefe yürü</button><button id="a11"><span>🧾</span>Rapor</button><button id="a12"><span>🏷</span>Yer adları</button>
  <button id="a13"><span>🔎</span>Ara / işaret</button><button id="a14"><span>🎯</span>Ekranın ortası hedef</button>${(EK.artiEk || []).map((o, i) => `<button id="aE${i}"><span>${o.ikon}</span>${o.ad}</button>`).join("")}</div>
  <div class="ekNot" style="margin-top:8px">${[YIL.aktif ? "🕰 açık" : "", DEM.aktif ? "⛰ açık" : "", AYR.fx ? "🎨 " + AYR.fx : "", AYR.ses ? "🔊 açık" : "", AYR.cek ? "📍 açık" : "", HAR.L.filter(o => o.gor).length ? "🖼 " + HAR.L.filter(o => o.gor).length : ""].filter(Boolean).join(" · ")}</div>`, () => {
  const b = (id, f) => $e(id).onclick = f; b("a1", () => { panKapat(); YIL.aktif ? yilPan() : yilAc(); }); b("a2", demPan); b("a3", harPan); b("a4", filtrePan); b("a5", bulguPan); b("a6", olcuPan); b("a7", kmlPan); b("a8", cekimPan); b("a9", sesPan);
  b("a10", () => { panKapat(); pusAc(); }); b("a11", raporPan); b("a12", adlarPan); b("a13", araPan); b("a14", () => { EK.hedefYap(H.lat, H.lon, "Hedef"); bildir("🎯 Ekranın ortası hedef yapıldı"); panKapat(); }); (EK.artiEk || []).forEach((o, i) => b("aE" + i, o.f)); }); }
$e("ekArtiB").onclick = artiPan;
// s164: uydu_spektral.js için dışa açılanlar
Object.assign(EK, {panAc, bildir, indir, dosyaSec, YIL, ESRI, harPan, cekimPan, artiPan, PAN, GOV, yilHazirla: async () => { await wbYukle(); listeKur(); return YIL.L; }});
// sayfanın menülerine kısayollar
try { if (SAYFA === "ua" && typeof MENU !== "undefined") { const yeni = [["🕰", "Eski yıllar (1975 → bugün)", () => { penKapat(); YIL.aktif ? yilPan() : yilAc(); }], ["✚", "Araçlar: kabartma, eski harita, filtre, ölçü, KML, rapor…", () => { penKapat(); artiPan(); }], ["🔎", "Koordinat / yer ara · işaretler", () => { penKapat(); araPan(); }]];
    MENU.splice(MENU.length - 1, 0, ...yeni); $e("cekmece").innerHTML = `<div style="padding:14px 16px;background:#3f6212;font-weight:800">MENÜ</div>` + MENU.map((m, i) => `<div class="oge" data-i="${i}"><span>${m[0]}</span>${m[1]}</div>`).join("");
    $e("cekmece").querySelectorAll(".oge").forEach(o => o.onclick = () => { $e("cekmece").classList.remove("ac"); MENU[+o.dataset.i][2](); }); } } catch (e) {}
harYukle(); yerAdiSor(true); if (EK.HEDEF) H.yenile();
})();
