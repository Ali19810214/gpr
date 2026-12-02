// GPR OTOMATIK - çevrimdışı çalışma + otomatik güncelleme (s63b: CDN atlama)
// İnternet varsa her açılışta en yeni sürüm sunucudan alınır (ağ önce), yoksa telefondaki kopya açılır.
const KUTU = "gpr-otomatik";
const KARO = "harita-karolari"; // uydu karoları: bir kez bakılan yer internetsiz de görünür (en fazla ~4000 karo)
const DOSYALAR = ["./", "./index.html", "./gpr.html", "./gr4.html", "./harita.html", "./dedektor.html", "./4D_NORMAL.html", "./4D_PRO.html", "./proton.html", "./proton.webmanifest", "./proton-192.png", "./proton-512.png", "./proton-180.png", "./manifest.json", "./dedektor.webmanifest", "./dedektor-192.png", "./dedektor-512.png", "./simge-192.png", "./simge-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(KUTU).then(c => Promise.all(DOSYALAR.map(u => fetch(u, { cache: "no-store" }).then(r => r.ok && c.put(u, r)).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method === "GET" && u.hostname === "server.arcgisonline.com" && /\/tile\//.test(u.pathname)) { e.respondWith(karoGetir(e.request)); return; }
  if (e.request.method !== "GET" || u.origin !== location.origin) return; // başka siteler: dokunma
  e.respondWith((async () => {
    const c = await caches.open(KUTU), anahtar = u.pathname.endsWith("/") ? "./index.html" : e.request;
    const eski = await c.match(anahtar, { ignoreSearch: true });
    try {
      // sayfalar için GitHub ara belleğini (CDN, 10 dk) atla: adrese zaman eklenir, her seferinde en yeni sürüm gelir
      const taze = /\.html$|\/$/.test(u.pathname) ? u.origin + u.pathname + "?_=" + Date.now() : u.href;
      const ag = fetch(taze, { cache: "no-store", credentials: "same-origin" });
      const r = await (eski ? Promise.race([ag, new Promise((_, no) => setTimeout(() => no("yavas"), 6000))]) : ag);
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
      if (eski) { const id = e.resultingClientId || e.clientId;
        e.waitUntil(fetch(u.origin + u.pathname + "?_=" + Date.now(), { cache: "no-store", credentials: "same-origin" }).then(async r => { if (!r.ok) return; const [a, b2] = await Promise.all([eski.clone().text(), r.clone().text()]); await c.put(anahtar, r);
          if (a !== b2 && /\.html$|\/$/.test(u.pathname)) { const k = id && await self.clients.get(id); (k ? [k] : await self.clients.matchAll()).forEach(x => x.postMessage({ tip: "guncellendi" })); } }).catch(() => {}));
        return eski; }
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
