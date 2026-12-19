/* proton_bag.js — s225: MAGPRO GİBİ'de Proton'u (Bluetooth SPP = Windows'ta COM portu) manyetik sensör olarak kullanır.
   KÜRE+ ile aynı bağlantı: Web Serial 115200, bağlanınca *start, kapanınca *stop. Satır: 15 sayı (12 / 79+ da olur).
   p[6..8] = Proton'un manyetometresi; KÜRE+'nın kalibrasyonu (proton_kal) varsa ondan düzeltilir, yerin alanına (WMM) göre µT'ye çevrilir.
   "Tüp" kaynağında S10 / S13 / S15 kanallarının ortalaması (ham birim) kullanılır. Değer magpro_gibi.js'in ornekGeldi(x, y, z)'sine gider. */
"use strict";
(() => {
  const VAR_OFS = [-100.68953203714754, -175.16488201738107, 609.6952060176123], START = new Uint8Array([42, 115, 116, 97, 114, 116, 13, 10, 0, 42]), STOP = new Uint8Array([42, 115, 116, 111, 112, 13, 10, 0, 42]);
  const P = {port: null, ok: null, kes: false, bagli: false, n: 0, son: 0, olc: null, olcL: [], kay: localStorage.getItem("magpro_prKay") || "mag", hz: 0, hzN: 0, hzT: 0};
  const kal = () => { try { return JSON.parse(localStorage.getItem("proton_kal")) || {}; } catch (e) { return {}; } };
  const dur = t => { const e = document.getElementById("sensDur"); if (e) e.textContent = t; const b = document.getElementById("prBag"); if (b) { b.classList.toggle("v", P.bagli); b.textContent = P.bagli ? "ᛒ Proton bağlı · kes" : "ᛒ PROTON'A BAĞLAN"; } };
  const yerF = () => { try { const c = (window.G && G.konum) || null, la = c ? c.lat : 38.85, lo = c ? c.lon : 66.58; return typeof WMM !== "undefined" ? WMM.alan(la, lo, 0).F / 1000 : 52.5; } catch (e) { return 52.5; } };
  async function yaz(b) { try { if (!P.port || !P.port.writable) return; const w = P.port.writable.getWriter(); try { await w.write(b); } finally { w.releaseLock(); } } catch (e) {} }
  function satir(s) { const n = s.replace(/\r/g, "").trim().split(/[,;\s]+/).filter(Boolean).map(Number); if (n.length < 9 || n.some(x => !isFinite(x))) return; const p = n.length >= 79 ? n.slice(0, 15) : n; if (p.length !== 15 && p.length !== 12) return;
    const t = performance.now(); P.hzN++; if (t - P.hzT > 1000) { P.hz = Math.round(P.hzN * 1000 / (t - P.hzT || 1)); P.hzN = 0; P.hzT = t; }
    if (P.kay === "tup" && p.length === 15) { const A = [10, 13, 15], v = A.reduce((a, k) => a + p[k - 1], 0) / A.length; ileri(v + 100000, 0, 0, `✓ Proton tüpleri (S10 S13 S15, ham birim) · ${P.hz} Hz`); return; }
    const K = kal(), o = K.mag_ofset || VAR_OFS, sc = K.mag_olcek || [1, 1, 1], m = [0, 1, 2].map(i => (p[6 + i] - o[i]) * sc[i]);
    if (!P.olc) { P.olcL.push(Math.hypot(...m)); dur(`ᛒ Proton bağlı · ölçek alınıyor ${P.olcL.length}/40 — cihazı sabit tutun`); if (P.olcL.length < 40) return; const s = P.olcL.slice().sort((a, b) => a - b), md = s[s.length >> 1] || 1; P.olc = yerF() / md; P.olcL = []; }
    ileri(m[0] * P.olc, m[1] * P.olc, m[2] * P.olc, `✓ Proton manyetometresi (Bluetooth) · ${P.hz} Hz`); }
  function ileri(x, y, z, yazi) { P.n++; P.son = performance.now(); if (!S.var || !P.bagliYaz) { S.var = true; P.bagliYaz = true; dur(yazi); } else if (P.n % 30 === 0) dur(yazi); ornekGeldi(x, y, z); }
  async function dongu(port) { P.kes = false; P.port = port;
    try { await port.open({baudRate: 115200, bufferSize: 16384}); } catch (e) { dur("⚠ Proton açılamadı: " + (e.name === "InvalidStateError" ? "port başka yerde açık (KÜRE+ / Tepe Göz'ü kapatın)" : e.name === "NetworkError" ? "cihaz cevap vermiyor — Proton açık mı, Bluetooth eşli mi?" : e.message)); P.port = null; return; }
    P.bagli = true; P.olc = null; P.olcL = []; P.bagliYaz = false; dur("ᛒ Proton bağlandı · veri bekleniyor…"); await yaz(START); if (typeof bip === "function") { sesHazir(); bip(1200); }
    const dec = new TextDecoder(); let buf = "";
    try { while (port.readable && !P.kes) { P.ok = port.readable.getReader(); try { for (;;) { const {value, done} = await P.ok.read(); if (done) break; buf += dec.decode(value, {stream: true}); let i; while ((i = buf.indexOf("\n")) >= 0) { const s = buf.slice(0, i); buf = buf.slice(i + 1); try { satir(s); } catch (e) {} } if (buf.length > 8000) buf = ""; } } finally { try { P.ok.releaseLock(); } catch (e) {} P.ok = null; } } } catch (e) { dur("⚠ Proton bağlantısı koptu — yeniden bağlanın"); }
    try { await port.close(); } catch (e) {} P.bagli = false; P.port = null; S.var = false; if (!P.kes) dur("⚠ Proton bağlantısı koptu — ᛒ ile yeniden bağlanın"); else dur("Proton bağlı değil"); }
  async function kes() { P.kes = true; await yaz(STOP); try { if (P.ok) await P.ok.cancel(); } catch (e) {} }
  async function baglan() { if (P.bagli) { kes(); return; }
    if (!("serial" in navigator)) { dur("⚠ Bu tarayıcı Bluetooth/COM portu açamıyor — bilgisayarda Chrome ya da Edge kullanın"); return false; }
    let port; try { port = await navigator.serial.requestPort(); } catch (e) { if (e.name === "SecurityError") dur("⚠ Bu pencere COM portu açamıyor: MAGPRO GİBİ'yi ayrı sekmede açın"); else if (e.name !== "NotFoundError") dur("⚠ " + e.message); else dur("Port seçilmedi. Listede Proton'un Bluetooth COM portunu seçin (ör. COM3 · Standard Serial over Bluetooth link)"); return false; }
    dongu(port); return true; }
  addEventListener("pagehide", () => { if (P.bagli) yaz(STOP); });
  // veri kesilirse sensör yok sayılsın (0 kaydedilmesin)
  setInterval(() => { if (P.bagli && P.n && performance.now() - P.son > 2500) { S.var = false; P.bagliYaz = false; dur("⚠ Proton'dan veri gelmiyor — cihaz açık mı, Manyetik modda mı?"); } }, 1000);
  function kur() { const a = document.getElementById("csvAc"); if (!a || document.getElementById("prBag")) return; const b = document.createElement("button"); b.className = "d"; b.id = "prBag"; b.onclick = () => { sesHazir(); baglan(); };
    const k = document.createElement("select"); k.id = "prKay"; k.className = "d"; k.title = "Proton'un hangi ölçümü kullanılsın"; k.innerHTML = `<option value="mag">Proton: manyetometre (µT)</option><option value="tup">Proton: tüpler S10·S13·S15 (ham)</option>`; k.value = P.kay; k.onchange = () => { P.kay = k.value; localStorage.setItem("magpro_prKay", P.kay); S.taban = NaN; P.olc = null; P.olcL = []; };
    a.after(b, k); dur(document.getElementById("sensDur").textContent); if (!("Magnetometer" in window) && !window.Android && "serial" in navigator) dur("Bilgisayar: Proton'u Bluetooth ile eşleyin, ᛒ PROTON'A BAĞLAN'a basın"); }
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", kur); else kur();
  window.PROTON = {baglan, kes, durum: () => ({bagli: P.bagli, n: P.n, hz: P.hz, kay: P.kay, olc: P.olc}), _satir: satir};
})();
