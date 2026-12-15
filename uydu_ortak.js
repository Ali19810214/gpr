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
  if (!i) { i = new Image(); i.crossOrigin = "anonymous"; i.src = UY.KARO(z, x, y); i.onload = () => UY.onKaro && UY.onKaro(); _karo.set(k, i); if (_karo.size > 600) _karo.delete(_karo.keys().next().value); } return i; };

// ---------- kaydırılabilir harita ----------
UY.Harita = function (cv, ayar) {
  const H = this; H.cv = cv; H.lat = ayar.lat || 39.05; H.lon = ayar.lon || 66.83; H.z = ayar.z || 17; H.ciz = []; H.dokun = null; H.uzunBas = null; H.kareMod = false; H.kareBit = null; H.zEn = ayar.zEn || 20;   // s173: en çok yakınlık (karo 19'dan sonrası büyütülür)
  const k = () => Math.min(2, devicePixelRatio || 1);
  H.boyut = () => { const r = cv.getBoundingClientRect(), K = k(); const W = Math.max(1, Math.round(r.width * K)), Hh = Math.max(1, Math.round(r.height * K)); if (cv.width !== W || cv.height !== Hh) { cv.width = W; cv.height = Hh; } return K; };
  H.px = (lat, lon) => { const K = k(); return [cv.width / 2 + (UY.lon2x(lon, H.z) - UY.lon2x(H.lon, H.z)) * K, cv.height / 2 + (UY.lat2y(lat, H.z) - UY.lat2y(H.lat, H.z)) * K]; };
  H.ll = (X, Y) => { const K = k(); return [UY.y2lat(UY.lat2y(H.lat, H.z) + (Y - cv.height / 2) / K, H.z), UY.x2lon(UY.lon2x(H.lon, H.z) + (X - cv.width / 2) / K, H.z)]; };
  H.yenile = () => { if (H._raf) return; H._raf = requestAnimationFrame(() => { H._raf = 0; H.cizim(); }); };
  (UY.hep = UY.hep || []).push(H); UY.onKaro = () => UY.hep.forEach(h => h.yenile());   // s173: sayfada birden çok harita
  H.cizim = () => { const K = H.boyut(), g = cv.getContext("2d"), W = cv.width, Hh = cv.height, zi = Math.min(19, Math.max(2, Math.floor(H.z))), sc = Math.pow(2, H.z - zi);
    g.fillStyle = "#1a1f14"; g.fillRect(0, 0, W, Hh);
    const cx = UY.lon2x(H.lon, zi), cy = UY.lat2y(H.lat, zi), ts = 256 * sc * K, x0 = Math.floor((cx - W / 2 / K / sc) / 256), x1 = Math.floor((cx + W / 2 / K / sc) / 256), y0 = Math.floor((cy - Hh / 2 / K / sc) / 256), y1 = Math.floor((cy + Hh / 2 / K / sc) / 256);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (y < 0 || y >= Math.pow(2, zi)) continue; const i = UY.karo(zi, x, y), X = W / 2 + (x * 256 - cx) * sc * K, Y = Hh / 2 + (y * 256 - cy) * sc * K;
      if (i.complete && i.naturalWidth) g.drawImage(i, X, Y, ts + 1, ts + 1); }
    for (const f of H.ciz) f(g, K); };
  // dokunma: sürükle / iki parmak / uzun bas / kare çiz
  const P = new Map(); let d0 = 0, z0 = 0, top = null, bas = null, ut = null, hare = false;
  cv.addEventListener("pointerdown", e => { cv.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); hare = false; bas = [e.clientX, e.clientY];
    if (P.size === 2) { const [a, b] = [...P.values()]; d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); z0 = H.z; clearTimeout(ut); }
    else { const r = cv.getBoundingClientRect(), K = k(); top = [(e.clientX - r.left) * K, (e.clientY - r.top) * K];
      if (H.kareMod) { H.kareCiz = {a: H.ll(...top), b: H.ll(...top)}; H.yenile(); return; }
      clearTimeout(ut); ut = setTimeout(() => { if (!hare && H.uzunBas) H.uzunBas(H.ll(...top)); }, 650); } });
  cv.addEventListener("pointermove", e => { if (!P.has(e.pointerId)) return; const o = P.get(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); const K = k();
    if (Math.hypot(e.clientX - bas[0], e.clientY - bas[1]) > 6) { hare = true; clearTimeout(ut); }
    if (H.kareMod && H.kareCiz && P.size === 1) { const r = cv.getBoundingClientRect(); H.kareCiz.b = H.ll((e.clientX - r.left) * K, (e.clientY - r.top) * K); H.yenile(); return; }
    if (P.size === 1) { const x = UY.lon2x(H.lon, H.z) - (e.clientX - o[0]), y = UY.lat2y(H.lat, H.z) - (e.clientY - o[1]); H.lon = UY.x2lon(x, H.z); H.lat = UY.y2lat(y, H.z); H.yenile(); H.oynadi && H.oynadi(); }
    else if (P.size === 2) { const [a, b] = [...P.values()]; H.z = Math.min(H.zEn, Math.max(3, z0 + Math.log2(Math.hypot(a[0] - b[0], a[1] - b[1]) / (d0 || 1)))); H.yenile(); H.oynadi && H.oynadi(); } });
  const bit = e => { P.delete(e.pointerId); clearTimeout(ut);
    if (H.kareMod && H.kareCiz) { const q = H.kareCiz; H.kareCiz = null; const n = [Math.max(q.a[0], q.b[0]), Math.min(q.a[1], q.b[1]), Math.min(q.a[0], q.b[0]), Math.max(q.a[1], q.b[1])];
      if (UY.mesafe(n[0], n[1], n[2], n[3]) > 3 && H.kareBit) H.kareBit({k: n[0], b: n[1], g: n[2], d: n[3]}); H.yenile(); return; }
    if (!hare && top && e.type === "pointerup" && H.dokun) { const r = cv.getBoundingClientRect(), K = k(); H.dokun(H.ll((e.clientX - r.left) * K, (e.clientY - r.top) * K), [(e.clientX - r.left) * K, (e.clientY - r.top) * K]); } };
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
