// GPR OTOMATIK - çevrimdışı çalışma + otomatik güncelleme (s69: tek kopya, uçak modunda da en son sürüm)
// İnternet varsa her açılışta en yeni sürüm sunucudan alınır (ağ önce), yoksa telefondaki kopya açılır.
const KUTU = "gpr-otomatik";
const KARO = "harita-karolari"; // uydu karoları: bir kez bakılan yer internetsiz de görünür (en fazla ~4000 karo)
const DOSYALAR = ["./", "./index.html", "./gpr.html", "./gr4.html", "./harita.html", "./dedektor.html", "./4D_NORMAL.html", "./4D_PRO.html", "./proton.html", "./proton.webmanifest", "./proton-192.png", "./proton-512.png", "./proton-180.png", "./manifest.json", "./dedektor.webmanifest", "./dedektor-192.png", "./dedektor-512.png", "./simge-192.png", "./simge-512.png"];
// s69: her sayfa TEK anahtarla saklanır (adresteki ?… atılır). Önceden ?g= / ?_= ile ayrı kopyalar birikiyordu,
// uçak modunda eski kopya (ör. 2.4) açılıyordu. Kendiliğinden sayfa yenileme mesajı da kaldırıldı.
const anahtarOf = u => u.origin + (u.pathname.endsWith("/") ? u.pathname + "index.html" : u.pathname);
self.addEventListener("install", e => {
  e.waitUntil(caches.open(KUTU).then(c => Promise.all(DOSYALAR.map(d => { const u = new URL(d, self.registration.scope);
    return fetch(u.origin + u.pathname + "?_=" + Date.now(), { cache: "no-store" }).then(r => r.ok && c.put(anahtarOf(u), r)).catch(() => {}); }))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil((async () => { const c = await caches.open(KUTU);
    for (const k of await c.keys()) { const u = new URL(k.url); if (u.search) await c.delete(k); }   // eski ?'li kopyaları sil
    await self.clients.claim(); })());
});
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method === "GET" && u.hostname === "server.arcgisonline.com" && /\/tile\//.test(u.pathname)) { e.respondWith(karoGetir(e.request)); return; }
  if (e.request.method !== "GET" || u.origin !== location.origin) return; // başka siteler: dokunma
  if (u.searchParams.has("_")) return;   // sürüm kontrolü: doğrudan sunucuya, saklanmaz
  e.respondWith((async () => {
    const c = await caches.open(KUTU), anahtar = anahtarOf(u);
    const eski = (await c.match(anahtar)) || (await c.match(anahtar, { ignoreSearch: true }));
    try {
      const ag = fetch(u.origin + u.pathname + "?_=" + Date.now(), { cache: "no-store", credentials: "same-origin" });   // GitHub ara belleğini atla
      const r = await (eski ? Promise.race([ag, new Promise((_, no) => setTimeout(() => no("yavas"), 6000))]) : ag);
      if (r && r.ok) await c.put(anahtar, r.clone());
      else if (eski) return eski;
      return r;
    } catch (er) {
      if (eski) { e.waitUntil(fetch(u.origin + u.pathname + "?_=" + Date.now(), { cache: "no-store" }).then(r => r.ok && c.put(anahtar, r)).catch(() => {})); return eski; }
      return new Response("<h2 style='font-family:sans-serif'>İnternet yok ve bu sayfa telefonda kayıtlı değil. İnternet varken bir kez aç.</h2>", { headers: { "Content-Type": "text/html; charset=utf-8" } });
    }
  })());
});

async function karoGetir(istek) {
  const c = await caches.open(KARO), var_ = await c.match(istek.url);
  if (var_) return var_;
  try {
    const r = await fetch(istek);
    if (r && (r.ok || r.type === "cors") && r.type !== "opaque") { c.put(istek.url, r.clone()).then(async () => { if (Math.random() < 0.03) { const k = await c.keys(); for (let i = 0; i < k.length - 4000; i++) await c.delete(k[i]); } }).catch(() => {}); }
    return r;
  } catch (er) { return var_ || Response.error(); }
}
