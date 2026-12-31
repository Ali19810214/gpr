/* UYDU ORTAK (s157) — ORBİTRA GİBİ ve UYDU ANALİZ GİBİ sayfalarının ortak harita + renk analizi motoru.
   Kendi kodumuz. Uydu karoları: Esri World Imagery (gr4/harita ile aynı kaynak). Karolar önbelleğe alınır (çevrimdışı tekrar açılır).
   ÖNEMLİ: Uydu fotoğrafı yalnız YÜZEYİN rengini gösterir. Buradaki her sayı fotoğraftaki RENK SAPMASIDIR; yer altı ölçümü değildir. */
"use strict";
const UY = {};
UY.KARO = (z, x, y) => `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`;
UY.lon2x = (lon, z) => (lon + 180) / 360 * Math.pow(2, z) * 256;
UY.lat2y = (lat, z) => { const s = Math.sin(lat * Math.PI / 180); return (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * Math.pow(2, z) * 256; };
UY.x2lon = (x, z) => x / (Math.pow(2, z) * 256) * 360 - 180;
UY.y2lat = (y, z) => { const n = Math.PI - 2 * Math.PI * y / (Math.pow(2, z) * 256); return 180 / Math.PI * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n))); };
UY.mpp = (lat, z) => 156543.03392 * Math.cos(lat * Math.PI / 180) / Math.pow(2, z);   // metre / piksel
UY.mesafe = (a, b, c, d) => { const R = 6371000, r = Math.PI / 180, x = (d - b) * r * Math.cos((a + c) / 2 * r), y = (c - a) * r; return Math.hypot(x, y) * R; };
const _karo = new Map();
UY.karo = (z, x, y) => { const n = Math.pow(2, z); x = ((x % n) + n) % n; const k = z + "/" + x + "/" + y; let i = _karo.get(k);
  if (!i) { i = new Image(); i.crossOrigin = "anonymous"; i.onerror = () => { i._yok = true; UY.onKaro && UY.onKaro(); }; i.onload = () => UY.onKaro && UY.onKaro(); i.src = UY.KARO(z, x, y) + "?blankTile=false"; _karo.set(k, i); if (_karo.size > 600) _karo.delete(_karo.keys().next().value); } return i; };

// ---------- kaydırılabilir harita ----------
UY.Harita = function (cv, ayar) {
  const H = this; H.cv = cv; H.lat = ayar.lat || 39.05; H.lon = ayar.lon || 66.83; H.z = ayar.z || 17; H.ciz = []; H.dokun = null; H.uzunBas = null; H.kareMod = false; H.kareBit = null; H.zEn = ayar.zEn || 20;   // s173: en çok yakınlık (karo 19'dan sonrası büyütülür)
  // s176: haritayı elle çevirme (don °) ve yatırma (egim °). Düz tuval büyütülüp CSS ile döndürülür; çizimler ve H.px / H.ll düz haritada kalır,
  // parmak yeri H.yerel ile düz haritaya çevrilir. H.ust: ekranda sabit duran çizimler (ölçek, renk çubuğu).
  const cer = document.createElement("div"); cer.className = "uyCer"; cer.style.cssText = "position:relative;overflow:hidden;width:100%;height:100%;touch-action:none;background:#1a1f14"; cv.parentNode.insertBefore(cer, cv); cer.appendChild(cv); H.cer = cer; H.don = 0; H.egim = 0; H.ust = [];
  const ucv = document.createElement("canvas"); H.ustCv = ucv; cer.appendChild(ucv);
  const st = (e, o) => { for (const q in o) e.style.setProperty(q, o[q], "important"); }, RAD = Math.PI / 180, egik = () => H.don || H.egim;
  st(cv, {position: "absolute", "min-height": "0", "max-width": "none", "touch-action": "none", inset: "auto"}); st(ucv, {position: "absolute", left: "0", top: "0", width: "100%", height: "100%", "min-height": "0", "pointer-events": "none"});
  const tabK = () => Math.min(2, devicePixelRatio || 1), k = () => H._hiz ? 1 : H.egim ? Math.min(1.3, tabK()) : H.don ? Math.min(1.6, tabK()) : tabK();
  const P0 = () => 2 * cer.clientHeight || 1;
  // ekran (clientX, clientY) → düz haritada ortadan uzaklık (css px)
  const duzlem = (X, Y) => { const r = cer.getBoundingClientRect(), sx = X - r.left - r.width / 2, u = -(Y - r.top - r.height / 2), p = P0(), c = Math.cos(H.egim * RAD), s = Math.sin(H.egim * RAD), y = u * p / Math.max(0.05, p * c - u * s), x = sx * (p + y * s) / p, a = -H.don * RAD; return [x * Math.cos(a) + y * Math.sin(a), x * Math.sin(a) - y * Math.cos(a)]; };
  H.yerel = (X, Y) => { const q = duzlem(X, Y), K = k(); return [cv.width / 2 + q[0] * K, cv.height / 2 + q[1] * K]; };
  // s178: yer + yükseklik (z, css px) → ekranda sabit tuvaldeki nokta [x, y, derinlik] (3D sütunlar için)
  H.ekran = (la, lo, z) => { z = z || 0; const x = UY.lon2x(lo, H.z) - UY.lon2x(H.lon, H.z), y = UY.lat2y(la, H.z) - UY.lat2y(H.lat, H.z), a = H.don * RAD, e = H.egim * RAD, xr = x * Math.cos(a) - y * Math.sin(a), yr = x * Math.sin(a) + y * Math.cos(a), z2 = yr * Math.sin(e) + z * Math.cos(e), s = P0() / Math.max(1, P0() - z2), K = tabK(); return [(cer.clientWidth / 2 + xr * s) * K, (cer.clientHeight / 2 + (yr * Math.cos(e) - z * Math.sin(e)) * s) * K, z2]; };
  // perde: ekranın f'den solu (ya da sağı) — çevrilmiş haritada da düz çizgi kalır
  H.kes = (g, f, sag) => { const r = cer.getBoundingClientRect(), a = sag ? f : 0, b = sag ? 1 : f; g.beginPath(); [[a, 0], [b, 0], [b, 1], [a, 1]].forEach(([x, y], i) => { const q = H.yerel(r.left + x * r.width, r.top + y * r.height); i ? g.lineTo(...q) : g.moveTo(...q); }); g.closePath(); };
  H.boyut = () => { const w = cer.clientWidth, h = cer.clientHeight, K = k(); let bw = w, bh = h;
    if (egik()) { const p = P0(), c = Math.cos(H.egim * RAD), s = Math.sin(H.egim * RAD), y = h / 2 * p / Math.max(0.05, p * c - h / 2 * s), x = w / 2 * (p + y * s) / p; bw = bh = Math.ceil(2 * Math.hypot(x, y)) + 4; }
    const W = Math.max(1, Math.round(bw * K)), Hh = Math.max(1, Math.round(bh * K)); if (cv.width !== W || cv.height !== Hh) { cv.width = W; cv.height = Hh; }
    st(cv, {width: bw + "px", height: bh + "px", left: (w - bw) / 2 + "px", top: (h - bh) / 2 + "px", transform: egik() ? `perspective(${P0()}px) rotateX(${H.egim}deg) rotateZ(${H.don}deg)` : "none"}); return K; };
  H.cevir = (don, egim) => { H.don = ((don + 180) % 360 + 360) % 360 - 180; H.egim = Math.min(50, Math.max(0, egim)); if (Math.abs(H.don) < 1.5 && H.egim < 2) H.don = H.egim = 0; pusYaz(); H.yenile(); };
  H.duz = () => { H.don = H.egim = 0; pusYaz(); H.yenile(); };
  const dug = document.createElement("div"); dug.className = "uyDon"; dug.style.cssText = "position:absolute;left:8px;top:56%;display:flex;flex-direction:column;gap:8px;z-index:2";
  const dB = document.createElement("button"), nB = document.createElement("button"); for (const q of [dB, nB]) { q.type = "button"; q.style.cssText = "width:46px;height:46px;border-radius:50%;border:1.5px solid #65a30d;background:rgba(10,14,10,.86);color:#fff;font:700 21px system-ui;padding:0;cursor:pointer;touch-action:manipulation"; dug.appendChild(q); }
  dB.textContent = "🔄"; dB.title = "Çevir / yatır"; nB.title = "Kuzey yukarı"; nB.innerHTML = '<i style="display:block;font-style:normal;line-height:1"><b style="color:#ef4444;font-size:15px;display:block">▲</b><span style="font-size:11px">K</span></i>'; cer.appendChild(dug);
  H.cevirMod = false; dB.onclick = e => { e.stopPropagation(); H.cevirMod = !H.cevirMod; dB.style.background = H.cevirMod ? "#65a30d" : "rgba(10,14,10,.86)"; }; nB.onclick = e => { e.stopPropagation(); H.duz(); };
  const pusYaz = () => { nB.style.display = egik() ? "" : "none"; nB.firstChild.style.transform = `rotate(${H.don}deg)`; }; pusYaz();
  H.px = (lat, lon) => { const K = k(); return [cv.width / 2 + (UY.lon2x(lon, H.z) - UY.lon2x(H.lon, H.z)) * K, cv.height / 2 + (UY.lat2y(lat, H.z) - UY.lat2y(H.lat, H.z)) * K]; };
  H.ll = (X, Y) => { const K = k(); return [UY.y2lat(UY.lat2y(H.lat, H.z) + (Y - cv.height / 2) / K, H.z), UY.x2lon(UY.lon2x(H.lon, H.z) + (X - cv.width / 2) / K, H.z)]; };
  H.yenile = () => { if (H._raf) return; H._raf = requestAnimationFrame(() => { H._raf = 0; H.cizim(); }); };
  (UY.hep = UY.hep || []).push(H); UY.onKaro = () => UY.hep.forEach(h => h.yenile());   // s173: sayfada birden çok harita
  H.cizim = () => { const K = H.boyut(), g = cv.getContext("2d"); g._don = H.don; const W = cv.width, Hh = cv.height, zi = Math.min(19, Math.max(2, Math.floor(H.z))), sc = Math.pow(2, H.z - zi);
    g.fillStyle = "#1a1f14"; g.fillRect(0, 0, W, Hh);
    const cx = UY.lon2x(H.lon, zi), cy = UY.lat2y(H.lat, zi), ts = 256 * sc * K, x0 = Math.floor((cx - W / 2 / K / sc) / 256), x1 = Math.floor((cx + W / 2 / K / sc) / 256), y0 = Math.floor((cy - Hh / 2 / K / sc) / 256), y1 = Math.floor((cy + Hh / 2 / K / sc) / 256);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (y < 0 || y >= Math.pow(2, zi)) continue; const i = UY.karo(zi, x, y), X = W / 2 + (x * 256 - cx) * sc * K, Y = Hh / 2 + (y * 256 - cy) * sc * K;
      if (i.complete && i.naturalWidth) g.drawImage(i, X, Y, ts + 1, ts + 1);
      else if (i._yok) for (let d = 1; d <= 7 && zi - d >= 2; d++) { const u = UY.karo(zi - d, x >> d, y >> d); if (u._yok) continue; if (u.complete && u.naturalWidth) { const p = 256 / (1 << d); g.imageSmoothingQuality = "high"; g.drawImage(u, (x & ((1 << d) - 1)) * p, (y & ((1 << d) - 1)) * p, p, p, X, Y, ts + 1, ts + 1); } break; } }   // s327: bu yakınlıkta fotoğraf yoksa uzaktakini büyüt (service worker olmayan tarayıcıda da)
    for (const f of H.ciz) f(g, K);
    H.ustCizim(); };
  // s290: yalnız üst katman (ölçek, yön yazıları, konum noktası): pusula dönerken bütün harita yeniden boyanmaz
  H.ustYenile = () => { if (H._raf || H._uraf) return; H._uraf = requestAnimationFrame(() => { H._uraf = 0; H.ustCizim(); }); };
  H.ustCizim = () => { const uK = tabK(), uW = Math.round(cer.clientWidth * uK), uH = Math.round(cer.clientHeight * uK); if (ucv.width !== uW || ucv.height !== uH) { ucv.width = uW; ucv.height = uH; } const ug = ucv.getContext("2d"); ug.clearRect(0, 0, uW, uH); for (const f of H.ust) f(ug, uK, uW, uH); };
  // dokunma: sürükle / iki parmak (yakınlaştır + çevir; birlikte yukarı-aşağı = yatır) / uzun bas / kare çiz. 🔄 açıkken ya da farenin sağ tuşuyla tek parmak çevirir-yatırır
  const P = new Map(); let d0 = 0, z0 = 0, top = null, bas = null, ut = null, hare = false, iki = null, sagT = false;
  const aci = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) / RAD, fark = a => ((a + 180) % 360 + 360) % 360 - 180;
  cv.addEventListener("contextmenu", e => e.preventDefault());
  // s290: parmak oynarken harita kaba çizilir (hızlı), durunca 0,2 sn içinde yine net çizilir
  let hizT = 0; const hizli = () => { if (tabK() <= 1) return; H._hiz = true; clearTimeout(hizT); hizT = setTimeout(() => { H._hiz = false; H.yenile(); }, 180); };
  cv.addEventListener("pointerdown", e => { cv.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size === 1) { hare = false; bas = [e.clientX, e.clientY]; sagT = e.button === 2 || e.ctrlKey; }
    if (P.size === 2) { hare = true; const [a, b] = [...P.values()]; d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); z0 = H.z; iki = {a: a.slice(), b: b.slice(), ac: aci(a, b), don: H.don, egim: H.egim, tur: "", dondu: false}; clearTimeout(ut); if (H.kareCiz) { H.kareCiz = null; H.yenile(); } }
    else if (P.size === 1) { top = H.yerel(e.clientX, e.clientY);
      if (H.kareMod) { H.kareCiz = {a: H.ll(...top), b: H.ll(...top)}; H.yenile(); return; }
      clearTimeout(ut); if (!sagT && !H.cevirMod) ut = setTimeout(() => { if (!hare && H.uzunBas) H.uzunBas(H.ll(...top)); }, 650); } });
  cv.addEventListener("pointermove", e => { if (!P.has(e.pointerId)) return; const o = P.get(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]);
    if (Math.hypot(e.clientX - bas[0], e.clientY - bas[1]) > 6) { hare = true; clearTimeout(ut); }
    if (hare) hizli();
    if (H.kareMod && H.kareCiz && P.size === 1) { H.kareCiz.b = H.ll(...H.yerel(e.clientX, e.clientY)); H.yenile(); return; }
    if (P.size === 1 && (sagT || H.cevirMod)) { if (hare) H.cevir(H.don + (e.clientX - o[0]) * 0.5, H.egim - (e.clientY - o[1]) * 0.3); H.oynadi && H.oynadi(); }
    else if (P.size === 1 && H.tasiMod && H.tasi) { if (hare) H.tasi(H.ll(...H.yerel(...o)), H.ll(...H.yerel(e.clientX, e.clientY))); }   // s219: ✋ Kaydır açıkken parmak haritayı değil çizilen alanı taşır
    else if (P.size === 1) { const a = duzlem(...o), b = duzlem(e.clientX, e.clientY), x = UY.lon2x(H.lon, H.z) - (b[0] - a[0]), y = UY.lat2y(H.lat, H.z) - (b[1] - a[1]); H.lon = UY.x2lon(x, H.z); H.lat = UY.y2lat(y, H.z); H.yenile(); H.oynadi && H.oynadi(); }
    else if (P.size === 2 && iki) { const [a, b] = [...P.values()], dis = Math.hypot(a[0] - b[0], a[1] - b[1]), da = a[1] - iki.a[1], db = b[1] - iki.b[1], dA = fark(aci(a, b) - iki.ac);
      if (!iki.tur) { if (Math.abs(dis - d0) > 14 || Math.abs(dA) > 7) iki.tur = "yak"; else if (da * db > 0 && Math.min(Math.abs(da), Math.abs(db)) > 12) { iki.tur = "yat"; iki.y = (a[1] + b[1]) / 2; } else return; }
      if (iki.tur === "yat") H.cevir(H.don, iki.egim - ((a[1] + b[1]) / 2 - iki.y) * 0.3);
      else { H.z = Math.min(H.zEn, Math.max(3, z0 + Math.log2(dis / (d0 || 1)))); if (!iki.dondu && Math.abs(dA) > 9) { iki.dondu = true; iki.ac += dA; } if (iki.dondu) H.cevir(iki.don + fark(aci(a, b) - iki.ac), H.egim); H.yenile(); }
      H.oynadi && H.oynadi(); } });
  const bit = e => { if (!P.has(e.pointerId)) return; P.delete(e.pointerId); clearTimeout(ut); iki = null; if (H.tasiMod && hare && H.tasiBit && !P.size) H.tasiBit();
    if (H.kareMod && H.kareCiz) { const q = H.kareCiz; H.kareCiz = null; const n = [Math.max(q.a[0], q.b[0]), Math.min(q.a[1], q.b[1]), Math.min(q.a[0], q.b[0]), Math.max(q.a[1], q.b[1])];
      if (UY.mesafe(n[0], n[1], n[2], n[3]) > 3 && H.kareBit) H.kareBit({k: n[0], b: n[1], g: n[2], d: n[3]}); H.yenile(); return; }
    if (!hare && !sagT && top && e.type === "pointerup" && H.dokun) { const q = H.yerel(e.clientX, e.clientY); H.dokun(H.ll(...q), q); } };
  cv.addEventListener("pointerup", bit); cv.addEventListener("pointercancel", bit);
  cv.addEventListener("wheel", e => { e.preventDefault(); H.z = Math.min(H.zEn, Math.max(3, H.z + (e.deltaY < 0 ? 0.5 : -0.5))); H.yenile(); }, {passive: false});
  H.ciz.push((g, K) => { if (!H.kareCiz) return; const a = H.px(...H.kareCiz.a), b = H.px(...H.kareCiz.b); g.setLineDash([6 * K, 4 * K]); g.strokeStyle = "#22d3ee"; g.lineWidth = 2 * K; g.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); g.setLineDash([]); });
  addEventListener("resize", H.yenile); H.yenile();
};

// ---------- alanın uydu fotoğrafını al (karolardan mozaik) ----------
UY.alanResmi = async (A, z, ilerle) => {
  z = z || 18; const x0 = UY.lon2x(A.b, z), x1 = UY.lon2x(A.d, z), y0 = UY.lat2y(A.k, z), y1 = UY.lat2y(A.g, z);
  while ((x1 - x0) * (y1 - y0) > 1400 * 1400 && z > 12) return UY.alanResmi(A, z - 1, ilerle);
  const W = Math.max(8, Math.round(x1 - x0)), Hh = Math.max(8, Math.round(y1 - y0)), c = document.createElement("canvas"); c.width = W; c.height = Hh; const g = c.getContext("2d");
  const L = []; for (let ty = Math.floor(y0 / 256); ty <= Math.floor(y1 / 256); ty++) for (let tx = Math.floor(x0 / 256); tx <= Math.floor(x1 / 256); tx++) L.push([tx, ty]);
  // s160: o yakınlıkta uydu fotoğrafı olmayan yerde (köyler) Esri gri "Map data not yet available" karosu verir — analiz boş çıkar.
  // ?blankTile=false ile eksik karo hata verir; tek karo bile eksikse bütün alan bir alt yakınlıktan alınır (en az 14).
  let n = 0, eksik = 0; await Promise.all(L.map(([tx, ty]) => new Promise(ok => { const i = new Image(); i.crossOrigin = "anonymous"; i.onload = () => { g.drawImage(i, tx * 256 - x0, ty * 256 - y0); ilerle && ilerle(++n / L.length); ok(); }; i.onerror = () => { eksik++; ilerle && ilerle(++n / L.length); ok(); }; i.src = UY.KARO(z, tx, ty) + "?blankTile=false"; })));
  if (eksik && z > 14) return UY.alanResmi(A, z - 1, ilerle);
  let d; try { d = g.getImageData(0, 0, W, Hh).data; } catch (e) { throw new Error("Uydu resmi okunamadı (internet / izin)"); }
  if (eksik === L.length) throw new Error("Bu yerin uydu fotoğrafı alınamadı (internet?)");
  return {d, W, H: Hh, z, mpp: UY.mpp((A.k + A.g) / 2, z), A, resim: c};
};
// sRGB → Lab
UY.lab = (r, g, b) => { const f = v => { v /= 255; return v > 0.04045 ? Math.pow((v + 0.055) / 1.055, 2.4) : v / 12.92; }; const R = f(r), G = f(g), B = f(b);
  let X = (R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047, Y = R * 0.2126 + G * 0.7152 + B * 0.0722, Z = (R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883;
  const h = t => t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116; X = h(X); Y = h(Y); Z = h(Z); return [116 * Y - 16, 500 * (X - Y), 200 * (Y - Z)]; };
// ---------- RENK ANALİZİ ----------
// sapma = pikselin, alanın BASKIN zemin renginden (Lab ortanca) renk farkı (ΔE). Isı haritası 0–100: alandaki en yüksek sapmaya göre.
// bitkiDisla: yeşil indeks (2G−R−B) yüksek pikseller sayılmaz. temizle 0–100: yumuşatma yarıçapı.
UY.analiz = (R, ayar) => {
  const {d, W, H} = R, n = W * H, L = new Float32Array(n), A = new Float32Array(n), B = new Float32Array(n), yes = new Uint8Array(n), parl = new Float32Array(n), doy = new Float32Array(n);
  for (let i = 0; i < n; i++) { const r = d[4 * i], g = d[4 * i + 1], b = d[4 * i + 2], q = UY.lab(r, g, b); L[i] = q[0]; A[i] = q[1]; B[i] = q[2]; parl[i] = (r + g + b) / 3; doy[i] = Math.max(r, g, b) - Math.min(r, g, b); if (ayar.bitkiDisla && 2 * g - r - b > 18) yes[i] = 1; }
  const med = a => { const s = []; for (let i = 0; i < n; i += 3) if (!yes[i]) s.push(a[i]); s.sort((x, y) => x - y); return s.length ? s[s.length >> 1] : 0; };
  const m0 = [med(L), med(A), med(B)], S = new Float32Array(n);
  for (let i = 0; i < n; i++) S[i] = yes[i] ? 0 : Math.hypot(L[i] - m0[0], A[i] - m0[1], B[i] - m0[2]);
  const rr = Math.max(1, Math.round((ayar.temizle ?? 60) / 100 * 6)), T = new Float32Array(n), U = new Float32Array(n);   // kutu bulanıklığı (2 geçiş)
  const kut = (a, o, yat) => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let s = 0, c = 0; for (let k = -rr; k <= rr; k++) { const X = yat ? x + k : x, Y = yat ? y : y + k; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; s += a[Y * W + X]; c++; } o[y * W + x] = s / c; } };
  kut(S, T, true); kut(T, U, false);
  let mx = 0; for (let i = 0; i < n; i++) mx = Math.max(mx, U[i]); const N = Float32Array.from(U, v => mx > 0 ? v / mx * 100 : 0);
  // adaylar: MUTLAK eşik (ΔE ≥ esik) üstündeki bağlı lekeler — sakin bir alanda aday çıkmaz
  const esik = ayar.esik || 14, gor = new Uint8Array(n), ad = [];
  for (let i = 0; i < n; i++) { if (gor[i] || U[i] < esik) continue; const yig = [i]; gor[i] = 1; let c = 0, sx = 0, sy = 0, mxv = 0, pi = i, minx = W, maxx = 0, miny = H, maxy = 0, pl = 0, dy = 0, sl = 0;
    while (yig.length) { const q = yig.pop(), x = q % W, y = (q / W) | 0; c++; sx += x; sy += y; pl += parl[q]; dy += doy[q]; sl += L[q] - m0[0]; if (U[q] > mxv) { mxv = U[q]; pi = q; } minx = Math.min(minx, x); maxx = Math.max(maxx, x); miny = Math.min(miny, y); maxy = Math.max(maxy, y);
      for (const o of [1, -1, W, -W]) { const r = q + o; if (r < 0 || r >= n || gor[r] || U[r] < esik) continue; if ((o === 1 && r % W === 0) || (o === -1 && q % W === 0)) continue; gor[r] = 1; yig.push(r); } }
    if (c < 12) continue; const w = (maxx - minx + 1) * R.mpp, h = (maxy - miny + 1) * R.mpp, dol = c / ((maxx - minx + 1) * (maxy - miny + 1)), uz = Math.max(w, h) / Math.max(0.5, Math.min(w, h)), ac = sl / c;
    ad.push({x: sx / c, y: sy / c, tx: pi % W, ty: (pi / W) | 0, alan: c * R.mpp * R.mpp, w, h, dol, uz, sap: Math.round(mxv), guc: Math.round(N[pi]), acik: ac, parl: pl / c, doy: dy / c, tur: UY.tur(ac, dy / c, dol, uz, pl / c)}); }
  ad.sort((a, b) => b.sap - a.sap);
  return {S: U, N, W, H, m0, mx, ad: ad.slice(0, 20), yes};
};
// RENK ve ŞEKİL kuralından TAHMİN (ORBİTRA'daki kategoriler gibi). Ölçüm değildir: yer altını göstermez.
UY.tur = (acik, doy, dol, uz, parl) => {
  if (uz > 3.2 && dol < 0.55) return "Tünel";          // uzun ince iz
  if (acik < -12 && doy < 40) return "Boşluk";          // zeminden koyu, renksiz
  if (parl > 175 && doy < 30) return "Metal";           // çok parlak, gri/beyaz (yansıma)
  if (dol > 0.6 && uz < 2.6 && acik > 4) return "Oda";  // düzgün kenarlı açık leke
  if (dol > 0.5 && uz >= 1.6 && uz <= 3.2) return "Mezar";
  return "Genel anomali";
};
UY.TUR_RENK = {"Metal": "#ef4444", "Boşluk": "#22d3ee", "Oda": "#f59e0b", "Tünel": "#4ade80", "Mezar": "#facc15", "Genel anomali": "#a78bfa"};
// renk haritaları
UY.JET = t => { t = Math.min(1, Math.max(0, t)); const S = [[0, 0, 160], [0, 80, 255], [0, 220, 255], [60, 220, 90], [255, 240, 0], [255, 120, 0], [210, 0, 0]], f = t * (S.length - 1), i = Math.min(S.length - 2, Math.floor(f)), r = f - i; return S[i].map((a, k) => Math.round(a + (S[i + 1][k] - a) * r)); };
UY.SICAK = t => { t = Math.min(1, Math.max(0, t)); return [Math.round(255 * Math.min(1, t * 2)), Math.round(255 * Math.max(0, t * 2 - 1) * 0.9), Math.round(255 * Math.max(0, t * 3 - 2))]; };
UY.YESIL = t => { t = Math.min(1, Math.max(0, t)); if (t < 0.35) return [40, 230, 40]; if (t < 0.55) return [230, 40, 20]; if (t < 0.7) return [255, 230, 0]; if (t < 0.85) return [60, 220, 240]; return [20, 30, 200]; };
UY.MINERAL = (r, g, b) => { const t = Math.atan2(g - b, r - g) / Math.PI; return UY.JET((t + 1) / 2); };
// analiz sonucunu resme çevir (kontur: basamaklı; isi: düz; mineral: renk tonu)
UY.boya = (R, An, tur, pal) => { const c = document.createElement("canvas"); c.width = An.W; c.height = An.H; const g = c.getContext("2d"), im = g.createImageData(An.W, An.H), D = im.data, F = pal || UY.JET;
  for (let i = 0; i < An.W * An.H; i++) { let col; const t = An.N[i] / 100;
    if (tur === "mineral") col = UY.MINERAL(R.d[4 * i], R.d[4 * i + 1], R.d[4 * i + 2]); else if (tur === "kontur") col = F(Math.floor(t * 8) / 8); else col = F(t);
    D[4 * i] = col[0]; D[4 * i + 1] = col[1]; D[4 * i + 2] = col[2]; D[4 * i + 3] = 235; }
  g.putImageData(im, 0, 0);
  if (tur === "kontur") { g.strokeStyle = "rgba(0,0,0,.55)"; g.lineWidth = 1; for (let y = 1; y < An.H; y++) for (let x = 1; x < An.W; x++) { const a = Math.floor(An.N[y * An.W + x] / 12.5), b = Math.floor(An.N[y * An.W + x - 1] / 12.5), cc = Math.floor(An.N[(y - 1) * An.W + x] / 12.5); if (a !== b || a !== cc) g.fillRect(x, y, 1, 1); } }
  return c; };
UY.kaydet = (anah, v) => { try { localStorage.setItem(anah, JSON.stringify(v)); } catch (e) {} };
UY.oku = (anah, v) => { try { return JSON.parse(localStorage.getItem(anah)) ?? v; } catch (e) { return v; } };
UY.gps = cb => { if (!navigator.geolocation) return null; return navigator.geolocation.watchPosition(p => cb({lat: p.coords.latitude, lon: p.coords.longitude, acc: p.coords.accuracy, alt: p.coords.altitude, yon: p.coords.heading}), () => {}, {enableHighAccuracy: true, maximumAge: 2000}); };
UY.ara = async q => { const j = await (await fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&accept-language=tr&q=" + encodeURIComponent(q))).json(); return j[0] ? {lat: +j[0].lat, lon: +j[0].lon, ad: j[0].display_name} : null; };
