// GPR OTOMATIK - çevrimdışı çalışma + otomatik güncelleme
// İnternet varsa her açılışta en yeni sürüm sunucudan alınır (ağ önce), yoksa telefondaki kopya açılır.
const KUTU = "gpr-otomatik";
const DOSYALAR = ["./", "./index.html", "./gpr.html", "./gr4.html", "./manifest.json", "./simge-192.png", "./simge-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(KUTU).then(c => Promise.all(DOSYALAR.map(u => fetch(u, { cache: "no-store" }).then(r => r.ok && c.put(u, r)).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return; // harita karoları vb. dokunma
  e.respondWith((async () => {
    const c = await caches.open(KUTU), anahtar = u.pathname.endsWith("/") ? "./index.html" : e.request;
    const eski = await c.match(anahtar, { ignoreSearch: true });
    try {
      const ag = fetch(u.href, { cache: "no-store", credentials: "same-origin" });
      const r = await (eski ? Promise.race([ag, new Promise((_, no) => setTimeout(() => no("yavas"), 4000))]) : ag);
      if (r && r.ok) {
        const yeniMetin = r.clone();
        c.put(anahtar, r.clone());
        if (eski && /\.html$|\/$/.test(u.pathname)) { // sürüm değiştiyse sayfaya haber ver
          const [a, b] = await Promise.all([eski.clone().text(), yeniMetin.text()]);
          if (a !== b) { const id = e.resultingClientId || e.clientId; // yeni açılan sayfa hazır olunca haber ver
            e.waitUntil(new Promise(ok => setTimeout(async () => { try { const k = id && await self.clients.get(id); (k ? [k] : await self.clients.matchAll()).forEach(x => x.postMessage({ tip: "guncellendi" })); } catch (er) {} ok(); }, 1500))); }
        }
      }
      return r;
    } catch (er) {
      if (eski) { fetch(u.href, { cache: "no-store", credentials: "same-origin" }).then(r => r.ok && c.put(anahtar, r)).catch(() => {}); return eski; }
      return new Response("<h2 style='font-family:sans-serif'>İnternet yok ve bu sayfa telefonda kayıtlı değil. İnternet varken bir kez aç.</h2>", { headers: { "Content-Type": "text/html; charset=utf-8" } });
    }
  })());
});
