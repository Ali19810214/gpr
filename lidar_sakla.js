/* 📥 İNTERNETSİZ (s360): bakılan her lidar yeri ve lazer verisi cihazın kendi hafızasında (IndexedDB) durur; arazide internetsiz açılır. En çok EN yer, dolunca en eskisi silinir */
(function (K) {
"use strict";
const EN = 30; let dbP = null; const db = () => dbP || (dbP = new Promise((ok, h) => { const r = indexedDB.open("uydu_lidar", 1); r.onupgradeneeded = () => { r.result.createObjectStore("ad", {keyPath: "id"}); r.result.createObjectStore("veri"); r.result.createObjectStore("lazer"); }; r.onsuccess = () => ok(r.result); r.onerror = () => { dbP = null; h(r.error); }; }));
const is = async (S, m, f) => { const d = await db(); return new Promise((ok, h) => { const t = d.transaction(S, m); let c; const r = f(...[].concat(S).map(s => t.objectStore(s))); if (r) r.onsuccess = () => { c = r.result; }; t.oncomplete = () => ok(c); t.onerror = t.onabort = () => h(t.error); }); };
const sik = async a => new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer()), ac = async a => new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
// Float32 → 16 bit + fark + gzip
async function pak(v) { if (!v) return null; let a = Infinity, z = -Infinity; for (const x of v) if (x === x) { if (x < a) a = x; if (x > z) z = x; } if (!(z >= a)) return null; const k = (z - a) / 65000 || 1, o = new Uint16Array(v.length); let p = 0; for (let i = 0; i < v.length; i++) { const q = v[i] === v[i] ? Math.round((v[i] - a) / k) : 65535; o[i] = q - p; p = q; } return {a, k, d: await sik(o.buffer)}; }
async function coz(e) { if (!e) return null; const o = new Uint16Array(await ac(e.d)), v = new Float32Array(o.length); let p = 0; for (let i = 0; i < o.length; i++) { p = (p + o[i]) & 65535; v[i] = p === 65535 ? NaN : e.a + p * e.k; } return v; }
const tuv = (W, H) => { const c = document.createElement("canvas"); c.width = W; c.height = H; return c; };
async function koy(R) { const {B, W, H} = R, id = [B.x0, B.x1, B.y0, B.y1].map(v => v.toFixed(8)).join(), V = {}; for (const k of ["h", "z", "t", "b"]) V[k] = await pak(R[k]); if (R.alt) V.alt = await sik(R.alt); if (R.d) { const c = tuv(W, H); c.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(R.d), W, H), 0, 0); V.f = await new Promise(o => c.toBlob(o, "image/jpeg", .9)); }
  const ad = {id, t: Date.now(), B, W, H, mp: R.mp, la: R.la, lo: (R.sinir[0][1] + R.sinir[1][1]) / 2, gen: R.gen, sinir: R.sinir, buyuk: R.buyuk, say: R.say, ag: R.ag, gz: R.gz, gr: R.gr, net: R.net, T: R.T};
  const E = (await liste()).filter(e => e.id !== id), cok = E.slice(EN - 1).map(e => e.id); const yaz = () => is(["ad", "veri"], "readwrite", (a, v) => { for (const i of cok) { a.delete(i); v.delete(i); } a.put(ad); v.put(V, id); }); try { await yaz(); } catch (e) { cok.push(...E.slice(-5).map(q => q.id)); await yaz(); } return id; }
const liste = async () => (await is("ad", "readonly", a => a.getAll())).sort((p, q) => q.t - p.t);
async function yukle(id) { const [a, V] = await Promise.all([is("ad", "readonly", s => s.get(id)), is("veri", "readonly", s => s.get(id))]); if (!a || !V) return null; const R = Object.assign({}, a, {N: a.W * a.H, not: [], TR: [], bit: 1, pk: a.t}); for (const k of ["h", "z", "t", "b"]) { const v = await coz(V[k]); if (v) R[k] = v; } R.alt = V.alt ? new Uint8Array(await ac(V.alt)) : new Uint8Array(R.N); R.m = R.alt; if (V.f) { const i = await createImageBitmap(V.f), g = tuv(a.W, a.H).getContext("2d", {willReadFrequently: true}); g.drawImage(i, 0, 0); R.d = g.getImageData(0, 0, a.W, a.H).data; } return R; }
// görünen yere en uygun saklı yer: ortası içinde olan, genişliği en yakın
async function bul(x, y, w) { const L = (await liste()).filter(a => x > a.B.x0 && x < a.B.x1 && y > a.B.y0 && y < a.B.y1); L.sort((p, q) => Math.abs(Math.log((p.B.x1 - p.B.x0) / w)) - Math.abs(Math.log((q.B.x1 - q.B.x0) / w))); return L[0] || null; }
const sil = id => is(["ad", "veri"], "readwrite", (a, v) => { a.delete(id); v.delete(id); });
const lzKoy = (f, E) => is("lazer", "readwrite", s => { s.put(E, f); }), lzAl = f => is("lazer", "readonly", s => s.get(f)), lzHep = () => is("lazer", "readonly", s => s.getAllKeys());
K.LSAK = {koy, liste, yukle, bul, sil, lzKoy, lzAl, lzHep};
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
})(window);
