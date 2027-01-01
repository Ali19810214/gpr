/* 3D VISUALIZER hesap motoru (s366, 01.01.2027). Ekran yok, sadece sayı: dosya okuma, düzelticiler, derinlik, hedef.
   Tarama = {ad, tur: "gr4" | "gpr" | "proton" | "xyz", w, h, dx, dy, x0, y0, birim: "m" | "°", V: Float64Array(w*h), hacim?, hedefler?}
   Sıra: V[y * w + x]; x = hat, y = hat üstündeki nokta. Ölçülmeyen yer NaN kalır, doldurulmaz. */
(function (K) {
"use strict";
const med = a => { const s = Array.from(a).filter(Number.isFinite).sort((p, q) => p - q); return s.length ? s[s.length >> 1] : NaN; };
const sayi = x => { x = String(x).trim().replace(/^"|"$/g, ""); if (/^-?\d+,\d+$/.test(x)) x = x.replace(",", "."); return x === "" ? NaN : Number(x); };
function istat(V) { const L = []; let mn = Infinity, mx = -Infinity, t = 0; for (const v of V) if (Number.isFinite(v)) { L.push(v); t += v; if (v < mn) mn = v; if (v > mx) mx = v; } L.sort((a, b) => a - b); const n = L.length, zemin = n ? L[n >> 1] : 0; const gur = n ? 1.4826 * med(L.map(v => Math.abs(v - zemin))) : 0;
  return {n, mn: n ? mn : 0, mx: n ? mx : 0, ort: n ? t / n : 0, zemin, gur, q: p => n ? L[Math.max(0, Math.min(n - 1, Math.round(p * (n - 1))))] : 0}; }

// ---------- metin dosyası ----------
function tablo(metin) {
  const sat = metin.replace(/^\uFEFF/, "").split(/\r?\n/).filter(s => s.trim() && !/^\s*(#|\/\/)/.test(s)); if (sat.length < 4) throw new Error("dosyada yeterli satır yok");
  const ilk = sat.slice(0, 6).join("\n"), ay = /;/.test(ilk) ? /;/ : /\t/.test(ilk) ? /\t/ : /,/.test(ilk) && !/^\s*-?\d+,\d+(\s+-?\d+,\d+)+\s*$/m.test(ilk) ? /,/ : /\s+/;
  let bas = sat[0].trim().split(ay).map(s => s.replace(/"/g, "").trim().toLowerCase().replace(/^(x|y|z)_m$/, "$1")), g = sat.slice(1); if (bas.every(s => Number.isFinite(sayi(s)))) { g = sat; bas = bas.length >= 4 ? ["x", "y", "z", "c"] : ["x", "y", "c"]; }
  return {bas, R: g.map(s => s.trim().split(ay).map(sayi))};
}
const adim = a => { const u = [...new Set(a.map(v => +v.toFixed(4)))].sort((p, q) => p - q); if (u.length < 2) return 1; const f = u.slice(1).map((v, i) => v - u[i]).filter(v => v > 1e-4); return med(f) || 1; };
function izgaraYap(P, dx, dy) {   // P = [x, y, v]; aynı hücreye düşenlerin ortalaması
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; for (const [x, y] of P) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  const w = Math.round((x1 - x0) / dx) + 1, h = Math.round((y1 - y0) / dy) + 1; if (w < 2 || h < 2) throw new Error("ızgara çıkmadı (tek sıra ölçüm)"); if (w * h > 4e6) throw new Error("ızgara çok büyük");
  const T = new Float64Array(w * h), N = new Uint32Array(w * h); for (const [x, y, v] of P) { const i = Math.round((y - y0) / dy) * w + Math.round((x - x0) / dx); T[i] += v; N[i]++; }
  return {w, h, x0, y0, V: T.map((t, i) => N[i] ? t / N[i] : NaN)};
}
function metinOku(metin, ad, ay) {   // ay: {dx, dy} metre (GR-4 sıra numaralı dosyada hat / nokta aralığı)
  if (/^\s*DSAA/.test(metin)) return grdOku(metin, ad);
  const {bas, R} = tablo(metin); { const a = bas.indexOf("yon"), b = bas.indexOf("egim"), c = bas.indexOf("deger"); if (a >= 0 && b >= 0 && c >= 0) return yonIzgara(R.filter(q => [a, b, c].every(k => Number.isFinite(q[k]))).map(q => ({yon: q[a], el: q[b], v: q[c]})), ad); }
  const ix = bas.indexOf("x"), iy = bas.indexOf("y"), iz = bas.indexOf("z"); if (ix < 0 || iy < 0) throw new Error("dosyada x ve y sütunu yok");
  let ic = bas.findIndex(b => /^(c|data|deger|değer|value|v|sinyal)$/.test(b)); if (ic < 0) ic = bas.findIndex((b, k) => k !== ix && k !== iy && (k !== iz || bas.length === 3)); if (ic < 0) ic = iz;
  const Q = R.filter(r => [ix, iy, ic].every(k => Number.isFinite(r[k]))); if (Q.length < 4) throw new Error("dosyada sayı yok");
  const ac = v => Number.isFinite(v) ? v : 0;
  if (iz >= 0 && iz !== ic) {   // küre mi? bütün noktalar merkezden aynı uzaklıkta
    const r = Q.map(p => Math.hypot(p[ix], p[iy], ac(p[iz]))), m = med(r), ayni = r.filter(v => Math.abs(v - m) < .01 * m).length; if (m > 0 && ayni > .97 * r.length && Q.some(p => p[iz] < 0 || p[iy] < 0)) return kureOku(Q, [ix, iy, iz, ic], ad); }
  const tam = Q.every(p => Number.isInteger(p[ix]) && Number.isInteger(p[iy])), ex = Q.map(p => p[ix]), ey = Q.map(p => p[iy]), sx = adim(ex), sy = adim(ey);
  const sira = tam && sx === 1 && sy === 1, G = izgaraYap(Q.map(p => [p[ix], p[iy], p[ic]]), sx, sy);
  return Object.assign(G, {ad, tur: sira ? "gr4" : "xyz", sira, dx: sira ? ay && ay.dx || .3 : sx, dy: sira ? ay && ay.dy || .3 : sy, x0: sira ? 0 : G.x0, y0: sira ? 0 : G.y0, birim: "m"});
}
function kureOku(Q, [ix, iy, iz, id], ad) {   // KÜRE+ xyzAc ile aynı eksen kuralı; yön × eğim ızgarası (derece)
  const say = new Map(); for (const p of Q) say.set(p[id], (say.get(p[id]) || 0) + 1); let dol, dn = 0; for (const [v, n] of say) if (n > dn) { dn = n; dol = v; }
  const dolgu = dn > Q.length * .1 && dn > 20, L = dolgu ? Q.filter(p => p[id] !== dol) : Q, D = Q.filter(p => p[id] === dol); if (L.length < 9) throw new Error("kürede ölçüm yok");
  let dik = dolgu || Q.length === 16386 ? iz : iy; const ters = k => (D.every(p => p[k] >= -1e-6) && L.every(p => p[k] <= 1e-6)) || (D.every(p => p[k] <= 1e-6) && L.every(p => p[k] >= -1e-6)); if (dolgu && !ters(iz)) for (const k of [iy, ix]) if (ters(k)) { dik = k; break; }
  const yer = [ix, iy, iz].filter(k => k !== dik);
  return yonIzgara(L.map(p => { const r = Math.hypot(p[ix], p[iy], p[iz]) || 1; return {el: Math.asin(Math.max(-1, Math.min(1, p[dik] / r))) * 180 / Math.PI, yon: dik === iy ? (Math.atan2(p[iz], -p[ix]) * 180 / Math.PI + 360) % 360 : (Math.atan2(p[yer[1]], -p[yer[0]]) * 180 / Math.PI + (dik === iz ? 540 : 360)) % 360, v: p[id]}; }), ad);
}
function yonIzgara(L, ad) {   // L = [{yon, el, v}] derece → taramanın ortasına göre −/+ yön
  let s = 0, c = 0; for (const p of L) { s += Math.sin(p.yon * Math.PI / 180); c += Math.cos(p.yon * Math.PI / 180); } const orta = Math.round((Math.atan2(s, c) * 180 / Math.PI + 360) % 360), P = L.map(p => [((p.yon - orta + 540) % 360) - 180, p.el, p.v]);
  const b = (k) => { const a = P.map(p => p[k]); return Math.max(...[a.reduce((m, v) => Math.max(m, v), -999) - a.reduce((m, v) => Math.min(m, v), 999), 1]); };
  let d = 1; while (d < 6) { const n = new Set(P.map(p => Math.round(p[0] / d) + "_" + Math.round(p[1] / d))).size; if (n >= .55 * (b(0) / d + 1) * (b(1) / d + 1)) break; d++; }
  const G = izgaraYap(P, d, d), {w, h} = G; G.olculen = G.V.reduce((n, v) => n + (v === v), 0); for (let t = 0; t < 2; t++) { const E = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (G.V[y * w + x] === G.V[y * w + x]) continue; const k = komsu(G, x, y); if (k.length >= 4) E.push([y * w + x, k.reduce((a, b) => a + b, 0) / k.length]); } E.forEach(([i, v]) => { G.V[i] = v; }); }   // ölçülen noktaların arasında kalan tek tük boş göz; ölçülmeyen bölge boş kalır
  return Object.assign(G, {ad, tur: "proton", dx: d, dy: d, birim: "°", ortaYon: orta});
}
function grdOku(m, ad) { const t = m.trim().split(/\s+/); let i = 1; const w = +t[i++], h = +t[i++], x0 = +t[i++], x1 = +t[i++], y0 = +t[i++], y1 = +t[i++]; i += 2; const V = new Float64Array(w * h); for (let k = 0; k < w * h; k++) { const v = +t[i + k]; V[k] = Math.abs(v) > 1e37 || !Number.isFinite(v) ? NaN : v; } return {ad, tur: "xyz", w, h, x0, y0, dx: (x1 - x0) / (w - 1), dy: (y1 - y0) / (h - 1), birim: "m", V}; }
function grdIkili(buf, ad) { const d = new DataView(buf), t = d.getUint32(0, true); let w, h, x0, x1, y0, y1, V;
  if (t === 0x42425344) { w = d.getInt16(4, true); h = d.getInt16(6, true); [x0, x1, y0, y1] = [8, 16, 24, 32].map(o => d.getFloat64(o, true)); V = new Float64Array(w * h); for (let k = 0; k < w * h; k++) { const v = d.getFloat32(56 + 4 * k, true); V[k] = Math.abs(v) > 1e37 ? NaN : v; } return {ad, tur: "xyz", w, h, x0, y0, dx: (x1 - x0) / (w - 1), dy: (y1 - y0) / (h - 1), birim: "m", V}; }
  if (t === 0x42525344) { let o = 8 + d.getInt32(4, true), G = null; while (o + 8 <= buf.byteLength) { const k = d.getUint32(o, true), n = d.getInt32(o + 4, true), b = o + 8; if (k === 0x44495247) { h = d.getInt32(b, true); w = d.getInt32(b + 4, true); G = {x0: d.getFloat64(b + 8, true), y0: d.getFloat64(b + 16, true), dx: d.getFloat64(b + 24, true), dy: d.getFloat64(b + 32, true), bos: d.getFloat64(b + 64, true)}; } else if (k === 0x41544144 && G) { V = new Float64Array(w * h); for (let q = 0; q < w * h; q++) { const v = d.getFloat64(b + 8 * q, true); V[q] = v >= G.bos ? NaN : v; } return {ad, tur: "xyz", w, h, x0: G.x0, y0: G.y0, dx: G.dx, dy: G.dy, birim: "m", V}; } o = b + n; } }
  return null; }

// ---------- GPR: hatlar → hacim ----------
const C0 = .299792458;   // m/ns
function zarf(x) {   // Hilbert zarfı (doğrudan evrişim, 31 katsayı)
  const n = x.length, o = new Float32Array(n); for (let i = 0; i < n; i++) { let q = 0; for (let k = 1; k <= 31; k += 2) { const w = (.54 + .46 * Math.cos(Math.PI * k / 32)) * 2 / (Math.PI * k); q += w * ((i - k >= 0 ? x[i - k] : 0) - (i + k < n ? x[i + k] : 0)); } o[i] = Math.hypot(x[i], q); } return o; }
function hatIsle(t, dt) {   // dewow → sıfır zamanı → arka plan
  const ns = t[0].length, nt = t.length, W = Math.max(3, Math.round(6 / dt)), D = t.map(a => { const o = new Float32Array(ns); let s = 0, n = 0; for (let i = -W; i < ns; i++) { if (i + W < ns) { s += a[i + W]; n++; } if (i - W - 1 >= 0) { s -= a[i - W - 1]; n--; } if (i >= 0) o[i] = a[i] - s / n; } return o; });
  const g = new Float64Array(ns); for (const a of D) for (let i = 0; i < ns; i++) g[i] += Math.abs(a[i]) / nt; let mx = 0; for (let i = 0; i < ns * .4; i++) mx = Math.max(mx, g[i]); let s0 = 0; while (s0 < ns * .4 && g[s0] < .5 * mx) s0++;
  const ap = new Float64Array(ns); for (const a of D) for (let i = 0; i < ns; i++) ap[i] += a[i] / nt; return {s0, Z: D.map(a => nt > 4 ? a.map((v, i) => v - ap[i]) : a)}; }
function hatlarHacim(H, ay) {   // H = [{traces, dt, L}]; ay = {aralik, boy, hiz, zigzag, zmax}
  const v = ay.hiz || .1, I = H.map(h => Object.assign(hatIsle(h.traces, h.dt), {dt: h.dt, L: ay.boy || h.L || 5})), boy = Math.max(...I.map(h => h.L)), dx = .05, dz = .05, ny = Math.round(boy / dx) + 1, nx = H.length;
  let zm = ay.zmax || 1e9; I.forEach(h => { zm = Math.min(zm, (h.Z[0].length - h.s0 - 2) * h.dt * v / 2); }); const nz = Math.max(4, Math.floor(zm / dz) + 1), G = new Float32Array(nx * ny * nz).fill(NaN);
  // göç (Kirchhoff toplamı): hiperbol boyunca toplanır, cisim kendi yerine oturur; sonra zarf
  const ALT = 2, df = dz / ALT, nf = nz * ALT; I.forEach((h, x) => { const nt = h.Z.length, ter = ay.zigzag && x % 2 === 1, izm = h.L / Math.max(1, nt - 1), ad = Math.max(1, Math.round(dx / izm));
    for (let y = 0; y < ny; y++) { const m = y * dx; if (m > h.L + 1e-6) continue; const p = (ter ? 1 - m / h.L : m / h.L) * (nt - 1), j0 = Math.round(p), K1 = new Float32Array(nf);
      for (let z = 0; z < nf; z++) { const d = z * df, ac = Math.min(1.2, .15 + .7 * d), kol = Math.floor(ac / izm); let t = 0, n = 0; for (let q = -kol; q <= kol; q += ad) { const j = j0 + q; if (j < 0 || j >= nt) continue; const u = (j - p) * izm, R = Math.sqrt(d * d + u * u), s = h.s0 + 2 * R / v / h.dt, i = Math.floor(s), A = h.Z[j]; if (i + 1 >= A.length) continue; const c = R ? d / R : 1, f = s - i; t += c * (A[i] * (1 - f) + A[i + 1] * f); n += c * c; } K1[z] = n ? t / Math.sqrt(n) : 0; }
      const E = zarf(K1); for (let z = 0; z < nz; z++) { let b = 0; for (let q = 0; q < ALT; q++) b = Math.max(b, E[z * ALT + q]); G[(z * ny + y) * nx + x] = b; } } });
  // her derinlik kendi ortancasına bölünür: sinyal derinde zayıflar, oran kalır
  for (let z = 0; z < nz; z++) { const d = G.subarray(z * nx * ny, (z + 1) * nx * ny), m = med(d); if (m > 0) for (let i = 0; i < d.length; i++) d[i] /= m; }
  return {nx, ny, nz, dx: ay.aralik || .4, dy: dx, dz, z0: 0, G, hiz: v};
}
function hacimHarita(H, a, b) {   // derinlik aralığında en güçlü değer + onun derinliği
  const n = H.nx * H.ny, V = new Float64Array(n).fill(NaN), Z = new Float64Array(n).fill(NaN); for (let z = 0; z < H.nz; z++) { const d = H.z0 + z * H.dz; if (d < a - 1e-6 || d > b + 1e-6) continue; for (let i = 0; i < n; i++) { const v = H.G[z * n + i]; if (v === v && !(v <= V[i])) { V[i] = v; Z[i] = d; } } } return {V, Z}; }

// ---------- düzelticiler (ham veri değişmez) ----------
function yumusat(G) { const {w, h} = G, o = new Float64Array(w * h), A = G.V; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (A[i] !== A[i]) { o[i] = NaN; continue; } let s = 0, t = 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const q = x + a, p = y + b; if (q < 0 || p < 0 || q >= w || p >= h) continue; const v = A[p * w + q]; if (v !== v) continue; const k = (2 - Math.abs(a)) * (2 - Math.abs(b)); s += k * v; t += k; } o[i] = s / t; } return Object.assign({}, G, {V: o}); }
function bol(G, k) {   // ara nokta: ölçülen noktalar aynen kalır, arası kübik (Catmull-Rom), kenar / boşlukta doğrusal
  const {w, h, V} = G, W = (w - 1) * k + 1, Hh = (h - 1) * k + 1, O = (x, y) => V[Math.max(0, Math.min(h - 1, y)) * w + Math.max(0, Math.min(w - 1, x))], cr = (a, b, c, d, t) => a !== a || d !== d ? b + (c - b) * t : b + .5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
  const M = new Float64Array(W * h).fill(NaN); for (let y = 0; y < h; y++) for (let X = 0; X < W; X++) { const x = Math.floor(X / k), t = X / k - x; M[y * W + X] = t ? cr(O(x - 1, y), O(x, y), O(x + 1, y), O(x + 2, y), t) : O(x, y); }
  const N = (x, y) => M[Math.max(0, Math.min(h - 1, y)) * W + x], R = new Float64Array(W * Hh).fill(NaN); for (let Y = 0; Y < Hh; Y++) for (let x = 0; x < W; x++) { const y = Math.floor(Y / k), t = Y / k - y; R[Y * W + x] = t ? cr(N(x, y - 1), N(x, y), N(x, y + 1), N(x, y + 2), t) : N(x, y); }
  return Object.assign({}, G, {w: W, h: Hh, dx: G.dx / k, dy: G.dy / k, V: R}); }
function komsu(G, x, y) { const o = []; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const q = x + a, p = y + b; if ((a || b) && q >= 0 && p >= 0 && q < G.w && p < G.h && G.V[p * G.w + q] === G.V[p * G.w + q]) o.push(G.V[p * G.w + q]); } return o; }
function sinyal(G, m) { const V = Float64Array.from(G.V); let n = 0;
  if (m.imlec) { const x = Math.round((m.X - G.x0) / G.dx), y = Math.round((m.Y - G.y0) / G.dy); if (x >= 0 && y >= 0 && x < G.w && y < G.h) { const k = komsu(G, x, y); if (k.length) { V[y * G.w + x] = med(k); n = 1; } } }
  else { const z = istat(G.V).zemin; for (let y = 0; y < G.h; y++) for (let x = 0; x < G.w; x++) { const i = y * G.w + x, v = G.V[i]; if (v !== v || Math.abs(v - z) < m.e1) continue; const k = komsu(G, x, y); if (k.length < 3) continue; const o = k.reduce((a, b) => a + b, 0) / k.length; if (Math.abs(v - o) >= m.e2 && !k.some(q => Math.sign(q - z) === Math.sign(v - z) && Math.abs(q - z) > .2 * Math.abs(v - z))) { V[i] = med(k); n++; } } }
  return Object.assign({}, G, {V, duzelen: n}); }
function zigzag(G, m) { const V = Float64Array.from(G.V), {w, h} = G, f = m.ilk ? 0 : 1; if (m.eksen === "x") { for (let y = f; y < h; y += 2) for (let x = 0; x < w; x++) V[y * w + x] = G.V[y * w + w - 1 - x]; } else for (let x = f; x < w; x += 2) for (let y = 0; y < h; y++) V[y * w + x] = G.V[(h - 1 - y) * w + x]; return Object.assign({}, G, {V}); }
function uygula(G, L) { for (const m of L) { if (m.kapali) continue; if (m.t === "int") { for (let i = 0; i < m.n; i++) G = yumusat(G); } else if (m.t === "bol") { if (G.w * G.h * m.k * m.k <= 1.5e6) G = bol(G, m.k); } else if (m.t === "sin") { G = sinyal(G, m); m.son = G.duzelen; } else if (m.t === "zig") G = zigzag(G, m); } return G; }

// ---------- derinlik ----------
// G-Portal'ın kendi toprak listesi ve formülü (gr4.html gpDerin ile aynı); eps = GPR için bağıl geçirgenlik
const TOPRAK = [["Nötr", 25, 9, "#8b6f4e"], ["Beton", 2, 7, "#9aa0a6"], ["Silt / balçık", 5, 15, "#7a6248"], ["Kumlu", 3, 5, "#cdb380"], ["Killi", 4, 16, "#9c5b3c"], ["Az mineralli", 4, 9, "#a08060"], ["Çok mineralli", 1, 12, "#6e3b2f"], ["Taşlı", 5, 7, "#7f7f78"], ["Tatlı su", 10, 81, "#3b7ea1"], ["Tuzlu su", 15, 81, "#2f6b76"], ["Kar", 8, 1.6, "#e6eef5"], ["Donmuş toprak", 6.5, 5, "#a9b8c2"], ["Kömür", 2.5, 4.5, "#2e2e33"], ["Granit", 6, 5.5, "#a7918c"], ["Tuz", 7.5, 6, "#e5dcd3"], ["Kuru kum", 3, 4, "#dcc48e"], ["Islak kum", 3, 25, "#a98f5f"], ["Hava / boşluk", 25, 1, "#b9d3ee"]].map(([ad, kat, eps, renk]) => ({ad, kat, eps, renk}));
const hizEps = e => C0 / Math.sqrt(Math.max(1, e));
const topp = q => 3.03 + 9.3 * q + 146 * q * q - 76.7 * q * q * q;   // nem (hacim oranı) → geçirgenlik, Topp 1980
function gpDerin(V, v, kat) { let mx = -1e99, mn = 1e99, t = 0, n = 0; for (const a of V) if (a === a) { const q = Math.floor(a); mx = Math.max(mx, q); mn = Math.min(mn, q); t += q; n++; } return v === v && mx > mn ? Math.abs(Math.floor(v) - Math.floor(t / n)) / (mx - mn) * kat : NaN; }
function tepeBul(G, x, y, z) { let i = y * G.w + x; for (let k = 0; k < 3; k++) { let en = i; const X = i % G.w, Y = i / G.w | 0, s = Math.sign(G.V[i] - z) || 1; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const q = X + a, p = Y + b; if (q < 0 || p < 0 || q >= G.w || p >= G.h) continue; const j = p * G.w + q; if (s * (G.V[j] - z) > s * (G.V[en] - z)) en = j; } if (en === i) break; i = en; } return [i % G.w, i / G.w | 0]; }
function yariGen(G, x, y, z) {   // tepenin iki yanında yarı değere inilen genişlik (x ve y'nin küçüğü)
  const v = G.V[y * G.w + x], s = Math.sign(v - z), yr = z + (v - z) / 2, kol = (a, b) => { let p = v; for (let k = 1; ; k++) { const q = x + a * k, r = y + b * k; if (q < 0 || r < 0 || q >= G.w || r >= G.h) return null; const u = G.V[r * G.w + q]; if (u !== u) return null; if (s * (u - yr) <= 0) return (k - 1 + (p - yr) / (p - u)) * (a ? G.dx : G.dy); p = u; } };
  const en = (a, b) => { const p = kol(a, b), q = kol(-a, -b); return p === null && q === null ? null : p === null ? 2 * q : q === null ? 2 * p : p + q; }, A = [en(1, 0), en(0, 1)].filter(t => t !== null); return A.length ? {g: Math.min(...A), bx: en(1, 0), by: en(0, 1)} : null; }
function dipolDerin(G, x, y) { if (!K.DIPOL || G.w * G.h > 40000) return null; const S = []; for (let j = 0; j < G.h; j++) S.push(Array.from(G.V.subarray(j * G.w, (j + 1) * G.w))); const d = K.DIPOL(S, G.dx, G.dy, x, y); return d && d.iyi ? d : null; }
function derinlik(H, x, y, o) {   // H = ham ızgara (ölçülen), x y = hücre; o = {yontem, toprak, yuk}
  const st = o.st || istat(H.V), v = H.V[y * H.w + x]; if (v !== v) return null;
  if (H.tur === "gpr") { const z = H.Zd && H.Zd[y * H.w + x]; return z === z && z !== undefined ? {m: z, nasil: "sinyal süresi"} : null; }
  if (H.tur === "proton") return null;
  if (o.yontem === "gp") { const m = gpDerin(H.V, v, o.toprak.kat); return m === m ? {m, nasil: "G-Portal formülü"} : null; }
  if (Math.abs(v - st.zemin) < Math.max(3 * st.gur, 1e-9)) return null;   // zeminden ayrılmıyor: derinlik yok
  const [a, b] = tepeBul(H, x, y, st.zemin); if (Math.hypot(a - x, b - y) > 3) return null; const d = dipolDerin(H, a, b), y0 = o.yuk || 0; if (d) return {m: Math.max(0, d.z - y0), a: Math.max(0, d.z0 - y0), b: Math.max(0, d.z1 - y0), nasil: "demir modeli"};
  const g = yariGen(H, a, b, st.zemin); if (!g) return null; const m = g.g / 1.53 /* gr4.html ile aynı sayı; üst sınır dipol genişliğinden (≈ 1 × derinlik) */, sin = Math.min(H.dx, H.dy) * 1.5 / 1.53; return m <= sin ? {m: Math.max(0, m - y0), enCok: true, nasil: "iz genişliği"} : {m: Math.max(0, m - y0), a: Math.max(0, m * .7 - y0), b: g.g * 1.2 - y0, nasil: "iz genişliği"};
}

// geniş eğim / kayma: aykırı noktalar dışarıda bırakılarak uydurulan düzlem (s367: Supa yönü, köşedeki eğim hedef sanılıyordu)
function duzlem(H) { const {w, h, V} = H; let ag = Array.from(V, v => v === v), c = null; for (let t = 0; t < 4; t++) { const M = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]; for (let i = 0; i < V.length; i++) if (ag[i]) { const u = [i % w / w, (i / w | 0) / h, 1]; for (let a = 0; a < 3; a++) { for (let b = 0; b < 3; b++) M[a][b] += u[a] * u[b]; M[a][3] += u[a] * V[i]; } } for (let a = 0; a < 3; a++) { if (Math.abs(M[a][a]) < 1e-9) return null; for (let b = 0; b < 3; b++) if (b !== a) { const k = M[b][a] / M[a][a]; for (let q = a; q < 4; q++) M[b][q] -= k * M[a][q]; } } c = M.map((m, a) => m[3] / m[a]); const R = Array.from(V, (v, i) => v - (c[0] * (i % w) / w + c[1] * (i / w | 0) / h + c[2])), g = 1.4826 * med(R.map(Math.abs)); ag = R.map(q => q === q && Math.abs(q) <= Math.max(2.5 * g, 1e-9)); if (ag.filter(Boolean).length < .5 * V.length) break; } return Float64Array.from(V, (v, i) => v - (c[0] * (i % w) / w + c[1] * (i / w | 0) / h + c[2])); }
function zayiflar(H) {   // tek hücrelik iz: 8 komşusunun ortancasından ayrılan nokta
  const {w, h} = H, F = new Float64Array(w * h).fill(NaN); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = H.V[y * w + x], k = komsu(H, x, y); if (v === v && k.length >= 5) F[y * w + x] = v - med(k); } const g = 1.4826 * med(F.map(Math.abs)), e = Math.max(3, 2.5 * g), L = []; F.forEach((f, i) => { if (Math.abs(f) >= e) L.push({x: i % w, y: i / w | 0, f, kat: Math.abs(f) / (g || 1)}); }); return L.sort((a, b) => b.kat - a.kat); }

// ---------- hedefler: zeminden gerçekten ayrılan tepe / çukur ----------
function hedefler(H, o) { const st = istat(H.V), L = [], {w, h, V} = H, gpr = H.tur === "gpr", manyetik = !gpr && H.tur !== "proton", dz = manyetik && w > 3 && h > 3 ? duzlem(H) : null, sd = dz && istat(dz), zy = manyetik && w > 3 && h > 3 ? zayiflar(H) : [], lg = gpr ? V.map(v => Math.log(Math.max(1e-6, v))) : V, s2 = gpr ? istat(lg) : st, sig = Math.max(s2.gur, gpr ? .05 : 1e-9), esik = gpr ? Math.max(Math.log(5) - s2.zemin, Math.log(2)) /* gürültünün 5 katı ve haritanın ortasının 2 katı */ : Math.max(H.tur === "gr4" ? 5 : 0, 3.5 * sig); if (st.n < 9) return [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, e = lg[i] - s2.zemin; if (e !== e || Math.abs(e) < esik || (gpr && e < 0)) continue; const s = Math.sign(e); let ust = true; for (let b = -1; b <= 1 && ust; b++) for (let a = -1; a <= 1; a++) { if (!a && !b) continue; const q = x + a, p = y + b; if (q < 0 || p < 0 || q >= w || p >= h) continue; const u = s * (lg[p * w + q] - s2.zemin); if (u > s * e || (u === s * e && (b < 0 || (!b && a < 0)))) { ust = false; break; } } if (!ust) continue;
    if (dz && Math.abs(e) < 5 * sig && Math.abs(dz[i] - sd.zemin) < 3.5 * sd.gur && !zy.some(z => z.x === x && z.y === y)) continue;   // yalnız geniş eğimin ucu: hedef değil
    let n = 0; const gor = new Set([i]), Q = [i]; while (Q.length && n < 5000) { const j = Q.pop(); n++; const X = j % w, Y = j / w | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const q = X + a, p = Y + b, k = p * w + q; if (q < 0 || p < 0 || q >= w || p >= h || gor.has(k) || s * (lg[k] - s2.zemin) < .5 * s * e) continue; gor.add(k); Q.push(k); } }
    if (gpr && H.Zd) { let en = i; for (const j of gor) if (V[j] >= .7 * V[i] && (H.Zd[j] < H.Zd[en] - 1e-9 || (Math.abs(H.Zd[j] - H.Zd[en]) < 1e-9 && V[j] > V[en]))) en = j; if (en !== i && Math.abs(en % w - x) * H.dx < 1.5) { L.push({x: en % w, y: en / w | 0, v: V[en], fark: V[en] - st.zemin, kat: Math.abs(e) / sig, hucre: n, uye: gor}); continue; } }   // aynı cisim yan hatlarda daha uzaktan (derin) görünür: en sığ güçlü nokta cismin üstüdür
    L.push({x, y, v: V[i], fark: V[i] - st.zemin, kat: Math.abs(e) / sig, hucre: n, uye: gor}); }
  L.sort((a, b) => b.kat - a.kat); const S = []; for (const t of L) { if (gpr && (t.v < 5 || S.some(s => t.v < .25 * s.v && Math.hypot((s.x - t.x) * H.dx, (s.y - t.y) * H.dy) < 1.5))) continue; /* güçlü cismin yan izi ayrı cisim değildir */ if (S.some(s => s.uye.has(t.y * w + t.x) || (gpr && Math.hypot((s.x - t.x) * H.dx, (s.y - t.y) * H.dy) < .5))) continue; S.push(t); if (S.length >= 12) break; }
  if (!S.length) for (const z of zy)   /* belirgin hedef yokken (gr4.html ile aynı kural) */ { if (S.length >= 12 || S.filter(s => s.zayif).length >= 5) break; if (S.some(s => Math.hypot(s.x - z.x, s.y - z.y) < 2.1)) continue; S.push({x: z.x, y: z.y, v: V[z.y * w + z.x], fark: z.f, hucre: 1, zayif: true}); }
  return S.map((t, i) => { const d = derinlik(H, t.x, t.y, Object.assign({st}, o)), g = yariGen(H, t.x, t.y, st.zemin); return {no: i + 1, X: H.x0 + t.x * H.dx, Y: H.y0 + t.y * H.dy, x: t.x, y: t.y, v: t.v, fark: t.fark, hucre: t.hucre, zayif: t.zayif, derin: d, bx: g && g.bx, by: g && g.by}; }); }

// s387 mineral testi (OKM V3DS "Interpolation"): gerçek cisim tekrar tekrar yumuşatılınca yerini, boyunu ve biçimini korur; kaybolan, bölünen ya da çok kayan iz çoğu zaman mineraldir (OKM'nin kuralı, kesin değil)
function mineralTest(H, o, kez = 3) { const T0 = hedefler(H, o); if (!T0.length) return {kez, L: []}; const A = [T0]; let G = H; for (let k = 0; k < kez; k++) { G = Object.assign({}, yumusat(G), {tur: H.tur, Zd: H.Zd}); A.push(hedefler(G, o)); }
  const L = T0.map(t => { const yol = [], s = Math.sign(t.fark) || 1; let kay = 0, bol_ = false, yok = false; for (let k = 1; k <= kez; k++) { const Y = A[k].filter(q => (Math.sign(q.fark) || 1) === s).map(q => ({q, d: Math.hypot(q.x - t.x, q.y - t.y)})).sort((a, b) => a.d - b.d), en = Y[0]; if (!en || en.d > 2.5) { yok = true; yol.push(null); continue; } if (Y.filter(q => q.d <= 2.5).length >= 2) bol_ = true; kay = Math.max(kay, Math.hypot((en.q.x - t.x) * H.dx, (en.q.y - t.y) * H.dy)); yol.push(en.q); }
    const son = yol[kez - 1], oran = son && t.fark ? son.fark / t.fark : 0, hc = son && t.hucre ? son.hucre / t.hucre : 0, durum = yok ? "kayboldu" : bol_ ? "bölündü" : kay > 1.5 * Math.max(H.dx, H.dy) ? "kaydı" : "yerinde"; return {no: t.no, X: t.X, Y: t.Y, zayif: t.zayif, durum, kay, oran, hc}; });
  return {kez, L}; }
const M = {med, istat, mineralTest, duzlem, zayiflar, metinOku, grdIkili, yonIzgara, hatlarHacim, hacimHarita, uygula, yumusat, bol, sinyal, zigzag, TOPRAK, hizEps, topp, gpDerin, derinlik, hedefler, yariGen, C0};
K.VIZH = M; if (typeof module !== "undefined") module.exports = M;
})(typeof window !== "undefined" ? window : globalThis);
