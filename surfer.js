/* SURFER GİBİ HESAPLAR (s207): kriging, süzgeçler, renk kabartması, GRD — Surfer menülerindeki adlarla. Izgara = {v: Float64Array, w, h} (0. satır güneyde, Surfer gibi). */
(function (K) {
  const IZ = (w, h) => ({v: new Float64Array(w * h), w, h}), kis = (v, a, b) => Math.min(b, Math.max(a, v));
  const nefes = () => new Promise(r => setTimeout(r));
  // Kriging: doğrusal variogram, noktasal, en yakın k nokta (Surfer'ın hazır ayarı da doğrusal variogramdır)
  async function kriging(P, w, h, x0, x1, y0, y1, k, bil) {
    const n = P.length, G = IZ(w, h), gx = Math.max(1, Math.round(Math.sqrt(n / 3))), gy = gx, ku = Array.from({length: gx * gy}, () => []), hx = (x1 - x0) / gx || 1, hy = (y1 - y0) / gy || 1; k = Math.min(k || 16, n);
    P.forEach((p, i) => ku[kis(Math.floor((p[1] - y0) / hy), 0, gy - 1) * gx + kis(Math.floor((p[0] - x0) / hx), 0, gx - 1)].push(i));
    const m = k + 1, A = Array.from({length: m}, () => new Float64Array(m + 1));
    for (let j = 0; j < h; j++) { for (let i = 0; i < w; i++) { const X = x0 + (x1 - x0) * i / (w - 1), Y = y0 + (y1 - y0) * j / (h - 1), cx = kis(Math.floor((X - x0) / hx), 0, gx - 1), cy = kis(Math.floor((Y - y0) / hy), 0, gy - 1); let B = [];
        for (let r = 0; r <= Math.max(gx, gy); r++) { for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) { if (Math.max(Math.abs(a), Math.abs(b)) !== r) continue; const u = cx + a, v = cy + b; if (u < 0 || v < 0 || u >= gx || v >= gy) continue; for (const q of ku[v * gx + u]) B.push([Math.hypot(P[q][0] - X, P[q][1] - Y), q]); } if (B.length >= k && r >= 1 && B.sort((p, q) => p[0] - q[0])[k - 1][0] <= r * Math.min(hx, hy)) break; }
        B.sort((p, q) => p[0] - q[0]); B = B.slice(0, k); if (B[0][0] < 1e-9) { G.v[j * w + i] = P[B[0][1]][2]; continue; } const c = B.length, M = c + 1;
        for (let a = 0; a < c; a++) { const p = P[B[a][1]]; for (let b = 0; b < c; b++) { const q = P[B[b][1]]; A[a][b] = Math.hypot(p[0] - q[0], p[1] - q[1]); } A[a][c] = 1; A[a][M] = B[a][0]; A[c][a] = 1; } A[c][c] = 0; A[c][M] = 1;
        for (let s = 0; s < M; s++) { let p = s; for (let r = s + 1; r < M; r++) if (Math.abs(A[r][s]) > Math.abs(A[p][s])) p = r; if (Math.abs(A[p][s]) < 1e-14) continue; if (p !== s) { const t = A[p]; A[p] = A[s]; A[s] = t; } for (let r = s + 1; r < M; r++) { const f = A[r][s] / A[s][s]; if (f) for (let q = s; q <= M; q++) A[r][q] -= f * A[s][q]; } }
        const X2 = new Float64Array(M); for (let s = M - 1; s >= 0; s--) { let t = A[s][M]; for (let q = s + 1; q < M; q++) t -= A[s][q] * X2[q]; X2[s] = Math.abs(A[s][s]) < 1e-14 ? 0 : t / A[s][s]; } let z = 0; for (let a = 0; a < c; a++) z += X2[a] * P[B[a][1]][2]; G.v[j * w + i] = z; } if (j % 8 === 0) { bil && bil(j / h); await nefes(); } } return G; }
  const al = (G, x, y, dol) => x < 0 || y < 0 || x >= G.w || y >= G.h ? (dol === undefined ? G.v[kis(y, 0, G.h - 1) * G.w + kis(x, 0, G.w - 1)] : dol) : G.v[y * G.w + x];
  const evr = (G, f) => { const o = IZ(G.w, G.h); for (let y = 0; y < G.h; y++) for (let x = 0; x < G.w; x++) o.v[y * G.w + x] = f(x, y); return o; };
  const turev = (G, aci) => { const a = (aci || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return evr(G, (x, y) => c * (al(G, x + 1, y) - al(G, x - 1, y)) / 2 + s * (al(G, x, y + 1) - al(G, x, y - 1)) / 2); };
  const laplas = G => evr(G, (x, y) => al(G, x + 1, y) + al(G, x - 1, y) + al(G, x, y + 1) + al(G, x, y - 1) - 4 * al(G, x, y));
  const cek = (G, C, dol) => { const t = C.flat().reduce((a, q) => a + q, 0) || 1, r = C.length >> 1; return evr(G, (x, y) => { let s = 0; for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) s += C[b + r][a + r] * al(G, x + a, y + b, dol); return s / t; }); };
  const gauss = (G, n) => { for (let i = 0; i < (n || 1); i++) G = cek(G, [[1, 2, 1], [2, 4, 2], [1, 2, 1]]); return G; };
  // sıra süzgeçleri (Order Statistics): en az, çeyrek, ortanca, en çok, aralık
  function sira(G, sat, sut, tur, dol) { const ry = sat >> 1, rx = sut >> 1, T = new Float64Array(sat * sut); return evr(G, (x, y) => { let n = 0; for (let b = -ry; b <= ry; b++) for (let a = -rx; a <= rx; a++) { const q = x + a, p = y + b; if (q < 0 || p < 0 || q >= G.w || p >= G.h) { if (dol !== undefined) T[n++] = dol; } else T[n++] = G.v[p * G.w + q]; }
      const S = T.subarray(0, n); if (tur === "enaz" || tur === "encok" || tur === "aralik") { let a = Infinity, b = -Infinity; for (const q of S) { if (q < a) a = q; if (q > b) b = q; } return tur === "enaz" ? a : tur === "encok" ? b : b - a; } S.sort(); return tur === "ceyrek" ? S[Math.floor((n - 1) * .25)] : tur === "ortfark" ? G.v[y * G.w + x] - S[n >> 1] : S[n >> 1]; }); }
  // videodaki sıra, aynı ayarlarla
  async function videoZincir(G, bil) { let o = laplas(turev(G, 90)); for (let i = 0; i < 90; i++) { o = sira(o, 9, 7, "ortfark", 0); if (i % 3 === 0) { bil && bil(i / 90); await nefes(); } } const son = laplas(gauss(cek2(o))), ar = sira(son, 7, 7, "aralik", 0), en = sira(ar, 7, 7, "encok", 0); return {son, ar, en, ce: sira(ar, 7, 7, "ceyrek", 0)}; }
  const cek2 = G => evr(G, (x, y) => 4 * al(G, x, y, 0) - al(G, x - 1, y, 0) - al(G, x + 1, y, 0) - al(G, x, y - 1, 0) - al(G, x, y + 1, 0));
  const sinir = G => { let a = Infinity, b = -Infinity; for (const q of G.v) if (Number.isFinite(q)) { if (q < a) a = q; if (q > b) b = q; } return [a, b]; };
  K.HSP = {IZ, kis, kriging, turev, laplas, gauss, sira, videoZincir, sinir, al, evr, nefes};
})(typeof window === "undefined" ? global : window);
