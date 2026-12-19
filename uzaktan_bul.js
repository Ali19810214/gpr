// UZAKTAN İZ — Google fotoğrafından okuma hesapları (s230, 19.12.2026)
// lekeAra  : küçük koyu / açık noktalar (çevresinin 4 m ortalamasına göre)
// cizgiBul : düz çizgiler (Hough, kenar yönüne göre oylama) + dik köşeler (duvar / temel izi)
// halkaBul : daireler 3–26 m çap (kuyu ağzı, çukur, höyük / kurgan, harman yeri)
// gorunum  : DStretch (renk açma, NASA'nın decorrelation stretch'i), GLI (RGB bitki indeksi), yerel kabartma
// F = {D: RGBA, Lm: parlaklık, Wp, Hp, mpp, pll(px,py)->[lat,lon], pXY(px,py)->[doğu m, kuzey m], W, L, ax0, ax1, ay0, ay1}
(function (G) {
  "use strict";
  const RD = Math.PI / 180;

  // ---------- LEKE ----------
  function yerelFark(F) {
    if (F.d) return F.d;
    const {Wp, Hp, Lm, mpp} = F, R = Math.max(3, Math.round(4 / mpp)), w1 = Wp + 1, I = new Float64Array(w1 * (Hp + 1));
    for (let y = 0; y < Hp; y++) { let s = 0; for (let x = 0; x < Wp; x++) { s += Lm[y * Wp + x]; I[(y + 1) * w1 + x + 1] = I[y * w1 + x + 1] + s; } }
    const d = new Float32Array(Wp * Hp);
    for (let y = 0; y < Hp; y++) for (let x = 0; x < Wp; x++) { const a = Math.max(0, x - R), b = Math.min(Wp, x + R + 1), c = Math.max(0, y - R), e = Math.min(Hp, y + R + 1), s = I[e * w1 + b] - I[c * w1 + b] - I[e * w1 + a] + I[c * w1 + a]; d[y * Wp + x] = Lm[y * Wp + x] - s / ((b - a) * (e - c)); }
    const smp = []; for (let y = Math.max(0, F.ay0 | 0); y < Math.min(Hp, F.ay1); y += 2) for (let x = Math.max(0, F.ax0 | 0); x < Math.min(Wp, F.ax1); x += 3) smp.push(Math.abs(d[y * Wp + x]));
    smp.sort((a, b) => a - b); F.sg = Math.max(2, (smp[smp.length >> 1] || 1) * 1.4826); F.d = d; return d;
  }
  function lekeAra(F) {
    const d = yerelFark(F), sg = F.sg, {Wp, Hp, D, mpp} = F, N = Wp * Hp, gor = new Uint8Array(N), out = [], minPx = Math.max(2, Math.round(0.15 / (mpp * mpp)));
    for (let i = 0; i < N; i++) {
      if (gor[i] || Math.abs(d[i]) < 3.5 * sg) continue;
      const sn = Math.sign(d[i]), st = [i], H = []; gor[i] = 1;
      while (st.length && H.length < 40000) { const j = st.pop(); H.push(j); const x = j % Wp; for (const [q, u] of [[j - 1, x > 0], [j + 1, x < Wp - 1], [j - Wp, j >= Wp], [j + Wp, j < N - Wp]]) if (u && !gor[q] && d[q] * sn > 2.5 * sg) { gor[q] = 1; st.push(q); } }
      if (H.length < minPx) continue;
      let xa = 1e9, xb = -1, ya = 1e9, yb = -1, sz = 0, yes = 0;
      for (const j of H) { const x = j % Wp, y = (j / Wp) | 0; if (x < xa) xa = x; if (x > xb) xb = x; if (y < ya) ya = y; if (y > yb) yb = y; sz += Math.abs(d[j]) / sg; yes += (2 * D[4 * j + 1] - D[4 * j] - D[4 * j + 2]) / Math.max(30, D[4 * j] + D[4 * j + 1] + D[4 * j + 2]); }
      yes /= H.length;
      const w = (xb - xa + 1) * mpp, h = (yb - ya + 1) * mpp; if (w > 8 || h > 8) continue;
      const cx = (xa + xb + 1) / 2, cy = (ya + yb + 1) / 2, [lat, lon] = F.pll(cx, cy), [X, Y] = F.pXY(cx, cy);
      if (X < 0 || Y < 0 || X > F.W || Y > F.L) continue;
      const uzun = Math.max(w, h) / Math.max(mpp, Math.min(w, h)) >= 3, agac = sn < 0 && yes > .06 && Math.max(w, h) > 2.5, yuvarlak = !uzun && H.length / ((xb - xa + 1) * (yb - ya + 1)) > .6;
      out.push({leke: true, tur: "LEKE", koyu: sn < 0, agac, w, h, px: [xa, ya, xb + 1, yb + 1], bb: [F.pll(xa, yb + 1), F.pll(xb + 1, ya)], puan: sz / H.length * Math.sqrt(H.length) * (agac ? .3 : 1), kat: ["FOTO"], lat, lon, X, Y,
        ne: (agac ? "yeşil ve koyu → büyük olasılıkla ağaç ya da çalı (gölgesiyle); " : "") + (sn < 0 ? "çevresinden koyu → küçük koyu nokta: çukur, kuyu ağzı, taş, çalı, hayvan ya da gölgesi olabilir" : "çevresinden açık → küçük açık nokta: taş, beyaz toprak / kireç, çöp, ot yığını ya da çatı / araç olabilir") + (uzun ? "; uzunca: hendek, boru, kütük ya da çit olabilir" : yuvarlak && Math.max(w, h) >= 1 ? "; yuvarlak" : "") + ` · ${(mpp * 100).toFixed(0)} cm/piksel Google fotoğrafından`});
    }
    out.sort((a, b) => b.puan - a.puan); return out.slice(0, 600);
  }

  // ---------- kenar (ÇİZGİ ve HALKA için ortak): ~40 cm/piksele küçült, yumuşat, Sobel ----------
  function kenar(F) {
    if (F.ke) return F.ke;
    const s = Math.max(1, Math.round(.4 / F.mpp)), w = Math.floor(F.Wp / s), h = Math.floor(F.Hp / s), m = F.mpp * s, Gr = new Float32Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let a = 0; for (let b = 0; b < s; b++) for (let c = 0; c < s; c++) a += F.Lm[(y * s + b) * F.Wp + x * s + c]; Gr[y * w + x] = a / (s * s); }
    const B = Gr.slice(); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { let a = 0; for (let b = -1; b <= 1; b++) for (let c = -1; c <= 1; c++) a += Gr[(y + b) * w + x + c]; B[y * w + x] = a / 9; }
    const gx = new Float32Array(w * h), gy = new Float32Array(w * h), mg = new Float32Array(w * h);
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x, a = B[i - w - 1], b = B[i - w], c = B[i - w + 1], d = B[i - 1], f = B[i + 1], g = B[i + w - 1], k = B[i + w], l = B[i + w + 1];
      gx[i] = (c + 2 * f + l - a - 2 * d - g) / 8; gy[i] = (g + 2 * k + l - a - 2 * b - c) / 8; mg[i] = Math.hypot(gx[i], gy[i]); }
    const bx0 = Math.max(2, Math.ceil(F.ax0 / s)), bx1 = Math.min(w - 2, Math.floor(F.ax1 / s)), by0 = Math.max(2, Math.ceil(F.ay0 / s)), by1 = Math.min(h - 2, Math.floor(F.ay1 / s)), smp = [];
    for (let y = by0; y < by1; y += 2) for (let x = bx0; x < bx1; x += 2) smp.push(mg[y * w + x]);
    smp.sort((a, b) => a - b); const med = Math.max(.3, smp[smp.length >> 1] || 1);
    return F.ke = {s, w, h, m, gx, gy, mg, med, smp, bx0, bx1, by0, by1};
  }
  const tam = (F, K, x, y) => [(x + .5) * K.s, (y + .5) * K.s];   // küçük resim pikseli → tam resim pikseli
  const yonY = b => { const a = ["K", "KD", "D", "GD", "G", "GB", "B", "KB"]; return a[Math.round(((b % 360) + 360) % 360 / 45) % 8]; };

  // ---------- ÇİZGİ + KÖŞE ----------
  function cizgiBul(F) {
    const K = kenar(F), {w, m, gx, gy, mg, bx0, bx1, by0, by1, smp} = K, th = Math.max(smp[Math.floor(smp.length * .88)] || 0, K.med * 2.2), ED = [];
    for (let y = by0; y < by1; y++) for (let x = bx0; x < bx1; x++) { const i = y * w + x; if (mg[i] > th) ED.push(i); }
    const NT = 180, Dg = Math.ceil(Math.hypot(K.w, K.h)) + 2, NR = 2 * Dg + 1, A = new Float32Array(NT * NR), cs = new Float32Array(NT), sn = new Float32Array(NT), ac = new Float32Array(ED.length);
    for (let t = 0; t < NT; t++) { cs[t] = Math.cos(t * RD); sn[t] = Math.sin(t * RD); }
    ED.forEach((i, n) => { const x = i % w, y = (i / w) | 0, a = ((Math.atan2(gy[i], gx[i]) / RD) % 180 + 180) % 180; ac[n] = a;
      for (let d = -6; d <= 6; d++) { const t = ((Math.round(a) + d) % 180 + 180) % 180, r = Math.round(x * cs[t] + y * sn[t]); A[t * NR + r + Dg] += 1; } });
    const minV = Math.round(5 / m * .5), P = [];
    for (let i = 0; i < A.length; i++) if (A[i] >= minV) P.push(i);
    P.sort((a, b) => A[b] - A[a]); const pk = [];
    for (const i of P.slice(0, 4000)) { const t = (i / NR) | 0, r = i % NR - Dg; if (pk.some(q => { const dt = Math.min(Math.abs(q.t - t), 180 - Math.abs(q.t - t)); return dt <= 4 && Math.abs(q.r - (Math.abs(q.t - t) > 90 ? -r : r)) <= 3; })) continue; pk.push({t, r}); if (pk.length >= 120) break; }
    const used = new Uint8Array(K.w * K.h), seg = []; let uzunSay = 0;
    for (const {t, r} of pk) {
      const c = cs[t], s = sn[t], P2 = [];
      ED.forEach((i, n) => { if (used[i]) return; const x = i % w, y = (i / w) | 0; if (Math.abs(x * c + y * s - r) > 1.2) return; const da = Math.abs(ac[n] - t), dd = Math.min(da, 180 - da); if (dd > 14) return; P2.push({i, p: -x * s + y * c}); });
      if (P2.length < minV) continue;
      P2.sort((a, b) => a.p - b.p); const bos = 1.5 / m; let bas = 0;
      for (let k = 1; k <= P2.length; k++) {
        if (k < P2.length && P2[k].p - P2[k - 1].p <= bos) continue;
        const run = P2.slice(bas, k); bas = k; if (run.length < 2) continue;
        const p0 = run[0].p, p1 = run[run.length - 1].p, uz = (p1 - p0) * m;
        if (uz < 5 || run.length < .5 * (p1 - p0 + 1)) continue;
        if (uz > 70) { uzunSay++; run.forEach(q => used[q.i] = 1); continue; }
        run.forEach(q => used[q.i] = 1);
        const guc = run.reduce((a, q) => a + mg[q.i], 0) / K.med, ex = (pp) => [r * c - pp * s, r * s + pp * c];
        const a0 = tam(F, K, ...ex(p0)), a1 = tam(F, K, ...ex(p1)), yon = ((Math.atan2(-s, -c) / RD) % 180 + 180) % 180;   // kuzeyden saat yönünde (0–180)
        // çizginin iki yanı: koyu taraf hangisi (duvar mı hendek mi ayırmaz, ama fotoğrafa bakarken yardımcı)
        seg.push({tur: "CIZGI", t, r, p0, p1, uz, guc, yon, a: F.pll(...a0), b: F.pll(...a1), XY: [F.pXY(...a0), F.pXY(...a1)]});
      }
    }
    seg.sort((a, b) => b.guc - a.guc);
    // aynı yönde, 2 m'den yakın, üst üste binen iki çizgi = bir şeyin iki kenarı (duvar / hendek kalınlığı): tek çizgi yapılır
    const S0 = [];
    for (const q of seg) {
      const qm = (q.p0 + q.p1) / 2, qx = q.r * cs[q.t] - qm * sn[q.t], qy = q.r * sn[q.t] + qm * cs[q.t];   // q'nun orta noktası
      const e = S0.find(p => { const dt0 = Math.abs(p.t - q.t), dt = Math.min(dt0, 180 - dt0); if (dt > 4) return false; const ara = Math.abs(qx * cs[p.t] + qy * sn[p.t] - p.r) * m, pq = -qx * sn[p.t] + qy * cs[p.t], yar = (q.p1 - q.p0) / 2;
        if (ara > 2.5) return false; q._ara = ara; return Math.min(p.p1, pq + yar) - Math.max(p.p0, pq - yar) > .3 * Math.min(p.p1 - p.p0, 2 * yar); });
      if (e) { e.kal = Math.max(e.kal || 0, q._ara); e.guc += q.guc * .5; continue; }
      S0.push(q);
    }
    const S = S0.sort((a, b) => b.guc - a.guc).slice(0, 40);
    // köşe: iki çizgi 75–105° açıyla, kesişme ikisinde de çizginin içinde ya da ucunda (±2 m), en az birinin ucunda
    const KO = [], g2 = 2 / m;
    for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) {
      const A1 = S[i], A2 = S[j], dt0 = Math.abs(A1.t - A2.t), dt = Math.min(dt0, 180 - dt0); if (dt < 75 || dt > 105) continue;
      const c1 = cs[A1.t], s1 = sn[A1.t], c2 = cs[A2.t], s2 = sn[A2.t], det = c1 * s2 - s1 * c2; if (Math.abs(det) < 1e-6) continue;
      const x = (A1.r * s2 - A2.r * s1) / det, y = (c1 * A2.r - c2 * A1.r) / det, q1 = -x * s1 + y * c1, q2 = -x * s2 + y * c2;
      if (q1 < A1.p0 - g2 || q1 > A1.p1 + g2 || q2 < A2.p0 - g2 || q2 > A2.p1 + g2) continue;
      const uc1 = Math.min(Math.abs(q1 - A1.p0), Math.abs(q1 - A1.p1)) <= g2, uc2 = Math.min(Math.abs(q2 - A2.p0), Math.abs(q2 - A2.p1)) <= g2; if (!uc1 && !uc2) continue;
      const P0 = tam(F, K, x, y), [lat, lon] = F.pll(...P0), [X, Y] = F.pXY(...P0);
      if (KO.some(q => Math.hypot(q.X - X, q.Y - Y) < 2)) continue;
      KO.push({tur: "KOSE", L: uc1 && uc2, aci: Math.round(dt), lat, lon, X, Y, w: 2, h: 2, puan: Math.min(A1.guc, A2.guc), s1: A1, s2: A2});
    }
    S.forEach(q => { q.puan = q.guc; q.lat = (q.a[0] + q.b[0]) / 2; q.lon = (q.a[1] + q.b[1]) / 2; q.X = (q.XY[0][0] + q.XY[1][0]) / 2; q.Y = (q.XY[0][1] + q.XY[1][1]) / 2; q.w = q.uz; q.h = 0; q.kat = ["FOTO"]; });
    KO.sort((a, b) => b.puan - a.puan);
    return adlandir({cizgi: S, kose: KO.slice(0, 25), uzunSay});
  }
  // adlar ve açıklamalar (çizgi silinince yeniden çağrılır)
  function adlandir(CZ) {
    CZ.kose = CZ.kose.filter(q => CZ.cizgi.includes(q.s1) && CZ.cizgi.includes(q.s2));
    CZ.cizgi.forEach((q, n) => { q.ad = "ÇİZGİ-" + (n + 1); q.kose = CZ.kose.some(k => k.s1 === q || k.s2 === q); });
    CZ.cizgi.forEach(q => q.ne = `${q.uz.toFixed(0)} m düz çizgi, yön ${yonY(q.yon)}–${yonY(q.yon + 180)}: duvar temeli, hendek, ark, yol, çit ya da tarla sınırı olabilir` + (q.kal ? `; iki kenarlı (aralık ~${q.kal.toFixed(1)} m): duvar ya da hendek kalınlığı olabilir` : "") + (q.kose ? "; başka bir çizgiyle dik köşe yapıyor → insan yapısı (oda / avlu duvarı, bina temeli) olasılığı yüksek" : ""));
    CZ.kose.forEach((q, n) => { q.ad = "KÖŞE-" + (n + 1); q.kat = ["FOTO"]; q.ne = `${q.s1.ad} ile ${q.s2.ad} ${q.aci}° açıyla ${q.L ? "uç uca birleşiyor (L köşe)" : "birleşiyor (T)"} → düz kenar ve dik köşe doğada az olur: duvar / temel köşesi, oda ya da avlu olabilir (yeni çit, tarla köşesi de olabilir)`; });
    return CZ;
  }
  // HALKA bulununca: dairenin kenarı üstündeki kısa düz parçalar çizgi sayılmaz (daire kenarının parçasıdır)
  function yaySil(CZ, HA) {
    if (!CZ || !HA.length) return CZ; const d = (q, h) => Math.hypot(q[0] - h.X, q[1] - h.Y), once = CZ.cizgi.length;
    CZ.cizgi = CZ.cizgi.filter(q => !HA.some(h => q.uz <= 2.2 * h.r && Math.abs(d(q.XY[0], h) - h.r) < Math.max(1.5, h.r * .3) && Math.abs(d(q.XY[1], h) - h.r) < Math.max(1.5, h.r * .3)));
    return CZ.cizgi.length === once ? CZ : adlandir(CZ);
  }

  // ---------- HALKA ----------
  function halkaBul(F, CZ) {   // CZ: cizgiBul sonucu — çizginin üstündeki daireler (duvar parçası) atılır
    const K = kenar(F), {w, m, gx, gy, med, bx0, bx1, by0, by1} = K, R = [1.5, 2, 2.5, 3, 4, 5, 6, 7, 8, 9, 10, 11.5, 13].filter(r => r * 4 <= Math.min(F.W, F.L) && r / m >= 2.5), C = [];
    for (const r of R) {
      const rp = r / m, N = Math.max(16, Math.min(72, Math.round(2 * Math.PI * rp))), co = [], si = [], of = [];
      for (let k = 0; k < N; k++) { const a = 2 * Math.PI * k / N; co.push(Math.cos(a)); si.push(Math.sin(a)); of.push(Math.round(rp * Math.sin(a)) * w + Math.round(rp * Math.cos(a))); }
      const st = rp < 12 ? 1 : 2, m0 = Math.ceil(rp) + 1;
      for (let y = by0 + m0; y < by1 - m0; y += st) for (let x = bx0 + m0; x < bx1 - m0; x += st) {
        const i = y * w + x; let s = 0, pos = 0;
        const sek = [0, 0, 0, 0, 0, 0, 0, 0];
        for (let k = 0; k < N; k++) { const j = i + of[k], v = gx[j] * co[k] + gy[j] * si[k]; s += v; if (v > 0) pos++; sek[(k * 8 / N) | 0] += v; }
        s /= N; const z = s / med, fr = Math.max(pos, N - pos) / N;
        if (!(Math.abs(z) >= 5 && fr >= .82)) continue;
        // her yanda (8 dilim) aynı yönde kenar olmalı: köşe / tek duvar daire sayılmaz
        const ds = N / 8; if (sek.some(v => v / ds * Math.sign(s) < .35 * Math.abs(s))) continue;
        C.push({x, y, rp, r, z, fr, sc: Math.abs(z) * fr * Math.sqrt(rp)});
      }
    }
    C.sort((a, b) => b.sc - a.sc); const S = [];
    const cz = (CZ && CZ.cizgi || []).map(z => ({c: Math.cos(z.t * RD), s: Math.sin(z.t * RD), r: z.r, p0: z.p0, p1: z.p1}));
    const ustunde = q => cz.some(z => Math.abs(q.x * z.c + q.y * z.s - z.r) * m < Math.max(1, q.r * .6) && (() => { const p = -q.x * z.s + q.y * z.c; return p > z.p0 - 1 / m && p < z.p1 + 1 / m; })());
    for (const q of C) { if (S.some(p => Math.hypot(p.x - q.x, p.y - q.y) < Math.max(p.rp, q.rp)) || ustunde(q)) continue; S.push(q); if (S.length >= 25) break; }
    return S.map((q, n) => { const P0 = tam(F, K, q.x, q.y), [lat, lon] = F.pll(...P0), [X, Y] = F.pXY(...P0), cap = 2 * q.r;
      return {tur: "HALKA", ad: "HALKA-" + (n + 1), r: q.r, z: q.z, fr: q.fr, w: cap, h: cap, lat, lon, X, Y, puan: q.sc, kat: ["FOTO"], koyu: q.z > 0,
        ne: `${cap} m çaplı daire, ${q.z > 0 ? "ortası koyu (dışı açık): kuyu ağzı, çukur, dolgulu eski çukur ya da ağaç tepesi olabilir" : "ortası açık (dışı koyu): höyük / kurgan tepesi, harman yeri, taş yığını ya da yuvarlak yapı olabilir"}` + (cap >= 12 ? "; büyük daire: kurgan / höyük, eski harman ya da hayvan ağılı olabilir" : "")}; });
  }

  // ---------- görünümler ----------
  function ozdeg(M) {   // 3×3 simetrik matris: Jacobi
    const a = M.map(r => r.slice()), V = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    for (let it = 0; it < 60; it++) {
      let p = 0, q = 1, mx = Math.abs(a[0][1]); if (Math.abs(a[0][2]) > mx) { p = 0; q = 2; mx = Math.abs(a[0][2]); } if (Math.abs(a[1][2]) > mx) { p = 1; q = 2; mx = Math.abs(a[1][2]); }
      if (mx < 1e-10) break;
      const th = .5 * Math.atan2(2 * a[p][q], a[q][q] - a[p][p]), c = Math.cos(th), s = Math.sin(th);
      for (let k = 0; k < 3; k++) { const x = a[k][p], y = a[k][q]; a[k][p] = c * x - s * y; a[k][q] = s * x + c * y; }
      for (let k = 0; k < 3; k++) { const x = a[p][k], y = a[q][k]; a[p][k] = c * x - s * y; a[q][k] = s * x + c * y; }
      for (let k = 0; k < 3; k++) { const x = V[k][p], y = V[k][q]; V[k][p] = c * x - s * y; V[k][q] = s * x + c * y; }
    }
    return {l: [a[0][0], a[1][1], a[2][2]], V};
  }
  function alanIci(F, x, y) { return x >= F.ax0 && x < F.ax1 && y >= F.ay0 && y < F.ay1; }
  function gorunum(F, tur) {   // RGBA Uint8ClampedArray (Wp×Hp), alanın dışı saydam
    const {Wp, Hp, D} = F, N = Wp * Hp, O = new Uint8ClampedArray(4 * N);
    if (tur === "dstretch") {
      let n = 0; const mu = [0, 0, 0], C = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
      for (let y = Math.max(0, F.ay0 | 0); y < Math.min(Hp, F.ay1); y += 2) for (let x = Math.max(0, F.ax0 | 0); x < Math.min(Wp, F.ax1); x += 2) { const o = 4 * (y * Wp + x); for (let a = 0; a < 3; a++) mu[a] += D[o + a]; n++; }
      for (let a = 0; a < 3; a++) mu[a] /= Math.max(1, n);
      for (let y = Math.max(0, F.ay0 | 0); y < Math.min(Hp, F.ay1); y += 2) for (let x = Math.max(0, F.ax0 | 0); x < Math.min(Wp, F.ax1); x += 2) { const o = 4 * (y * Wp + x); for (let a = 0; a < 3; a++) for (let b = a; b < 3; b++) C[a][b] += (D[o + a] - mu[a]) * (D[o + b] - mu[b]); }
      for (let a = 0; a < 3; a++) for (let b = a; b < 3; b++) { C[a][b] /= Math.max(1, n - 1); C[b][a] = C[a][b]; }
      const {l, V} = ozdeg(C), hedef = 48, M = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
      for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) for (let k = 0; k < 3; k++) M[a][b] += V[a][k] * hedef / Math.sqrt(Math.max(1e-3, l[k])) * V[b][k];
      for (let i = 0; i < N; i++) { const o = 4 * i, x = i % Wp, y = (i / Wp) | 0; if (!alanIci(F, x, y)) continue; const v = [D[o] - mu[0], D[o + 1] - mu[1], D[o + 2] - mu[2]]; for (let a = 0; a < 3; a++) O[o + a] = 128 + M[a][0] * v[0] + M[a][1] * v[1] + M[a][2] * v[2]; O[o + 3] = 255; }
    } else if (tur === "gli") {
      const g = new Float32Array(N), smp = [];
      for (let i = 0; i < N; i++) { const o = 4 * i; g[i] = (2 * D[o + 1] - D[o] - D[o + 2]) / (2 * D[o + 1] + D[o] + D[o + 2] + 1); const x = i % Wp, y = (i / Wp) | 0; if (!(x % 3) && !(y % 3) && alanIci(F, x, y)) smp.push(g[i]); }
      smp.sort((a, b) => a - b); const md = smp[smp.length >> 1] || 0, s = Math.max(.004, (smp.map(v => Math.abs(v - md)).sort((a, b) => a - b)[smp.length >> 1] || .01) * 1.4826);
      for (let i = 0; i < N; i++) { const o = 4 * i, x = i % Wp, y = (i / Wp) | 0; if (!alanIci(F, x, y)) continue; const z = Math.max(-1, Math.min(1, (g[i] - md) / s / 3));
        if (z >= 0) { O[o] = 245 - 225 * z; O[o + 1] = 245 - 60 * z; O[o + 2] = 235 - 215 * z; } else { O[o] = 245 + 0 * z; O[o + 1] = 245 + 130 * z; O[o + 2] = 235 + 205 * z; } O[o + 3] = 255; }
    } else {   // kabartma: yerel parlaklık farkı, gri
      const d = yerelFark(F), s = F.sg;
      for (let i = 0; i < N; i++) { const o = 4 * i, x = i % Wp, y = (i / Wp) | 0; if (!alanIci(F, x, y)) continue; const v = 128 + 128 * Math.max(-1, Math.min(1, d[i] / s / 4)); O[o] = O[o + 1] = O[o + 2] = v; O[o + 3] = 255; }
    }
    return O;
  }
  G.UZB = {lekeAra, kenar, cizgiBul, halkaBul, yaySil, gorunum, ozdeg, yerelFark};
})(typeof window !== "undefined" ? window : globalThis);
