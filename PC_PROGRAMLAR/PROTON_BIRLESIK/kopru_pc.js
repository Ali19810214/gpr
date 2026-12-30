// KÜRE+ ⇄ PROTON BİRLEŞİK köprüsü (B2.7, 29.12.2026): KÜRE+ bilgisayardaki programın içinde açılınca
// Proton'a tarayıcıyla değil programın kendi COM bağlantısıyla bağlanır; kayıtlar PROTON_CEKIMLER'e yazılır (iki programda da açılır).
"use strict";
(function () {
const al = async y => (await fetch(y, {cache: "no-store"})).json(); let akis = null, bagliPC = false, istek = false;
function durum(o) { bagliPC = !!o.ok; PORT = bagliPC ? {pc: true} : null; if (DENEME) return; bagDurum(bagliPC ? "Bağlı · Proton " + (o.port || "") : istek && o.m ? "Bağlanıyor… " + o.m : "Bağlı değil", bagliPC); }
function akisAc() { if (akis) return; akis = new EventSource("/api/akis"); akis.onmessage = e => { const o = JSON.parse(e.data); if (o.t === "durum") durum(o); else if (o.t === "s" && !DENEME) { if (!bagliPC) durum({ok: true, port: ""}); for (const s of o.l) { SATIR_SAY++; try { satirGeldi(s); } catch (x) { SON_HATA = "işleme: " + x.message; } } } else if (o.t === "kure" || o.t === "program") uyar((o.t === "kure" ? "KÜRE+ " : "PROTON BİRLEŞİK ") + o.s + " indi: programı kapatıp açınca gelir", 8); }; }
baglan = async function () { DENEME_DUR(); istek = true; akisAc(); if (bagliPC) return; bagDurum("Bağlanıyor… Proton aranıyor", false); let r = {}; try { r = await al("/api/otobul"); } catch (e) {} if (!r.port) { bagDurum("Bağlanamadı – cihaz açık mı? Tekrar bas", false); return; } if (!bagliPC) await al("/api/baglan?port=" + encodeURIComponent(r.port)); };
const kes = async () => { istek = false; try { await al("/api/kes"); } catch (e) {} bagliPC = false; PORT = null; bagDurum("Bağlı değil", false); };
baglantiKes = async function () { if (document.hidden || !bagliPC) return; return kes(); };   // pencere küçülünce bağlantı kopmaz
otoBaglan = async function () { if (AY.otoBag) baglan(); }; serialYok = () => {};
$("mKes").onclick = kes; $("bagDurum").onclick = () => bagliPC ? uyar("Bağlı. Kesmek için Bağlantıyı Kes", 3) : baglan();
// B3.5: eğim payı orijinaldeki gibi (cihaz elde düz tutulunca tüpler 17,4° aşağı bakar; orijinalin pitch / sonar_m kaydıyla sınandı)
if (!localStorage.getItem("egim_b35")) { localStorage.setItem("egim_b35", "1"); if (!KAL.egim_ofset) { KAL.egim_ofset = 17.426834679517086; yaz("proton_kal", KAL); } }
// kayıtlar: eğim dosyadaki ham ivmeden yeniden hesaplanır (eski kayıtlarda işaret tersti)
{ const _c = csvAc; csvAc = function (m, ad) { try { const L = m.replace(/^\uFEFF/, "").split(/\r?\n/), b = L[0].split(";"), ie = b.indexOf("egim"), ih = b.indexOf("ham_1");
    if (ie >= 0 && ih >= 0) for (let i = 1; i < L.length; i++) { const c = L[i].split(";"), x = +c[ih], y = +c[ih + 1], z = +c[ih + 2], n = Math.hypot(x, y, z); if (n > 500 && n < 1600) { c[ie] = acilar(c.slice(ih, ih + 15).map(Number)).egim.toFixed(2); L[i] = c.join(";"); } } m = L.join("\n"); } catch (e) {} return _c.call(this, m, ad); }; }
akisAc(); setInterval(async () => { try { const d = await al("/api/durum"); if (d.konum) GPS = {lat: d.konum.lat, lon: d.konum.lon, acc: d.konum.acc || 5, t: Date.now()}; } catch (e) {} }, 3000);
// kayıt: zip yerine açık klasör
const b64 = u => { let s = ""; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); };
async function diske(blob, ad) { const z = zipOku(await blob.arrayBuffer()), dosyalar = Object.keys(z).map(n => ({ad: n, b64: b64(z[n])})); if (window.TP_EK) try { for (const d of TP_EK(ad.replace(/\.zip$/i, ""), z)) dosyalar.push({ad: d.ad, b64: b64(d.veri)}); } catch (e) { uyar("tpgz yazılamadı: " + e.message, 6); } if (!dosyalar.length) throw new Error("dosya yok");
  const r = await (await fetch("/api/kaydet", {method: "POST", body: JSON.stringify({klasor: ad.replace(/\.zip$/i, ""), dosyalar})})).json(); if (!r.ok) throw new Error(r.m); return r.yol; }
{ const _d = dbYaz; dbYaz = async function (o) { const s = await _d(o); if (o && o.zip && o.ad) try { uyar("Kaydedildi: " + await diske(o.zip, o.ad), 6); } catch (e) { uyar("Klasöre yazılamadı: " + e.message, 8); } return s; }; }
{ const _p = paylas; paylas = async function (blob, ad, c) { if (!/\.zip$/i.test(ad || "")) return _p(blob, ad, c); try { uyar("Kaydedildi: " + await diske(blob, ad), 6); } catch (e) { return _p(blob, ad, c); } }; }
// aç: PROTON_CEKIMLER listesi
{ const kutu = document.querySelector("#pAc .kutu"), d = document.createElement("div"); d.id = "pcListe"; d.style.cssText = "max-height:38vh;overflow:auto;margin:8px 0"; kutu.insertBefore(d, $("acListe"));
  const _a = pAc; pAc = function (id) { if (id === "pAc") al("/api/liste").then(o => { d.innerHTML = "<b style='color:#5fffcd;font-size:13px'>Bu bilgisayardaki çekimler</b>" + (o.liste.length ? "" : "<p class='not'>Henüz kayıt yok</p>"); for (const x of o.liste) { const b = document.createElement("button"); b.className = "mb"; b.textContent = "📁 " + x.ad.split(/[\\/]/).pop() + "  ·  " + new Date(x.zaman * 1000).toLocaleString("tr-TR"); b.onclick = async () => { const t = await (await fetch("/api/oku?ad=" + encodeURIComponent(x.ad))).text(); pKapat("pAc"); csvAc(t, x.ad.split(/[\\/]/).pop()); }; d.appendChild(b); } }).catch(() => {}); return _a(id); }; }
addEventListener("message", e => { if (e.origin !== location.origin || !e.data || e.data.tip !== "kureAc") return; const f = new File([e.data.metin], e.data.ad), dt = new DataTransfer(); dt.items.add(f); const i = $("acDosya"); i.files = dt.files; i.onchange({target: i}); });
if (window.top !== window) window.parent.postMessage({tip: "kureHazir"}, location.origin);
})();
