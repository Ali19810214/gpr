/* 🛰 CASUS UYDU FOTOĞRAFLARI (s385): Amerika'nın CORONA uyduları, 1964–1971, yerde 2–3 m.
   Kaynak: Corona Atlas & Referencing System, CAST, University of Arkansas / U.S. Geological Survey, CC BY-SA 4.0. Resimler onların açık WMS servisinden gelir.
   casus/liste.json = Özbekistan üstündeki geçişler ve dolu yerleri (araclar/casus/liste.py, GitHub robotu).
   CASUS.bul(la, lo) → [{n, ad, t, url(la0, lo0, la1, lo1, W, H)}] */
(function (K) {
"use strict";
const AY = {"1010": [1964, "Eyl"], "1011": [1964, "Eki"], "1023": [1965, "Ağu"], "1043": [1967, "Ağu"], "1109": [1970, "Mar"], "1110": [1970, "May"], "1115": [1971, "Eyl"]}, W = "https://geoserve.cast.uark.edu/geoserver/corona/wms", R = 6378137, X = lo => lo * Math.PI / 180 * R, Y = la => Math.log(Math.tan(Math.PI / 4 + la * Math.PI / 360)) * R;
let P = null; const liste = () => P || (P = fetch("casus/liste.json?v=387").then(r => { if (!r.ok) throw new Error("liste " + r.status); return r.json(); }).catch(e => { P = null; throw e; }));
// maske satırı: başına 1 konmuş onaltılık sayı
const dolu = (e, la, lo) => { const x = Math.floor((lo - e.b[0]) / (e.b[2] - e.b[0]) * e.w), y = Math.floor((e.b[3] - la) / (e.b[3] - e.b[1]) * e.h); if (x < 0 || y < 0 || x >= e.w || y >= e.h) return false; return ((BigInt("0x" + e.m[y]) >> BigInt(e.w - 1 - x)) & 1n) === 1n; };
const url = n => (x0, y0, x1, y1, w, h) => `${W}?service=WMS&version=1.1.1&request=GetMap&layers=corona:${n}&styles=&srs=EPSG:3857&bbox=${[x0, y0, x1, y1].map(v => v.toFixed(2)).join()}&width=${w}&height=${h}&format=image/png&transparent=true`;
async function bul(la, lo) { const L = await liste(); return L.filter(e => dolu(e, la, lo)).map(e => { const a = AY[e.n.slice(0, 4)] || [0, ""], u = url(e.n); return {n: e.n, yil: a[0], ad: `${a[1]} ${a[0]}`.trim(), t: a[0] + "-06-01", url3857: u, url: (g, b, k, d, w, h) => u(X(b), Y(g), X(d), Y(k), w, h)}; }).sort((p, q) => p.yil - q.yil); }
K.CASUS = {bul, liste, dolu};
})(window);
