// GPR OTOMATIK - çevrimdışı çalışma + otomatik güncelleme
// s95 (13.12.2026): GR-4 AR ekranına ▶ Çekimi başlat düğmesi (gr4.html 62).
// s94 (11.12.2026): TARAMA ASİSTANI (tarama.html) — Proton Telefon 3.1, 7 hata uyarısı; telefona kaydedilir.
// s93 (07.12.2026): çukur deseni düzeltme (gr4.html 61, gpr.html 69).
// s92 (07.12.2026): GR-4 ÇUKUR DESENİ (gr4.html 60, gpr.html 68).
// s91 (07.12.2026): analizde de NET hacim.
// s90 (07.12.2026): gpr.html NET DİLİM (göç + Hilbert zarfı + toprak hızı).
// s89 (07.12.2026): ortak.html (ORTAK HARİTA) telefona da kaydedilir.
// s80 (04.12.2026): yeni sürüm inince sayfa boştaysa KENDİLİĞİNDEN açılır (sayfalardaki yeniSurumJs); bakış aralığı 1 dk.
// s77 (04.12.2026): ÖNCE TELEFONDAKİ KOPYA. Program internetsiz de, zayıf internette de BEKLEMEDEN anında açılır.
//   Yeni sürüm arka planda indirilir (internet varsa); inince ekranda "🆕 Yeni sürüm indi" çıkar, bir sonraki açılışta o açılır.
//   Önceden (s69) her açılışta önce internet deneniyordu: zayıf/yok internette 6 sn'ye kadar bekleme ve takılma oluyordu.
const KUTU = "gpr-otomatik";
const KARO = "harita-karolari"; // uydu karoları: bir kez bakılan yer internetsiz de görünür (en fazla ~4000 karo)
const DOSYALAR = ["./", "./index.html", "./gpr.html", "./gr4.html", "./harita.html", "./ortak.html", "./dedektor.html", "./4D_NORMAL.html", "./4D_PRO.html", "./proton.html", "./tarama.html", "./proton.webmanifest", "./proton-192.png", "./proton-512.png", "./proton-180.png", "./manifest.json", "./dedektor.webmanifest", "./dedektor-192.png", "./dedektor-512.png", "./simge-192.png", "./simge-512.png"];
const anahtarOf = u => u.origin + (u.pathname.endsWith("/") ? u.pathname + "index.html" : u.pathname);
// internetten al, ama en çok 25 sn bekle (takılan bağlantı programı asla bekletmez: bu sadece arka planda)
function agdan(u) {
  const ac = new AbortController(), z = setTimeout(() => ac.abort(), 25000);
  return fetch(u.origin + u.pathname + "?_=" + Date.now(), { cache: "no-store", credentials: "same-origin", signal: ac.signal }).finally(() => clearTimeout(z));
}
self.addEventListener("install", e => {
  e.waitUntil(caches.open(KUTU).then(c => Promise.all(DOSYALAR.map(d => { const u = new URL(d, self.registration.scope);
    return agdan(u).then(r => r.ok && c.put(anahtarOf(u), r)).catch(() => {}); }))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil((async () => { const c = await caches.open(KUTU);
    for (const k of await c.keys()) { const u = new URL(k.url); if (u.search) await c.delete(k); }
    await self.clients.claim(); })());
});
// arka planda yenile: içerik değiştiyse sakla ve açık sayfalara "yeni sürüm indi" de
const yenileniyor = new Set(), sonBakis = new Map();
async function arkaYenile(u, anahtar, eski) {
  if (yenileniyor.has(anahtar) || Date.now() - (sonBakis.get(anahtar) || 0) < 60000) return;   // aynı dosyaya en çok dakikada bir bak (s80: 5 dk → 1 dk)
  yenileniyor.add(anahtar); sonBakis.set(anahtar, Date.now());
  try {
    const r = await agdan(u); if (!r || !r.ok) return;
    const c = await caches.open(KUTU);
    const yeniMetin = await r.clone().text();
    let farkli = true;
    if (eski) { try { farkli = (await eski.clone().text()) !== yeniMetin; } catch (er) {} }
    if (!farkli) return;
    await c.put(anahtar, r);
    if (eski && /\.html$/.test(anahtar)) {
      const m = yeniMetin.match(/Sürüm\s+(\d+)/);
      for (const cl of await self.clients.matchAll({ includeUncontrolled: true })) cl.postMessage({ tip: "yeniHazir", sayfa: anahtar.split("/").pop(), surum: m ? m[1] : "" });
    }
  } catch (er) {} finally { yenileniyor.delete(anahtar); }
}
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method === "GET" && u.hostname === "server.arcgisonline.com" && /\/tile\//.test(u.pathname)) { e.respondWith(karoGetir(e.request)); return; }
  if (e.request.method !== "GET" || u.origin !== location.origin) return; // başka siteler: dokunma
  if (u.searchParams.has("_")) return;   // sürüm kontrolü: doğrudan sunucuya, saklanmaz
  e.respondWith((async () => {
    const c = await caches.open(KUTU), anahtar = anahtarOf(u);
    const eski = (await c.match(anahtar)) || (await c.match(anahtar, { ignoreSearch: true }));
    if (eski) { e.waitUntil(arkaYenile(u, anahtar, eski)); return eski; }   // ANINDA telefondaki kopya
    try { const r = await agdan(u); if (r && r.ok) await c.put(anahtar, r.clone()); return r; }
    catch (er) { return new Response("<h2 style='font-family:sans-serif'>İnternet yok ve bu sayfa telefonda kayıtlı değil. İnternet varken bir kez aç.</h2>", { headers: { "Content-Type": "text/html; charset=utf-8" } }); }
  })());
});

async function karoGetir(istek) {
  const c = await caches.open(KARO), var_ = await c.match(istek.url);
  if (var_) return var_;
  try {
    const ac = new AbortController(), z = setTimeout(() => ac.abort(), 8000);
    const r = await fetch(istek, { signal: ac.signal }).finally(() => clearTimeout(z));
    if (r && (r.ok || r.type === "cors") && r.type !== "opaque") { c.put(istek.url, r.clone()).then(async () => { if (Math.random() < 0.03) { const k = await c.keys(); for (let i = 0; i < k.length - 4000; i++) await c.delete(k[i]); } }).catch(() => {}); }
    return r;
  } catch (er) { return var_ || Response.error(); }
}
