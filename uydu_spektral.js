/* UYDU SPEKTRAL (s164, s167: 🔆 küçükleri yükselt + 🔴 kırmızı kaydır) — ORBİTRA GİBİ ve UYDU ANALİZ GİBİ için çok kanallı uydu katmanları + Surfer gibi yüzey işlemleri + 3D/4D.
   Kaynaklar (CORS açık, ham Float32 değer):
   - Sentinel-2 10 m: https://sentinel.arcgis.com/arcgis/rest/services/Sentinel2/ImageServer (bant indeksi: 2 Mavi, 3 Yeşil, 4 Kırmızı, 5 RedEdge, 8 NIR, 9 B8A, 12 SWIR1, 13 SWIR2)
   - Landsat 8-9 30 m (+ termal Band 10 °C): https://landsat2.arcgis.com/arcgis/rest/services/Landsat/MS/ImageServer (4 Kırmızı, 5 NIR, 6 SWIR1, 7 SWIR2)
   - s293 Sentinel-1 radar 10 m (C bandı, RTC gamma0): Planetary Computer; STAC arama + titiler, üyeliksiz. Tek tarih beneklidir → aynı yörüngeden 12 tarihin ortalaması alınır (dB).
   - s295 NISAR L bandı radar (24 cm dalga, bitkiden geçer): NASA GIBS günlük haritası (WMS, hesapsız, ~20 m). Kanal parlaklığı 0–255'tir, dB değildir (ham .h5 NASA hesabı ister ve tarayıcıdan okunmaz). Tarihler CMR'dan.
   - Yükseklik: Terrarium karoları (AWS), fotoğraf: Esri (EK.alanResmi)
   uydu_ek.js'den sonra yüklenir; H, UY, EK sayfa değişkenlerini kullanır. */
"use strict";
(() => {
if (typeof H === "undefined" || typeof UY === "undefined" || typeof EK === "undefined" || !EK.panAc) return;
const $s = id => document.getElementById(id), bildir = EK.bildir, panAc = EK.panAc;
const KAYNAK = {
  s2: {ad: "Sentinel-2 (10 m)", url: "https://sentinel.arcgis.com/arcgis/rest/services/Sentinel2/ImageServer", tar: "acquisitiondate", bul: "cloudcover", oid: "objectid", res: 10},
  ls: {ad: "Landsat 8-9 (30 m)", url: "https://landsat2.arcgis.com/arcgis/rest/services/Landsat/MS/ImageServer", tar: "AcquisitionDate", bul: "CloudCover", oid: "OBJECTID", res: 30},
  s1: {ad: "Sentinel-1 radar (10 m)", pc: true, rad: true, res: 10},
  ni: {ad: "NASA NISAR radar (20 m)", pc: true, rad: true, res: 20}};
const PC = "https://planetarycomputer.microsoft.com/api/", S1N = 12;
const KAT = [
  {id: "isi", ad: "🌡 Yüzey ısısı (°C)", src: "ls", rr: {rasterFunction: "Band 10 Surface Temperature in Celsius"}, birim: "°C", pal: "sicak", alt: -60},
  {id: "ndvi", ad: "🌿 Bitki yeşilliği (NDVI)", src: "s2", ifade: "(B8-B4)/(B8+B4)", pal: "rdyl"},
  {id: "ndre", ad: "🌾 Bitki stresi (NDRE, kırmızı kenar)", src: "s2", ifade: "(B9-B5)/(B9+B5)", pal: "rdyl"},
  {id: "ndmi", ad: "💧 Nem (NDMI)", src: "s2", ifade: "(B8-B12)/(B8+B12)", pal: "mavi"},
  {id: "ndwi", ad: "🌊 Su (NDWI)", src: "s2", ifade: "(B3-B8)/(B3+B8)", pal: "mavi"},
  {id: "bsi", ad: "🟫 Çıplak / kazılmış toprak (BSI)", src: "s2", ifade: "((B12+B4)-(B8+B2))/((B12+B4)+(B8+B2))", pal: "jet"},
  {id: "kil", ad: "🧱 Kil (SWIR1 / SWIR2)", src: "s2", ifade: "B12/B13", pal: "jet"},
  {id: "demir", ad: "🟥 Demir oksit (Kırmızı / Mavi)", src: "s2", ifade: "B4/B2", pal: "jet"},
  {id: "lndvi", ad: "🌿 Landsat bitki (30 m)", src: "ls", ifade: "(B5-B4)/(B5+B4)", pal: "rdyl"},
  {id: "lndmi", ad: "💧 Landsat nem (30 m)", src: "ls", ifade: "(B5-B6)/(B5+B6)", pal: "mavi"},
  {id: "lkil", ad: "🧱 Landsat kil (30 m)", src: "ls", ifade: "B6/B7", pal: "jet"},
  {id: "rvv", ad: "📡 Radar VV (yüzey pürüzü, taş, duvar, nem)", src: "s1", pol: "vv", birim: "dB", pal: "gri"},
  {id: "rvh", ad: "📡 Radar VH (bitki, kaba yüzey)", src: "s1", pol: "vh", birim: "dB", pal: "gri"},
  {id: "nrenk", ad: "🛰 NISAR L radar · NASA renkleri", src: "ni", kan: 3, pal: "gri"},
  {id: "nhh", ad: "🛰 NISAR ana sinyal (yapı, taş, açık zemin)", src: "ni", kan: 0, birim: "/255", pal: "gri"},
  {id: "nhv", ad: "🛰 NISAR çapraz sinyal (bitki, kaba yüzey)", src: "ni", kan: 1, birim: "/255", pal: "gri"},
  {id: "sr", ad: "🌱 Basit oran SR (gömülü yapı izi)", src: "s2", ifade: "B8/B4", pal: "rdyl"},
  {id: "dem", ad: "⛰ Arazi yüksekliği (m)", ozel: "dem", birim: "m", pal: "jet"},
  {id: "foto", ad: "📷 Fotoğraf parlaklığı", ozel: "foto", pal: "gri"}];
const ISLEM = [["deger", "Değer"], ["sapma", "Yerel sapma (çevresinden farkı)"], ["z", "Z-skor (sapma ÷ yayılım)"], ["grad", "Gradyan (değişim hızı)"], ["laplace", "Laplace (tepe / çukur)"], ["egim", "Eğim (°)"], ["yumusak", "Düzleştir"]];
const PAL = {
  jet: t => UY.JET(t), sicak: t => UY.SICAK(t), gri: t => { const v = Math.round(255 * Math.min(1, Math.max(0, t))); return [v, v, v]; },
  mavi: t => { t = Math.min(1, Math.max(0, t)); return [Math.round(140 * (1 - t)), Math.round(90 + 120 * t), Math.round(60 + 195 * t)]; },
  rdyl: t => { t = Math.min(1, Math.max(0, t)); const S = [[165, 0, 38], [244, 109, 67], [254, 224, 139], [166, 217, 106], [26, 152, 80]], f = t * 4, i = Math.min(3, Math.floor(f)), r = f - i; return S[i].map((c, k) => Math.round(c + (S[i + 1][k] - c) * r)); },
  ikiyon: t => { t = Math.min(1, Math.max(0, t)); return t < 0.5 ? [Math.round(40 + 430 * t), Math.round(80 + 350 * t), 230] : [240, Math.round(255 - 430 * (t - 0.5)), Math.round(255 - 430 * (t - 0.5))]; },
  gokkusagi: t => { t = Math.min(1, Math.max(0, t)); const h = (1 - t) * 270, c = 1, x = 1 - Math.abs((h / 60) % 2 - 1); const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : [x, 0, c]; return [r * 255, g * 255, b * 255].map(Math.round); }};
const PALAD = [["jet", "Gökkuşağı"], ["sicak", "Sıcak"], ["rdyl", "Kırmızı-yeşil"], ["mavi", "Mavi"], ["ikiyon", "Mavi-kırmızı"], ["gokkusagi", "Renk tekeri"], ["gri", "Gri"]];
const oku = (k, v) => { try { const s = localStorage.getItem("uydu_sp_" + k); return s ? JSON.parse(s) : v; } catch (e) { return v; } };
const yaz = (k, v) => { try { localStorage.setItem("uydu_sp_" + k, JSON.stringify(v)); } catch (e) {} };
const SP = Object.assign({katId: "isi", islem: "deger", r: 10, pal: "", loP: 2, hiP: 98, kuc: 0, kir: 0, alfa: 85, kont: false, kontN: 12, bul: 20, mevsim: "hepsi", perde: false, px: 0.5}, oku("ayar", {}));
const kayS = () => yaz("ayar", SP);
let KATMAN = null, GOSTER = null, KONT = [], OKU = null, PROF = null, TEPE = [], SAHNE = {};
const durumYaz = t => { const d = $s("spDur"); if (d) d.innerHTML = t; };
const katBul = id => KAT.find(k => k.id === id) || {id, ad: id, pal: "jet"};

// ---------- yardımcılar ----------
const m3857 = (lat, lon) => [lon * 20037508.34 / 180, Math.log(Math.tan((90 + lat) * Math.PI / 360)) * 6378137];
function gorunurAlan() { const [k, b] = H.ll(0, 0), [g, d] = H.ll(H.cv.width, H.cv.height); return {k, b, g, d}; }
function boyutBul(A, res) { const wM = UY.mesafe(A.k, A.b, A.k, A.d), hM = UY.mesafe(A.k, A.b, A.g, A.b), adim = Math.max(res / 2, Math.max(wM, hM) / 640);
  return [Math.max(24, Math.min(700, Math.round(wM / adim))), Math.max(24, Math.min(700, Math.round(hM / adim))), wM, hM]; }
let gtYuk = null;
function geotiff() { if (window.GeoTIFF) return Promise.resolve(); if (!gtYuk) gtYuk = new Promise((ok, no) => { const s = document.createElement("script"); s.src = "https://cdn.jsdelivr.net/npm/geotiff@2.1.3/dist-browser/geotiff.js"; s.onload = ok; s.onerror = () => { gtYuk = null; no(new Error("geotiff.js yüklenemedi (internet?)")); }; document.head.appendChild(s); }); return gtYuk; }
async function sunucudan(kat, A, w, h, sahneId) {
  const K = KAYNAK[kat.src], [x0, y0] = m3857(A.g, A.b), [x1, y1] = m3857(A.k, A.d);
  const rr = kat.rr || {rasterFunction: "BandArithmetic", rasterFunctionArguments: {Method: 0, BandIndexes: kat.src === "s2" ? kat.ifade.replace(/B(\d+)/g, "(B$1-1000)") : kat.ifade}} /* s331: Sentinel-2 2022'den beri her değere +1000 eklenmiş gelir; çıkarılmazsa NDVI vb. küçük çıkar */;
  const p = new URLSearchParams({f: "image", bbox: [x0, y0, x1, y1].join(","), bboxSR: 3857, imageSR: 3857, size: w + "," + h, format: "tiff", pixelType: "F32", noData: "", interpolation: "RSP_BilinearInterpolation", renderingRule: JSON.stringify(rr)});
  if (sahneId) p.set("mosaicRule", JSON.stringify({mosaicMethod: "esriMosaicLockRaster", lockRasterIds: [sahneId]}));
  await geotiff(); const ac = new AbortController(), z = setTimeout(() => ac.abort(), 60000);
  const r = await fetch(K.url + "/exportImage?" + p, {signal: ac.signal}).finally(() => clearTimeout(z)); if (!r.ok) throw new Error("sunucu " + r.status);
  const buf = await r.arrayBuffer(); let im; try { im = await (await GeoTIFF.fromArrayBuffer(buf)).getImage(); } catch (e) { throw new Error("bu yer / tarih için görüntü yok"); }
  const ra = await im.readRasters(), src = ra[0], v = new Float32Array(w * h), W = im.getWidth(), Hh = im.getHeight();
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const s = src[Math.min(Hh - 1, Math.floor(y * Hh / h)) * W + Math.min(W - 1, Math.floor(x * W / w))]; v[y * w + x] = Number.isFinite(s) && Math.abs(s) < 1e20 && !(kat.alt != null && s < kat.alt) && !(s === 0 && kat.id === "isi") ? s : NaN; }
  return v; }
const demOnb = new Map();
function demKaro(z, x, y) { const k = z + "/" + x + "/" + y; if (demOnb.has(k)) return demOnb.get(k);
  const p = new Promise((ok, no) => { const i = new Image(); i.crossOrigin = "anonymous"; i.onload = () => { const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d"); g.drawImage(i, 0, 0); const d = g.getImageData(0, 0, 256, 256).data, f = new Float32Array(65536); for (let j = 0; j < 65536; j++) f[j] = d[4 * j] * 256 + d[4 * j + 1] + d[4 * j + 2] / 256 - 32768; ok(f); }; i.onerror = () => no(new Error("yükseklik karosu yok")); i.src = `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`; });
  demOnb.set(k, p); p.catch(() => demOnb.delete(k)); if (demOnb.size > 200) demOnb.delete(demOnb.keys().next().value); return p; }
async function demIzgara(A, w, h) { const z = Math.min(15, Math.max(8, Math.floor(H.z))), v = new Float32Array(w * h), T = new Map(), ist = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const la = A.k - (A.k - A.g) * (y + 0.5) / h, lo = A.b + (A.d - A.b) * (x + 0.5) / w, X = UY.lon2x(lo, z), Y = UY.lat2y(la, z), k = Math.floor(X / 256) + "/" + Math.floor(Y / 256); if (!T.has(k)) T.set(k, null); ist.push([y * w + x, k, X % 256, Y % 256]); }
  await Promise.all([...T.keys()].map(async k => { const [tx, ty] = k.split("/").map(Number); try { T.set(k, await demKaro(z, tx, ty)); } catch (e) {} }));
  for (const [i, k, fx, fy] of ist) { const t = T.get(k); if (!t) { v[i] = NaN; continue; } const x0 = Math.min(254, Math.floor(fx)), y0 = Math.min(254, Math.floor(fy)), ax = fx - x0, ay = fy - y0;
    v[i] = t[y0 * 256 + x0] * (1 - ax) * (1 - ay) + t[y0 * 256 + x0 + 1] * ax * (1 - ay) + t[(y0 + 1) * 256 + x0] * (1 - ax) * ay + t[(y0 + 1) * 256 + x0 + 1] * ax * ay; }
  return v; }
async function fotoIzgara(A, w, h) { const R = await EK.alanResmi(A, Math.min(19, Math.max(12, Math.floor(H.z) + 1))), v = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const o = 4 * (Math.min(R.H - 1, Math.floor(y * R.H / h)) * R.W + Math.min(R.W - 1, Math.floor(x * R.W / w))); v[y * w + x] = 0.3 * R.d[o] + 0.59 * R.d[o + 1] + 0.11 * R.d[o + 2]; } return v; }
// ---------- s293: Sentinel-1 radar ----------
async function getir(u, sn, sec) { for (let d = 0; ; d++) { const ac = new AbortController(), z = setTimeout(() => ac.abort(), (sn || 60) * 1000);
  try { const r = await fetch(u, Object.assign({signal: ac.signal}, sec)); if (!r.ok) { const e = new Error("sunucu " + r.status); e.kesin = r.status >= 400 && r.status < 500 && r.status !== 429; throw e; } return await r.arrayBuffer(); }
  catch (e) { if (e.kesin || d >= 2) throw e; await new Promise(o => setTimeout(o, 1200 * (d + 1))); } finally { clearTimeout(z); } } }
async function sirayla(L, n, f) { let i = 0; await Promise.all(Array.from({length: Math.min(n, L.length)}, async () => { while (i < L.length) { const k = i++; await f(L[k], k); } })); }
// aynı yörünge = aynı bakış açısı; farklı yörüngeler karıştırılırsa yamaç / duvar gölgesi yer değiştirir ve sahte iz çıkar
async function s1Sahneler() { const p = new URLSearchParams({collections: "sentinel-1-rtc", bbox: [H.lon - 1e-4, H.lat - 1e-4, H.lon + 1e-4, H.lat + 1e-4].join(","), limit: 200, datetime: new Date(Date.now() - 3 * 365 * 864e5).toISOString().slice(0, 10) + "/" + new Date().toISOString().slice(0, 10)});
  const j = JSON.parse(new TextDecoder().decode(await getir(PC + "stac/v1/search?" + p, 40))), Y = new Map();
  for (const f of j.features || []) { if (!f.assets.vv || !f.assets.vh) continue; const o = f.properties["sat:relative_orbit"]; if (!Y.has(o)) Y.set(o, []); Y.get(o).push({id: f.id, t: Date.parse(f.properties.datetime), bul: 0, yor: o, yon: f.properties["sat:orbit_state"]}); }
  const L = [...Y.values()].sort((a, b) => b.length - a.length)[0] || []; return L.sort((a, b) => b.t - a.t); }
async function s1Tek(kat, A, w, h, id) { await geotiff();
  const b = await getir(`${PC}data/v1/item/bbox/${[A.b, A.g, A.d, A.k].map(x => x.toFixed(7)).join(",")}/${w}x${h}.tif?${new URLSearchParams({collection: "sentinel-1-rtc", item: id, assets: kat.pol, resampling: "bilinear"})}`);
  const im = await (await GeoTIFF.fromArrayBuffer(b)).getImage(), r = await im.readRasters(), W = im.getWidth(), Hh = im.getHeight(), s = r[0], m = r[1], v = new Float32Array(w * h);   // 2. bant = maske
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = Math.min(Hh - 1, Math.floor(y * Hh / h)) * W + Math.min(W - 1, Math.floor(x * W / w)); v[y * w + x] = s[i] > 0 && s[i] < 1e4 && !(m && m[i] === 0) ? s[i] : NaN; } return v; }
const DB = v => 10 * Math.log10(v);
async function s1Izgara(kat, A, w, h, id) { if (id) return (await s1Tek(kat, A, w, h, id)).map(DB);
  const L = (await sahneListe(kat)).filter(mevsimde).slice(0, S1N); if (!L.length) throw new Error("bu yer / mevsim için radar görüntüsü yok");
  const top = new Float64Array(w * h), say = new Uint8Array(w * h); let b = 0, iyi = 0, son = null;
  await sirayla(L, 4, async s => { try { const v = await s1Tek(kat, A, w, h, s.id); for (let i = 0; i < v.length; i++) if (v[i] > 0) { top[i] += v[i]; say[i]++; } iyi++; } catch (e) { son = e; } durumYaz(`⏳ ${kat.ad}: ${++b}/${L.length} tarih`); });
  if (!iyi) throw son; kat.sonNot = `${iyi} tarih ortalaması (${L[L.length - 1].gun} → ${L[0].gun})`;
  return Float32Array.from(top, (t, i) => say[i] >= Math.min(3, iyi) ? DB(t / say[i]) : NaN); }
// ---------- s295: NASA NISAR (L bandı) ----------
const NIK = "NISAR_L2_Geocoded_Polarimetric_Covariance";
async function niSahneler() { const p = ["PROVISIONAL_V1", "V1", "BETA_V1"].map(s => "short_name[]=NISAR_L2_GCOV_" + s).join("&");
  const c = new TextDecoder().decode(await getir(`https://cmr.earthdata.nasa.gov/search/granules.csv?${p}&point=${H.lon.toFixed(4)},${H.lat.toFixed(4)}&page_size=200&sort_key=-start_date`, 40)), G = new Set();
  for (const s of c.split("\n")) { const m = s.match(/GCOV_\d{3}_.*?_(\d{4})(\d{2})(\d{2})T\d{6}_/); if (m) G.add(`${m[1]}-${m[2]}-${m[3]}`); }
  // liste geriden gelebiliyor: uydu 12 günde bir aynı yerden geçer → son tarihten bugüne 12'şer gün de denenir (boşsa atlanır)
  const D = [...G].sort(), son = D[D.length - 1]; if (son) for (const g of D.filter(x => Date.parse(son) - Date.parse(x) < 12 * 864e5)) for (let z = Date.parse(g) + 12 * 864e5; z < Date.now() - 864e5; z += 12 * 864e5) G.add(new Date(z).toISOString().slice(0, 10));
  return [...G].sort().reverse().map(g => ({id: g, t: Date.parse(g), bul: 0})); }
async function niTek(A, w, h, gun) { const [x0, y0] = m3857(A.g, A.b), [x1, y1] = m3857(A.k, A.d);
  const b = await getir(`https://gibs.earthdata.nasa.gov/wms/epsg3857/best/wms.cgi?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=${NIK}&STYLES=&FORMAT=image/png&TRANSPARENT=true&CRS=EPSG:3857&BBOX=${[x0, y0, x1, y1].join(",")}&WIDTH=${w}&HEIGHT=${h}&TIME=${gun}`);
  let im; try { im = await createImageBitmap(new Blob([b], {type: "image/png"})); } catch (e) { throw new Error("bu tarihte NISAR görüntüsü yok"); }
  const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d", {willReadFrequently: true}); g.drawImage(im, 0, 0); return g.getImageData(0, 0, w, h).data; }
async function niIzgara(kat, A, w, h, gun) { const n = w * h, top = new Float32Array(n * 3), say = new Uint8Array(n), kul = []; let b = 0;
  const L = gun ? [{id: gun, gun}] : (await sahneListe(kat)).filter(mevsimde).slice(0, S1N + 6); if (!L.length) throw new Error("bu yer / mevsim için NISAR görüntüsü yok");
  await sirayla(L, 4, async s => { try { if (kul.length < S1N) { const D = await niTek(A, w, h, s.id); let dolu = 0; for (let i = 0; i < n; i++) if (D[4 * i + 3] > 0) dolu++;
      if (dolu > n * 0.05 && kul.length < S1N) { kul.push(s.gun); for (let i = 0; i < n; i++) if (D[4 * i + 3] > 0) { say[i]++; for (let k = 0; k < 3; k++) top[3 * i + k] += D[4 * i + k]; } } } } catch (e) {} if (!gun) durumYaz(`⏳ ${kat.ad}: ${++b}/${L.length} tarih`); });
  if (!kul.length) throw new Error(gun ? "bu tarihte burada NISAR görüntüsü yok, başka tarih seçin" : "burada NISAR görüntüsü alınamadı"); kul.sort(); kat.sonNot = `${kul.length} tarih ortalaması (${kul[0]} → ${kul[kul.length - 1]})`;
  const v = new Float32Array(n), c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"), I = g.createImageData(w, h);
  for (let i = 0; i < n; i++) { if (!say[i]) { v[i] = NaN; continue; } const q = [0, 1, 2].map(k => top[3 * i + k] / say[i]); v[i] = kat.kan === 3 ? (q[0] + q[1]) / 2 : q[kat.kan]; I.data.set([q[0], q[1], q[2], 255], 4 * i); }
  g.putImageData(I, 0, 0); kat.sonResim = kat.kan === 3 ? c : null; return v; }
async function izgaraAl(kat, A, w, h, sahneId) { if (kat.src === "ni") return niIzgara(kat, A, w, h, sahneId); if (kat.src === "s1") return s1Izgara(kat, A, w, h, sahneId); if (kat.ozel === "dem") return demIzgara(A, w, h); if (kat.ozel === "foto") return fotoIzgara(A, w, h); return sunucudan(kat, A, w, h, sahneId); }

// ---------- sahneler (tarih listesi) ----------
async function sahneListe(kat) { const K = KAYNAK[kat.src]; if (!K) return [];
  const anahtar = kat.src + "|" + H.lat.toFixed(3) + "|" + H.lon.toFixed(3) + "|" + SP.bul; if (SAHNE[anahtar]) return SAHNE[anahtar];
  if (K.pc) { const G = new Set(); return SAHNE[anahtar] = (await (kat.src === "ni" ? niSahneler() : s1Sahneler())).map(s => Object.assign(s, {gun: new Date(s.t).toISOString().slice(0, 10)})).filter(s => !G.has(s.gun) && G.add(s.gun)); }
  const p = new URLSearchParams({f: "json", geometry: JSON.stringify({x: H.lon, y: H.lat, spatialReference: {wkid: 4326}}), geometryType: "esriGeometryPoint", spatialRel: "esriSpatialRelIntersects", where: `${K.bul}<=${SP.bul / 100}`, outFields: `${K.oid},${K.tar},${K.bul}`, orderByFields: K.tar + " DESC", returnGeometry: "false", resultRecordCount: 300});
  let j; for (let d = 0; ; d++) { try { j = await (await fetch(K.url + "/query?" + p)).json(); break; } catch (e) { if (d >= 2) throw e; await new Promise(r => setTimeout(r, 1500 * (d + 1))); } } /* s183: koparsa 2 kez daha dene */ if (j.error) throw new Error(j.error.message || "sahne listesi alınamadı");
  const L = (j.features || []).map(f => ({id: f.attributes[K.oid], t: f.attributes[K.tar], bul: f.attributes[K.bul]})).filter(s => s.t);
  const tek = []; const gor = new Set(); for (const s of L) { const g = new Date(s.t).toISOString().slice(0, 10); if (!gor.has(g)) { gor.add(g); tek.push(Object.assign(s, {gun: g})); } }
  SAHNE[anahtar] = tek; return tek; }
const mevsimde = s => { const a = new Date(s.t).getUTCMonth() + 1; return SP.mevsim === "hepsi" || (SP.mevsim === "ilk" && a >= 3 && a <= 5) || (SP.mevsim === "yaz" && a >= 6 && a <= 8) || (SP.mevsim === "son" && a >= 9 && a <= 11) || (SP.mevsim === "kis" && (a === 12 || a <= 2)); };

// ---------- ızgara işlemleri (Surfer gibi) ----------
function kutuOrt(v, w, h, r) { const n = w * h, S = new Float64Array((w + 1) * (h + 1)), C = new Float64Array((w + 1) * (h + 1)), o = new Float32Array(n);
  for (let y = 0; y < h; y++) { let s = 0, c = 0; for (let x = 0; x < w; x++) { const a = v[y * w + x]; if (Number.isFinite(a)) { s += a; c++; } S[(y + 1) * (w + 1) + x + 1] = S[y * (w + 1) + x + 1] + s; C[(y + 1) * (w + 1) + x + 1] = C[y * (w + 1) + x + 1] + c; } }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const x0 = Math.max(0, x - r), x1 = Math.min(w, x + r + 1), y0 = Math.max(0, y - r), y1 = Math.min(h, y + r + 1), i1 = y1 * (w + 1), i0 = y0 * (w + 1);
    const c = C[i1 + x1] - C[i0 + x1] - C[i1 + x0] + C[i0 + x0]; o[y * w + x] = c ? (S[i1 + x1] - S[i0 + x1] - S[i1 + x0] + S[i0 + x0]) / c : NaN; } return o; }
function islemUygula(L, islem, r) { const {v, w, h} = L, n = w * h, o = new Float32Array(n), mpx = L.wM / w;
  if (islem === "deger") return v.slice();
  if (islem === "yumusak") return kutuOrt(v, w, h, Math.max(1, Math.round(r / 3)));
  if (islem === "sapma" || islem === "z") { const m = kutuOrt(v, w, h, r); for (let i = 0; i < n; i++) o[i] = v[i] - m[i]; if (islem === "sapma") return o;
    const q = new Float32Array(n); for (let i = 0; i < n; i++) q[i] = o[i] * o[i]; const s = kutuOrt(q, w, h, r); for (let i = 0; i < n; i++) o[i] = o[i] / Math.sqrt(Math.max(1e-12, s[i])); return o; }
  const at = (x, y) => v[Math.min(h - 1, Math.max(0, y)) * w + Math.min(w - 1, Math.max(0, x))];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const gx = (at(x + 1, y) - at(x - 1, y)) / 2, gy = (at(x, y + 1) - at(x, y - 1)) / 2;
    o[y * w + x] = islem === "grad" ? Math.hypot(gx, gy) : islem === "egim" ? Math.atan(Math.hypot(gx, gy) / mpx) * 180 / Math.PI : at(x + 1, y) + at(x - 1, y) + at(x, y + 1) + at(x, y - 1) - 4 * at(x, y); }
  return o; }
function yuzdelik(a, q) { const s = []; for (let i = 0; i < a.length; i += Math.max(1, Math.floor(a.length / 40000))) if (Number.isFinite(a[i])) s.push(a[i]); if (!s.length) return [0, 1]; s.sort((x, y) => x - y); return q.map(p => s[Math.min(s.length - 1, Math.floor(s.length * p / 100))]); }
function konturlar(a, w, h, lo, hi, N) { const S = []; for (let k = 1; k < N; k++) { const L = lo + (hi - lo) * k / N, seg = [];
    for (let y = 0; y < h - 1; y++) for (let x = 0; x < w - 1; x++) { const v0 = a[y * w + x], v1 = a[y * w + x + 1], v2 = a[(y + 1) * w + x + 1], v3 = a[(y + 1) * w + x]; if (!(Number.isFinite(v0) && Number.isFinite(v1) && Number.isFinite(v2) && Number.isFinite(v3))) continue;
      const P = [], ke = (va, vb, xa, ya, xb, yb) => { if ((va < L) !== (vb < L)) { const t = (L - va) / (vb - va); P.push([xa + (xb - xa) * t, ya + (yb - ya) * t]); } };
      ke(v0, v1, x, y, x + 1, y); ke(v1, v2, x + 1, y, x + 1, y + 1); ke(v2, v3, x + 1, y + 1, x, y + 1); ke(v3, v0, x, y + 1, x, y);
      if (P.length >= 2) seg.push(P[0][0], P[0][1], P[1][0], P[1][1]); if (P.length === 4) seg.push(P[2][0], P[2][1], P[3][0], P[3][1]); }
    S.push({L, seg, ana: k % 4 === 0}); } return S; }
function tepeBul(a, w, h, esik, N) { const T = [], R = Math.max(3, Math.round(Math.min(w, h) / 25));
  for (let y = R; y < h - R; y += 1) for (let x = R; x < w - R; x += 1) { const c = a[y * w + x]; if (!(c > esik)) continue; let tepe = true;
    for (let dy = -R; dy <= R && tepe; dy++) for (let dx = -R; dx <= R; dx++) { if ((dx || dy) && a[(y + dy) * w + x + dx] > c) { tepe = false; break; } } if (tepe) T.push({x, y, p: c}); }
  return T.sort((a, b) => b.p - a.p).slice(0, N); }

// ---------- gösterim ----------
// s167: küçükleri yükselt = değerleri üslü sıkıştırır (|v|^p, p = 1 − 0.75·oran). Sıra hiç değişmez (güçlü yine en güçlü),
// yeni tepe/çizgi üretmez; yalnız en güçlü çizgi rengi yemesin, zayıf olanlar da onunla birlikte yükselsin diye.
// Değer oku / .grd / CSV yine gerçek değeri verir.
function yerelKazanc(a, k) { const p = 1 - 0.75 * k, n = a.length, o = new Float32Array(n);
  for (let i = 0; i < n; i++) { const v = a[i]; o[i] = Number.isFinite(v) ? Math.sign(v) * Math.pow(Math.abs(v), p) : NaN; } return o; }
// s167: kırmızı kaydır: renk eğrisi (gamma). + = kırmızı/parlak daha erken başlar (zayıflar da kızarır), − = yalnız en güçlüler kırmızı.
const kirG = () => Math.pow(2, -(SP.kir || 0) / 25);
function goster() { if (!KATMAN) { GOSTER = null; KONT = []; H.yenile(); return; }
  const L = KATMAN, kat = katBul(L.katId), a = L.islemli || islemUygula(L, SP.islem, SP.r), d = SP.kuc > 0 ? yerelKazanc(a, SP.kuc / 100) : a, [lo, hi] = L.sinif && SP.islem === "deger" ? [1, L.sinif] : yuzdelik(d, [SP.loP, SP.hiP]), pal0 = PAL[SP.pal || L.pal || kat.pal || "jet"] || PAL.jet, gm = kirG(), pal = gm === 1 ? pal0 : t => pal0(Math.pow(Math.min(1, Math.max(0, t)), gm));
  const c = document.createElement("canvas"); c.width = L.w; c.height = L.h; const g = c.getContext("2d"), I = g.createImageData(L.w, L.h);
  for (let i = 0; i < d.length; i++) { const v = d[i]; if (!Number.isFinite(v)) { I.data[4 * i + 3] = 0; continue; } const [r, gg, b] = pal((v - lo) / Math.max(1e-9, hi - lo)); I.data[4 * i] = r; I.data[4 * i + 1] = gg; I.data[4 * i + 2] = b; I.data[4 * i + 3] = 255; }
  g.putImageData(I, 0, 0); if (L.resim && SP.islem === "deger" && !SP.pal) { g.clearRect(0, 0, L.w, L.h); g.drawImage(L.resim, 0, 0); } GOSTER = {c, a, lo, hi, pal, goreli: SP.kuc > 0}; KONT = SP.kont ? konturlar(d, L.w, L.h, lo, hi, SP.kontN) : []; lejant(); H.yenile(); }
const fmt = v => !Number.isFinite(v) ? "—" : Math.abs(v) >= 100 ? v.toFixed(0) : Math.abs(v) >= 10 ? v.toFixed(1) : Math.abs(v) >= 1 ? v.toFixed(2) : v.toFixed(3);
function birimi() { if (!KATMAN) return ""; const k = katBul(KATMAN.katId); return SP.islem === "egim" ? "°" : SP.islem === "z" ? "σ" : (["deger", "sapma", "yumusak"].includes(SP.islem) && k.birim) || ""; }
function lejant() { const c = $s("spLej"); if (!c || !GOSTER) return; const g = c.getContext("2d"), W = c.width = c.clientWidth * 2 || 600, Hh = c.height = 44; g.clearRect(0, 0, W, Hh);
  for (let x = 0; x < W; x++) { const [r, gg, b] = GOSTER.pal(x / W); g.fillStyle = `rgb(${r},${gg},${b})`; g.fillRect(x, 0, 1, 18); }
  g.fillStyle = "#eef2e6"; g.font = "bold 22px system-ui"; g.textAlign = "left"; if (GOSTER.goreli) { g.fillText("zayıf", 2, 42); g.textAlign = "right"; g.fillText("güçlü", W - 2, 42); g.textAlign = "center"; g.fillText("sıkıştırılmış (sıra aynı)", W / 2, 42); return; }
  g.fillText(fmt(GOSTER.lo) + " " + birimi(), 2, 42); g.textAlign = "right"; g.fillText(fmt(GOSTER.hi) + " " + birimi(), W - 2, 42); g.textAlign = "center"; g.fillText(fmt((GOSTER.lo + GOSTER.hi) / 2), W / 2, 42); }
const izgPx = (L, gx, gy) => H.px(L.A.k - (L.A.k - L.A.g) * gy / L.h, L.A.b + (L.A.d - L.A.b) * gx / L.w);
// çizim: uydu_ek görüntü katmanının üstü, sayfanın analiz katmanlarının altı
H.ciz.splice(Math.min(1, H.ciz.length), 0, (g, K) => { if (!KATMAN || !GOSTER) return; const L = KATMAN, p = H.px(L.A.k, L.A.b), q = H.px(L.A.g, L.A.d);
  g.save(); if (SP.perde) { H.kes(g, SP.px); g.clip(); } g.globalAlpha = SP.alfa / 100; g.imageSmoothingEnabled = SP.islem !== "deger" || L.w < 200; g.drawImage(GOSTER.c, p[0], p[1], q[0] - p[0], q[1] - p[1]); g.globalAlpha = 1;
  if (KONT.length) { const sx = (q[0] - p[0]) / L.w, sy = (q[1] - p[1]) / L.h; for (const k of KONT) { g.strokeStyle = k.ana ? "rgba(0,0,0,.9)" : "rgba(0,0,0,.55)"; g.lineWidth = (k.ana ? 2.2 : 1.1) * K; g.beginPath(); const s = k.seg; for (let i = 0; i < s.length; i += 4) { g.moveTo(p[0] + (s[i] + .5) * sx, p[1] + (s[i + 1] + .5) * sy); g.lineTo(p[0] + (s[i + 2] + .5) * sx, p[1] + (s[i + 3] + .5) * sy); } g.stroke();
      if (k.ana && s.length > 8) { const i = Math.floor(s.length / 8) * 4; g.fillStyle = "#000"; g.font = `bold ${11 * K}px system-ui`; g.fillText(fmt(k.L), p[0] + s[i] * sx, p[1] + s[i + 1] * sy); } } }
  g.restore();
  for (const [i, t] of TEPE.entries()) { const c = izgPx(L, t.x + .5, t.y + .5); g.fillStyle = "rgba(0,0,0,.6)"; g.strokeStyle = "#fde047"; g.lineWidth = 2.5 * K; g.beginPath(); g.arc(c[0], c[1], 11 * K, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#fde047"; g.font = `bold ${12 * K}px system-ui`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(i + 1, c[0], c[1] + K); g.textAlign = "left"; g.textBaseline = "alphabetic"; }
  if (OKU && OKU.son) { const c = H.px(...OKU.son); g.strokeStyle = "#fff"; g.lineWidth = 2 * K; g.beginPath(); g.arc(c[0], c[1], 7 * K, 0, 7); g.stroke(); }
  if (PROF && PROF.P.length) { g.strokeStyle = "#22d3ee"; g.lineWidth = 3 * K; g.beginPath(); PROF.P.forEach((ll, i) => { const c = H.px(...ll); i ? g.lineTo(...c) : g.moveTo(...c); }); g.stroke(); } });
H.ust.push((g, K, W, Hh) => { if (!KATMAN || !GOSTER) return; const L = KATMAN;
  // küçük renk çubuğu haritada (sol alt)
  const bw = 150 * K, bh = 10 * K, bx = 10 * K, by = Hh - 92 * K; g.fillStyle = "rgba(10,14,10,.8)"; g.fillRect(bx - 6 * K, by - 18 * K, bw + 12 * K, bh + 36 * K);
  for (let x = 0; x < bw; x++) { const [r, gg, b] = GOSTER.pal(x / bw); g.fillStyle = `rgb(${r},${gg},${b})`; g.fillRect(bx + x, by, 1, bh); }
  g.fillStyle = "#fff"; g.font = `bold ${11 * K}px system-ui`; g.fillText(katBul(L.katId).ad.replace(/^\S+\s/, "").slice(0, 26), bx, by - 5 * K); g.fillText(GOSTER.goreli ? "zayıf" : fmt(GOSTER.lo), bx, by + bh + 13 * K); g.textAlign = "right"; g.fillText(GOSTER.goreli ? "güçlü" : fmt(GOSTER.hi) + " " + birimi(), bx + bw, by + bh + 13 * K); g.textAlign = "left"; });

// ---------- değer okuma ve kesit ----------
function degerAt(ll) { if (!KATMAN) return null; const L = KATMAN, gx = Math.floor((ll[1] - L.A.b) / (L.A.d - L.A.b) * L.w), gy = Math.floor((L.A.k - ll[0]) / (L.A.k - L.A.g) * L.h);
  if (gx < 0 || gy < 0 || gx >= L.w || gy >= L.h) return null; const i = gy * L.w + gx; return {ham: L.v[i], is: GOSTER ? GOSTER.a[i] : L.v[i]}; }
function dokunAl(f) { birak(); const eski = H.dokun; H.dokun = (ll, px) => f(ll, px); return () => { H.dokun = eski; }; }
let birakF = null; function birak() { if (birakF) { birakF(); birakF = null; } OKU = null; PROF = null; }
function okuBasla() { birakF = dokunAl(ll => { const d = degerAt(ll); OKU = {son: ll}; const k = KATMAN ? katBul(KATMAN.katId) : {};
  bildir(d ? `<b>${k.ad}</b><br>${ll[0].toFixed(6)}, ${ll[1].toFixed(6)}<br>Değer: <b>${fmt(d.ham)} ${k.birim || ""}</b>${SP.islem !== "deger" ? ` · ${ISLEM.find(i => i[0] === SP.islem)[1]}: <b>${fmt(d.is)} ${birimi()}</b>` : ""}` : "Katmanın dışında", 8); H.yenile(); }); OKU = {}; panYaz(); }
function profBasla() { birakF = dokunAl(ll => { if (!PROF) return; if (PROF.P.length >= 2) PROF.P = []; PROF.P.push(ll); H.yenile(); if (PROF.P.length === 2) profCiz(); else bildir("İkinci noktaya dokunun"); }); PROF = {P: []}; bildir("📈 Kesit: çizginin iki ucuna dokunun", 6); panYaz(); }
function profCiz() { const c = $s("spProf"); if (!c || !PROF || PROF.P.length < 2) return; const [a, b] = PROF.P, N = 160, D = UY.mesafe(a[0], a[1], b[0], b[1]), V = [];
  for (let i = 0; i <= N; i++) { const t = i / N, d = degerAt([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); V.push(d ? d.is : NaN); }
  c.style.display = "block"; const W = c.width = c.clientWidth * 2 || 640, Hh = c.height = 300, g = c.getContext("2d"), F = V.filter(Number.isFinite); g.fillStyle = "#0f130b"; g.fillRect(0, 0, W, Hh); if (!F.length) return;
  const mn = Math.min(...F), mx = Math.max(...F), X = i => 50 + (W - 60) * i / N, Y = v => Hh - 34 - (Hh - 54) * (v - mn) / Math.max(1e-9, mx - mn);
  g.strokeStyle = "#39432a"; g.lineWidth = 1; for (let k = 0; k <= 4; k++) { const y = 20 + (Hh - 54) * k / 4; g.beginPath(); g.moveTo(50, y); g.lineTo(W - 10, y); g.stroke(); }
  g.strokeStyle = "#22d3ee"; g.lineWidth = 4; g.beginPath(); let ilk = true; V.forEach((v, i) => { if (!Number.isFinite(v)) { ilk = true; return; } ilk ? g.moveTo(X(i), Y(v)) : g.lineTo(X(i), Y(v)); ilk = false; }); g.stroke();
  g.fillStyle = "#eef2e6"; g.font = "bold 22px system-ui"; g.fillText(fmt(mx), 2, 28); g.fillText(fmt(mn), 2, Hh - 36); g.fillText("0 m", 50, Hh - 6); g.textAlign = "right"; g.fillText(Math.round(D) + " m", W - 10, Hh - 6); g.textAlign = "left"; }

// ---------- katman yükleme ----------
async function katmanYukle(katId, sahneId, etiket) { const kat = katBul(katId), A = gorunurAlan(), res = kat.ozel === "dem" ? 10 : kat.ozel === "foto" ? 1 : KAYNAK[kat.src].res, [w, h, wM, hM] = boyutBul(A, res);
  durumYaz(`⏳ ${kat.ad} indiriliyor… (${w}×${h})`);
  const v = await izgaraAl(kat, A, w, h, sahneId); let say = 0; for (const x of v) if (Number.isFinite(x)) say++; if (say < v.length * 0.05) throw new Error("bu yer / tarih için değer yok (bulut, kapsam dışı)");
  return {katId, A, w, h, wM, hM, v, tarih: etiket || (kat.src && KAYNAK[kat.src].rad && kat.sonNot) || "en iyi (otomatik)", sahneId, resim: kat.kan === 3 ? kat.sonResim : null}; }
async function yukleGoster(katId, sahneId, etiket) { try { birak(); TEPE = []; KATMAN = await katmanYukle(katId, sahneId, etiket); SP.katId = katId; kayS(); goster(); durumYaz(`✅ ${katBul(katId).ad} · ${KATMAN.tarih} · ${KATMAN.w}×${KATMAN.h} hücre · ${Math.round(KATMAN.wM)}×${Math.round(KATMAN.hM)} m`); panYaz(); }
  catch (e) { durumYaz("⚠ " + e.message); } }
async function farkYap(sahneB, etiketB) { if (!KATMAN) return; const L = KATMAN, kat = katBul(L.katId); try { durumYaz("⏳ ikinci tarih indiriliyor…");
  const v2 = await izgaraAl(kat, L.A, L.w, L.h, sahneB), v = new Float32Array(L.v.length); for (let i = 0; i < v.length; i++) v[i] = v2[i] - L.v[i];
  KATMAN = Object.assign({}, L, {v, resim: null, tarih: `${etiketB} − ${L.tarih}`, katId: L.katId, fark: true}); SP.islem = "deger"; SP.pal = "ikiyon"; kayS(); goster(); durumYaz(`✅ Fark: ${KATMAN.tarih} (kırmızı = arttı, mavi = azaldı)`); panYaz(); } catch (e) { durumYaz("⚠ " + e.message); } }
async function kaliciIz() { const kat = katBul(SP.katId); if (!kat.src) { durumYaz("Bu katmanın tarihleri yok"); return; } try {
  const L0 = (await sahneListe(kat)).filter(mevsimde); if (L0.length < 2) throw new Error("bu mevsimde yeterli bulutsuz tarih yok");
  const n = Math.min(KAYNAK[kat.src].rad ? S1N : 6, L0.length), sec = Array.from({length: n}, (_, i) => L0[Math.round(i * (L0.length - 1) / Math.max(1, n - 1))]), A = gorunurAlan(), [w, h, wM, hM] = boyutBul(A, KAYNAK[kat.src].res), top = new Float32Array(w * h), say = new Uint8Array(w * h);
  for (const [j, s] of sec.entries()) { durumYaz(`⏳ Kalıcı iz: ${j + 1}/${n} · ${s.gun}`); try { const v = await izgaraAl(kat, A, w, h, s.id), z = islemUygula({v, w, h, wM}, "z", SP.r); for (let i = 0; i < z.length; i++) if (Number.isFinite(z[i])) { top[i] += z[i]; say[i]++; } } catch (e) {} }
  const v = new Float32Array(w * h); for (let i = 0; i < v.length; i++) v[i] = say[i] >= 2 ? top[i] / say[i] : NaN;
  birak(); KATMAN = {katId: SP.katId, A, w, h, wM, hM, v, tarih: `${n} tarih ortalaması (${sec[sec.length - 1].gun} → ${sec[0].gun})`, islemli: null}; SP.islem = "deger"; SP.pal = "ikiyon"; kayS(); goster();
  durumYaz(`✅ Kalıcı iz: ${KATMAN.tarih}. Her yıl çevresinden farklı duran yerler koyu kırmızı / koyu mavi.`); panYaz(); } catch (e) { durumYaz("⚠ " + e.message); } }
const idCoz = s => /^\d+$/.test(s) ? +s : s;   // Sentinel-1 sahne adı yazıdır
// ---------- s293: 🧭 mevsim mevsim ayır (Heritage 2026, 9, 493 yöntemi) ----------
// Her mevsimden en çok 3 bulutsuz tarih; SR ve NDMI'nin TARLA ORTALAMASINDAN göreli sapması → mevsim ortalaması + oynaması → Z-skor → K-means (k = 2 / 3, silüet seçer).
const MEV = [["Kış", [12, 1, 2]], ["İlkbahar", [3, 4, 5]], ["Yaz", [6, 7, 8]], ["Sonbahar", [9, 10, 11]]];
function kumele(X, n, m, k) { let en = null; let tohum = 7; const rnd = () => (tohum = (tohum * 16807) % 2147483647) / 2147483647, u2 = (i, c) => { let s = 0; for (let j = 0; j < m; j++) { const e = X[i * m + j] - c[j]; s += e * e; } return s; };
  for (let den = 0; den < 4; den++) { const C = [Array.from(X.slice(...(i => [i * m, i * m + m])(Math.floor(rnd() * n))))];
    while (C.length < k) { const D = new Float64Array(n); let t = 0; for (let i = 0; i < n; i++) { D[i] = Math.min(...C.map(c => u2(i, c))); t += D[i]; } let r = rnd() * t, i = 0; while (i < n - 1 && (r -= D[i]) > 0) i++; C.push(Array.from(X.slice(i * m, i * m + m))); }
    const E = new Uint8Array(n); let top = 0; for (let tur = 0; tur < 40; tur++) { let deg = 0; top = 0; const S = C.map(() => new Float64Array(m)), N = new Array(k).fill(0);
      for (let i = 0; i < n; i++) { let b = 0, bd = 1e99; for (let c = 0; c < k; c++) { const q = u2(i, C[c]); if (q < bd) { bd = q; b = c; } } if (E[i] !== b) { E[i] = b; deg++; } top += bd; N[b]++; for (let j = 0; j < m; j++) S[b][j] += X[i * m + j]; }
      for (let c = 0; c < k; c++) if (N[c]) for (let j = 0; j < m; j++) C[c][j] = S[c][j] / N[c]; if (tur && !deg) break; }
    if (!en || top < en.top) en = {top, E: E.slice()}; }
  const O = [], ad = Math.max(1, Math.floor(n / 500)); for (let i = 0; i < n; i += ad) O.push(i); let st = 0, sn = 0;   // silüet: 500 örnek
  for (const i of O) { const T = new Array(k).fill(0), N = new Array(k).fill(0); for (const j of O) if (j !== i) { let s = 0; for (let q = 0; q < m; q++) { const e = X[i * m + q] - X[j * m + q]; s += e * e; } T[en.E[j]] += Math.sqrt(s); N[en.E[j]]++; }
    const b = en.E[i]; if (!N[b]) continue; const a = T[b] / N[b]; let q = Infinity; for (let c = 0; c < k; c++) if (c !== b && N[c]) q = Math.min(q, T[c] / N[c]); if (q < Infinity) { st += (q - a) / Math.max(a, q); sn++; } }
  return {E: en.E, sil: sn ? st / sn : -1, k}; }
async function mevsimAyir() { try { const K1 = [katBul("sr"), katBul("ndmi")], A = gorunurAlan(), [w, h, wM, hM] = boyutBul(A, 10), n = w * h, hepsi = await sahneListe(K1[0]), ist = [];
  for (const [mi, [ad, ay]] of MEV.entries()) { const L = hepsi.filter(s => ay.includes(new Date(s.t).getUTCMonth() + 1)), N = Math.min(3, L.length); for (let i = 0; i < N; i++) for (const ki of [0, 1]) ist.push({mi, ki, s: L[Math.round(i * (L.length - 1) / Math.max(1, N - 1))]}); }
  if (new Set(ist.map(x => x.mi)).size < 2) throw new Error("en az 2 mevsimden bulutsuz tarih gerekli (bulut sınırını yükseltin)");
  const B = Array.from({length: 8}, () => []); let b = 0;
  await sirayla(ist, 4, async x => { try { const v = await sunucudan(K1[x.ki], A, w, h, x.s.id); let t = 0, c = 0; for (const q of v) if (Number.isFinite(q)) { t += q; c++; } if (c > n * 0.8) { const o = t / c, pay = x.ki ? 1 : Math.abs(o) + 1e-9; /* NDMI sıfıra yakın olabilir: fark; SR: göreli */ B[x.mi * 2 + x.ki].push(v.map(q => (q - o) / pay)); } } catch (e) {} durumYaz(`⏳ Mevsim ayrımı: ${++b}/${ist.length} görüntü`); });
  const F = []; for (const D of B) { if (!D.length) continue; const o = new Float32Array(n), sp = new Float32Array(n); for (let i = 0; i < n; i++) { let t = 0, k = 0; for (const v of D) if (Number.isFinite(v[i])) { t += v[i]; k++; } o[i] = k ? t / k : NaN; let u = 0; for (const v of D) if (Number.isFinite(v[i])) u += (v[i] - o[i]) ** 2; sp[i] = k > 1 ? Math.sqrt(u / k) : NaN; } F.push(o); if (D.length > 1) F.push(sp); }
  if (F.length < 2) throw new Error("yeterli görüntü inmedi, tekrar deneyin");
  const m = F.length, tam = []; for (let i = 0; i < n; i++) if (F.every(f => Number.isFinite(f[i]))) tam.push(i); if (tam.length < 100) throw new Error("ortak dolu alan çok küçük");
  const X = new Float32Array(tam.length * m); F.forEach((f, j) => { let t = 0; for (const i of tam) t += f[i]; t /= tam.length; let u = 0; for (const i of tam) u += (f[i] - t) ** 2; u = Math.sqrt(u / tam.length) || 1; tam.forEach((i, q) => { X[q * m + j] = (f[i] - t) / u; }); });
  durumYaz("⏳ Mevsim ayrımı: gruplar hesaplanıyor…"); await new Promise(r => setTimeout(r, 30));
  const S = [2, 3].map(k => kumele(X, tam.length, m, k)).sort((a, c) => c.sil - a.sil)[0], N = new Array(S.k).fill(0); for (const e of S.E) N[e]++;
  const sira = N.map((x, i) => i).sort((a, c) => N[c] - N[a]), v = new Float32Array(n).fill(NaN); tam.forEach((i, q) => { v[i] = sira.indexOf(S.E[q]) + 1; });   // 1 = en yaygın zemin, en büyük no = en seyrek
  birak(); TEPE = []; SP.islem = "deger"; KATMAN = {katId: "mevsim", sinif: S.k, A, w, h, wM, hM, v, tarih: `${b} görüntü, ${new Set(ist.map(x => x.s.gun)).size} tarih`}; SP.islem = "deger"; SP.pal = "jet"; kayS(); goster(); panYaz(); if (!$s("spDur")) bildir("🧭 Mevsim ayrımı hazır");
  durumYaz(`✅ Mevsim ayrımı: ${S.k} grup · ${sira.map((c, i) => `${i + 1}: %${Math.round(100 * N[c] / tam.length)}`).join(" · ")} · ayrışma ${S.sil.toFixed(2)} (${S.sil >= 0.5 ? "net" : S.sil >= 0.25 ? "orta" : "zayıf"}). Mavi = yaygın zemin, kırmızı = yıl boyu farklı davranan seyrek yer.`); return S; } catch (e) { durumYaz("⚠ " + e.message); } }
KAT.push({id: "mevsim", ad: "🧭 Mevsim ayrımı", pal: "jet", birim: "grup"});
async function birlesik(secili) { if (!secili.length) { durumYaz("En az bir katman seçin"); return; } const A = gorunurAlan(), [w, h, wM, hM] = boyutBul(A, 10), top = new Float32Array(w * h), say = new Uint8Array(w * h);
  for (const [j, id] of secili.entries()) { durumYaz(`⏳ Birleşik: ${j + 1}/${secili.length} · ${katBul(id).ad}`); try { const v = await izgaraAl(katBul(id), A, w, h), z = islemUygula({v, w, h, wM}, "z", SP.r); for (let i = 0; i < z.length; i++) if (Number.isFinite(z[i])) { top[i] += Math.abs(z[i]); say[i]++; } } catch (e) {} }
  const v = new Float32Array(w * h); for (let i = 0; i < v.length; i++) v[i] = say[i] ? top[i] / say[i] : NaN;
  birak(); KATMAN = {katId: "birlesik", A, w, h, wM, hM, v, tarih: secili.length + " katman"}; SP.islem = "deger"; SP.pal = "sicak"; kayS(); goster(); TEPE = tepeBul(v, w, h, 1.2, 12); H.yenile();
  durumYaz(`✅ Birleşik anomali: ${secili.map(i => katBul(i).ad.split(" ")[0]).join(" ")} · ${TEPE.length} tepe (sarı numaralar)`); panYaz(); tepeListe(); }
KAT.push({id: "birlesik", ad: "🧮 Birleşik anomali", pal: "sicak", birim: "σ"}, {id: "csv", ad: "📥 Kendi ölçümüm (CSV)", pal: "jet"});

// ---------- kendi ölçümünü koy (CSV → ızgara, IDW) ----------
async function csvAc() { const f = await EK.dosyaSec(".csv,.txt,.xyz"); if (!f || !f[0]) return; const t = await f[0].text(); const S = t.split(/\r?\n/).map(s => s.trim()).filter(Boolean).map(s => s.split(/[;,\t ]+/).map(x => +x.replace(",", ".")));
  let P = S.filter(r => r.length >= 3 && r.slice(0, 3).every(Number.isFinite)); if (P.length < 4) { bildir("CSV'de en az 4 satır (enlem, boylam, değer) ya da (x m, y m, değer) olmalı"); return; }
  const enlemli = P.every(r => Math.abs(r[0]) <= 90 && Math.abs(r[1]) <= 180) && P.some(r => Math.abs(r[0]) > 1);
  if (!enlemli) { const o = [H.lat, H.lon]; P = P.map(([x, y, v]) => [o[0] + y / 111320, o[1] + x / (111320 * Math.cos(o[0] * Math.PI / 180)), v]); bildir("x / y metre olarak alındı; (0,0) = ekranın ortası", 6); }
  let A = {k: Math.max(...P.map(r => r[0])), g: Math.min(...P.map(r => r[0])), b: Math.min(...P.map(r => r[1])), d: Math.max(...P.map(r => r[1]))}; const pd = Math.max(A.k - A.g, A.d - A.b) * 0.03 || 1e-5; A = {k: A.k + pd, g: A.g - pd, b: A.b - pd, d: A.d + pd};
  const wM = UY.mesafe(A.k, A.b, A.k, A.d), hM = UY.mesafe(A.k, A.b, A.g, A.b), w = Math.max(24, Math.min(300, Math.round(wM / Math.max(0.1, Math.sqrt(wM * hM / P.length) / 2)))), h = Math.max(24, Math.min(300, Math.round(w * hM / Math.max(1, wM)))), v = new Float32Array(w * h);
  const Q = P.map(([la, lo, val]) => [(lo - A.b) / (A.d - A.b) * w, (A.k - la) / (A.k - A.g) * h, val]), Rmax = Math.max(w, h) / 4;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let s = 0, sw = 0, en = 1e9; for (const [qx, qy, qv] of Q) { const d2 = (qx - x - .5) ** 2 + (qy - y - .5) ** 2; en = Math.min(en, d2); const ww = 1 / (d2 + 0.25); s += ww * qv; sw += ww; } v[y * w + x] = Math.sqrt(en) <= Rmax ? s / sw : NaN; }
  birak(); TEPE = []; KATMAN = {katId: "csv", A, w, h, wM, hM, v, tarih: f[0].name + " · " + P.length + " nokta"}; SP.islem = "deger"; kayS(); goster(); H.lat = (A.k + A.g) / 2; H.lon = (A.b + A.d) / 2; H.yenile(); durumYaz(`✅ ${KATMAN.tarih} — Surfer işlemleri, kontur, kesit, 3D bu katmanda çalışır`); panYaz(); }

// ---------- dışa ver ----------
function grdVer() { if (!KATMAN || !GOSTER) return; const L = KATMAN, a = GOSTER.a, F = [...a].filter(Number.isFinite), lo = Math.min(...F), hi = Math.max(...F), sat = [`DSAA`, `${L.w} ${L.h}`, `${L.A.b} ${L.A.d}`, `${L.A.g} ${L.A.k}`, `${lo} ${hi}`];
  for (let y = L.h - 1; y >= 0; y--) { const r = []; for (let x = 0; x < L.w; x++) { const v = a[y * L.w + x]; r.push(Number.isFinite(v) ? v.toPrecision(7) : "1.70141e+38"); } sat.push(r.join(" ")); }
  EK.indir(`${L.katId}_${SP.islem}.grd`, sat.join("\r\n"), "text/plain"); }
function csvVer() { if (!KATMAN || !GOSTER) return; const L = KATMAN, a = GOSTER.a, s = ["enlem,boylam,deger"]; for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) { const v = a[y * L.w + x]; if (Number.isFinite(v)) s.push(`${(L.A.k - (L.A.k - L.A.g) * (y + .5) / L.h).toFixed(7)},${(L.A.b + (L.A.d - L.A.b) * (x + .5) / L.w).toFixed(7)},${v.toPrecision(6)}`); }
  EK.indir(`${L.katId}_${SP.islem}.csv`, s.join("\n"), "text/csv"); }
function pngVer() { if (!GOSTER) return; GOSTER.c.toBlob(b => EK.indir(`${KATMAN.katId}_${SP.islem}.png`, b, "image/png")); }
function kmlVer() { if (!KATMAN) return; const L = KATMAN, ad = `${L.katId}_${SP.islem}.png`; pngVer(); EK.indir(`${L.katId}_${SP.islem}.kml`, `<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://www.opengis.net/kml/2.2"><GroundOverlay><name>${katBul(L.katId).ad} ${L.tarih}</name><color>d9ffffff</color><Icon><href>${ad}</href></Icon><LatLonBox><north>${L.A.k}</north><south>${L.A.g}</south><east>${L.A.d}</east><west>${L.A.b}</west></LatLonBox></GroundOverlay></kml>`, "application/vnd.google-earth.kml+xml"); }

// ---------- 3D / 4D ----------
let UC = null;
async function ucBoyut() { if (UC) { UC.kap(); return; }
  const kok = document.createElement("div"); kok.id = "sp3"; kok.style.cssText = "position:fixed;inset:0;z-index:60;background:#05070a;color:#fff;font:14px system-ui;touch-action:none";
  kok.innerHTML = `<canvas id="sp3c" style="position:absolute;inset:0;width:100%;height:100%"></canvas>
  <div style="position:absolute;left:8px;right:8px;top:8px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;background:rgba(10,14,10,.85);border:1px solid #65a30d;border-radius:12px;padding:8px">
   <b style="color:#d9f99d;font-size:16px">🧊 3D / 4D</b>
   <select id="sp3Y"><option value="dem">Yükseklik: arazi</option><option value="kat">Yükseklik: katman değeri</option></select>
   <select id="sp3D"><option value="foto">Doku: uydu fotoğrafı</option><option value="kat">Doku: katman renkleri</option><option value="karis">Doku: fotoğraf + katman</option></select>
   <label>Abartı <input id="sp3A" type="range" min="1" max="40" value="5" style="width:110px"></label>
   <button id="sp3K" style="margin-left:auto">✕ Kapat</button></div>
  <div style="position:absolute;left:8px;right:8px;bottom:8px;background:rgba(10,14,10,.85);border:1px solid #65a30d;border-radius:12px;padding:8px">
   <div style="display:flex;gap:6px;align-items:center"><b>4D zaman</b><select id="sp3Z"><option value="">— kapalı —</option><option value="yil">Eski yıllar fotoğrafları</option><option value="sahne">Katmanın tarihleri</option></select><button id="sp3O">▶</button><b id="sp3T" style="color:#fde047"></b></div>
   <input id="sp3S" type="range" min="0" max="0" value="0" style="width:100%;margin-top:6px">
   <div id="sp3Bil" style="color:#b5c19f;font-size:12px;margin-top:4px">Döndür: bir parmak / fare · Yaklaş: iki parmak / tekerlek · Kaydır: iki parmak sürükle / sağ tık</div></div>`;
  document.body.appendChild(kok); const S = sel => kok.querySelector(sel);
  ["select", "button"].forEach(t => kok.querySelectorAll(t).forEach(e => e.style.cssText += ";background:#262e1c;color:#fff;border:1px solid #4d5a37;border-radius:8px;padding:7px 9px;font:600 13px system-ui"));
  let T; try { T = await import("./three.module.min.js"); } catch (e) { kok.remove(); bildir("3D kütüphanesi yüklenemedi (internet?)"); return; }
  const cv = S("#sp3c"), R = new T.WebGLRenderer({canvas: cv, antialias: true}); R.setPixelRatio(Math.min(2, devicePixelRatio || 1));
  const sah = new T.Scene(); sah.background = new T.Color(0x05070a); const kam = new T.PerspectiveCamera(45, 1, 0.1, 5000); sah.add(new T.AmbientLight(0xffffff, 0.75)); const gun = new T.DirectionalLight(0xffffff, 0.9); gun.position.set(-60, 120, 80); sah.add(gun);
  const A = KATMAN ? KATMAN.A : gorunurAlan(), wM = UY.mesafe(A.k, A.b, A.k, A.d), hM = UY.mesafe(A.k, A.b, A.g, A.b), GW = 160, GH = Math.max(40, Math.min(320, Math.round(160 * hM / Math.max(1, wM)))), BW = 100, BH = 100 * hM / Math.max(1, wM), u = wM / 100;
  const geo = new T.PlaneGeometry(BW, BH, GW - 1, GH - 1); geo.rotateX(-Math.PI / 2); const mat = new T.MeshStandardMaterial({color: 0xffffff, roughness: 0.95, side: T.DoubleSide}); const mesh = new T.Mesh(geo, mat); sah.add(mesh);
  let yuk = null, dem = null; const ornek = (L, gx, gy) => { const x = Math.min(L.w - 1, Math.floor(gx * L.w / GW)), y = Math.min(L.h - 1, Math.floor(gy * L.h / GH)); return L.a ? L.a[y * L.w + x] : L.v[y * L.w + x]; };
  async function yukseklikKur() { const mod = S("#sp3Y").value, ab = +S("#sp3A").value; let Z;
    if (mod === "kat" && KATMAN && GOSTER) { const L = {w: KATMAN.w, h: KATMAN.h, a: GOSTER.a}; Z = new Float32Array(GW * GH); for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) { const v = ornek(L, x, y); Z[y * GW + x] = Number.isFinite(v) ? (v - GOSTER.lo) / Math.max(1e-9, GOSTER.hi - GOSTER.lo) * 8 : 0; } }
    else { if (!dem) { S("#sp3Bil").textContent = "⏳ yükseklik indiriliyor…"; dem = await demIzgara(A, GW, GH); S("#sp3Bil").textContent = "Döndür: bir parmak / fare · Yaklaş: iki parmak / tekerlek"; } const F = [...dem].filter(Number.isFinite), mn = F.length ? Math.min(...F) : 0; Z = new Float32Array(GW * GH); for (let i = 0; i < Z.length; i++) Z[i] = Number.isFinite(dem[i]) ? (dem[i] - mn) / u * (ab / 5) : 0; }
    if (mod === "kat") for (let i = 0; i < Z.length; i++) Z[i] *= ab / 5; const p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, Z[i] || 0); p.needsUpdate = true; geo.computeVertexNormals(); }
  const dokuYap = c => { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
  let foto = null; async function fotoAl(src) { const R2 = await EK.alanResmi(A, Math.min(18, Math.max(12, Math.floor(H.z))), null, src); return R2.resim; }
  async function dokuKur(cv2) { const mod = S("#sp3D").value; let c;
    if (cv2) c = cv2; else if (mod === "kat" && GOSTER) c = GOSTER.c; else { if (!foto) { S("#sp3Bil").textContent = "⏳ fotoğraf indiriliyor…"; foto = await fotoAl(); S("#sp3Bil").textContent = ""; } c = foto;
      if (mod === "karis" && GOSTER) { const k = document.createElement("canvas"); k.width = foto.width; k.height = foto.height; const g = k.getContext("2d"); g.drawImage(foto, 0, 0); g.globalAlpha = 0.55; g.drawImage(GOSTER.c, 0, 0, k.width, k.height); c = k; } }
    if (mat.map) mat.map.dispose(); mat.map = dokuYap(c); mat.needsUpdate = true; }
  let th = 0.6, ph = 0.95, uz = 150, hedef = new T.Vector3(0, 0, 0);
  const kamKur = () => { kam.position.set(hedef.x + uz * Math.sin(ph) * Math.sin(th), hedef.y + uz * Math.cos(ph), hedef.z + uz * Math.sin(ph) * Math.cos(th)); kam.lookAt(hedef); };
  const boyut = () => { const w = kok.clientWidth, h = kok.clientHeight; R.setSize(w, h, false); kam.aspect = w / h; kam.updateProjectionMatrix(); };
  const Pn = new Map(); let d0 = 0, u0 = 0, sag = false;
  cv.addEventListener("pointerdown", e => { cv.setPointerCapture(e.pointerId); Pn.set(e.pointerId, [e.clientX, e.clientY]); sag = e.button === 2; if (Pn.size === 2) { const [a, b] = [...Pn.values()]; d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); u0 = uz; } });
  cv.addEventListener("pointermove", e => { if (!Pn.has(e.pointerId)) return; const o = Pn.get(e.pointerId); Pn.set(e.pointerId, [e.clientX, e.clientY]);
    if (Pn.size === 1 && !sag) { th -= (e.clientX - o[0]) * 0.008; ph = Math.min(1.5, Math.max(0.08, ph - (e.clientY - o[1]) * 0.008)); }
    else if (Pn.size === 1 && sag) { const s = uz / 500; hedef.x -= (Math.cos(th) * (e.clientX - o[0]) - Math.sin(th) * (e.clientY - o[1])) * s; hedef.z -= (-Math.sin(th) * (e.clientX - o[0]) - Math.cos(th) * (e.clientY - o[1])) * s; }
    else if (Pn.size === 2) { const [a, b] = [...Pn.values()]; uz = Math.min(800, Math.max(10, u0 * d0 / Math.max(1, Math.hypot(a[0] - b[0], a[1] - b[1])))); } kamKur(); });
  const bit = e => Pn.delete(e.pointerId); cv.addEventListener("pointerup", bit); cv.addEventListener("pointercancel", bit); cv.addEventListener("contextmenu", e => e.preventDefault());
  cv.addEventListener("wheel", e => { e.preventDefault(); uz = Math.min(800, Math.max(10, uz * (e.deltaY > 0 ? 1.12 : 0.89))); kamKur(); }, {passive: false});
  let calis = true; const dongu = () => { if (!calis) return; R.render(sah, kam); requestAnimationFrame(dongu); };
  // 4D
  let Z4 = [], oyn = 0; const zamanKur = async () => { const m = S("#sp3Z").value; clearInterval(oyn); oyn = 0; S("#sp3O").textContent = "▶"; Z4 = [];
    if (m === "yil") { const L = await EK.yilHazirla(); Z4 = L.map(s => ({ad: s.tur === "Esri arşiv" ? s.tarih : s.ad, src: s})); }
    if (m === "sahne" && KATMAN && katBul(KATMAN.katId).src) { const L0 = (await sahneListe(katBul(KATMAN.katId))).filter(mevsimde), n = Math.min(10, L0.length); Z4 = Array.from({length: n}, (_, i) => L0[Math.round(i * (L0.length - 1) / Math.max(1, n - 1))]).reverse().map(s => ({ad: s.gun, sahne: s})); }
    S("#sp3S").max = Math.max(0, Z4.length - 1); S("#sp3S").value = 0; S("#sp3T").textContent = Z4.length ? Z4[0].ad : ""; if (Z4.length) zamanGit(0); else dokuKur(); };
  const onb = new Map(); async function zamanGit(i) { const z = Z4[i]; if (!z) return; S("#sp3T").textContent = z.ad + " ⏳"; try { let c = onb.get(z.ad);
      if (!c) { if (z.src) c = await fotoAl(z.src); else { const L = KATMAN, v = await izgaraAl(katBul(L.katId), L.A, L.w, L.h, z.sahne.id), a = islemUygula({v, w: L.w, h: L.h, wM: L.wM}, SP.islem, SP.r); c = document.createElement("canvas"); c.width = L.w; c.height = L.h; const g = c.getContext("2d"), I = g.createImageData(L.w, L.h), pal = GOSTER ? GOSTER.pal : PAL.jet, lo = GOSTER ? GOSTER.lo : 0, hi = GOSTER ? GOSTER.hi : 1;
          for (let k = 0; k < a.length; k++) { if (!Number.isFinite(a[k])) continue; const [r, gg, b] = pal((a[k] - lo) / Math.max(1e-9, hi - lo)); I.data[4 * k] = r; I.data[4 * k + 1] = gg; I.data[4 * k + 2] = b; I.data[4 * k + 3] = 255; } g.putImageData(I, 0, 0); } onb.set(z.ad, c); }
      if (+S("#sp3S").value === i) { dokuKur(c); S("#sp3T").textContent = z.ad; } } catch (e) { S("#sp3T").textContent = z.ad + " (yok)"; } }
  S("#sp3S").oninput = e => zamanGit(+e.target.value); S("#sp3Z").onchange = zamanKur;
  S("#sp3O").onclick = () => { if (oyn) { clearInterval(oyn); oyn = 0; S("#sp3O").textContent = "▶"; return; } if (!Z4.length) return; S("#sp3O").textContent = "⏸"; oyn = setInterval(() => { const s = S("#sp3S"); s.value = (+s.value + 1) % Z4.length; zamanGit(+s.value); }, 1600); };
  S("#sp3Y").onchange = yukseklikKur; S("#sp3A").oninput = yukseklikKur; S("#sp3D").onchange = () => { S("#sp3Z").value = ""; zamanKur(); };
  if (KATMAN && GOSTER) S("#sp3D").value = "karis";
  UC = {kap: () => { calis = false; clearInterval(oyn); R.dispose(); kok.remove(); UC = null; removeEventListener("resize", boyut); }}; S("#sp3K").onclick = UC.kap;
  addEventListener("resize", boyut); boyut(); kamKur(); dongu(); await yukseklikKur(); await dokuKur(); }

// ---------- panel ----------
async function sahneSecenek(kat) { const s = $s("spSah"); if (!s) return; if (!kat.src) { s.innerHTML = `<option value="">— tarih yok —</option>`; $s("spSahB") && ($s("spSahB").innerHTML = ""); return; }
  s.innerHTML = `<option value="">⏳ tarihler…</option>`; try { const L = (await sahneListe(kat)).filter(mevsimde);
    s.innerHTML = `<option value="">${KAYNAK[kat.src].rad ? `Son ${Math.min(S1N, L.length)} tarihin ortalaması (temiz)` : "En iyi (otomatik, en yeni bulutsuz)"}</option>` + L.map(x => `<option value="${x.id}|${x.gun}">${x.gun}${KAYNAK[kat.src].rad ? "" : ` · bulut %${Math.round((x.bul || 0) * 100)}`}</option>`).join("");
    const f = $s("spFark"); if (f) f.innerHTML = `<option value="">— fark için 2. tarih —</option>` + L.map(x => `<option value="${x.id}|${x.gun}">${x.gun}</option>`).join(""); durumYaz(`${KAYNAK[kat.src].ad}: bu noktada ${L.length} ${kat.src === "s1" ? "tarih (hepsi aynı yörüngeden)" : kat.src === "ni" ? "tarih" : "bulutsuz tarih"}`); }
  catch (e) { s.innerHTML = `<option value="">En iyi (otomatik)</option>`; durumYaz("⚠ tarih listesi: " + e.message); } }
function panYaz() { if (!$s("spPanel")) return; const k = katBul(SP.katId);
  $s("spIs").innerHTML = ISLEM.map(([v, a]) => `<button data-is="${v}" class="${SP.islem === v ? "ac" : ""}">${a}</button>`).join("");
  $s("spPal").innerHTML = PALAD.map(([v, a]) => `<button data-pal="${v}" class="${(SP.pal || (KATMAN && KATMAN.pal) || k.pal) === v ? "ac" : ""}">${a}</button>`).join("");
  EK.PAN.querySelectorAll("[data-is]").forEach(b => b.onclick = () => { SP.islem = b.dataset.is; kayS(); if (KATMAN) KATMAN.islemli = null; goster(); panYaz(); });
  EK.PAN.querySelectorAll("[data-pal]").forEach(b => b.onclick = () => { SP.pal = b.dataset.pal; kayS(); goster(); panYaz(); });
  $s("spOkuB").classList.toggle("ac", !!OKU); $s("spProfB").classList.toggle("ac", !!PROF); $s("spKontB").classList.toggle("ac", SP.kont); $s("spPerB").classList.toggle("ac", SP.perde);
  $s("spPerde").style.display = SP.perde && KATMAN ? "block" : "none"; $s("spPerde").style.left = SP.px * 100 + "%"; lejant(); }
function spektralPan() { const k = katBul(SP.katId);
  panAc("🌡 Uydu katmanları (ısı, nem, toprak, bitki) · Surfer · 3D", `<div id="spPanel"></div>
  <div class="ekKutu"><div class="ekSat"><select id="spKat" style="flex:1">${KAT.filter(x => x.src || x.ozel).map(x => `<option value="${x.id}" ${x.id === SP.katId ? "selected" : ""}>${x.ad}${x.src ? " — " + KAYNAK[x.src].ad : ""}</option>`).join("")}</select></div>
   <div class="ekSat"><select id="spSah" style="flex:1"></select><select id="spMev">${[["hepsi", "Bütün aylar"], ["ilk", "İlkbahar"], ["yaz", "Yaz"], ["son", "Sonbahar"], ["kis", "Kış"]].map(([v, a]) => `<option value="${v}" ${SP.mevsim === v ? "selected" : ""}>${a}</option>`).join("")}</select></div>
   <div class="ekSat">Bulut en çok <input id="spBul" type="range" min="0" max="60" value="${SP.bul}"><b id="spBulY" style="min-width:42px">%${SP.bul}</b></div>
   <div class="ekSat"><button class="m" id="spYuk" style="flex:1">⬇ Ekrandaki alanı getir</button><button id="spCsv">📥 Kendi ölçümüm (CSV)</button><button id="spSil">✕ Kaldır</button></div>
   <div class="ekNot" id="spDur">${KATMAN ? `✅ ${katBul(KATMAN.katId).ad} · ${KATMAN.tarih}` : "Haritada yeri ayarla, katmanı seç, ⬇ bas."}</div></div>
  <div class="ekKutu"><b>Görünüm</b><canvas id="spLej" style="width:100%;height:22px;display:block;margin:6px 0"></canvas>
   <div class="ekSat" id="spPal"></div>
   <div class="ekSat">Alt % <input id="spLo" type="range" min="0" max="20" value="${SP.loP}"> Üst % <input id="spHi" type="range" min="80" max="100" value="${SP.hiP}"></div>
   <div class="ekSat">🔆 Küçükleri yükselt <input id="spKuc" type="range" min="0" max="100" value="${SP.kuc}"><b id="spKucY" style="min-width:42px">${SP.kuc}%</b></div>
   <div class="ekSat">🔴 Kırmızı kaydır <input id="spKir" type="range" min="-50" max="50" value="${SP.kir}"><b id="spKirY" style="min-width:42px">${SP.kir > 0 ? "+" : ""}${SP.kir}</b><button id="spKS">↺</button></div>
   <div class="ekSat">Saydamlık <input id="spAl" type="range" min="10" max="100" value="${SP.alfa}"><b id="spAlY" style="min-width:42px">${SP.alfa}%</b></div>
   <div class="ekSat"><button id="spPerB">⇔ Perde</button><button id="spOkuB">👆 Değer oku</button><button id="spProfB">📈 Kesit</button><button id="spKontB">〰 Eş eğri</button> Aralık <input id="spKN" type="number" min="3" max="40" value="${SP.kontN}" style="width:60px"></div>
   <canvas id="spProf" style="width:100%;height:150px;display:none;border-radius:8px"></canvas></div>
  <div class="ekKutu"><b>Surfer işlemleri</b><div class="ekSat" id="spIs"></div>
   <div class="ekSat">Çevre yarıçapı <input id="spR" type="range" min="2" max="60" value="${SP.r}"><b id="spRY" style="min-width:56px">${SP.r} hücre</b></div>
   <div class="ekSat"><button id="spGrd">⇩ Surfer .grd</button><button id="spXyz">⇩ XYZ CSV</button><button id="spPng">⇩ PNG</button><button id="spKml">⇩ Google Earth</button></div></div>
  <div class="ekKutu"><b>Zaman</b><div class="ekSat"><select id="spFark" style="flex:1"><option value="">— fark için 2. tarih —</option></select><button id="spFarkB">± Fark</button></div>
   <div class="ekSat"><button id="spKal" style="flex:1">🔁 Kalıcı iz (aynı mevsimden 6 tarih, radarda 12)</button></div>
   <div class="ekSat"><button id="spMA" style="flex:1">🧭 Mevsim ayrımı (4 mevsim, 24 görüntü)</button></div></div>
  <div class="ekKutu"><b>🧮 Birleşik anomali</b><div class="ekSat">${KAT.filter(x => (x.src && x.kan !== 3) || x.ozel === "dem").map(x => `<label style="white-space:nowrap"><input type="checkbox" data-bir="${x.id}" ${["isi", "ndre", "ndmi", "bsi", "kil", "dem"].includes(x.id) ? "checked" : ""}> ${x.ad.split(" (")[0]}</label>`).join(" ")}</div>
   <div class="ekSat"><button class="m" id="spBir" style="flex:1">🧮 Hesapla (ekrandaki alan)</button></div><div id="spTepe"></div></div>
  <div class="ekKutu"><div class="ekSat"><button class="m" id="sp3B" style="flex:1">🧊 3D / 4D görünüm</button></div></div>`, () => {
    $s("spKat").onchange = e => { SP.katId = e.target.value; SP.pal = ""; kayS(); sahneSecenek(katBul(SP.katId)); };
    $s("spMev").onchange = e => { SP.mevsim = e.target.value; kayS(); sahneSecenek(katBul(SP.katId)); };
    $s("spBul").oninput = e => { SP.bul = +e.target.value; $s("spBulY").textContent = "%" + SP.bul; }; $s("spBul").onchange = () => { kayS(); sahneSecenek(katBul(SP.katId)); };
    $s("spYuk").onclick = () => { const v = $s("spSah").value; const [id, gun] = v ? v.split("|") : [null, null]; yukleGoster(SP.katId, id ? idCoz(id) : null, gun); };
    $s("spCsv").onclick = csvAc; $s("spSil").onclick = () => { birak(); KATMAN = null; TEPE = []; goster(); durumYaz("Katman kaldırıldı"); panYaz(); };
    $s("spLo").oninput = e => { SP.loP = +e.target.value; kayS(); goster(); };
    $s("spKuc").oninput = e => { SP.kuc = +e.target.value; $s("spKucY").textContent = SP.kuc + "%"; kayS(); goster(); };
    $s("spKir").oninput = e => { SP.kir = +e.target.value; $s("spKirY").textContent = (SP.kir > 0 ? "+" : "") + SP.kir; kayS(); goster(); };
    $s("spKS").onclick = () => { SP.kuc = 0; SP.kir = 0; $s("spKuc").value = 0; $s("spKir").value = 0; $s("spKucY").textContent = "0%"; $s("spKirY").textContent = "0"; kayS(); goster(); }; $s("spHi").oninput = e => { SP.hiP = +e.target.value; kayS(); goster(); };
    $s("spAl").oninput = e => { SP.alfa = +e.target.value; $s("spAlY").textContent = SP.alfa + "%"; kayS(); H.yenile(); };
    $s("spPerB").onclick = () => { SP.perde = !SP.perde; if (SP.perde && (SP.px < .05 || SP.px > .95)) SP.px = .5; kayS(); panYaz(); H.yenile(); };
    $s("spOkuB").onclick = () => { if (OKU) { birak(); panYaz(); } else okuBasla(); }; $s("spProfB").onclick = () => { if (PROF) { birak(); panYaz(); } else profBasla(); };
    $s("spKontB").onclick = () => { SP.kont = !SP.kont; kayS(); goster(); panYaz(); }; $s("spKN").onchange = e => { SP.kontN = Math.max(3, Math.min(40, +e.target.value || 12)); kayS(); goster(); };
    $s("spR").oninput = e => { SP.r = +e.target.value; $s("spRY").textContent = SP.r + " hücre"; }; $s("spR").onchange = () => { kayS(); if (KATMAN) KATMAN.islemli = null; goster(); };
    $s("spGrd").onclick = grdVer; $s("spXyz").onclick = csvVer; $s("spPng").onclick = pngVer; $s("spKml").onclick = kmlVer;
    $s("spFarkB").onclick = () => { const v = $s("spFark").value; if (!KATMAN) { durumYaz("Önce bir katman getirin (⬇)"); return; } if (!v) { durumYaz("2. tarihi seçin"); return; } const [id, gun] = v.split("|"); farkYap(idCoz(id), gun); };
    $s("spKal").onclick = kaliciIz; $s("spMA").onclick = mevsimAyir; $s("sp3B").onclick = () => { EK.panKapat(); ucBoyut(); };
    $s("spBir").onclick = () => birlesik([...EK.PAN.querySelectorAll("[data-bir]")].filter(c => c.checked).map(c => c.dataset.bir));
    tepeListe(); sahneSecenek(k); panYaz(); }); }
function tepeListe() { const d = $s("spTepe"); if (!d) return; if (!TEPE.length || !KATMAN) { d.innerHTML = ""; return; }
  d.innerHTML = TEPE.map((t, i) => { const la = KATMAN.A.k - (KATMAN.A.k - KATMAN.A.g) * (t.y + .5) / KATMAN.h, lo = KATMAN.A.b + (KATMAN.A.d - KATMAN.A.b) * (t.x + .5) / KATMAN.w; return `<div class="ekL"><b style="color:#fde047">${i + 1}</b> · puan ${t.p.toFixed(2)} · ${la.toFixed(6)}, ${lo.toFixed(6)} <button data-tg="${la},${lo}">↗ Git</button> <button data-th="${la},${lo},${i + 1}">🎯 Hedef</button></div>`; }).join("");
  d.querySelectorAll("[data-tg]").forEach(b => b.onclick = () => { const [la, lo] = b.dataset.tg.split(",").map(Number); H.lat = la; H.lon = lo; H.z = Math.max(H.z, 18); H.yenile(); });
  d.querySelectorAll("[data-th]").forEach(b => b.onclick = () => { const [la, lo, n] = b.dataset.th.split(",").map(Number); EK.hedefYap(la, lo, "Birleşik " + n); bildir("🎯 Hedef yapıldı"); }); }
// perde tutamağı
EK.GOV.insertAdjacentHTML("beforeend", `<div id="spPerde" style="position:absolute;top:0;bottom:0;width:4px;background:#38bdf8;z-index:6;display:none;box-shadow:0 0 6px #000"><i style="position:absolute;top:40%;left:-20px;width:44px;height:44px;border-radius:50%;background:#38bdf8;color:#000;display:flex;align-items:center;justify-content:center;font:900 17px system-ui;font-style:normal;touch-action:none;cursor:ew-resize">⇔</i></div>`);
(() => { const p = $s("spPerde"), t = p.querySelector("i"); let s = false; t.addEventListener("pointerdown", e => { s = true; t.setPointerCapture(e.pointerId); e.stopPropagation(); e.preventDefault(); });
  t.addEventListener("pointermove", e => { if (!s) return; const r = EK.GOV.getBoundingClientRect(); SP.px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); p.style.left = SP.px * 100 + "%"; H.yenile(); e.stopPropagation(); });
  const b = () => { if (s) kayS(); s = false; }; t.addEventListener("pointerup", b); t.addEventListener("pointercancel", b); })();
// düğmeler: sağ sütuna 🌡 ve ✚ Araçlar'a
const bt = document.createElement("div"); bt.className = "ekY"; bt.id = "spB"; bt.title = "Uydu katmanları: ısı, nem, toprak, bitki · Surfer · 3D"; bt.textContent = "🌡"; const ekB = $s("ekB"); if (ekB) ekB.insertBefore(bt, ekB.lastElementChild); bt.onclick = spektralPan;
(EK.artiEk = EK.artiEk || []).push({ikon: "🌡", ad: "Isı / nem / toprak", f: spektralPan}, {ikon: "🛰", ad: "NASA NISAR", f: () => { SP.katId = "nrenk"; SP.pal = ""; SP.islem = "deger"; kayS(); spektralPan(); }}, {ikon: "📡", ad: "Radar uydusu", f: () => { SP.katId = "rvv"; SP.pal = ""; SP.islem = "deger"; kayS(); spektralPan(); }}, {ikon: "🧊", ad: "3D / 4D", f: () => { EK.panKapat(); ucBoyut(); }}, {ikon: "📥", ad: "Kendi ölçümüm", f: () => kendiPan()}, {ikon: "🧮", ad: "Birleşik anomali", f: spektralPan});
function kendiPan() { panAc("📥 Kendi analizimi / ölçümümü koy", `<div class="ekKutu"><div class="ekSat" style="flex-direction:column;align-items:stretch">
  <button class="m" id="kpCsv">📊 CSV ölçüm → ızgara (GR-4, Proton, RADAR+, PORTAL+, dedektör; enlem-boylam-değer ya da x m - y m - değer)</button>
  <button id="kpRes">🖼 Resim / analiz ekran görüntüsü / GeoTIFF / KMZ bindir (3 noktayla oturt)</button>
  <button id="kpCek">📍 Telefonda kayıtlı çekimlerim (GPR, RADAR+, PORTAL+, Proton)</button>${typeof olcumSec === "function" ? `<button id="kpOl">▦ Yüzeysel tarama alanına ölçüm koy</button>` : ""}</div></div>`, () => {
    $s("kpCsv").onclick = () => { spektralPan(); setTimeout(csvAc, 50); }; $s("kpRes").onclick = () => EK.harPan(); $s("kpCek").onclick = () => EK.cekimPan(); const o = $s("kpOl"); if (o) o.onclick = () => { EK.panKapat(); olcumSec(); }; }); }
EK.spektral = {sil: () => { birak(); KATMAN = null; TEPE = []; goster(); }, SP, KAT, katmanYukle, yukleGoster, goster, islemUygula, konturlar, csvAc, ucBoyut, spektralPan, get KATMAN() { return KATMAN; }, get GOSTER() { return GOSTER; }, birlesik, kendiPan, mevsimAyir, kumele};
})();
