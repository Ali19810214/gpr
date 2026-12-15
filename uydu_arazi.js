/* UYDU ARAZİ (s183, 16.12.2026) — ORBİTRA GİBİ ve UYDU ANALİZ GİBİ'nin ortak arazi araçları (✚ Araçlar'da).
   💧 Su yolları + birikinti noktaları (yükseklik verisinden akış: çukur doldurma, D8 yön, akış birikimi, eğim kırılması, kol birleşimi)
   ⛰ Tepe / çukur bul (yerel kabartma: yükseklik − çevre ortalaması, bağlı bölgeler, numaralı liste, 🎯)
   🥾 İz kaydı (GPS yürüyüş izi: kayıt, kayıtlı izler, GPX / KML)
   📷 GPS kamera (fotoğrafa koordinat, doğruluk, yön, rakım, tarih yazar; haritada 📷 işareti)
   Yükseklik: Terrarium karoları (AWS, z ≤ 15). Sayfanın H (UY.Harita) ve EK (uydu_ek.js) nesnelerini kullanır. */
"use strict";
(() => {
if (typeof H === "undefined" || typeof UY === "undefined" || typeof EK === "undefined" || !EK.panAc) return;
const $a = id => document.getElementById(id), bildir = EK.bildir, panAc = EK.panAc;
const oku = (k, v) => UY.oku("arz_" + k, v), yaz = (k, v) => UY.kaydet("arz_" + k, v);
const AR = Object.assign({suEsik: 20000, suKir: 45, suGor: true, tpR: 60, tpH: 1.5, tpGor: true, izGor: true}, oku("ayar", {}));
const kayA = () => yaz("ayar", AR);
const mFmt = m => m >= 1000 ? (m / 1000).toFixed(2) + " km" : m >= 10 ? m.toFixed(0) + " m" : m.toFixed(1) + " m";
const git = (la, lo, z) => { H.lat = la; H.lon = lo; if (z) H.z = Math.max(H.z, z); H.yenile(); };
const hedef = (la, lo, ad) => { EK.hedefYap(la, lo, ad); bildir("🎯 Hedef: " + ad); };
const tarihAd = d => d.toISOString().slice(0, 19).replace(/[-:]/g, "").replace("T", "_");

// ======================= YÜKSEKLİK IZGARASI =======================
const demOnb = new Map();
function demKaro(z, x, y) { const k = z + "/" + x + "/" + y; if (demOnb.has(k)) return demOnb.get(k);
  const p = new Promise((ok, no) => { const i = new Image(); i.crossOrigin = "anonymous"; i.onload = () => { const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d"); g.drawImage(i, 0, 0);
    const d = g.getImageData(0, 0, 256, 256).data, f = new Float32Array(65536); for (let j = 0; j < 65536; j++) f[j] = d[4 * j] * 256 + d[4 * j + 1] + d[4 * j + 2] / 256 - 32768; ok(f); };
    i.onerror = () => no(new Error("yükseklik karosu alınamadı (internet?)")); i.src = `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`; });
  demOnb.set(k, p); p.catch(() => demOnb.delete(k)); if (demOnb.size > 120) demOnb.delete(demOnb.keys().next().value); return p; }
function gorunurAlan() { const [k, b] = H.ll(0, 0), [g, d] = H.ll(H.cv.width, H.cv.height); return {k, b, g, d}; }
// ekrandaki alanın yükseklik ızgarası: hücre ≥ karo çözünürlüğü, en çok 360 × 360
async function demAl(A, enCok) { const z = 15, wM = UY.mesafe(A.k, A.b, A.k, A.d), hM = UY.mesafe(A.k, A.b, A.g, A.b), kar = 156543.03392 * Math.cos((A.k + A.g) / 2 * Math.PI / 180) / Math.pow(2, z);
  const hc = Math.max(kar, Math.max(wM, hM) / (enCok || 360)), w = Math.max(16, Math.round(wM / hc)), h = Math.max(16, Math.round(hM / hc)), v = new Float32Array(w * h), T = new Map(), ist = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const la = A.k - (A.k - A.g) * (y + 0.5) / h, lo = A.b + (A.d - A.b) * (x + 0.5) / w, X = UY.lon2x(lo, z), Y = UY.lat2y(la, z), k = Math.floor(X / 256) + "/" + Math.floor(Y / 256);
    if (!T.has(k)) T.set(k, null); ist.push([y * w + x, k, X % 256, Y % 256]); }
  if (T.size > 64) throw new Error("alan çok büyük — biraz yakınlaştırın");
  await Promise.all([...T.keys()].map(async k => { const [tx, ty] = k.split("/").map(Number); try { T.set(k, await demKaro(z, tx, ty)); } catch (e) {} }));
  let eksik = 0; for (const [i, k, fx, fy] of ist) { const t = T.get(k); if (!t) { v[i] = NaN; eksik++; continue; } const x0 = Math.min(254, Math.floor(fx)), y0 = Math.min(254, Math.floor(fy)), ax = fx - x0, ay = fy - y0;
    v[i] = t[y0 * 256 + x0] * (1 - ax) * (1 - ay) + t[y0 * 256 + x0 + 1] * ax * (1 - ay) + t[(y0 + 1) * 256 + x0] * (1 - ax) * ay + t[(y0 + 1) * 256 + x0 + 1] * ax * ay; }
  if (eksik > v.length * 0.5) throw new Error("bu yer için yükseklik verisi alınamadı");
  for (let i = 0; i < v.length; i++) if (!Number.isFinite(v[i])) v[i] = NaN;
  return {A, w, h, v, dx: wM / w, dy: hM / h, wM, hM}; }
const hucLL = (G, x, y) => [G.A.k - (G.A.k - G.A.g) * (y + 0.5) / G.h, G.A.b + (G.A.d - G.A.b) * (x + 0.5) / G.w];
function kutuOrt(v, w, h, rx, ry) { const S = new Float64Array((w + 1) * (h + 1)), C = new Float64Array((w + 1) * (h + 1)), o = new Float32Array(w * h);
  for (let y = 0; y < h; y++) { let s = 0, c = 0; for (let x = 0; x < w; x++) { const a = v[y * w + x]; if (Number.isFinite(a)) { s += a; c++; } S[(y + 1) * (w + 1) + x + 1] = S[y * (w + 1) + x + 1] + s; C[(y + 1) * (w + 1) + x + 1] = C[y * (w + 1) + x + 1] + c; } }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const x0 = Math.max(0, x - rx), x1 = Math.min(w, x + rx + 1), y0 = Math.max(0, y - ry), y1 = Math.min(h, y + ry + 1), i1 = y1 * (w + 1), i0 = y0 * (w + 1);
    const c = C[i1 + x1] - C[i0 + x1] - C[i1 + x0] + C[i0 + x0]; o[y * w + x] = c ? (S[i1 + x1] - S[i0 + x1] - S[i1 + x0] + S[i0 + x0]) / c : NaN; } return o; }

// ======================= 💧 SU YOLLARI =======================
const DX = [1, 1, 0, -1, -1, -1, 0, 1], DY = [0, 1, 1, 1, 0, -1, -1, -1];
class Yigin { constructor() { this.a = []; } it(o) { const a = this.a; a.push(o); let i = a.length - 1; while (i) { const p = (i - 1) >> 1; if (a[p][0] <= a[i][0]) break; [a[p], a[i]] = [a[i], a[p]]; i = p; } }
  al() { const a = this.a, u = a[0], s = a.pop(); if (a.length) { a[0] = s; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < a.length && a[l][0] < a[m][0]) m = l; if (r < a.length && a[r][0] < a[m][0]) m = r; if (m === i) break; [a[m], a[i]] = [a[i], a[m]]; i = m; } } return u; }
  get n() { return this.a.length; } }
function suHesapla(G) { const {w, h, v} = G, n = w * h, ham = kutuOrt(v, w, h, 1, 1), f = new Float64Array(n), gor = new Uint8Array(n), Q = new Yigin();
  for (let i = 0; i < n; i++) f[i] = Number.isFinite(ham[i]) ? ham[i] : -1e9;
  // çukur doldurma (öncelikli taşma, küçük eğimle): kenardan içeri
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (x === 0 || y === 0 || x === w - 1 || y === h - 1 || f[y * w + x] < -1e8) { const i = y * w + x; gor[i] = 1; Q.it([f[i], i]); }
  while (Q.n) { const [z, i] = Q.al(), x = i % w, y = (i / w) | 0; for (let k = 0; k < 8; k++) { const X = x + DX[k], Y = y + DY[k]; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const j = Y * w + X; if (gor[j]) continue; gor[j] = 1; if (f[j] <= z) f[j] = z + 1e-4; Q.it([f[j], j]); } }
  // D8 yön
  const yon = new Int32Array(n).fill(-1), dk = k => (k % 2 ? Math.SQRT2 : 1);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; let en = 0, ek = -1; for (let k = 0; k < 8; k++) { const X = x + DX[k], Y = y + DY[k]; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const s = (f[i] - f[Y * w + X]) / (dk(k) * (k % 4 === 0 ? G.dx : k % 4 === 2 ? G.dy : Math.hypot(G.dx, G.dy) / Math.SQRT2)); if (s > en) { en = s; ek = k; } }
    if (ek >= 0) yon[i] = (y + DY[ek]) * w + x + DX[ek]; }
  // akış birikimi (yüksekten alçağa)
  const sira = Array.from({length: n}, (_, i) => i).sort((a, b) => f[b] - f[a]), acc = new Float64Array(n).fill(1);
  for (const i of sira) if (yon[i] >= 0) acc[yon[i]] += acc[i];
  return {f, ham, yon, acc}; }
function suNoktalar(G, S, esikH) { const {w, h} = G, n = w * h, {yon, acc, ham} = S, yukari = new Int32Array(n).fill(-1), kolSay = new Uint8Array(n);
  const ikinci = new Float64Array(n);   // her hücreye giren ikinci büyük kol
  for (let i = 0; i < n; i++) { const j = yon[i]; if (j < 0) continue; if (yukari[j] < 0 || acc[i] > acc[yukari[j]]) { if (yukari[j] >= 0) ikinci[j] = Math.max(ikinci[j], acc[yukari[j]]); yukari[j] = i; } else ikinci[j] = Math.max(ikinci[j], acc[i]); }
  for (let i = 0; i < n; i++) if (yukari[i] >= 0 && ikinci[i] >= esikH && ikinci[i] >= 0.15 * acc[yukari[i]]) kolSay[i] = 2;
  const adim = 5, uz = (i, yonf) => { let j = i, L = 0; for (let s = 0; s < adim; s++) { const k = yonf(j); if (k < 0) break; L += Math.hypot(((k % w) - (j % w)) * G.dx, (((k / w) | 0) - ((j / w) | 0)) * G.dy); j = k; } return [j, L]; };
  const P = [];
  for (let i = 0; i < n; i++) { if (acc[i] < esikH || yon[i] < 0) continue; const x = i % w, y = (i / w) | 0; if (x < 3 || y < 3 || x > w - 4 || y > h - 4) continue;
    if (kolSay[i] >= 2) { P.push({i, tur: "Kol birleşimi", g: ikinci[i] / esikH}); continue; }
    const [u, Lu] = uz(i, j => yukari[j]), [d, Ld] = uz(i, j => yon[j]); if (Lu < 1 || Ld < 1 || !Number.isFinite(ham[u]) || !Number.isFinite(ham[d])) continue;
    const su = (ham[u] - ham[i]) / Lu, sd = (ham[i] - ham[d]) / Ld; if (su > 0.015 && sd < su * (1 - AR.suKir / 100)) P.push({i, tur: "Eğim kırılması", g: su / Math.max(0.002, sd), su, sd}); }
  P.sort((a, b) => b.g - a.g); const sec = [], r = Math.max(4, Math.round(60 / Math.max(G.dx, G.dy))), kota = {"Eğim kırılması": 25, "Kol birleşimi": 15}, say = {};
  for (const p of P) { if ((say[p.tur] || 0) >= kota[p.tur]) continue; const x = p.i % w, y = (p.i / w) | 0; if (sec.some(q => Math.abs(q.x - x) <= r && Math.abs(q.y - y) <= r)) continue; const [la, lo] = hucLL(G, x, y); say[p.tur] = (say[p.tur] || 0) + 1; sec.push(Object.assign(p, {x, y, lat: la, lon: lo, alan: acc[p.i] * G.dx * G.dy, z: ham[p.i]})); }
  return sec; }
let SU = null;
const esA = d => Math.round(500 * Math.pow(10, d / 25) / 100) * 100, esD = a => Math.round(25 * Math.log10(a / 500)), alanAd = a => a >= 1e4 ? (a / 1e4).toFixed(a >= 1e5 ? 0 : 1) + " ha" : Math.round(a) + " m²";
async function suYap() { const d = $a("arSuD"); try { d.textContent = "⏳ yükseklik verisi alınıyor…"; const G = await demAl(gorunurAlan(), 360); d.textContent = "⏳ akış hesaplanıyor…"; await new Promise(r => setTimeout(r, 20));
    const S = suHesapla(G); SU = {G, S}; suYenile(); } catch (e) { d.textContent = "⚠ " + e.message; } }
function suYenile() { if (!SU) return; const {G, S} = SU, esikH = Math.max(4, AR.suEsik / (G.dx * G.dy)); SU.esikH = esikH; SU.P = suNoktalar(G, S, esikH);
  // çizilecek kollar
  const L = []; let mx = 1; for (let i = 0; i < S.acc.length; i++) if (S.acc[i] >= esikH && S.yon[i] >= 0) { L.push(i); mx = Math.max(mx, S.acc[i]); } SU.L = L; SU.mx = mx; H.yenile(); suListe(); }
function suListe() { const d = $a("arSuD"); if (!d || !SU) return; const {G, P} = SU;
  d.innerHTML = `✅ ${Math.round(G.wM)} × ${Math.round(G.hM)} m · hücre ${G.dx.toFixed(1)} m · ${SU.L.length} kol hücresi · ${P.length} nokta`;
  $a("arSuL").innerHTML = P.map((p, k) => `<div class="ekSat" style="border-bottom:1px solid #2f3822;padding:4px 0"><b style="color:${p.tur === "Kol birleşimi" ? "#38bdf8" : "#fbbf24"}">S${k + 1}</b><span style="flex:1">${p.tur} · rakım ${p.z.toFixed(0)} m · havza ${p.alan >= 1e4 ? (p.alan / 1e4).toFixed(1) + " ha" : Math.round(p.alan) + " m²"}${p.su != null ? ` · eğim %${(p.su * 100).toFixed(1)} → %${(Math.max(0, p.sd) * 100).toFixed(1)}` : ""}</span><button data-sg="${k}">↗</button><button data-sh="${k}">🎯</button></div>`).join("");
  $a("arSuL").querySelectorAll("[data-sg]").forEach(b => b.onclick = () => { const p = SU.P[+b.dataset.sg]; git(p.lat, p.lon, 17); });
  $a("arSuL").querySelectorAll("[data-sh]").forEach(b => b.onclick = () => { const p = SU.P[+b.dataset.sh]; hedef(p.lat, p.lon, "S" + (+b.dataset.sh + 1)); }); }
function suPan() { panAc("💧 Su yolları + birikinti noktaları", `<div class="ekSat"><button class="m" id="arSuY">⬇ Ekrandaki alanı hesapla</button><button id="arSuG" class="${AR.suGor ? "ac" : ""}">Göster</button><button id="arSuS">✕ Kaldır</button></div>
  <div class="ekSat"><span>Kol başlangıcı (havza)</span><input type="range" id="arSuE" min="0" max="100" step="1" value="${esD(AR.suEsik)}" style="flex:1"><b id="arSuEY">${alanAd(AR.suEsik)}</b></div>
  <div class="ekSat"><span>Eğim kırılması</span><input type="range" id="arSuK" min="20" max="90" step="5" value="${AR.suKir}" style="flex:1"><b id="arSuKY">%${AR.suKir}</b></div>
  <div class="ekNot" id="arSuD">${SU ? "" : "Haritayı yere ayarla (≈ 0,5–5 km görünsün), ⬇ bas."}</div><div id="arSuL" style="max-height:34vh;overflow:auto;font-size:12px"></div>
  <div class="ekSat"><button id="arSuKml">⇩ Google Earth</button><button id="arSuCsv">⇩ CSV</button></div>`, () => {
  $a("arSuY").onclick = suYap; $a("arSuG").onclick = () => { AR.suGor = !AR.suGor; kayA(); $a("arSuG").classList.toggle("ac", AR.suGor); H.yenile(); }; $a("arSuS").onclick = () => { SU = null; H.yenile(); $a("arSuL").innerHTML = ""; $a("arSuD").textContent = "Kaldırıldı."; };
  $a("arSuE").oninput = e => { AR.suEsik = esA(+e.target.value); $a("arSuEY").textContent = alanAd(AR.suEsik); }; $a("arSuE").onchange = () => { kayA(); suYenile(); };
  $a("arSuK").oninput = e => { AR.suKir = +e.target.value; $a("arSuKY").textContent = "%" + AR.suKir; }; $a("arSuK").onchange = () => { kayA(); suYenile(); };
  $a("arSuKml").onclick = () => { if (!SU) return; const {G, S} = SU, cz = [];
    for (const i of SU.L) { const j = S.yon[i], a = hucLL(G, i % G.w, (i / G.w) | 0), b = hucLL(G, j % G.w, (j / G.w) | 0); cz.push(`<Placemark><styleUrl>#k</styleUrl><LineString><coordinates>${a[1]},${a[0]} ${b[1]},${b[0]}</coordinates></LineString></Placemark>`); }
    const nk = SU.P.map((p, k) => `<Placemark><name>S${k + 1} ${p.tur}</name><Point><coordinates>${p.lon},${p.lat}</coordinates></Point></Placemark>`).join("");
    EK.indir("su_yollari.kml", `<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document><Style id="k"><LineStyle><color>ffffa500</color><width>2</width></LineStyle></Style>${cz.join("")}${nk}</Document></kml>`, "application/vnd.google-earth.kml+xml"); };
  $a("arSuCsv").onclick = () => { if (!SU) return; EK.indir("su_noktalari.csv", "no,tur,enlem,boylam,rakim_m,havza_m2,egim_ust,egim_alt\n" + SU.P.map((p, k) => `S${k + 1},${p.tur},${p.lat.toFixed(7)},${p.lon.toFixed(7)},${p.z.toFixed(1)},${Math.round(p.alan)},${p.su != null ? p.su.toFixed(4) : ""},${p.sd != null ? p.sd.toFixed(4) : ""}`).join("\n"), "text/csv"); };
  if (SU) suListe(); }); }

// ======================= ⛰ TEPE / ÇUKUR =======================
let TP = null;
async function tpYap() { const d = $a("arTpD"); try { d.textContent = "⏳ yükseklik verisi alınıyor…"; const G = await demAl(gorunurAlan(), 360); TP = {G}; tpYenile(); } catch (e) { d.textContent = "⚠ " + e.message; } }
function tpYenile() { if (!TP) return; const {G} = TP, {w, h, v} = G, rx = Math.max(2, Math.round(AR.tpR / G.dx)), ry = Math.max(2, Math.round(AR.tpR / G.dy)), ort = kutuOrt(v, w, h, rx, ry), yum = kutuOrt(v, w, h, 1, 1), L = new Float32Array(w * h);
  for (let i = 0; i < L.length; i++) L[i] = yum[i] - ort[i]; const etk = new Int32Array(w * h).fill(-1), B = [];
  for (const isr of [1, -1]) for (let i0 = 0; i0 < L.length; i0++) { if (etk[i0] >= 0 || !(isr * L[i0] >= AR.tpH)) continue; const yig = [i0], b = {isr, n: 0, sx: 0, sy: 0, uc: 0, ui: i0, kenar: false}; etk[i0] = B.length;
    while (yig.length) { const i = yig.pop(), x = i % w, y = (i / w) | 0; b.n++; b.sx += x; b.sy += y; if (isr * L[i] > b.uc) { b.uc = isr * L[i]; b.ui = i; } if (x === 0 || y === 0 || x === w - 1 || y === h - 1) b.kenar = true;
      for (let k = 0; k < 8; k++) { const X = x + DX[k], Y = y + DY[k]; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const j = Y * w + X; if (etk[j] < 0 && isr * L[j] >= AR.tpH) { etk[j] = B.length; yig.push(j); } } }
    B.push(b); }
  const hA = G.dx * G.dy; TP.L = B.map((b, k) => ({k, isr: b.isr, uc: b.uc, alan: b.n * hA, cap: 2 * Math.sqrt(b.n * hA / Math.PI), x: b.ui % w, y: (b.ui / w) | 0, kenar: b.kenar, n: b.n}))
    .filter(b => b.n >= 2 && !b.kenar).sort((a, b) => b.uc - a.uc).slice(0, 60).map(b => { const [la, lo] = hucLL(G, b.x, b.y); return Object.assign(b, {lat: la, lon: lo, z: v[b.y * w + b.x]}); });
  TP.lrm = L; TP.etk = etk; H.yenile(); tpListe(); }
function tpListe() { const d = $a("arTpD"); if (!d || !TP) return; const {G} = TP, T = TP.L.filter(b => b.isr > 0).length;
  d.innerHTML = `✅ ${Math.round(G.wM)} × ${Math.round(G.hM)} m · hücre ${G.dx.toFixed(1)} m · ${T} tepe · ${TP.L.length - T} çukur`;
  $a("arTpL").innerHTML = TP.L.map((b, k) => `<div class="ekSat" style="border-bottom:1px solid #2f3822;padding:4px 0"><b style="color:${b.isr > 0 ? "#f97316" : "#38bdf8"}">${b.isr > 0 ? "T" : "Ç"}${k + 1}</b><span style="flex:1">${b.isr > 0 ? "tepe" : "çukur"} ${b.isr > 0 ? "+" : "−"}${b.uc.toFixed(1)} m · çap ≈ ${mFmt(b.cap)} · rakım ${b.z.toFixed(0)} m</span><button data-tg="${k}">↗</button><button data-th="${k}">🎯</button></div>`).join("");
  $a("arTpL").querySelectorAll("[data-tg]").forEach(b => b.onclick = () => { const t = TP.L[+b.dataset.tg]; git(t.lat, t.lon, 17); });
  $a("arTpL").querySelectorAll("[data-th]").forEach(b => b.onclick = () => { const k = +b.dataset.th, t = TP.L[k]; hedef(t.lat, t.lon, (t.isr > 0 ? "T" : "Ç") + (k + 1)); }); }
function tpPan() { panAc("⛰ Tepe / çukur bul", `<div class="ekSat"><button class="m" id="arTpY">⬇ Ekrandaki alanı hesapla</button><button id="arTpG" class="${AR.tpGor ? "ac" : ""}">Göster</button><button id="arTpS">✕ Kaldır</button></div>
  <div class="ekSat"><span>Çevre yarıçapı</span><input type="range" id="arTpR" min="15" max="400" step="5" value="${AR.tpR}" style="flex:1"><b id="arTpRY">${AR.tpR} m</b></div>
  <div class="ekSat"><span>En az yükseklik farkı</span><input type="range" id="arTpH" min="0.2" max="15" step="0.1" value="${AR.tpH}" style="flex:1"><b id="arTpHY">${AR.tpH} m</b></div>
  <div class="ekNot" id="arTpD">${TP ? "" : "Haritayı yere ayarla, ⬇ bas."}</div><div id="arTpL" style="max-height:34vh;overflow:auto;font-size:12px"></div>
  <div class="ekSat"><button id="arTpCsv">⇩ CSV</button><button id="arTpKml">⇩ Google Earth</button></div>`, () => {
  $a("arTpY").onclick = tpYap; $a("arTpG").onclick = () => { AR.tpGor = !AR.tpGor; kayA(); $a("arTpG").classList.toggle("ac", AR.tpGor); H.yenile(); }; $a("arTpS").onclick = () => { TP = null; H.yenile(); $a("arTpL").innerHTML = ""; $a("arTpD").textContent = "Kaldırıldı."; };
  $a("arTpR").oninput = e => { AR.tpR = +e.target.value; $a("arTpRY").textContent = AR.tpR + " m"; }; $a("arTpR").onchange = () => { kayA(); tpYenile(); };
  $a("arTpH").oninput = e => { AR.tpH = +e.target.value; $a("arTpHY").textContent = AR.tpH + " m"; }; $a("arTpH").onchange = () => { kayA(); tpYenile(); };
  $a("arTpCsv").onclick = () => { if (!TP) return; EK.indir("tepe_cukur.csv", "no,tur,enlem,boylam,fark_m,cap_m,alan_m2,rakim_m\n" + TP.L.map((b, k) => `${b.isr > 0 ? "T" : "Ç"}${k + 1},${b.isr > 0 ? "tepe" : "çukur"},${b.lat.toFixed(7)},${b.lon.toFixed(7)},${(b.isr * b.uc).toFixed(2)},${b.cap.toFixed(1)},${Math.round(b.alan)},${b.z.toFixed(1)}`).join("\n"), "text/csv"); };
  $a("arTpKml").onclick = () => { if (!TP) return; EK.indir("tepe_cukur.kml", `<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document>${TP.L.map((b, k) => `<Placemark><name>${b.isr > 0 ? "T" : "Ç"}${k + 1} ${(b.isr * b.uc).toFixed(1)} m</name><Point><coordinates>${b.lon},${b.lat}</coordinates></Point></Placemark>`).join("")}</Document></kml>`, "application/vnd.google-earth.kml+xml"); };
  if (TP) tpListe(); }); }

// ======================= 🥾 İZ KAYDI =======================
const IZ = {kayit: false, P: [], izle: null, L: oku("izler", []), sec: null};
const izUz = P => { let s = 0; for (let i = 1; i < P.length; i++) s += UY.mesafe(P[i - 1][0], P[i - 1][1], P[i][0], P[i][1]); return s; };
function izBasla() { if (!navigator.geolocation) { bildir("Bu cihazda GPS yok"); return; } IZ.kayit = true; IZ.P = []; IZ.t0 = Date.now();
  IZ.izle = navigator.geolocation.watchPosition(p => { const c = p.coords, s = IZ.P[IZ.P.length - 1]; if (c.accuracy > 40) return; if (s && UY.mesafe(s[0], s[1], c.latitude, c.longitude) < Math.max(2, c.accuracy * 0.3)) return;
    IZ.P.push([c.latitude, c.longitude, c.altitude == null ? null : +c.altitude.toFixed(1), Date.now(), Math.round(c.accuracy)]); H.yenile(); izDurum(); }, e => bildir("GPS: " + e.message), {enableHighAccuracy: true, maximumAge: 1000});
  izDurum(); }
function izDur() { if (IZ.izle != null) navigator.geolocation.clearWatch(IZ.izle); IZ.izle = null; IZ.kayit = false;
  if (IZ.P.length >= 2) { const ad = (prompt("İz adı", "İz " + new Date().toLocaleString("tr-TR")) || "").trim() || "İz " + (IZ.L.length + 1); IZ.L.unshift({ad, P: IZ.P, t: IZ.t0}); if (IZ.L.length > 40) IZ.L.length = 40; yaz("izler", IZ.L); bildir("🥾 İz kaydedildi: " + ad); }
  else bildir("İz çok kısa, kaydedilmedi"); IZ.P = []; izPan(); }
function izDurum() { const d = $a("arIzD"); if (d) d.textContent = IZ.kayit ? `⏺ Kayıt: ${IZ.P.length} nokta · ${mFmt(izUz(IZ.P))} · ${Math.round((Date.now() - IZ.t0) / 60000)} dk` : ""; }
const gpx = o => `<?xml version="1.0" encoding="UTF-8"?><gpx version="1.1" creator="ORBITRA / UYDU ANALIZ" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>${o.ad.replace(/[<&>]/g, "")}</name><trkseg>${o.P.map(p => `<trkpt lat="${p[0]}" lon="${p[1]}">${p[2] != null ? `<ele>${p[2]}</ele>` : ""}<time>${new Date(p[3]).toISOString()}</time></trkpt>`).join("")}</trkseg></trk></gpx>`;
const kml = o => `<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document><Placemark><name>${o.ad.replace(/[<&>]/g, "")}</name><Style><LineStyle><color>ff00ffff</color><width>3</width></LineStyle></Style><LineString><coordinates>${o.P.map(p => p[1] + "," + p[0]).join(" ")}</coordinates></LineString></Placemark></Document></kml>`;
function izPan() { panAc("🥾 İz kaydı", `<div class="ekSat">${IZ.kayit ? `<button class="m" id="arIzDur">⏹ Durdur + kaydet</button>` : `<button class="m" id="arIzBas">⏺ Kaydı başlat</button>`}<button id="arIzG" class="${AR.izGor ? "ac" : ""}">Haritada göster</button></div>
  <div class="ekNot" id="arIzD"></div><div class="ekNot" style="margin-top:6px"><b>Kayıtlı izler</b></div>
  <div id="arIzL" style="max-height:38vh;overflow:auto;font-size:12px">${IZ.L.length ? IZ.L.map((o, k) => `<div class="ekSat" style="border-bottom:1px solid #2f3822;padding:4px 0"><span style="flex:1">${IZ.sec === k ? "👁 " : ""}${o.ad.replace(/[<&>]/g, "")} · ${mFmt(izUz(o.P))} · ${o.P.length} nokta</span><button data-ig="${k}">↗</button><button data-ix="${k}">GPX</button><button data-ik="${k}">KML</button><button data-id="${k}">🗑</button></div>`).join("") : "—"}</div>`, () => {
  if ($a("arIzBas")) $a("arIzBas").onclick = () => { izBasla(); izPan(); }; if ($a("arIzDur")) $a("arIzDur").onclick = izDur;
  $a("arIzG").onclick = () => { AR.izGor = !AR.izGor; kayA(); $a("arIzG").classList.toggle("ac", AR.izGor); H.yenile(); };
  const L = $a("arIzL"); L.querySelectorAll("[data-ig]").forEach(b => b.onclick = () => { const k = +b.dataset.ig, o = IZ.L[k]; IZ.sec = k; AR.izGor = true; const la = o.P.map(p => p[0]), lo = o.P.map(p => p[1]); git((Math.min(...la) + Math.max(...la)) / 2, (Math.min(...lo) + Math.max(...lo)) / 2, 17); izPan(); });
  L.querySelectorAll("[data-ix]").forEach(b => b.onclick = () => { const o = IZ.L[+b.dataset.ix]; EK.indir(o.ad.replace(/[^\wığüşöçİĞÜŞÖÇ -]/g, "_") + ".gpx", gpx(o), "application/gpx+xml"); });
  L.querySelectorAll("[data-ik]").forEach(b => b.onclick = () => { const o = IZ.L[+b.dataset.ik]; EK.indir(o.ad.replace(/[^\wığüşöçİĞÜŞÖÇ -]/g, "_") + ".kml", kml(o), "application/vnd.google-earth.kml+xml"); });
  L.querySelectorAll("[data-id]").forEach(b => b.onclick = () => { const k = +b.dataset.id; if (!confirm(IZ.L[k].ad + " silinsin mi?")) return; IZ.L.splice(k, 1); if (IZ.sec === k) IZ.sec = null; yaz("izler", IZ.L); izPan(); H.yenile(); });
  izDurum(); }); }
setInterval(() => { if (IZ.kayit) izDurum(); }, 15000);

// ======================= 📷 GPS KAMERA =======================
const FOTO = {L: oku("fotolar", []), yon: null, yonDin: false};
function yonDinle() { if (FOTO.yonDin) return; FOTO.yonDin = true; const f = e => { let a = null; if (e.webkitCompassHeading != null) a = e.webkitCompassHeading; else if (e.absolute && e.alpha != null) a = (360 - e.alpha) % 360; if (a != null) FOTO.yon = a; };
  try { if (typeof DeviceOrientationEvent !== "undefined" && DeviceOrientationEvent.requestPermission) DeviceOrientationEvent.requestPermission().catch(() => {}); } catch (e) {}
  addEventListener("deviceorientationabsolute", f, true); addEventListener("deviceorientation", f, true); }
const YON8 = a => ["K", "KD", "D", "GD", "G", "GB", "B", "KB"][Math.round(((a % 360) + 360) % 360 / 45) % 8];
function konumAl() { return new Promise(ok => { if (!navigator.geolocation) return ok(null); navigator.geolocation.getCurrentPosition(p => ok(p.coords), () => ok(null), {enableHighAccuracy: true, timeout: 15000, maximumAge: 5000}); }); }
async function fotoCek() { yonDinle(); const kp = konumAl(); const i = document.createElement("input"); i.type = "file"; i.accept = "image/*"; i.setAttribute("capture", "environment");
  i.onchange = async () => { const f = i.files && i.files[0]; if (!f) return; bildir("📷 konum yazılıyor…", 3); const c = await kp, yon = FOTO.yon, t = new Date();
    const img = await new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => no(new Error("resim açılamadı")); im.src = URL.createObjectURL(f); }).catch(e => { bildir(e.message); return null; }); if (!img) return;
    const s = Math.min(1, 2400 / Math.max(img.naturalWidth, img.naturalHeight)), W = Math.round(img.naturalWidth * s), Hh = Math.round(img.naturalHeight * s), cv = document.createElement("canvas"); cv.width = W; cv.height = Hh; const g = cv.getContext("2d"); g.drawImage(img, 0, 0, W, Hh);
    const fs = Math.max(16, Math.round(W / 42)), sat = [c ? `${c.latitude.toFixed(6)}, ${c.longitude.toFixed(6)}  ±${Math.round(c.accuracy)} m` : "konum alınamadı", [yon != null ? `Yön ${Math.round(yon)}° ${YON8(yon)}` : "", c && c.altitude != null ? `Rakım ${Math.round(c.altitude)} m` : ""].filter(Boolean).join("   "), t.toLocaleString("tr-TR")].filter(Boolean);
    const bh = fs * 1.35 * sat.length + fs; g.fillStyle = "rgba(0,0,0,.55)"; g.fillRect(0, Hh - bh, W, bh); g.fillStyle = "#fff"; g.font = `700 ${fs}px system-ui`; g.textBaseline = "top"; sat.forEach((l, k) => g.fillText(l, fs * 0.6, Hh - bh + fs * 0.5 + k * fs * 1.35));
    if (yon != null) { const r = fs * 1.6, x = W - r * 1.6, y = Hh - bh - r * 1.6; g.fillStyle = "rgba(0,0,0,.55)"; g.beginPath(); g.arc(x, y, r * 1.3, 0, 7); g.fill(); g.save(); g.translate(x, y); g.rotate(-yon * Math.PI / 180); g.fillStyle = "#ef4444"; g.beginPath(); g.moveTo(0, -r); g.lineTo(r * 0.35, 0); g.lineTo(-r * 0.35, 0); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.moveTo(0, r); g.lineTo(r * 0.35, 0); g.lineTo(-r * 0.35, 0); g.fill(); g.font = `800 ${fs * 0.8}px system-ui`; g.textAlign = "center"; g.fillText("K", 0, -r - fs * 0.9); g.restore(); }
    const ad = "foto_" + tarihAd(t) + ".jpg"; cv.toBlob(b => EK.indir(ad, b, "image/jpeg"), "image/jpeg", 0.9);
    if (c) { const k = document.createElement("canvas"), ks = 140 / Math.max(W, Hh); k.width = Math.round(W * ks); k.height = Math.round(Hh * ks); k.getContext("2d").drawImage(cv, 0, 0, k.width, k.height);
      FOTO.L.unshift({ad, lat: c.latitude, lon: c.longitude, acc: c.accuracy, yon, t: t.getTime(), k: k.toDataURL("image/jpeg", 0.6)}); if (FOTO.L.length > 60) FOTO.L.length = 60; yaz("fotolar", FOTO.L); H.yenile(); }
    URL.revokeObjectURL(img.src); fotoPan(); bildir("📷 Kaydedildi: " + ad); };
  i.click(); }
function fotoPan() { yonDinle(); panAc("📷 GPS kamera", `<div class="ekSat"><button class="m" id="arFoC">📷 Fotoğraf çek</button></div>
  <div id="arFoL" style="max-height:44vh;overflow:auto;font-size:12px">${FOTO.L.length ? FOTO.L.map((o, k) => `<div class="ekSat" style="border-bottom:1px solid #2f3822;padding:4px 0"><img src="${o.k}" style="width:56px;border-radius:6px"><span style="flex:1">${new Date(o.t).toLocaleString("tr-TR")}<br>${o.lat.toFixed(6)}, ${o.lon.toFixed(6)} ±${Math.round(o.acc)} m${o.yon != null ? " · " + Math.round(o.yon) + "° " + YON8(o.yon) : ""}</span><button data-fg="${k}">↗</button><button data-fh="${k}">🎯</button><button data-fd="${k}">🗑</button></div>`).join("") : `<div class="ekNot">Henüz fotoğraf yok.</div>`}</div>`, () => {
  $a("arFoC").onclick = fotoCek; const L = $a("arFoL");
  L.querySelectorAll("[data-fg]").forEach(b => b.onclick = () => { const o = FOTO.L[+b.dataset.fg]; git(o.lat, o.lon, 18); });
  L.querySelectorAll("[data-fh]").forEach(b => b.onclick = () => { const o = FOTO.L[+b.dataset.fh]; hedef(o.lat, o.lon, "📷 " + new Date(o.t).toLocaleTimeString("tr-TR")); });
  L.querySelectorAll("[data-fd]").forEach(b => b.onclick = () => { FOTO.L.splice(+b.dataset.fd, 1); yaz("fotolar", FOTO.L); fotoPan(); H.yenile(); }); }); }

// ======================= HARİTA ÇİZİMİ =======================
H.ciz.push((g, K) => {
  if (SU && AR.suGor && SU.L) { const {G, S} = SU, lm = Math.log(SU.mx / SU.esikH) || 1; g.save(); g.lineCap = "round"; g.strokeStyle = "rgba(56,189,248,.9)";
    for (const i of SU.L) { const j = S.yon[i], a = H.px(...hucLL(G, i % G.w, (i / G.w) | 0)), b = H.px(...hucLL(G, j % G.w, (j / G.w) | 0)); g.lineWidth = (1 + 3.5 * Math.log(S.acc[i] / SU.esikH) / lm) * K; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
    SU.P.forEach((p, k) => { const q = H.px(p.lat, p.lon); g.fillStyle = p.tur === "Kol birleşimi" ? "#0ea5e9" : "#f59e0b"; g.strokeStyle = "#fff"; g.lineWidth = 2 * K; g.beginPath(); g.arc(q[0], q[1], 8 * K, 0, 7); g.fill(); g.stroke();
      g.fillStyle = "#fff"; g.font = `800 ${10 * K}px system-ui`; g.textAlign = "left"; g.fillText("S" + (k + 1), q[0] + 10 * K, q[1] - 6 * K); }); g.restore(); }
  if (TP && AR.tpGor && TP.L) { const {G} = TP; g.save(); TP.L.forEach((b, k) => { const q = H.px(b.lat, b.lon), r = Math.max(7 * K, b.cap / 2 / UY.mpp(b.lat, H.z) * K); g.strokeStyle = b.isr > 0 ? "#f97316" : "#38bdf8"; g.lineWidth = 2.5 * K; g.beginPath(); g.arc(q[0], q[1], r, 0, 7); g.stroke();
      g.fillStyle = g.strokeStyle; g.beginPath(); g.arc(q[0], q[1], 3 * K, 0, 7); g.fill(); g.fillStyle = "#fff"; g.font = `800 ${10 * K}px system-ui`; g.textAlign = "left"; g.fillText((b.isr > 0 ? "T" : "Ç") + (k + 1) + " " + (b.isr > 0 ? "+" : "−") + b.uc.toFixed(1) + " m", q[0] + r + 3 * K, q[1] + 4 * K); }); g.restore(); }
  if (AR.izGor) { const ciz = (P, renk) => { if (P.length < 2) return; g.strokeStyle = renk; g.lineWidth = 3.5 * K; g.lineJoin = "round"; g.beginPath(); P.forEach((p, i) => { const q = H.px(p[0], p[1]); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.stroke(); const s = H.px(P[0][0], P[0][1]); g.fillStyle = "#22c55e"; g.beginPath(); g.arc(s[0], s[1], 5 * K, 0, 7); g.fill(); };
    if (IZ.sec != null && IZ.L[IZ.sec]) ciz(IZ.L[IZ.sec].P, "rgba(250,204,21,.95)"); if (IZ.kayit) ciz(IZ.P, "rgba(244,63,94,.95)"); }
  for (const o of FOTO.L) { const q = H.px(o.lat, o.lon); if (q[0] < -20 || q[1] < -20 || q[0] > H.cv.width + 20 || q[1] > H.cv.height + 20) continue; g.fillStyle = "rgba(15,23,42,.85)"; g.strokeStyle = "#fff"; g.lineWidth = 1.5 * K; g.beginPath(); g.arc(q[0], q[1], 9 * K, 0, 7); g.fill(); g.stroke();
    g.font = `${10 * K}px system-ui`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("📷", q[0], q[1] + K); g.textBaseline = "alphabetic"; }
});
(EK.artiEk = EK.artiEk || []).push({ikon: "💧", ad: "Su yolları", f: suPan}, {ikon: "⛰", ad: "Tepe / çukur", f: tpPan}, {ikon: "🥾", ad: "İz kaydı", f: izPan}, {ikon: "📷", ad: "GPS kamera", f: fotoPan});
Object.assign(EK, {arazi: {suPan, tpPan, izPan, fotoPan, suYap, tpYap, durum: () => ({SU, TP, IZ, FOTO})}});
H.yenile();
})();
