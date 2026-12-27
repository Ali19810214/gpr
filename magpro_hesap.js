/* MAGPRO — ortak hesap (s291): AR ekranı, bilgisayar yayını ve şelale aynı renk / hedef / derinlik hesabını kullanır.
   Derinlik: yarı genişlik (tepenin yarıya düştüğü uzaklık) − sensör yüksekliği. Ölçülmeyen hücre boş kalır, uydurulmaz. */
"use strict";
const MHES = (() => {
  const kis = (v, a, b) => Math.min(b, Math.max(a, v));
  const med = a => { const s = a.filter(Number.isFinite).sort((x, y) => x - y); return s.length ? s[s.length >> 1] : 0; };
  const gecis = S => t => { t = Number.isFinite(t) ? kis(t, 0, 1) : 0.5; const f = t * (S.length - 1), i = Math.min(S.length - 2, Math.floor(f)), r = f - i; return S[i].map((c, k) => Math.round(c + (S[i + 1][k] - c) * r)); };
  // düşük = mavi, zemin = yeşil, yüksek = kırmızı
  const pal = gecis([[20, 40, 220], [0, 200, 255], [0, 190, 70], [255, 230, 0], [235, 40, 30]]);
  // mavi - beyaz - kırmızı (bilgisayar şeridi)
  const palK = gecis([[16, 58, 160], [90, 150, 230], [245, 245, 245], [235, 120, 80], [190, 20, 20]]);
  // düzenli ızgarada ara değer; köşelerden biri boşsa eldekilerle, hepsi boşsa NaN
  function ara(g, X, Y) { const fx = kis(X / g.dx, 0, g.nx - 1), fy = kis(Y / g.dy, 0, g.ny - 1), x0 = Math.min(Math.max(0, g.nx - 2), Math.floor(fx)), y0 = Math.min(Math.max(0, g.ny - 2), Math.floor(fy)); let s = 0, w = 0;
    for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const x = x0 + a, y = y0 + b; if (x >= g.nx || y >= g.ny) continue; const q = g.v[y * g.nx + x], u = (1 - Math.abs(fx - x)) * (1 - Math.abs(fy - y)); if (Number.isFinite(q) && u > 1e-9) { s += q * u; w += u; } } return w > 0 ? s / w : NaN; }
  function hedef(g, enAz) { const v = g.v, F = v.filter(Number.isFinite); if (F.length < 4) return []; const m = med(F), mad = med(F.map(q => Math.abs(q - m))) * 1.4826, es = Math.max(2 * mad, enAz == null ? 0.5 : enAz), H = [];
    for (const is of [-1, 1]) { const gor = new Uint8Array(v.length); for (let i = 0; i < v.length; i++) { if (gor[i] || !(is * (v[i] - m) >= es)) continue; const st = [i], hc = []; gor[i] = 1;
        while (st.length) { const j = st.pop(); hc.push(j); const x = j % g.nx, y = (j / g.nx) | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const xx = x + a, yy = y + b; if (xx < 0 || yy < 0 || xx >= g.nx || yy >= g.ny) continue; const k = yy * g.nx + xx; if (!gor[k] && is * (v[k] - m) >= es) { gor[k] = 1; st.push(k); } } }
        if (hc.length < 2) continue; const pk = hc.reduce((a, j) => is * v[j] > is * v[a] ? j : a, hc[0]), px = pk % g.nx, py = (pk / g.nx) | 0, tep = v[pk] - m;
        const yari = (al, d) => { let s = 0; for (const y of [-1, 1]) { let k = 1; for (;;) { const q = al(k * y); if (q === undefined || !Number.isFinite(q)) return NaN; if (is * (q - m) < is * tep / 2) break; k++; } s += (k - 0.5) * d; } return s / 2; };
        const hx = yari(k => px + k >= 0 && px + k < g.nx ? v[py * g.nx + px + k] : undefined, g.dx), hy = yari(k => py + k >= 0 && py + k < g.ny ? v[(py + k) * g.nx + px] : undefined, g.dy), L = [hx, hy].filter(Number.isFinite);
        H.push({tur: is < 0 ? "eksi" : "arti", px, py, X: px * g.dx, Y: py * g.dy, tepe: tep, n: hc.length, derin: L.length ? Math.max(0, Math.min(...L) - (g.yuk || 0) / 100) : NaN}); } }
    return H.sort((a, b) => Math.abs(b.tepe) - Math.abs(a.tepe)).slice(0, 8); }
  // tek hat: m = metre dizisi, d = değer dizisi; eşiği aşan her bölge, tepe, yarı genişlik derinliği
  function hatHedef(m, d, es, yuk) { const O = []; let i = 0; while (i < d.length) { if (!(Math.abs(d[i]) >= es)) { i++; continue; } const is = Math.sign(d[i]); let j = i, pk = i; while (j < d.length && is * d[j] >= es) { if (is * d[j] > is * d[pk]) pk = j; j++; }
      let a = pk, b = pk; while (a > 0 && is * d[a] > is * d[pk] / 2) a--; while (b < d.length - 1 && is * d[b] > is * d[pk] / 2) b++; const tam = is * d[a] <= is * d[pk] / 2 && is * d[b] <= is * d[pk] / 2;
      O.push({m: m[pk], bas: m[i], son: m[Math.min(j, m.length - 1)], tepe: d[pk], derin: tam ? Math.max(0, (m[b] - m[a]) / 2 - (yuk || 0) / 100) : NaN}); i = j; } return O; }
  return {kis, med, pal, palK, ara, hedef, hatHedef};
})();
if (typeof module !== "undefined") module.exports = MHES;
