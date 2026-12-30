/* FOTO RENK MOTORU (s322): fotoğraf süzgeçleri. Sayfada da, arka işçide (Worker) de çalışır.
   Kendi kodumuz. Yalnız fotoğraftaki gerçek pikselleri işler; hiçbir şey eklemez.
   FMOTOR.uygula(src RGBA, W, H, zincir, ek) → {d, say, secili}   zincir = [{id, p: {…}}] */
(function (K) {
"use strict";
const kis = (v, a, b) => v < a ? a : v > b ? b : v, LR = .2126, LG = .7152, LB = .0722;
const hx = s => { s = String(s || "#000000"); return [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16) || 0); };
const M = "Miktar", P = (k, ad, mn, mx, d, tip) => ({k, ad, mn, mx, d, tip}), renk = (k, ad, d) => ({k, ad, d, tip: "renk"}), sec = (k, ad, L, d) => ({k, ad, L, d: d || 0, tip: "sec"});
// g: grup. dok: haritadan renk / yer seçilir
const S = [
  {id: "yok", ad: "Orijinal", g: "ayar", p: []},
  {id: "egri", ad: "Eğri", g: "ayar", p: [], ozel: "egri"},
  {id: "duzey", ad: "Düzeyler", g: "ayar", p: [sec("ka", "Kanal", ["RGB", "R", "G", "B"]), P("a", "Giriş karanlık", 0, 254, 0), P("g", "Gama", 10, 400, 100), P("b", "Giriş aydınlık", 1, 255, 255), P("c", "Çıkış karanlık", 0, 255, 0), P("d", "Çıkış aydınlık", 0, 255, 255)]},
  {id: "parlak", ad: "Parlaklık", g: "ayar", p: [P("m", M, -100, 100, 30)]},
  {id: "gama", ad: "Gama", g: "ayar", p: [P("m", M, 50, 300, 150)]},
  {id: "otoK", ad: "Otomatik kontrast", g: "ayar", p: [P("a", "Düşük", 0, 60, 20), P("b", "Yüksek", 0, 60, 20)]},
  {id: "otoT", ad: "Otomatik ton", g: "ayar", p: [P("a", "Düşük", 0, 60, 20), P("b", "Yüksek", 0, 60, 20)]},
  {id: "yerel", ad: "Yerel kontrast", g: "ayar", p: [P("m", M, 5, 100, 45), P("k", "Kutu", 2, 16, 8)]},
  {id: "duzelt", ad: "Renk düzeltme", g: "ayar", p: [P("po", "Pozlama", -127, 127, 0), P("pa", "Parlaklık", -127, 127, 0), P("ko", "Kontrast", -127, 127, 30), P("do", "Doygunluk", 0, 200, 130), P("si", "Sıcaklık", -100, 100, 0), P("ti", "Yeşil tonu", -100, 100, 0), P("hu", "Renk tonu", -180, 180, 0)]},
  {id: "sicak", ad: "Sıcaklık", g: "ayar", p: [P("si", "Sıcaklık", -100, 100, 50), P("ti", "Yeşil tonu", -100, 100, 0)]},
  {id: "beyaz", ad: "Beyaz dengesi", g: "ayar", dok: "Beyaz ya da gri olması gereken yere dokun", p: [{k: "r", ad: "Dokunulan renk", d: "", tip: "renk"}]},
  {id: "isik", ad: "Gölge / ışık aç", g: "ayar", p: [P("a", "Karanlık yer", 0, 150, 100), P("b", "Parlak yer", 0, 150, 40)]},
  {id: "ayir", ad: "Renk ayır", g: "renk", p: [P("m", M, 5, 100, 45), P("d", "Doygunluk", 50, 300, 150)]},
  {id: "canli", ad: "Canlılık", g: "renk", p: [P("m", "Canlılık", -100, 100, 60), P("d", "Doygunluk", 0, 200, 120)]},
  {id: "denge", ad: "Renk dengesi", g: "renk", p: [P("r", "Kırmızı", -100, 100, 30), P("g", "Yeşil", -100, 100, 0), P("b", "Mavi", -100, 100, 0)]},
  {id: "kanal", ad: "Kanal karıştırıcı", g: "renk", p: [P("rr", "K ← K", -200, 200, 100), P("rg", "K ← Y", -200, 200, 0), P("rb", "K ← M", -200, 200, 0), P("gr", "Y ← K", -200, 200, 0), P("gg", "Y ← Y", -200, 200, 100), P("gb", "Y ← M", -200, 200, 0), P("br", "M ← K", -200, 200, 0), P("bg", "M ← Y", -200, 200, 0), P("bb", "M ← M", -200, 200, 100)]},
  {id: "degistir", ad: "Değiştir", g: "renk", p: [sec("t", "Kanallar", ["K ↔ M", "K ↔ Y", "Y ↔ M", "K→Y→M", "K→M→Y"])]},
  {id: "ters", ad: "Ters Çevir", g: "renk", p: []},
  {id: "gri", ad: "Gri", g: "renk", p: [P("m", M, 0, 100, 100)]},
  {id: "sb", ad: "Siyah-beyaz güçlü", g: "renk", p: [P("m", "Kontrast", 0, 300, 100)]},
  {id: "secim", ad: "Renk seç", g: "renk", dok: "Aradığın renge dokun", p: [renk("r", "Renk", "#8a7050"), P("t", "Tolerans", 0, 180, 30), P("d", "Doygunluk", -50, 50, 20)]},
  {id: "ayni", ad: "Aynı rengi bul", g: "renk", dok: "Aradığın yere dokun, aynı renkler boyanır", p: [renk("r", "Aranan", "#8a7050"), renk("y", "Boya", "#ff0000"), P("t", "Tolerans", 1, 80, 7)]},
  {id: "degis", ad: "Renk değiştir", g: "renk", dok: "Değişecek renge dokun", p: [renk("r", "Renk", "#8a7050"), P("h", "Yeni ton", 0, 360, 180), P("t", "Tolerans", 0, 180, 30)]},
  {id: "degisR", ad: "Renk değiştir (RGB)", g: "renk", dok: "Değişecek renge dokun", p: [renk("r", "Renk", "#8a7050"), renk("y", "Yeni renk", "#00c8ff"), P("t", "Tolerans", 0, 255, 50)]},
  {id: "doldur", ad: "Boya kovası", g: "renk", dok: "Doldurulacak yere dokun", p: [renk("y", "Renk", "#ff0000"), P("t", "Tolerans", 1, 100, 20)]},
  {id: "karis", ad: "Renk karıştır", g: "renk", p: [renk("r", "Renk", "#2196f3"), P("m", M, 1, 100, 50)]},
  {id: "filtre", ad: "Renk filtresi", g: "renk", p: [renk("r", "Renk", "#ffb040"), sec("t", "Yöntem", ["Çarp", "Ekran", "Üstüne", "Fark", "Ton", "Renk", "Koyu", "Açık"])]},
  {id: "sepya", ad: "Sepya", g: "renk", p: [P("m", M, 0, 100, 100)]},
  {id: "yak", ad: "Koyulaştır (yak)", g: "renk", p: [P("m", M, 0, 100, 30)]},
  {id: "ac", ad: "Açıklaştır (soldur)", g: "renk", p: [P("m", M, 0, 100, 30)]},
  {id: "vivid", ad: "Canlı ışık", g: "renk", p: [P("m", M, -100, 100, 40)]},
  {id: "capraz", ad: "Çapraz işlem", g: "renk", p: [P("m", M, 0, 100, 100)]},
  {id: "lomo", ad: "Lomo", g: "renk", p: [P("m", M, 0, 100, 50)]},
  {id: "poster", ad: "Posterize", g: "iz", p: [P("m", "Renk sayısı", 2, 32, 6)]},
  {id: "esik", ad: "Eşik", g: "iz", p: [P("m", "Eşik", 1, 254, 128), renk("a", "Koyu renk", "#000000"), renk("b", "Açık renk", "#ffffff")]},
  {id: "kenar", ad: "Kenar", g: "iz", p: [P("m", M, 100, 600, 300)]},
  {id: "kenarR", ad: "Kenar (Renk)", g: "iz", p: [P("m", M, 100, 600, 300)]},
  {id: "kabart", ad: "Kabartma", g: "iz", p: [P("m", M, 0, 100, 80), P("p", "Parlaklık", -100, 100, 0), P("a", "Işık yönü °", 0, 359, 315)]},
  {id: "eskiz", ad: "Eskiz", g: "iz", p: [P("m", M, 1, 50, 4)]},
  {id: "keskin", ad: "Keskinleştir", g: "net", p: [P("m", M, 0, 500, 200)]},
  {id: "netmas", ad: "Netlik maskesi", g: "net", p: [P("r", "Yarıçap", 1, 120, 5), P("m", M, 0, 500, 120), P("e", "Eşik", 0, 255, 0)]},
  {id: "gurultu", ad: "Gürültü azalt", g: "net", p: [P("m", M, 1, 100, 40)]},
  {id: "medyan", ad: "Medyan", g: "net", p: [P("r", "Yarıçap", 1, 3, 1)]},
  {id: "akilli", ad: "Akıllı bulanık", g: "net", p: [P("r", "Yarıçap", 1, 60, 10), P("e", "Eşik", 1, 60, 15)]},
  {id: "bulanik", ad: "Bulanık", g: "net", p: [P("r", "Yarıçap", 1, 150, 5)]},
  {id: "parilti", ad: "Parıltı", g: "net", p: [P("r", "Yarıçap", 1, 100, 20), P("m", M, 0, 100, 50)]},
  {id: "yagli", ad: "Yağlı boya", g: "net", p: [P("r", "Yarıçap", 1, 5, 3)]},
  {id: "dagit", ad: "Dağıt", g: "net", p: [P("m", M, 1, 100, 30)]},
  {id: "piksel", ad: "Mozaik", g: "net", p: [P("m", "Kare", 2, 60, 8)]}
];
const BUL = Object.fromEntries(S.map(s => [s.id, s]));
const varsay = id => Object.fromEntries((BUL[id] ? BUL[id].p : []).map(p => [p.k, p.d]));
// ---- parçalar ----
const lut3 = (d, a, b, c) => { const o = new Uint8ClampedArray(d.length); for (let i = 0; i < d.length; i += 4) { o[i] = a[d[i]]; o[i + 1] = b[d[i + 1]]; o[i + 2] = c[d[i + 2]]; o[i + 3] = d[i + 3]; } return o; };
const lut = f => { const t = new Uint8ClampedArray(256); for (let i = 0; i < 256; i++) t[i] = Math.round(f(i)); return t; };
const mat = (d, m) => { const o = new Uint8ClampedArray(d.length); for (let i = 0; i < d.length; i += 4) { const r = d[i], g = d[i + 1], b = d[i + 2]; o[i] = m[0] * r + m[1] * g + m[2] * b + m[3]; o[i + 1] = m[4] * r + m[5] * g + m[6] * b + m[7]; o[i + 2] = m[8] * r + m[9] * g + m[10] * b + m[11]; o[i + 3] = d[i + 3]; } return o; };
const cok = (a, b) => { const o = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) o.push(a[i * 4] * b[j] + a[i * 4 + 1] * b[4 + j] + a[i * 4 + 2] * b[8 + j] + (j === 3 ? a[i * 4 + 3] : 0)); return o; };
const doyM = s => { const k = 1 - s; return [LR * k + s, LG * k, LB * k, 0, LR * k, LG * k + s, LB * k, 0, LR * k, LG * k, LB * k + s, 0]; };
const tonM = a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), q = (1 - c) / 3, w = Math.sqrt(1 / 3) * s; return [c + q, q - w, q + w, 0, q + w, c + q, q - w, 0, q - w, q + w, c + q, 0]; };
const kazM = (r, g, b, e) => [r, 0, 0, e || 0, 0, g, 0, e || 0, 0, 0, b, e || 0];
const parla = d => { const n = d.length / 4, Y = new Float32Array(n); for (let i = 0; i < n; i++) Y[i] = LR * d[4 * i] + LG * d[4 * i + 1] + LB * d[4 * i + 2]; return Y; };
const kan = (d, k) => { const n = d.length / 4, v = new Float32Array(n); for (let i = 0; i < n; i++) v[i] = d[4 * i + k]; return v; };
// kutu ortalaması (kayan pencere, kenarda pencere daralır)
function kutu(v, W, H, r) { const a = new Float32Array(v.length), o = new Float32Array(v.length); r = Math.max(1, Math.round(r));
  for (let y = 0; y < H; y++) { const q = y * W; let s = 0, n = 0; for (let x = 0; x < Math.min(r, W); x++) { s += v[q + x]; n++; } for (let x = 0; x < W; x++) { if (x + r < W) { s += v[q + x + r]; n++; } if (x - r - 1 >= 0) { s -= v[q + x - r - 1]; n--; } a[q + x] = s / n; } }
  const S1 = new Float64Array(W); let n = 0; for (let y = 0; y < Math.min(r, H); y++) { n++; for (let x = 0; x < W; x++) S1[x] += a[y * W + x]; }
  for (let y = 0; y < H; y++) { if (y + r < H) { n++; for (let x = 0, q = (y + r) * W; x < W; x++) S1[x] += a[q + x]; } if (y - r - 1 >= 0) { n--; for (let x = 0, q = (y - r - 1) * W; x < W; x++) S1[x] -= a[q + x]; } for (let x = 0, q = y * W; x < W; x++) o[q + x] = S1[x] / n; } return o; }
const bul = (v, W, H, r) => { const q = Math.max(1, Math.round(r / 1.8)); return kutu(kutu(kutu(v, W, H, q), W, H, q), W, H, q); };
function bulD(d, W, H, r) { const o = new Uint8ClampedArray(d); for (let k = 0; k < 3; k++) { const b = bul(kan(d, k), W, H, r); for (let i = 0; i < b.length; i++) o[4 * i + k] = b[i]; } return o; }
// kenarı koruyan yumuşatma (guided filter)
function koru(v, W, H, r, e) { const n = v.length, k = new Float32Array(n); for (let i = 0; i < n; i++) k[i] = v[i] * v[i]; const m = kutu(v, W, H, r), c = kutu(k, W, H, r), a = new Float32Array(n), b = new Float32Array(n); for (let i = 0; i < n; i++) { const vr = Math.max(0, c[i] - m[i] * m[i]); a[i] = vr / (vr + e); b[i] = m[i] * (1 - a[i]); } const A = kutu(a, W, H, r), B = kutu(b, W, H, r); for (let i = 0; i < n; i++) k[i] = A[i] * v[i] + B[i]; return k; }
const hist = v => { const h = new Float64Array(256); for (let i = 0; i < v.length; i++) h[kis(Math.round(v[i]), 0, 255)]++; return h; };
const uclar = (h, n, a, b) => { let i = 0, j = 255, s = h[0]; while (i < 254 && s <= n * a) s += h[++i]; s = h[255]; while (j > i + 1 && s <= n * b) s += h[--j]; return [i, j]; };
const ger = (a, b) => lut(i => (i - a) * 255 / Math.max(1, b - a));
function hsl(r, g, b) { const x = Math.max(r, g, b), n = Math.min(r, g, b), c = x - n, l = (x + n) / 510; if (!c) return [0, 0, l]; const h = x === r ? ((g - b) / c + 6) % 6 : x === g ? (b - r) / c + 2 : (r - g) / c + 4; return [h * 60, c / 255 / (1 - Math.abs(2 * l - 1) || 1), l]; }
function rgb(h, s, l) { const c = (1 - Math.abs(2 * l - 1)) * s, q = ((h % 360) + 360) % 360 / 60, x = c * (1 - Math.abs(q % 2 - 1)), m = l - c / 2, [r, g, b] = q < 1 ? [c, x, 0] : q < 2 ? [x, c, 0] : q < 3 ? [0, c, x] : q < 4 ? [0, x, c] : q < 5 ? [x, 0, c] : [c, 0, x]; return [(r + m) * 255, (g + m) * 255, (b + m) * 255]; }
// CIELAB: göze göre renk uzaklığı
const LN = new Float32Array(256); for (let i = 0; i < 256; i++) { const c = i / 255; LN[i] = c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); }
const lf = t => t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
function lab(r, g, b) { r = LN[r]; g = LN[g]; b = LN[b]; const x = lf((.4124 * r + .3576 * g + .1805 * b) / .9505), y = lf(.2126 * r + .7152 * g + .0722 * b), z = lf((.0193 * r + .1192 * g + .9505 * b) / 1.089); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; }
// eğri: noktalardan geçen doğal kübik, 0–255'e kırpılır
function egriLut(N) { const p = N.map(q => q.slice()).sort((a, b) => a[0] - b[0]), n = p.length; if (n < 2) return lut(i => i); const m = new Float64Array(n), u = new Float64Array(n); for (let i = 1; i < n - 1; i++) { const s = (p[i][0] - p[i - 1][0]) / (p[i + 1][0] - p[i - 1][0] || 1e-6), q = s * m[i - 1] + 2; m[i] = (s - 1) / q; const e = (p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0] || 1e-6) - (p[i][1] - p[i - 1][1]) / (p[i][0] - p[i - 1][0] || 1e-6); u[i] = (6 * e / (p[i + 1][0] - p[i - 1][0] || 1e-6) - s * u[i - 1]) / q; } for (let k = n - 2; k >= 0; k--) m[k] = m[k] * m[k + 1] + u[k];
  return lut(i => { const x = i / 255; if (x <= p[0][0]) return p[0][1] * 255; if (x >= p[n - 1][0]) return p[n - 1][1] * 255; let k = 0; while (x > p[k + 1][0]) k++; const h = p[k + 1][0] - p[k][0] || 1e-6, a = (p[k + 1][0] - x) / h, b = 1 - a; return 255 * (a * p[k][1] + b * p[k + 1][1] + ((a * a * a - a) * m[k] + (b * b * b - b) * m[k + 1]) * h * h / 6); }); }
function sobel(v, W, H, k) { const o = new Float32Array(v.length); for (let y = 0; y < H; y++) { const u = Math.max(0, y - 1) * W, c = y * W, a = Math.min(H - 1, y + 1) * W; for (let x = 0; x < W; x++) { const l = x ? x - 1 : 0, r = x < W - 1 ? x + 1 : x, gx = v[u + r] + 2 * v[c + r] + v[a + r] - v[u + l] - 2 * v[c + l] - v[a + l], gy = v[a + l] + 2 * v[a + x] + v[a + r] - v[u + l] - 2 * v[u + x] - v[u + r]; o[c + x] = (Math.sqrt(gx * gx + gy * gy) - 16) * k; } } return o; }
function ozV(A) { const V = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]; for (let t = 0; t < 30; t++) { let p = 0, q = 1; if (Math.abs(A[0][2]) > Math.abs(A[p][q])) q = 2; if (Math.abs(A[1][2]) > Math.abs(A[p][q])) { p = 1; q = 2; } if (Math.abs(A[p][q]) < 1e-9) break; const f = .5 * Math.atan2(2 * A[p][q], A[q][q] - A[p][p]), c = Math.cos(f), s = Math.sin(f); for (let k = 0; k < 3; k++) { const a = A[k][p], b = A[k][q]; A[k][p] = c * a - s * b; A[k][q] = s * a + c * b; } for (let k = 0; k < 3; k++) { const a = A[p][k], b = A[q][k]; A[p][k] = c * a - s * b; A[q][k] = s * a + c * b; } for (let k = 0; k < 3; k++) { const a = V[k][p], b = V[k][q]; V[k][p] = c * a - s * b; V[k][q] = s * a + c * b; } } return [[A[0][0], A[1][1], A[2][2]], V]; }
const sicakM = (si, ti) => { const t = si / 100, y = ti / 100; return kazM(1 + .35 * t, (1 + .06 * t) * (1 + .3 * y), 1 - .4 * t); };
const her = (d, f) => { const o = new Uint8ClampedArray(d.length), q = [0, 0, 0]; for (let i = 0; i < d.length; i += 4) { f(d[i], d[i + 1], d[i + 2], q, i); o[i] = q[0]; o[i + 1] = q[1]; o[i + 2] = q[2]; o[i + 3] = d[i + 3]; } return o; };
const tonFark = (a, b) => { const q = Math.abs(a - b) % 360; return q > 180 ? 360 - q : q; };
// ---- süzgeçler ----
const F = {
  yok: d => d,
  egri: (d, W, H, p) => { const E = p.e || {}, T = ["w", "r", "g", "b"].map(k => E[k] && E[k].length > 1 ? egriLut(E[k]) : lut(i => i)), b = q => lut(i => q[T[0][i]]); return lut3(d, b(T[1]), b(T[2]), b(T[3])); },
  duzey: (d, W, H, p) => { const a = Math.min(p.a, p.b - 1), t = lut(i => p.c + (p.d - p.c) * Math.pow(kis((i - a) / (p.b - a), 0, 1), 100 / p.g)), e = lut(i => i), k = +p.ka; return lut3(d, k < 2 ? t : e, !k || k === 2 ? t : e, !k || k === 3 ? t : e); },
  parlak: (d, W, H, p) => { const m = p.m / 100, t = lut(i => m >= 0 ? 255 - (255 - i) * (1 - .8 * m) : i * (1 + .8 * m)); return lut3(d, t, t, t); },
  gama: (d, W, H, p) => { const t = lut(i => 255 * Math.pow(i / 255, 100 / p.m)); return lut3(d, t, t, t); },
  otoK: (d, W, H, p) => { const [a, b] = uclar(hist(parla(d)), W * H, p.a / 1000, p.b / 1000), t = ger(a, b); return lut3(d, t, t, t); },
  otoT: (d, W, H, p) => lut3(d, ...[0, 1, 2].map(k => ger(...uclar(hist(kan(d, k)), W * H, p.a / 1000, p.b / 1000)))),
  yerel: (d, W, H, p) => { const Y = parla(d), nx = Math.max(1, Math.round(p.k * Math.min(1, W / H))), ny = Math.max(1, Math.round(p.k * Math.min(1, H / W))), tw = W / nx, th = H / ny, T = [], kl = 1 + p.m / 100 * 6;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const h = new Float64Array(256), x0 = Math.floor(i * tw), x1 = Math.min(W, Math.ceil((i + 1) * tw)), y0 = Math.floor(j * th), y1 = Math.min(H, Math.ceil((j + 1) * th)), n = (x1 - x0) * (y1 - y0); for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) h[Y[y * W + x] | 0]++; const s = kl * n / 256; let f = 0; for (let q = 0; q < 256; q++) if (h[q] > s) { f += h[q] - s; h[q] = s; } const t = new Float32Array(256); let c = 0; for (let q = 0; q < 256; q++) { c += h[q] + f / 256; t[q] = 255 * c / n; } T.push(t); }
    const o = new Uint8ClampedArray(d.length); for (let y = 0; y < H; y++) { const v = kis(y / th - .5, 0, ny - 1), j = Math.min(ny - 1, Math.floor(v)), j2 = Math.min(ny - 1, j + 1), fy = v - j; for (let x = 0; x < W; x++) { const u = kis(x / tw - .5, 0, nx - 1), i = Math.min(nx - 1, Math.floor(u)), i2 = Math.min(nx - 1, i + 1), fx = u - i, q = y * W + x, a = Y[q] | 0, yn = (T[j * nx + i][a] * (1 - fx) + T[j * nx + i2][a] * fx) * (1 - fy) + (T[j2 * nx + i][a] * (1 - fx) + T[j2 * nx + i2][a] * fx) * fy, f = (yn + 4) / (Y[q] + 4); for (let k = 0; k < 3; k++) o[4 * q + k] = d[4 * q + k] * f; o[4 * q + 3] = d[4 * q + 3]; } } return o; },
  duzelt: (d, W, H, p) => { const ko = p.ko >= 0 ? 1 + p.ko / 127 * 2 : 1 + p.ko / 127, e = Math.pow(2, p.po / 64); let m = sicakM(p.si, p.ti); m = cok(kazM(e, e, e), m); m = cok(doyM(p.do / 100), m); if (p.hu) m = cok(tonM(p.hu), m); return mat(d, cok(kazM(ko, ko, ko, 128 * (1 - ko) + p.pa), m)); },
  sicak: (d, W, H, p) => mat(d, sicakM(p.si, p.ti)),
  beyaz: (d, W, H, p) => { let c = p.r ? hx(p.r) : [0, 1, 2].map(k => { const v = kan(d, k); let s = 0; for (let i = 0; i < v.length; i++) s += v[i]; return s / v.length; }); c = c.map(v => Math.max(4, v)); const g = p.r ? Math.max(...c) : (c[0] + c[1] + c[2]) / 3; return mat(d, kazM(...c.map(v => kis(g / v, .2, 5)))); },
  isik: (d, W, H, p) => { const B = bul(parla(d), W, H, Math.max(8, Math.max(W, H) / 32)), a = p.a / 100, b = p.b / 100; return her(d, (r, g, u, q, i) => { const y = B[i / 4] / 255, k = 1 + a * 1.6 * (1 - y) * (1 - y) * (1 - y) - b * .6 * y * y * y; q[0] = r * k; q[1] = g * k; q[2] = u * k; }); },
  ayir: (d, W, H, p) => { d = F.gurultu(d, W, H, {m: 60}); /* JPEG kareleri renk diye çıkmasın */ const n = W * H, m = [0, 0, 0], C = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], ad = Math.max(1, Math.floor(n / 200000)); let t = 0; for (let i = 0; i < n; i += ad) { t++; for (let k = 0; k < 3; k++) m[k] += d[4 * i + k]; } for (let k = 0; k < 3; k++) m[k] /= t; for (let i = 0; i < n; i += ad) for (let a = 0; a < 3; a++) for (let b = a; b < 3; b++) C[a][b] += (d[4 * i + a] - m[a]) * (d[4 * i + b] - m[b]); for (let a = 0; a < 3; a++) for (let b = a; b < 3; b++) C[b][a] = C[a][b] /= t;
    const [L, V] = ozV(C), hd = 18 + p.m * .55, g = L.map(l => Math.min(40, hd / Math.sqrt(Math.max(.05, l)))), R = []; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) R.push(V[a][0] * g[0] * V[b][0] + V[a][1] * g[1] * V[b][1] + V[a][2] * g[2] * V[b][2]); const A = []; for (let a = 0; a < 3; a++) A.push(R[a * 3], R[a * 3 + 1], R[a * 3 + 2], 128 - R[a * 3] * m[0] - R[a * 3 + 1] * m[1] - R[a * 3 + 2] * m[2]); return mat(d, cok(doyM(p.d / 100), A)); },
  canli: (d, W, H, p) => { const v = p.m / 100, s = p.d / 100; return her(d, (r, g, b, q) => { const x = Math.max(r, g, b), n = Math.min(r, g, b), y = LR * r + LG * g + LB * b, k = s * (1 + v * 1.6 * (1 - (x - n) / (x || 1))); q[0] = y + (r - y) * k; q[1] = y + (g - y) * k; q[2] = y + (b - y) * k; }); },
  denge: (d, W, H, p) => { const e = k => lut(i => i + p[k] * 1.27 * (.35 + .65 * Math.sin(Math.PI * i / 255))); return lut3(d, e("r"), e("g"), e("b")); },
  kanal: (d, W, H, p) => mat(d, [p.rr, p.rg, p.rb, 0, p.gr, p.gg, p.gb, 0, p.br, p.bg, p.bb, 0].map(v => v / 100)),
  degistir: (d, W, H, p) => { const [a, b, c] = [[2, 1, 0], [1, 0, 2], [0, 2, 1], [2, 0, 1], [1, 2, 0]][+p.t || 0], o = new Uint8ClampedArray(d.length); for (let i = 0; i < d.length; i += 4) { o[i] = d[i + a]; o[i + 1] = d[i + b]; o[i + 2] = d[i + c]; o[i + 3] = d[i + 3]; } return o; },
  ters: d => mat(d, kazM(-1, -1, -1, 255)),
  gri: (d, W, H, p) => mat(d, doyM(1 - p.m / 100)),
  sb: (d, W, H, p) => { const k = 1 + p.m / 100, Y = parla(d); let s = 0; for (let i = 0; i < Y.length; i++) s += Y[i]; s /= Y.length; return mat(d, [0, 1, 2].flatMap(() => [LR * k, LG * k, LB * k, 128 - s * k])); },
  secim: (d, W, H, p, E) => { const c = hsl(...hx(p.r)), s = 1 + p.d / 50; let n = 0; const o = her(d, (r, g, b, q) => { const h = hsl(r, g, b), y = LR * r + LG * g + LB * b; if (h[1] > .03 && tonFark(h[0], c[0]) <= p.t) { n++; q[0] = y + (r - y) * s; q[1] = y + (g - y) * s; q[2] = y + (b - y) * s; } else q[0] = q[1] = q[2] = y; }); E.say = n; return o; },
  ayni: (d, W, H, p, E) => { const v = bulD(d, W, H, 1.5), c = lab(...hx(p.r)), y = hx(p.y), T = p.t / 2.2; let n = 0; const o = her(d, (r, g, b, q, i) => { const a = lab(v[i], v[i + 1], v[i + 2]), f = Math.hypot((a[0] - c[0]) * .8, a[1] - c[1], a[2] - c[2]), l = (LR * r + LG * g + LB * b) * .75; if (f <= T) { n++; const k = .35 + .65 * (1 - f / T); q[0] = l + (y[0] - l) * k; q[1] = l + (y[1] - l) * k; q[2] = l + (y[2] - l) * k; } else q[0] = q[1] = q[2] = l; }); E.say = n; return o; },
  degis: (d, W, H, p, E) => { const c = hsl(...hx(p.r)); let n = 0; const o = her(d, (r, g, b, q) => { const h = hsl(r, g, b); if (h[1] > .03 && tonFark(h[0], c[0]) <= p.t) { n++; const z = rgb(p.h + h[0] - c[0], h[1], h[2]); q[0] = z[0]; q[1] = z[1]; q[2] = z[2]; } else { q[0] = r; q[1] = g; q[2] = b; } }); E.say = n; return o; },
  degisR: (d, W, H, p, E) => { const c = hx(p.r), y = hx(p.y), T = Math.max(1, p.t); let n = 0; const o = her(d, (r, g, b, q) => { const f = Math.max(Math.abs(r - c[0]), Math.abs(g - c[1]), Math.abs(b - c[2])); q[0] = r; q[1] = g; q[2] = b; if (f <= p.t) { n++; const k = 1 - f / T * .5; q[0] = kis(r + (y[0] - c[0]) * k, 0, 255); q[1] = kis(g + (y[1] - c[1]) * k, 0, 255); q[2] = kis(b + (y[2] - c[2]) * k, 0, 255); } }); E.say = n; return o; },
  doldur: (d, W, H, p, E) => { const o = new Uint8ClampedArray(d); if (!p.xy) return o; const x = Math.round(p.xy[0] * W - .5), y = Math.round(p.xy[1] * H - .5); if (x < 0 || y < 0 || x >= W || y >= H) return o; const v = bulD(d, W, H, 1.5), s = (y * W + x), c = [v[4 * s], v[4 * s + 1], v[4 * s + 2]], Y = hx(p.y), T = p.t * 1.6, g = new Uint8Array(W * H), st = [s]; g[s] = 1; let n = 0; while (st.length) { const i = st.pop(), a = i % W; n++; for (let k = 0; k < 3; k++) o[4 * i + k] = d[4 * i + k] * .35 + Y[k] * .65; for (const [j, u] of [[i - 1, a > 0], [i + 1, a < W - 1], [i - W, i >= W], [i + W, i < W * (H - 1)]]) if (u && !g[j]) { g[j] = 1; if (Math.max(Math.abs(v[4 * j] - c[0]), Math.abs(v[4 * j + 1] - c[1]), Math.abs(v[4 * j + 2] - c[2])) <= T) st.push(j); } } E.say = n; return o; },
  karis: (d, W, H, p) => { const c = hx(p.r), m = p.m / 100; return her(d, (r, g, b, q) => { const y = (LR * r + LG * g + LB * b) / 255; [r, g, b].forEach((v, k) => { const t = y < .5 ? 2 * y * c[k] : c[k] + (255 - c[k]) * (2 * y - 1); q[k] = v + (t - v) * m; }); }); },
  filtre: (d, W, H, p) => { const c = hx(p.r), t = +p.t, C = hsl(...c), f = [(a, b) => a * b / 255, (a, b) => 255 - (255 - a) * (255 - b) / 255, (a, b) => a < 128 ? 2 * a * b / 255 : 255 - 2 * (255 - a) * (255 - b) / 255, (a, b) => Math.abs(a - b), 0, 0, Math.min, Math.max][t]; if (f) return lut3(d, ...c.map(v => lut(i => f(i, v)))); return her(d, (r, g, b, q) => { const h = hsl(r, g, b), z = t === 4 ? rgb(C[0], h[1], h[2]) : rgb(C[0], C[1], h[2]); q[0] = z[0]; q[1] = z[1]; q[2] = z[2]; }); },
  sepya: (d, W, H, p) => { const m = p.m / 100, S = [.393, .769, .189, 0, .349, .686, .168, 0, .272, .534, .131, 0], I = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0]; return mat(d, S.map((v, i) => v * m + I[i] * (1 - m))); },
  yak: (d, W, H, p) => { const m = p.m / 100, t = lut(i => 255 - (255 - i) / Math.max(.02, 1 - m)); return lut3(d, t, t, t); },
  ac: (d, W, H, p) => { const m = p.m / 100, t = lut(i => i / Math.max(.02, 1 - m)); return lut3(d, t, t, t); },
  vivid: (d, W, H, p) => { const m = p.m / 100, k = m >= 0 ? 1 / Math.max(.05, 1 - .9 * m) : 1 + .9 * m, t = lut(i => 128 + (i - 128) * k); return lut3(d, t, t, t); },
  capraz: (d, W, H, p) => { const m = p.m / 100, s = i => 255 * (i / 255) * (i / 255) * (3 - 2 * i / 255), k = f => lut(i => i + (f(i) - i) * m); return lut3(d, k(i => s(s(i))), k(s), k(i => 45 + i * .65)); },
  lomo: (d, W, H, p) => { const e = .25 - p.m * .002, z = x => 1 / (1 + Math.exp(-(x - .5) / e)), a = z(0), b = z(1), t = lut(i => 255 * (z(i / 255) - a) / (b - a)), y = lut(i => i * .92 + 8); return lut3(d, t, y, y); },
  poster: (d, W, H, p) => { const n = Math.max(2, Math.round(p.m)) - 1, t = lut(i => Math.round(i / 255 * n) / n * 255); return lut3(d, t, t, t); },
  esik: (d, W, H, p, E) => { const a = hx(p.a), b = hx(p.b); let n = 0; const o = her(d, (r, g, u, q) => { const c = LR * r + LG * g + LB * u >= p.m ? (n++, b) : a; q[0] = c[0]; q[1] = c[1]; q[2] = c[2]; }); E.say = n; return o; },
  kenar: (d, W, H, p) => { const s = sobel(parla(d), W, H, p.m / 200); return her(d, (r, g, b, q, i) => { q[0] = q[1] = q[2] = s[i / 4]; }); },
  kenarR: (d, W, H, p) => { const s = [0, 1, 2].map(k => sobel(kan(d, k), W, H, p.m / 200)); return her(d, (r, g, b, q, i) => { for (let k = 0; k < 3; k++) q[k] = s[k][i / 4]; }); },
  kabart: (d, W, H, p) => { const o = new Uint8ClampedArray(d.length), bl = 10 - p.m * .09, a = p.a * Math.PI / 180, K1 = []; for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) if (x || y) { const c = (x * Math.sin(a) - y * Math.cos(a)) / Math.hypot(x, y); K1.push([x, y, Math.abs(c) < .35 ? 0 : c * 1.17]); } for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = 4 * (y * W + x); let r = 0, g = 0, b = 0; for (const [u, v, k] of K1) { const j = 4 * (kis(y + v, 0, H - 1) * W + kis(x + u, 0, W - 1)); r += k * d[j]; g += k * d[j + 1]; b += k * d[j + 2]; } o[i] = r / bl + 128 + p.p; o[i + 1] = g / bl + 128 + p.p; o[i + 2] = b / bl + 128 + p.p; o[i + 3] = d[i + 3]; } return o; },
  eskiz: (d, W, H, p) => { const Y = parla(d), t = new Float32Array(Y.length); for (let i = 0; i < t.length; i++) t[i] = 255 - Y[i]; const b = bul(t, W, H, p.m); return her(d, (r, g, u, q, i) => { q[0] = q[1] = q[2] = Math.min(255, Y[i / 4] * 255 / Math.max(1, 255 - b[i / 4])); }); },
  keskin: (d, W, H, p) => { const o = new Uint8ClampedArray(d.length), k = p.m / 2000; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = 4 * (y * W + x); for (let c = 0; c < 3; c++) { let s = 0; for (let v = -1; v <= 1; v++) for (let u = -1; u <= 1; u++) s += d[4 * (kis(y + v, 0, H - 1) * W + kis(x + u, 0, W - 1)) + c]; o[i + c] = d[i + c] * (1 + 9 * k) - s * k; } o[i + 3] = d[i + 3]; } return o; },
  netmas: (d, W, H, p) => { const o = new Uint8ClampedArray(d), m = p.m / 100; for (let k = 0; k < 3; k++) { const v = kan(d, k), b = bul(v, W, H, p.r); for (let i = 0; i < v.length; i++) { const f = v[i] - b[i]; if (Math.abs(f) >= p.e) o[4 * i + k] = v[i] + f * m; } } return o; },
  gurultu: (d, W, H, p) => { const Y = parla(d), e = p.m * p.m * .12, y2 = koru(Y, W, H, 2, e), o = new Uint8ClampedArray(d); for (let k = 0; k < 3; k++) { const c = kan(d, k); for (let i = 0; i < c.length; i++) c[i] -= Y[i]; const s = koru(c, W, H, 4, e); for (let i = 0; i < c.length; i++) o[4 * i + k] = y2[i] + s[i]; } return o; },
  medyan: (d, W, H, p) => { const o = new Uint8ClampedArray(d), R = Math.round(p.r); for (let k = 0; k < 3; k++) for (let y = 0; y < H; y++) { const h = new Uint16Array(256); let md = 0, alt = 0; const ek = (x, s) => { for (let v = -R; v <= R; v++) { const q = d[4 * (kis(y + v, 0, H - 1) * W + kis(x, 0, W - 1)) + k]; h[q] += s; if (q < md) alt += s; } }; for (let x = -R; x <= R; x++) ek(x, 1); const yr = ((2 * R + 1) ** 2) >> 1; for (let x = 0; x < W; x++) { if (x) { ek(x + R, 1); ek(x - R - 1, -1); } while (alt > yr) alt -= h[--md]; while (alt + h[md] <= yr) alt += h[md++]; o[4 * (y * W + x) + k] = md; } } return o; },
  akilli: (d, W, H, p) => { const o = new Uint8ClampedArray(d); for (let k = 0; k < 3; k++) { const v = koru(kan(d, k), W, H, p.r, p.e * p.e); for (let i = 0; i < v.length; i++) o[4 * i + k] = v[i]; } return o; },
  bulanik: (d, W, H, p) => bulD(d, W, H, p.r),
  parilti: (d, W, H, p) => { const b = bulD(d, W, H, p.r), m = p.m / 100; return her(d, (r, g, u, q, i) => { q[0] = 255 - (255 - r) * (255 - b[i] * m) / 255; q[1] = 255 - (255 - g) * (255 - b[i + 1] * m) / 255; q[2] = 255 - (255 - u) * (255 - b[i + 2] * m) / 255; }); },
  yagli: (d, W, H, p) => { const R = Math.round(p.r), N = 20, o = new Uint8ClampedArray(d), Y = parla(d), n = new Uint16Array(N), a = new Float64Array(N * 3); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { n.fill(0); a.fill(0); for (let v = Math.max(0, y - R); v <= Math.min(H - 1, y + R); v++) for (let u = Math.max(0, x - R); u <= Math.min(W - 1, x + R); u++) { const j = v * W + u, b = Math.min(N - 1, Y[j] * N / 256 | 0); n[b]++; a[b * 3] += d[4 * j]; a[b * 3 + 1] += d[4 * j + 1]; a[b * 3 + 2] += d[4 * j + 2]; } let m = 0; for (let b = 1; b < N; b++) if (n[b] > n[m]) m = b; const i = 4 * (y * W + x); o[i] = a[m * 3] / n[m]; o[i + 1] = a[m * 3 + 1] / n[m]; o[i + 2] = a[m * 3 + 2] / n[m]; } return o; },
  dagit: (d, W, H, p) => { const o = new Uint8ClampedArray(d), R = 1 + p.m / 10; let s = 7; const rn = () => (s = (s * 16807) % 2147483647) / 2147483647 - .5; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const j = 4 * (kis(Math.round(y + rn() * 2 * R), 0, H - 1) * W + kis(Math.round(x + rn() * 2 * R), 0, W - 1)), i = 4 * (y * W + x); o[i] = d[j]; o[i + 1] = d[j + 1]; o[i + 2] = d[j + 2]; } return o; },
  piksel: (d, W, H, p) => { const n = Math.max(2, Math.round(p.m)), o = new Uint8ClampedArray(d); for (let y = 0; y < H; y += n) for (let x = 0; x < W; x += n) { const X = Math.min(W, x + n), Y = Math.min(H, y + n), t = [0, 0, 0], a = (X - x) * (Y - y); for (let v = y; v < Y; v++) for (let u = x; u < X; u++) for (let k = 0; k < 3; k++) t[k] += d[4 * (v * W + u) + k]; for (let v = y; v < Y; v++) for (let u = x; u < X; u++) for (let k = 0; k < 3; k++) o[4 * (v * W + u) + k] = t[k] / a; } return o; }
};
function uygula(d, W, H, Z) { const E = {say: null}; for (const z of Z) { if (!F[z.id]) continue; E.say = null; d = F[z.id](d, W, H, Object.assign(varsay(z.id), z.p), E); } return {d, say: E.say}; }
function histogram(d) { const h = [0, 1, 2, 3].map(() => new Array(256).fill(0)); for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; h[0][Math.round(LR * d[i] + LG * d[i + 1] + LB * d[i + 2])]++; h[1][d[i]]++; h[2][d[i + 1]]++; h[3][d[i + 2]]++; } return h; }
K.FMOTOR = {S, BUL, varsay, uygula, histogram, egriLut, hx};
if (typeof document === "undefined") { const DEP = new Map(); K.onmessage = e => { const m = e.data; try {
  if (m.t === "foto") { DEP.clear(); DEP.set("a", m); return; }
  if (m.t === "isle") { const a = DEP.get("a"); if (!a) throw new Error("fotoğraf yok"); let k = DEP.get("k"); const an = JSON.stringify(m.Z.slice(0, -1)); if (!k || k.an !== an) { k = {an, d: uygula(a.d, a.W, a.H, m.Z.slice(0, -1)).d}; DEP.set("k", k); } const r = uygula(k.d, a.W, a.H, m.Z.slice(-1)), o = r.d === k.d || r.d === a.d ? new Uint8ClampedArray(r.d) : r.d; K.postMessage({no: m.no, d: o, W: a.W, H: a.H, say: r.say, h: histogram(o)}, [o.buffer]); return; }
  if (m.t === "kucuk") { const b = uygula(m.d, m.W, m.H, m.Z).d; for (const q of m.L) { const o = new Uint8ClampedArray(uygula(b, m.W, m.H, [q]).d); K.postMessage({no: m.no, kid: q.id, d: o, W: m.W, H: m.H}, [o.buffer]); } }
} catch (h) { K.postMessage({no: m.no, hata: String(h.message || h)}); } }; }
})(typeof self !== "undefined" ? self : globalThis);
