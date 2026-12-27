/* 📍 KONUMUM (s288): haritada "neredeyim" düğmesi. Basınca GPS açılır, mavi nokta + hata dairesi çıkar, harita ve tarama alanı bulunduğun yere gider; yürüdükçe nokta gelir.
   Konum izni önceden verilmişse sayfa açılınca nokta kendiliğinden görünür (harita ve alan yerinden oynamaz).
   KONUM(har, {git: (enlem, boylam) => alanı taşı, mesgul: () => tarama sürüyor mu, dugme: sayfadaki eski GPS düğmesi, kose, oto}) */
(function (K) {
"use strict";
const st = document.createElement("style"); st.textContent = `.knB{background:rgba(10,20,34,.92);color:#5fd2ff;border:1px solid #2b7fa8;border-radius:8px;padding:8px 11px;font:700 14px system-ui;min-height:40px;cursor:pointer;width:auto;margin:0;white-space:nowrap}.knB.on{background:#1a73e8;color:#fff;border-color:#8ab8ff}
.knM{position:absolute;left:10px;right:10px;bottom:46px;z-index:1200;background:rgba(8,14,24,.95);color:#fff;border:1px solid #ff8a65;border-radius:10px;padding:10px 12px;font:600 14px/1.4 system-ui;cursor:pointer}`; document.head.appendChild(st);
const NEDEN = {1: "Konum izni kapalı. Chrome'da adresin solundaki simgeye dokun → İzinler → Konum → İzin ver, sonra yine 📍 Konumum'a bas.", 2: "Konum bulunamadı. Telefonun Konum'u (GPS) açık mı? Açık havada tekrar dene.", 3: "GPS geç kaldı. Açık havada biraz bekle, tekrar dene."};
K.KONUM = function (har, o) { o = o || {}; const L = K.L, S = {pane: "konum", interactive: false, u3yok: 1};
  if (!har.getPane("konum")) { const p = har.createPane("konum"); p.style.zIndex = 665; p.style.pointerEvents = "none"; }
  let w = null, son = null, nok = null, dai = null, izle = false, gidAcc = Infinity, t0 = 0, istek = false, b = null, mz = 0;
  const yaz = () => { if (!b) return; b.classList.toggle("on", w != null && izle); b.textContent = w != null && !son ? "📍 aranıyor…" : son && w != null ? "📍 ±" + (son.acc < 1000 ? Math.round(son.acc) + " m" : (son.acc / 1000).toFixed(1).replace(".", ",") + " km") : "📍 Konumum"; };
  const soyle = t => { const c = har.getContainer(); c.querySelectorAll(".knM").forEach(e => e.remove()); clearTimeout(mz); if (!t) return; const d = document.createElement("div"); d.className = "knM"; d.textContent = t; L.DomEvent.disableClickPropagation(d); d.addEventListener("click", () => d.remove()); c.appendChild(d); mz = setTimeout(() => d.remove(), 12000); };
  function goster() { const q = [son.lat, son.lon]; if (!nok) { dai = L.circle(q, {...S, radius: son.acc, color: "#4aa3ff", weight: 1, fillColor: "#4aa3ff", fillOpacity: .15}).addTo(har); nok = L.circleMarker(q, {...S, radius: 8, color: "#fff", weight: 3, fillColor: "#1a73e8", fillOpacity: 1}).addTo(har); } else { dai.setLatLng(q).setRadius(son.acc); nok.setLatLng(q); } }
  // alan ancak basınca taşınır; ilk okuma kaba olabilir, 25 sn içinde belirgin iyileşirse bir daha taşınır
  function git() { istek = false; gidAcc = son.acc; if (o.git && !(o.mesgul && o.mesgul())) o.git(son.lat, son.lon); else { if (o.git) soyle("Tarama sürüyor: alan yerinde kaldı, yalnız harita sana döndü."); har.setView([son.lat, son.lon], Math.max(har.getZoom(), 18)); }
    if (son.acc > 100) soyle("Konum kaba: ±" + Math.round(son.acc) + " m. Açık havada bekle, iyileşince kendisi düzeltir."); }
  function geldi(p) { const c = p.coords; son = {lat: c.latitude, lon: c.longitude, acc: c.accuracy}; goster();
    if (istek) git(); else if (izle && Date.now() - t0 < 25000 && son.acc < gidAcc * .6) { if (gidAcc > 100) soyle(""); git(); }
    else if (izle && !har.getBounds().pad(-.15).contains([son.lat, son.lon])) har.panTo([son.lat, son.lon]);
    yaz(); }
  function olmadi(e) { if (e.code === 3 && son) return; if (e.code === 1 || !son) { const sor = istek; dur(); if (sor) soyle(NEDEN[e.code] || e.message); } }
  function ac() { if (w == null) w = navigator.geolocation.watchPosition(geldi, olmadi, {enableHighAccuracy: true, maximumAge: 2000, timeout: 30000}); yaz(); }
  function uyu() { if (w != null) navigator.geolocation.clearWatch(w); w = null; }
  function dur() { uyu(); izle = istek = false; son = null; if (nok) { nok.remove(); dai.remove(); nok = dai = null; } yaz(); }
  function bas() { if (!navigator.geolocation) return soyle("Bu tarayıcıda GPS yok."); soyle(""); if (w != null && izle && son) return dur(); izle = istek = true; t0 = Date.now(); gidAcc = Infinity; ac(); if (son) git(); yaz(); }
  har.on("dragstart", () => { if (izle) { izle = false; yaz(); } });
  document.addEventListener("click", e => { if (izle && !istek && !e.target.closest(".knB,.knM") && har.getContainer().contains(e.target)) { izle = false; yaz(); } }, true);
  let uyudu = false; document.addEventListener("visibilitychange", () => { if (document.hidden) { if (w != null) { uyudu = true; uyu(); } } else if (uyudu) { uyudu = false; ac(); } });
  const C = L.Control.extend({onAdd() { const d = L.DomUtil.create("div"); b = document.createElement("button"); b.type = "button"; b.className = "knB"; b.title = "Bulunduğum yere git"; b.addEventListener("click", bas); d.appendChild(b); L.DomEvent.disableClickPropagation(d); yaz(); return d; }}); new C({position: o.kose || "topright"}).addTo(har);
  if (o.dugme) o.dugme.onclick = bas;
  if (o.oto !== false && navigator.geolocation && navigator.permissions) navigator.permissions.query({name: "geolocation"}).then(r => { if (r.state === "granted" && w == null && !document.hidden) ac(); }).catch(() => {});
  return {bas, dur, durum: () => ({acik: w != null, izle, son})}; };
})(window);
