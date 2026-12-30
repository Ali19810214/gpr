/* MAGPRO GİBİ (s168) — MagPro Pro 3D telefon uygulaması + MagPro PC (V4 analiz, 3D DEM istasyonu) gibi. Kendi kodumuz.
   Ölçüm: telefon manyetometresi (Generic Sensor API: Magnetometer) |B| µT; Tare = 100 örnek ortalaması; uyarlamalı EMA (|Δ|>0.18 → 0.85, değilse 0.35);
   gösterim = kazanç × (EMA − taban), ölü bölge, ±150 sınır. CSV'de ham Δ da saklanır. Derinlik: yarı-genişlik yöntemi (tahmini).
   UYDU ÜZERİNDE ÇEKİM: magpro_uydu.js (s173); ızgaranın haritadaki yeri G.konum = {lat, lon (0,0 hücresinin ortası), aci (ileri yönün kuzeyden saat yönünde açısı)}.
   DEM: Terrarium yükseklik karoları (AWS, z15), fotoğraf: Esri (UY.alanResmi). */
"use strict";
const $ = id => document.getElementById(id);
const SURUM = "18";
const kay = (k, v) => { try { localStorage.setItem("magpro_" + k, JSON.stringify(v)); } catch (e) {} };
const oku = (k, v) => { try { const s = localStorage.getItem("magpro_" + k); return s ? JSON.parse(s) : v; } catch (e) { return v; } };
const bildir = (t, sn) => { const b = $("bildir"); b.textContent = t; b.style.display = "block"; clearTimeout(bildir.t); bildir.t = setTimeout(() => b.style.display = "none", (sn || 2.5) * 1000); };
const kis = (v, a, b) => Math.min(b, Math.max(a, v));
const fmt = (v, n = 1) => Number.isFinite(v) ? (v >= 0 ? "+" : "") + v.toFixed(n) : "—";
const DPR = () => Math.min(2, devicePixelRatio || 1);
function tuval(c, h) { const r = c.getBoundingClientRect(), K = DPR(), W = Math.max(10, Math.round(r.width * K)), Hh = Math.round((h || r.height) * K); if (c.width !== W || c.height !== Hh) { c.width = W; c.height = Hh; } return [c.getContext("2d"), W, Hh, K]; }
function modal(bas, html) { $("modK").innerHTML = `<h3>${bas}</h3>${html}<div class="sat" style="margin-top:10px"><button class="d y" id="modKap">KAPAT</button></div>`; $("mod").style.display = "flex"; $("modKap").onclick = () => $("mod").style.display = "none"; }
$("mod").onclick = e => { if (e.target.id === "mod") $("mod").style.display = "none"; };
function indir(ad, veri, tip) { if (window.Android && Android.saveFile && typeof veri === "string") { Android.saveFile(ad, veri); return; }
  if (window.Android && Android.saveBase64 && veri instanceof Blob) { const r = new FileReader(); r.onload = () => Android.saveBase64(ad, String(r.result).split(",")[1], veri.type || "application/octet-stream"); r.readAsDataURL(veri); return; }
  const b = veri instanceof Blob ? veri : new Blob([veri], {type: tip || "text/plain"}); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = ad; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); }
async function paylas(ad, veri, tip) { if (window.Android) { indir(ad, veri, tip); return; } try { const f = new File([veri], ad, {type: tip}); if (navigator.canShare && navigator.canShare({files: [f]})) { await navigator.share({files: [f], title: ad}); return; } } catch (e) { if (e.name === "AbortError") return; } indir(ad, veri, tip); }

// ---------------- ayarlar ----------------
const AY = Object.assign({auto: true, gain: 50, mul: 13, smart: false, yuk: 30, adim: 50, db: 10, span: 75, yog: 100, pal: "classic", duz: false, ses: false, esik: 30, uyku: true, otoKay: true}, oku("ayar", {}));
function ayarYaz() {
  $("yAuto").checked = AY.auto; $("yGain").value = AY.gain; $("yMul").value = AY.mul; $("ySmart").checked = AY.smart; $("yYuk").value = AY.yuk; $("yAdim").value = AY.adim;
  $("yDb").value = AY.db; $("ySpan").value = AY.span; $("yYog").value = AY.yog; $("yPal").value = AY.pal; $("yDuz").checked = AY.duz; $("ySes").checked = AY.ses; $("yEsik").value = AY.esik; $("yUyku").checked = AY.uyku; $("yOtoKay").checked = AY.otoKay;
  ayarEt(); }
function ayarEt() { $("yGainY").textContent = "%" + $("yGain").value; $("yMulY").textContent = "×" + $("yMul").value; $("yDbY").textContent = ($("yDb").value / 100).toFixed(2) + " µT"; $("ySpanY").textContent = ($("ySpan").value / 100).toFixed(2) + " µT";
  $("yYogY").textContent = "%" + $("yYog").value; $("yEsikY").textContent = ($("yEsik").value / 15).toFixed(1) + " µT"; $("sesB").classList.toggle("ac", $("ySes").checked); }
["yGain", "yMul", "yDb", "ySpan", "yYog", "yEsik"].forEach(i => $(i).oninput = ayarEt); $("ySes").onchange = ayarEt;
$("yKay").onclick = () => { Object.assign(AY, {auto: $("yAuto").checked, gain: +$("yGain").value, mul: +$("yMul").value, smart: $("ySmart").checked, yuk: +$("yYuk").value, adim: +$("yAdim").value, db: +$("yDb").value, span: +$("ySpan").value, yog: +$("yYog").value, pal: $("yPal").value, duz: $("yDuz").checked, ses: $("ySes").checked, esik: +$("yEsik").value, uyku: $("yUyku").checked, otoKay: $("yOtoKay").checked}); kay("ayar", AY);
  $("anDb").value = AY.db; $("pSec").value = AY.pal; anDurum(); bildir("Ayarlar kaydedildi"); };
$("sesB").onclick = () => { AY.ses = !AY.ses; $("ySes").checked = AY.ses; kay("ayar", AY); ayarEt(); sesHazir(); };
const kazanc = () => AY.auto ? 2.4 : (AY.gain / 100) * AY.mul * 0.7;   // s194: otomatikte 1:1 gerçek µT (önce ×2,3 büyük yazıyordu)

// ---------------- sekmeler ----------------
let AKTIF = "s_cek";
document.querySelectorAll("#sekme button").forEach(b => b.onclick = () => { document.querySelectorAll("#sekme button").forEach(x => x.classList.toggle("ac", x === b)); document.querySelectorAll(".sayfa").forEach(s => s.classList.toggle("ac", s.id === b.dataset.s)); AKTIF = b.dataset.s;
  if (AKTIF === "s_an") anCiz(); if (AKTIF === "s_3d") ucKur(); if (AKTIF === "s_dem") demAc(); if (AKTIF === "s_ars") arsYaz(); if (AKTIF === "s_cek") canliHarCiz(); });
function sekmeGit(id) { document.querySelector(`#sekme button[data-s="${id}"]`).click(); }

// ---------------- sensör ----------------
const S = {L: [], var: false, ham: NaN, taban: NaN, ema: NaN, deg: 0, dHam: 0, tareL: null, akis: [], son: 0};
let sesCtx = null; const sesHazir = () => { if (AY.ses && !sesCtx) try { sesCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} };
function bip(f) { if (!sesCtx) return; const o = sesCtx.createOscillator(), g = sesCtx.createGain(); o.frequency.value = f; g.gain.value = 0.15; o.connect(g); g.connect(sesCtx.destination); o.start(); o.stop(sesCtx.currentTime + 0.075); }
function ornekGeldi(x, y, z) {
  const b = Math.sqrt(x * x + y * y + z * z); S.ham = b; S.xy = [x, y]; S.son = performance.now(); S.L.push([S.son, b]); while (S.L.length && S.son - S.L[0][0] > 400) S.L.shift();
  if (S.tareL) { S.tareL.push(b); const hedef = AY.smart ? 5 : 100; if (AY.smart) $("canliA").textContent = `Referans Alınıyor: ${S.tareL.length} / 5 - Cihazı sabit tutun`;
    if (S.tareL.length >= hedef) { const o = S.tareL.reduce((a, c) => a + c, 0) / S.tareL.length; S.taban = o; S.ema = o; S.tareL2 = S.tareL; S.tareL = null; const gr = Math.sqrt(S.tareL2.reduce((a, c) => a + (c - o) * (c - o), 0) / S.tareL2.length); S.gur = gr; bildir(`⚖ Zemin: ${o.toFixed(2)} µT · gürültü ±${gr.toFixed(2)} µT ✓`, 4); $("canliA").textContent = durumYazi(); } }
  if (!Number.isFinite(S.taban)) { S.taban = b; S.ema = b; }
  const a = Math.abs(b - S.ema) > 0.18 ? 0.85 : 0.35; S.ema += (b - S.ema) * a;
  const k = kazanc(), d = (k / 2.4) * (S.ema - S.taban), db = AY.db / 100; S.dHam = S.ema - S.taban;
  S.deg = kis(Math.abs(d) > db ? d - 0.75 * db * Math.sign(d) : d * 0.25, -150, 150);   // eşikte sıçrama yok
  S.akis.push(S.deg); if (S.akis.length > 400) S.akis.shift();
  const f15 = ((AY.auto ? 5.5 : k) / 4.5) * (b - S.taban), es = AY.esik / 15;
  if (AY.ses && Math.abs(f15) > es && performance.now() - (S.bipT || 0) > kis(600 / (Math.abs(f15) * 1.5 + 1), 40, 600)) { S.bipT = performance.now(); bip(f15 > 0 ? 1400 : 380); }
}
// s172: MAGPRO APK (Android kabuğu) manyetometreyi doğrudan buraya verir: MAGPRO_SENS(x, y, z) µT
window.MAGPRO_SENS = (x, y, z) => { if (!S.var) { S.var = true; $("sensDur").textContent = "✓ Telefonun manyetometresi (MAGPRO uygulaması)"; } ornekGeldi(x, y, z); };
function sensorBaslat() { if (window.Android && Android.magVar) { $("sensDur").textContent = Android.magVar() ? "Manyetometre bağlanıyor…" : "⚠ Bu telefonda manyetometre bulunamadı"; return; }
  if ("Magnetometer" in window) {
    try { const m = new Magnetometer({frequency: 30}); m.addEventListener("reading", () => { S.var = true; ornekGeldi(m.x, m.y, m.z); }); m.addEventListener("error", e => { $("sensDur").textContent = "⚠ Manyetometre: " + (e.error && e.error.name === "NotAllowedError" ? "izin verilmedi" : (e.error && e.error.message) || "hata"); }); m.start(); $("sensDur").textContent = "Manyetometre bağlanıyor…"; setTimeout(() => { if (!S.var) $("sensDur").textContent = "⚠ Manyetometre veri vermiyor — telefonda MAGPRO uygulamasını (APK) kullanın"; else $("sensDur").textContent = "✓ Dahili manyetometre (30 Hz)"; }, 2500); return; } catch (e) { $("sensDur").textContent = "⚠ " + e.message; }
  } else $("sensDur").textContent = "⚠ Bu tarayıcıda manyetometre yok — telefonda MAGPRO uygulamasını (APK) kullanın. CSV açarak analiz yapılabilir.";
}
$("tare").onclick = () => { S.tareL = []; bildir(AY.smart ? "Akıllı sıfırlama: 5 örnek" : "Kalibrasyon başladı... Cihazı 2 saniye sabit tutun"); if (!S.var) bildir("Manyetometre yok — sıfırlanacak veri gelmiyor"); };
$("yKunye").onclick = () => modal("📟 DONANIM KÜNYESİ", `<pre class="r">Sensör      : ${S.var ? "Dahili manyetometre (Generic Sensor API)" : "bulunamadı / izin yok"}
Son |B|     : ${Number.isFinite(S.ham) ? S.ham.toFixed(2) + " µT" : "—"}
Taban (Tare): ${Number.isFinite(S.taban) ? S.taban.toFixed(2) + " µT" : "—"}
Kazanç      : ${kazanc().toFixed(2)} (${AY.auto ? "otomatik" : "elle"})
Tarayıcı    : ${navigator.userAgent}</pre>`);
// canlı değer + sinyal grafiği
function canliDong() {
  requestAnimationFrame(canliDong); const t = performance.now(); if (t - (canliDong.t || 0) < 30) return; canliDong.t = t;   // s290: tam ekran haritada altta kalan grafik çizilmez
  if (AKTIF !== "s_cek" || document.body.classList.contains("uyTam")) return; $("canli").textContent = (S.var ? S.deg.toFixed(1) : "0.0") + " µT";
  { const [g, W, Hh, K] = tuval($("sinyal"), 90); g.fillStyle = "#050b16"; g.fillRect(0, 0, W, Hh); g.strokeStyle = "#1e3a5f"; g.beginPath(); g.moveTo(0, Hh / 2); g.lineTo(W, Hh / 2); g.stroke();
    const A = S.akis, m = Math.max(1, ...A.map(Math.abs)); g.strokeStyle = "#00ffe1"; g.lineWidth = 1.5 * K; g.beginPath(); A.forEach((v, i) => { const x = W - (A.length - 1 - i) * W / 400, y = Hh / 2 - v / m * (Hh / 2 - 4); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); } }

// ---------------- ızgara modeli ----------------
// G = {ad, tarih, nx, ny, dx, dy (m), v: Array(nx*ny) değer (NaN = ölçülmedi), r: ham Δ (isteğe bağlı), kaynak, lat, lon, yuk (cm), sira: ölçüm sırası indeksleri}
let G = null;
const gIdx = (G, x, y) => y * G.nx + x;
function gYeni(nx, ny, dx, dy, ad, kaynak) { return {ad: ad || "Çekim", tarih: new Date().toISOString(), nx, ny, dx, dy, v: new Array(nx * ny).fill(NaN), r: new Array(nx * ny).fill(NaN), kaynak: kaynak || "telefon", yuk: AY.yuk, sira: []}; }
function yeniden(arr, n) { if (!arr.length) return new Array(n).fill(NaN); if (arr.length === 1) return new Array(n).fill(arr[0]); const o = []; for (let i = 0; i < n; i++) { const t = i * (arr.length - 1) / (n - 1), a = Math.floor(t), b = Math.min(arr.length - 1, a + 1), f = t - a; o.push(arr[a] * (1 - f) + arr[b] * f); } return o; }

// s173: ızgaranın haritadaki yeri. Eski kayıtlar: GPS'lilerde ham noktalardan, DEM / coğrafi CSV'de parsel ortasından hesaplanır.
function konumOf(g) { if (!g) return null; if (g.konum) return g.konum; if (g.gps && g.gps.length) return {lat: Math.min(...g.gps.map(p => p.lat)), lon: Math.min(...g.gps.map(p => p.lon)), aci: 0};
  if (Number.isFinite(g.lat) && Number.isFinite(g.lon)) return {lat: g.lat - g.dy * (g.ny - 1) / 2 / 110540, lon: g.lon - g.dx * (g.nx - 1) / 2 / (111320 * Math.cos(g.lat * Math.PI / 180)), aci: 0}; return null; }
function yerLL(k, X, Y) { const a = k.aci * Math.PI / 180, e = X * Math.cos(a) + Y * Math.sin(a), n = -X * Math.sin(a) + Y * Math.cos(a); return [k.lat + n / 110540, k.lon + e / (111320 * Math.cos(k.lat * Math.PI / 180))]; }
function llYer(k, la, lo) { const a = k.aci * Math.PI / 180, e = (lo - k.lon) * 111320 * Math.cos(k.lat * Math.PI / 180), n = (la - k.lat) * 110540; return [e * Math.cos(a) - n * Math.sin(a), e * Math.sin(a) + n * Math.cos(a)]; }
const hedefLL = h => { const k = konumOf(G); return k ? yerLL(k, h.px * G.dx, h.py * G.dy) : null; };
// s218: yön adları ve yerde tarif (başlangıç köşesinden kaç metre hangi yöne)
const YONTAM = ["KUZEY", "KUZEYDOĞU", "DOĞU", "GÜNEYDOĞU", "GÜNEY", "GÜNEYBATI", "BATI", "KUZEYBATI"], yonTam = a => YONTAM[Math.round(((a % 360) + 360) % 360 / 45) % 8];
const yonVar = g => g && !g.dem && !g.yer && !(g.gps && g.gps.length) && !!konumOf(g);   // yürüyüş yönü olan çekim
function yerTarif(h) { const k = G && konumOf(G); if (!k || G.dem || G.yer) return ""; const a = k.aci * Math.PI / 180, X = h.px * G.dx, Y = h.py * G.dy, e = X * Math.cos(a) + Y * Math.sin(a), n = -X * Math.sin(a) + Y * Math.cos(a), L = []; if (Math.abs(n) >= 0.05) L.push(`${Math.abs(n).toFixed(1)} m ${n > 0 ? "kuzeye" : "güneye"}`); if (Math.abs(e) >= 0.05) L.push(`${Math.abs(e).toFixed(1)} m ${e > 0 ? "doğuya" : "batıya"}`); return L.length ? (G.gps && G.gps.length ? "güneybatı köşesinden " : "başlangıç köşesinden ") + L.join(", ") : "tam başlangıç köşesinde"; }
function yonPul(x, K, t, X, Y, don) { x.save(); x.translate(X, Y); if (don) x.rotate(don); x.font = `800 ${12 * K}px system-ui`; const w = x.measureText(t).width + 12 * K; x.fillStyle = /^KUZEY$/.test(t) ? "#dc2626" : "rgba(8,16,32,.88)"; x.fillRect(-w / 2, -9 * K, w, 18 * K); x.strokeStyle = "rgba(255,255,255,.55)"; x.lineWidth = K; x.strokeRect(-w / 2, -9 * K, w, 18 * K); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(t, 0, K * 0.5); x.restore(); }
const hedefLLY = h => { const q = hedefLL(h); return q ? q.map(v => v.toFixed(6)).join(", ") : ""; };

// ---------------- çekim ----------------
const C = {mod: "grid", aktif: false, dur: false, hat: 0, adim: 0, hatV: [], hatR: [], hatlar: [], hatlarR: [], gps: [], t0: 0, hatT0: 0, oto: null, ornT: null, gpsW: null, gpsSon: null, konum: null, sec: null, sonI: null, geri: []};
document.querySelectorAll("#modlar button").forEach(b => b.onclick = () => { if (C.aktif) { bildir("Kayıt devam ediyor! Önce durdurun / kaydedin."); return; } document.querySelectorAll("#modlar button").forEach(x => x.classList.toggle("ac", x === b)); C.mod = b.dataset.m;
  $("ayGrid").style.display = C.mod === "grid" ? "" : "none"; $("aySaha").style.display = C.mod === "saha" ? "" : "none"; $("ayLog").style.display = C.mod === "logger" ? "" : "none"; $("ayGps").style.display = C.mod === "gps" ? "" : "none";
  $("bOrn").style.display = C.mod === "grid" ? "" : "none"; $("bHat").textContent = C.mod === "logger" ? "HAT DÖNÜŞÜ" : C.mod === "gps" ? "▶ SONRAKİ HAT" : "SONRAKİ HAT ➔"; sahaGeo(); if (C.mod === "gps") gpsIzle(); sayacYaz(); });
function sahaGeo() { const w = +$("sW").value, n = +$("sN").value, d = n > 1 ? w / (n - 1) : w, a = +$("sAd").value / 100; $("sGeo").textContent = Math.abs(d - a) < 0.01 ? `✅ Kare Grid: Hatlar arası ${d.toFixed(2)} m` : `⚠️ Asimetrik Grid: Hatlar arası ${d.toFixed(2)} m (adım ${a.toFixed(2)} m)`; }
["sW", "sN", "sAd"].forEach(i => $(i).oninput = sahaGeo);
const durumYazi = () => !C.aktif ? "HAZIR / BEKLEMEDE" : C.dur ? (C.mod === "grid" ? "DURAKLATILDI" : `HAT ${C.hat + 1} BİTTİ - BEKLİYOR`) : `● KAYITTA - HAT ${C.hat + 1} / ${hedefHat()}`;
const hedefHat = () => C.mod === "grid" ? (C.aktif && G ? G.nx : +$("gX").value) : C.mod === "saha" ? +$("sN").value * ($("sYol").value === "c" ? 2 : 1) : C.mod === "logger" ? +$("lN").value : +$("pN").value;
function sayacYaz() { if (sayacYaz.k !== C.aktif) { sayacYaz.k = C.aktif; document.querySelectorAll("#ayGrid input,#ayGrid select,#aySaha input,#aySaha select,#ayLog input,#ayLog select,#ayGps input,#ayGps select").forEach(e => e.disabled = C.aktif); }   // s290: çekim sürerken alan ölçüsü değiştirilemez
  const orn = C.mod === "grid" ? (G && C.aktif ? cift(G) ? C.kc : G.sira.length : 0) : C.hatlar.reduce((a, h) => a + h.length, 0) + C.hatV.length + (C.mod === "gps" ? 0 : 0);
  $("sayac").textContent = `HAT: ${C.aktif ? Math.min(C.hat + 1, hedefHat()) : 0} / ${hedefHat()} | ÖRNEK: ${!C.aktif ? 0 : C.mod === "gps" ? C.gps.length : orn}`; $("durum").textContent = durumYazi(); $("canliA").textContent = durumYazi();
  $("bBas").textContent = C.aktif ? (C.dur ? "▶ DEVAM ET" : "● ÇEKİM…") : "▶ ÇEKİME BAŞLA"; $("bDur").textContent = C.dur ? "▶ DEVAM ET" : "⏸ DURAKLAT"; }
function zamanYaz() { if (!C.aktif) { $("zaman").textContent = ""; return; } const s = Math.round((performance.now() - C.t0) / 1000), hs = Math.round((performance.now() - C.hatT0) / 1000), kil = +$("lKil").value;
  $("zaman").textContent = `Süre: ${s}s` + (C.mod !== "grid" ? ` · Hat: ${hs}s` + (C.mod === "logger" && kil ? (C.kilit ? ` · Hat Süresi Kilitli: ${kil}s` : "") : "") : ""); }
setInterval(zamanYaz, 500);
function cekBaslat(tamam) {
  if (C.aktif) { if (C.dur) duraklat(); return; }
  if (!S.var) { if (window.UCEK) UCEK.sensorYok(); else bildir("⚠ Manyetometre veri vermiyor", 3); return; }   // s175: sensör yokken 0 kaydedilmez
  if (tamam !== true && window.UCEK && UCEK.yonSor(() => cekBaslat(true))) return;   // s218: yön yanlış kaydedilmesin
  C.aktif = true; C.dur = false; C.hat = 0; C.adim = 0; C.hatV = []; C.hatR = []; C.hatlar = []; C.hatlarR = []; C.gps = []; C.t0 = C.hatT0 = performance.now(); C.kilit = 0; C.kc = 0; C.sec = null; C.sonI = null; C.geri = []; C.konum = window.UCEK ? UCEK.konumAl() : null;
  if (C.mod === "grid") { const nx = +$("gX").value, ny = +$("gY").value, a = +$("gAd").value / 100; G = gYeni(nx, ny, a, a, "Grid_" + tarihAd(), "telefon"); G.yol = $("gYol").value; G.konum = C.konum; if ($("gKip").value === "o") otoBasla(); }
  else { G = null; const hz = C.mod === "saha" ? +$("sHz").value : C.mod === "logger" ? +$("lHz").value : +$("pHz").value; C.ornT = setInterval(surekliOrnek, 1000 / kis(hz, 1, 10)); if (C.mod === "gps") gpsIzle(); }
  sayacYaz(); canliHarCiz(); if (window.UCEK) UCEK.basladi(); }
function otoBasla() { clearInterval(C.oto); C.oto = setInterval(() => { if (C.aktif && !C.dur) ornekAl(); }, kis(+$("gSn").value, 0.3, 10) * 1000); }
function surekliOrnek() { if (!C.aktif || C.dur) return; if (C.mod === "gps") { if (!C.gpsSon) return; C.gps.push({lat: C.gpsSon.lat, lon: C.gpsSon.lon, hat: C.hat, v: S.deg, r: S.dHam, t: Date.now()}); }
  else { C.hatV.push(S.deg); C.hatR.push(S.dHam); const kil = +$("lKil").value; if (C.mod === "logger" && kil && C.hat === 0 && (performance.now() - C.hatT0) / 1000 >= kil && !C.kilit) { C.kilit = kil; bildir("1. Hat Süresi Kilitlendi: " + kil + " sn"); }
    if (C.mod === "logger" && C.kilit && (performance.now() - C.hatT0) / 1000 >= C.kilit) sonrakiHat(); }
  sayacYaz(); if (AKTIF === "s_cek") canliHarCiz(); }
// grid modunda bir örnek: yürüyüş sırasına göre hücre
// s179 çift yön: her hat önce gidiş sonra aynı hattan dönüş ölçülür (k = 0 … 2·nx·ny); hücre = iki ölçümün ortalaması
const cift = g => !!g && g.yol === "c";
function ciftKoy(g, i, don, v, r) { const n = g.nx * g.ny; if (!g.gGit) for (const a of ["gGit", "gDon", "rGit", "rDon"]) g[a] = new Array(n).fill(NaN); g[don ? "gDon" : "gGit"][i] = v; g[don ? "rDon" : "rGit"][i] = r; const o = (a, b) => Number.isFinite(a) ? Number.isFinite(b) ? (a + b) / 2 : a : b; g.v[i] = o(g.gGit[i], g.gDon[i]); g.r[i] = o(g.rGit[i], g.rDon[i]); }
// kayıt: telefonun dönüşten gelen sabit farkı bulunur; yalnız tek yönü ölçülmüş hücreler bu farka göre düzeltilir
function ciftBitir(g) { if (!cift(g) || !g.gGit) return; for (const [a, b, h] of [["gGit", "gDon", "v"], ["rGit", "rDon", "r"]]) { const f = g[a].map((q, i) => g[b][i] - q).filter(Number.isFinite), m = f.length ? medyan(f) : 0; if (h === "v") g.fark = f.length ? m : null; g[h] = g[a].map((q, i) => { const w = g[b][i]; return Number.isFinite(q) ? Number.isFinite(w) ? (q + w) / 2 : q + m / 2 : Number.isFinite(w) ? w - m / 2 : g[h][i]; }); } for (const a of ["gGit", "gDon", "rGit", "rDon"]) delete g[a]; }
function hucreSira(G, k) { if (cift(G)) { const j = k % (2 * G.ny); return [Math.floor(k / (2 * G.ny)), j < G.ny ? j : 2 * G.ny - 1 - j]; } const ny = G.ny, x = Math.floor(k / ny), j = k % ny, y = G.yol === "z" && x % 2 ? ny - 1 - j : j; return [x, y]; }
// s173: sıradaki hücre; haritada dokunulan hücre (C.sec) öne geçer, sonra oradan devam edilir
const siraK = (g, i) => { const x = i % g.nx, y = (i / g.nx) | 0; return x * g.ny + (g.yol === "z" && x % 2 ? g.ny - 1 - y : y); };
function sonrakiK(g) { if (cift(g)) return C.kc < 2 * g.nx * g.ny ? C.kc : -1; if (C.sec != null) return C.sec; const n = g.nx * g.ny, alin = new Set(g.sira); if (alin.size >= n) return -1; const son = C.sonI != null ? C.sonI : g.sira.length ? g.sira[g.sira.length - 1] : -1, k0 = son < 0 ? 0 : siraK(g, son) + 1;
  for (let q = 0; q < n; q++) { const k = (k0 + q) % n; if (!alin.has(gIdx(g, ...hucreSira(g, k)))) return k; } return -1; }
// s194: ızgarada hücre değeri = son 0,4 sn'nin ortalaması − taban, eşiksiz (tek okuma gürültüyü hücreye yazıyordu)
function ortDeger() { const L = S.L.filter(q => performance.now() - q[0] <= 400); if (!L.length) return [S.deg, S.dHam]; const r = L.reduce((a, q) => a + q[1], 0) / L.length - S.taban; return [kis(r * kazanc() / 2.4, -150, 150), r]; }
function ornekAl() { if (!C.aktif || C.mod !== "grid" || !G) return; const k = sonrakiK(G); if (k < 0) { bildir("Tarama Tamamlandı, Lütfen Kaydedin veya Sıfırlayın."); return; }
  if (cift(G)) { const ny = G.ny, [x, y] = hucreSira(G, k), i = gIdx(G, x, y), don = Math.floor(k / ny) % 2 === 1; ciftKoy(G, i, don, ...ortDeger()); if (!G.sira.includes(i)) G.sira.push(i); C.kc = k + 1;
    if (C.kc >= 2 * G.nx * ny) { C.hat = G.nx - 1; clearInterval(C.oto); bildir("Tüm hatlar tamamlandı. Kayıt hazırlanıyor…"); setTimeout(cekKaydet, 600); } else { C.hat = Math.floor(C.kc / (2 * ny)); if (C.kc % ny === 0) bildir(don ? `Yeni Hat: ${C.hat + 1}` : `↩ HAT ${C.hat + 1} dönüş`, 1.5); } sayacYaz(); canliHarCiz(); return; }
  const [x, y] = hucreSira(G, k), i = gIdx(G, x, y), yeni = !G.sira.includes(i); C.geri.push([{i, v: G.v[i], r: G.r[i], yeni}]); [G.v[i], G.r[i]] = ortDeger(); if (yeni) G.sira.push(i); C.sonI = i; C.sec = null;
  const s = sonrakiK(G); if (s >= 0) { const h = Math.floor(s / G.ny); if (h !== x) bildir(`Yeni Hat: ${h + 1}`, 1.5); C.hat = h; }
  else { C.hat = G.nx - 1; clearInterval(C.oto); bildir("Tüm hatlar tamamlandı. Kayıt hazırlanıyor…"); setTimeout(cekKaydet, 600); }
  sayacYaz(); canliHarCiz(); }
function sonrakiHat() {
  if (!C.aktif) { bildir("Önce çekimi başlatmalısınız!"); return; }
  if (C.mod === "grid") { if (!G) return; const k = sonrakiK(G), ny = G.ny; if (k < 0) return; if (cift(G)) { if (k % ny || !k) C.kc = (Math.floor(k / ny) + 1) * ny; C.hat = Math.min(G.nx - 1, Math.floor(C.kc / (2 * ny))); sayacYaz(); canliHarCiz(); return; } if (k % ny || !G.sira.length) { const L = []; for (let q = k; q < (Math.floor(k / ny) + 1) * ny; q++) { const i = gIdx(G, ...hucreSira(G, q)); if (!G.sira.includes(i)) { G.sira.push(i); L.push({i, v: NaN, r: NaN, yeni: true}); } C.sonI = i; } C.sec = null; C.geri.push(L); }
    const s = sonrakiK(G); C.hat = s < 0 ? G.nx - 1 : Math.floor(s / ny); sayacYaz(); canliHarCiz(); return; }
  if (C.mod === "gps") { const n = C.gps.filter(p => p.hat === C.hat).length; if (!n) { bildir("Bu hatta henüz veri yok! Birkaç adım yürüyün."); return; } }
  else { if (C.hatV.length < 2) { bildir("Bu hatta henüz veri yok! Birkaç adım yürüyün."); return; } if (C.mod === "logger" && C.hat === 0 && !C.kilit && +$("lKil").value === 0) {} C.hatlar.push(C.hatV); C.hatlarR.push(C.hatR); C.hatV = []; C.hatR = []; }
  C.hat++; C.hatT0 = performance.now();
  if (C.hat >= hedefHat()) { bildir(`🏁 Hedeflenen ${hedefHat()} hat tamamlandı! Otomatik sonlandırıldı.`, 3); cekKaydet(); return; }
  C.dur = C.mod === "saha" || C.mod === "gps"; if (C.dur) bildir(`${C.hat}. Hat Bitti! Tarlanın başına geçip 'DEVAM ET' butonuna basın.`, 3); else bildir("YENİ HATTA GEÇİLİYOR...", 1.5);
  sayacYaz(); canliHarCiz(); }
function duraklat() { if (!C.aktif) return; C.dur = !C.dur; if (!C.dur) C.hatT0 = performance.now(); sayacYaz(); }
function geriAl() { if (!C.aktif) return; if (C.mod === "grid" && cift(G)) { if (C.kc) { C.kc--; const i = gIdx(G, ...hucreSira(G, C.kc)), don = Math.floor(C.kc / G.ny) % 2 === 1; ciftKoy(G, i, don, NaN, NaN); if (!don) G.sira = G.sira.filter(q => q !== i); C.hat = Math.floor(C.kc / (2 * G.ny)); } sayacYaz(); canliHarCiz(); return; } if (C.mod === "grid" && G && C.geri.length) { for (const q of C.geri.pop().reverse()) { G.v[q.i] = q.v; G.r[q.i] = q.r; if (q.yeni) G.sira.splice(G.sira.lastIndexOf(q.i), 1); } C.sonI = null; C.sec = null; C.hat = Math.floor(Math.max(0, sonrakiK(G)) / G.ny); }
  else if (C.hatV.length) { C.hatV.pop(); C.hatR.pop(); } sayacYaz(); canliHarCiz(); }
function cekSil() { if (!C.aktif && !G) return; if (!confirm("Veriler temizlenecek. Emin misiniz?")) return; cekBitir(); G = null; bildir("Çekim silindi"); canliHarCiz(); anCiz(); }
function cekBitir() { clearInterval(C.oto); clearInterval(C.ornT); C.aktif = false; C.dur = false; sayacYaz(); }
// sürekli modlardaki hatlardan ızgara
function hatlardanG(canli) {
  const hatlar = C.hatlar.slice(), hatlarR = C.hatlarR.slice(); if (C.hatV.length > 1) { hatlar.push(C.hatV); hatlarR.push(C.hatR); }
  if (!hatlar.length) return null;
  if (C.mod === "saha") { const W = +$("sW").value, L = +$("sL").value, N = +$("sN").value, a = +$("sAd").value / 100, ny = Math.max(2, Math.round(L / a) + 1), yol = $("sYol").value;
    const g = gYeni(N, ny, N > 1 ? W / (N - 1) : W, L / (ny - 1), "Saha_" + tarihAd(), "telefon-saha");
    if (yol === "c") { g.yol = "c"; hatlar.slice(0, 2 * N).forEach((h, q) => { const x = q >> 1, don = q % 2 === 1, s = yeniden(h, ny), sr = yeniden(hatlarR[q], ny); if (don) { s.reverse(); sr.reverse(); } for (let y = 0; y < ny; y++) { const i = gIdx(g, x, y); ciftKoy(g, i, don, s[y], sr[y]); if (!don) g.sira.push(i); } }); if (!canli) ciftBitir(g); }
    else for (let x = 0; x < N; x++) { const h = hatlar[x], hr = hatlarR[x]; if (!h) continue; let s = yeniden(h, ny), sr = yeniden(hr, ny); if (yol === "z" && x % 2) { s.reverse(); sr.reverse(); } for (let y = 0; y < ny; y++) { g.v[gIdx(g, x, y)] = s[y]; g.r[gIdx(g, x, y)] = sr[y]; g.sira.push(gIdx(g, x, y)); } }
    // eksik hatlar boş kalır (s194: önce 0 yazılıyordu, sahte iz yapıyordu)
    
    return g; }
  // logger: her hat en uzun hattın örnek sayısına; adım aralığı ayardan
  const ny = Math.max(...hatlar.map(h => h.length)), a = AY.adim / 100, g = gYeni(hatlar.length, ny, a, a, "Logger_" + tarihAd(), "telefon-logger");
  hatlar.forEach((h, x) => { let s = yeniden(h, ny), sr = yeniden(hatlarR[x], ny); if (x % 2) { s.reverse(); sr.reverse(); } for (let y = 0; y < ny; y++) { g.v[gIdx(g, x, y)] = s[y]; g.r[gIdx(g, x, y)] = sr[y]; g.sira.push(gIdx(g, x, y)); } });
  return g; }
function gpsdenG() { const P = C.gps; if (P.length < 4) return null; const la0 = P.reduce((a, p) => a + p.lat, 0) / P.length, lo0 = P.reduce((a, p) => a + p.lon, 0) / P.length, mx = 111320 * Math.cos(la0 * Math.PI / 180), my = 110540;
  const Q = P.map(p => ({x: (p.lon - lo0) * mx, y: (p.lat - la0) * my, v: p.v, r: p.r})); const x0 = Math.min(...Q.map(q => q.x)), x1 = Math.max(...Q.map(q => q.x)), y0 = Math.min(...Q.map(q => q.y)), y1 = Math.max(...Q.map(q => q.y));
  const a = Math.max(0.25, AY.adim / 100), nx = kis(Math.round((x1 - x0) / a) + 1, 2, 120), ny = kis(Math.round((y1 - y0) / a) + 1, 2, 120), dx = (x1 - x0) / (nx - 1) || a, dy = (y1 - y0) / (ny - 1) || a;
  const g = gYeni(nx, ny, dx, dy, "GPS_" + tarihAd(), "telefon-gps"); g.lat = la0; g.lon = lo0; g.gps = P; g.konum = {lat: la0 + y0 / my, lon: lo0 + x0 / mx, aci: 0};
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const X = x0 + x * dx, Y = y0 + y * dy; let s = 0, sr = 0, w = 0, en = 1e9; for (const q of Q) { const d2 = (q.x - X) ** 2 + (q.y - Y) ** 2; en = Math.min(en, d2); const ww = 1 / (d2 + 0.05); s += q.v * ww; sr += q.r * ww; w += ww; }
    const i = gIdx(g, x, y); if (en <= (3 * Math.max(dx, dy)) ** 2) { g.v[i] = s / w; g.r[i] = sr / w; } }
  return g; }
function cekKaydet() {
  if (!C.aktif && !G) { bildir("Kaydedilecek veri bulunamadı!"); return; }
  let g = C.mod === "grid" ? G : C.mod === "gps" ? gpsdenG() : hatlardanG(); cekBitir();
  if (g && C.mod !== "gps" && C.konum) g.konum = C.konum; ciftBitir(g); if (g) g.gur = S.gur;
  if (!g || !g.v.some(Number.isFinite)) { bildir("Kaydedilecek veri yok!"); return; }
  const plan = C.mod === "grid" ? g.nx : hedefHat(), alinan = C.mod === "grid" ? Math.ceil(g.sira.length / g.ny) : C.mod === "gps" ? new Set(C.gps.map(p => p.hat)).size : C.hatlar.length + (C.hatV.length > 1 ? 1 : 0);
  const ad = prompt(`Planlanan: ${plan} Hat | Alınan: ${alinan} Hat\nProje Adı:`, g.ad); if (ad === null) { bildir("Kaydetme iptal — veri ANALİZ ekranında"); } else g.ad = ad.trim() || g.ad;
  G = g; if (ad !== null && AY.otoKay) { arsEkle(G); bildir("Voxler & Analiz Verisi Kaydedildi"); } anAc(G); }
function tarihAd() { const d = new Date(), p = n => String(n).padStart(2, "0"); return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}`; }
$("bBas").onclick = () => { sesHazir(); cekBaslat(); }; $("bDur").onclick = duraklat; $("bOrn").onclick = () => { if (!C.aktif) cekBaslat(); if (C.aktif) ornekAl(); }; $("bHat").onclick = sonrakiHat; $("bGeri").onclick = geriAl; $("bKay").onclick = cekKaydet; $("bSil").onclick = cekSil;
document.addEventListener("visibilitychange", () => { if (document.hidden && AY.uyku && C.aktif && !C.dur) { C.dur = true; sayacYaz(); $("canliA").textContent = "EKRAN KAPANDI - DURAKLATILDI"; } });
function gpsIzle() { if (C.gpsW != null || !navigator.geolocation) { if (!navigator.geolocation) $("gpsDur").textContent = "⚠️ GPS yok"; return; }
  const al = p => { C.gpsSon = p; if (C.gpsBek) { const f = C.gpsBek; C.gpsBek = null; setTimeout(f, 0); } $("gpsDur").textContent = p.acc <= 8 ? `GPS Sabitlendi ✓ (Hassas)  Lat: ${p.lat.toFixed(6)}  Lon: ${p.lon.toFixed(6)}  ±${Math.round(p.acc)} m` : `GPS Uydulara Kilitleniyor... (Hassasiyet: ${Math.round(p.acc)} m)`; };
  // s173: uygulamada konum izni sorulurken ilk istek reddedilir; izin verilince kendisi yeniden bağlanır
  C.gpsW = navigator.geolocation.watchPosition(p => al({lat: p.coords.latitude, lon: p.coords.longitude, acc: p.coords.accuracy, alt: p.coords.altitude, yon: p.coords.heading}), e => { if (e.code === 1) { navigator.geolocation.clearWatch(C.gpsW); $("gpsDur").textContent = "⚠️ Konum izni yok"; if (C.gpsBek) { C.gpsBek = null; bildir("Konum izni kapalı: telefonda Ayarlar → Uygulamalar → bu program (ya da Chrome) → İzinler → Konum → İzin ver"); } setTimeout(() => { C.gpsW = null; gpsIzle(); }, 5000); } }, {enableHighAccuracy: true, maximumAge: 2000}); }
// canlı ızgara (çekim sırasında)
function canliHarCiz() { if (window.UCEK && UCEK.ciz()) return; const c = $("canliHar"); let g = G; if (C.aktif && C.mod !== "grid") g = C.mod === "gps" ? null : hatlardanG();
  if (!g) { const [x, W, Hh] = tuval(c, 60); x.fillStyle = "#050b16"; x.fillRect(0, 0, W, Hh); x.fillStyle = "#64748b"; x.font = `${12 * DPR()}px system-ui`; x.fillText(C.mod === "gps" && C.aktif ? `GPS örnekleri: ${C.gps.length}` : "Dinamik hareketli harita — çekim başlayınca dolar", 10, Hh / 2); return; }
  const r = c.getBoundingClientRect(), h = Math.min(320, r.width * g.ny / g.nx), [x, W, Hh, K] = tuval(c, h), a = g.v, F = a.filter(Number.isFinite), m = Math.max(AY.span / 100, ...F.map(Math.abs)), pal = PAL[AY.pal] || PAL.classic;
  x.fillStyle = "#050b16"; x.fillRect(0, 0, W, Hh); const cw = W / g.nx, ch = Hh / g.ny;
  for (let yy = 0; yy < g.ny; yy++) for (let xx = 0; xx < g.nx; xx++) { const v = a[gIdx(g, xx, yy)]; if (!Number.isFinite(v)) continue; const [rr, gg, bb] = pal(0.5 + 0.5 * v / m); x.fillStyle = `rgb(${rr},${gg},${bb})`; x.fillRect(xx * cw, Hh - (yy + 1) * ch, cw + 0.5, ch + 0.5); }
  if (C.aktif && C.mod === "grid" && sonrakiK(g) >= 0) { const [xx, yy] = hucreSira(g, Math.max(0, sonrakiK(g))); x.strokeStyle = "#fff"; x.lineWidth = 2.5 * K; x.strokeRect(xx * cw + 1, Hh - (yy + 1) * ch + 1, cw - 2, ch - 2); }
  const yk = C.aktif ? C.konum : konumOf(g); if (yk && (C.aktif || yonVar(g))) { yonPul(x, K, yonTam(yk.aci), W / 2, 11 * K); yonPul(x, K, yonTam(yk.aci + 180), W / 2, Hh - 11 * K); yonPul(x, K, yonTam(yk.aci + 90), W - 11 * K, Hh / 2, -Math.PI / 2); yonPul(x, K, yonTam(yk.aci - 90), 11 * K, Hh / 2, -Math.PI / 2); } }

// ---------------- paletler ----------------
const dur = (S) => t => { t = Number.isFinite(t) ? kis(t, 0, 1) : 0.5; const f = t * (S.length - 1), i = Math.min(S.length - 2, Math.floor(f)), r = f - i; return S[i].map((c, k) => Math.round(c + (S[i + 1][k] - c) * r)); };
const PAL = {
  classic: dur([[10, 30, 140], [0, 140, 255], [0, 210, 120], [120, 230, 60], [255, 220, 0], [255, 110, 0], [210, 20, 20]]),
  jet: dur([[0, 0, 140], [0, 60, 255], [0, 220, 255], [80, 230, 80], [255, 240, 0], [255, 110, 0], [190, 0, 0]]),
  thermal: dur([[0, 0, 0], [60, 0, 110], [170, 0, 90], [240, 80, 0], [255, 200, 0], [255, 255, 230]]),
  neon: dur([[0, 20, 255], [0, 230, 255], [20, 20, 30], [20, 20, 30], [255, 0, 200], [255, 230, 0]]),
  terra: dur([[40, 60, 120], [110, 140, 170], [225, 215, 185], [200, 150, 90], [150, 60, 30]])};

// ---------------- ANALİZ ----------------
const AN = {f: "ham", k: "V", yum: true, veri: false, zig: false, gain: 1, span: 1, db: AY.db / 100, es: 2, cur: null, olc: null, olcMod: false, P: null, H: []};
function anAc(g) { G = g; AN.cur = null; AN.olc = null; anDurum(); sekmeGit("s_an"); }
function medyan(a) { const s = a.filter(Number.isFinite).sort((x, y) => x - y); return s.length ? s[s.length >> 1] : 0; }
function islem(g) {
  const nx = g.nx, ny = g.ny; let v = g.v.slice(); const at = (a, x, y) => a[kis(y, 0, ny - 1) * nx + kis(x, 0, nx - 1)];
  // boş hücreler: komşu ortalaması (yalnız gösterim için doldurulur; hücre işareti korunur)
  const bos = v.map(q => !Number.isFinite(q)); if (bos.some(b => b) && bos.some(b => !b)) { for (let t = 0; t < 30 && v.some(q => !Number.isFinite(q)); t++) { const w = v.slice(); for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const i = y * nx + x; if (Number.isFinite(v[i])) continue; let s = 0, c = 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= nx || yy >= ny) continue; const q = v[yy * nx + xx]; if (Number.isFinite(q)) { s += q; c++; } } if (c) w[i] = s / c; } v = w; } }
  if (AN.zig || AY.duz) { for (let x = 0; x < nx; x++) { const col = []; for (let y = 0; y < ny; y++) col.push(v[y * nx + x]); const m = medyan(col); for (let y = 0; y < ny; y++) v[y * nx + x] -= m; } const m = medyan(v); }
  const f = AN.f, o = new Array(nx * ny);
  if (f === "medyan") { for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const s = []; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) s.push(at(v, x + dx, y + dy)); o[y * nx + x] = medyan(s); } v = o.slice(); }
  else if (f === "keskin") { for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { let s = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) s += at(v, x + dx, y + dy); o[y * nx + x] = at(v, x, y) - s / 9; } v = o.map(q => q * 2); }
  else if (f === "analitik" || f === "tilt") { for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const gx = (at(v, x + 1, y) - at(v, x - 1, y)) / (2 * g.dx), gy = (at(v, x, y + 1) - at(v, x, y - 1)) / (2 * g.dy); let s = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) s += at(v, x + dx, y + dy); const gz = (at(v, x, y) - s / 9) / Math.max(g.dx, g.dy) * 2, gh = Math.hypot(gx, gy);
      o[y * nx + x] = f === "analitik" ? Math.sqrt(gx * gx + gy * gy + gz * gz) * Math.max(g.dx, g.dy) * Math.sign(at(v, x, y) || 1) : Math.atan2(gz, gh + 1e-9) * 180 / Math.PI; } v = o.slice(); }
  else if (f === "kalinti") { let n = 0, sx = 0, sy = 0, sz = 0, sxx = 0, syy = 0, sxy = 0, sxz = 0, syz = 0; for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const z = v[y * nx + x]; n++; sx += x; sy += y; sz += z; sxx += x * x; syy += y * y; sxy += x * y; sxz += x * z; syz += y * z; }
    const M = [[sxx, sxy, sx], [sxy, syy, sy], [sx, sy, n]], R = [sxz, syz, sz], cz = coz3(M, R); for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) v[y * nx + x] -= cz[0] * x + cz[1] * y + cz[2]; }
  if (AN.k === "G") { for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) o[y * nx + x] = Math.hypot((at(v, x + 1, y) - at(v, x - 1, y)) / (2 * g.dx), (at(v, x, y + 1) - at(v, x, y - 1)) / (2 * g.dy)); v = o.slice(); }
  return {v, bos}; }
function coz3(M, R) { const A = M.map((r, i) => [...r, R[i]]); for (let i = 0; i < 3; i++) { let p = i; for (let j = i + 1; j < 3; j++) if (Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j; [A[i], A[p]] = [A[p], A[i]]; const d = A[i][i] || 1e-12; for (let k = i; k < 4; k++) A[i][k] /= d; for (let j = 0; j < 3; j++) if (j !== i) { const f = A[j][i]; for (let k = i; k < 4; k++) A[j][k] -= f * A[i][k]; } } return A.map(r => r[3]); }
function deger(P, x, y) { const g = G, fx = kis(x / g.dx, 0, g.nx - 1), fy = kis(y / g.dy, 0, g.ny - 1); if (!AN.yum) return P.v[Math.round(fy) * g.nx + Math.round(fx)];
  const x0 = Math.min(g.nx - 2, Math.floor(fx)), y0 = Math.min(g.ny - 2, Math.floor(fy)); if (g.nx < 2 || g.ny < 2) return P.v[0]; const ax = fx - x0, ay = fy - y0, v = (xx, yy) => P.v[yy * g.nx + xx];
  return v(x0, y0) * (1 - ax) * (1 - ay) + v(x0 + 1, y0) * ax * (1 - ay) + v(x0, y0 + 1) * (1 - ax) * ay + v(x0 + 1, y0 + 1) * ax * ay; }
// hedef bulma: median ± es·σ(MAD) eşik, bağlı bölgeler; derinlik yarı-genişlik
function hedefBul(P, minAbs) { const g = G, mt = !g.pc && !g.dem && !g.yer, tel = mt && /^telefon/.test(g.kaynak || ""), v = P.v, n = v.length, m = medyan(v), mad = medyan(v.map(q => Math.abs(q - m))) * 1.4826 || 1e-6, es = Math.max(AN.es * mad * (g.pc ? 1.75 : 1), minAbs == null ? (g.dem ? 0.05 : AN.db) : minAbs, tel && AN.f !== "tilt" ? Math.max(0.5, 2.5 * (g.gur || 0)) : 0, g.pc ? 3.5 * (g.gur || 0) : 0, 1e-9), enAz = g.pc ? Math.max(4, g.mpp ? Math.ceil(4 * g.mpp * g.mpp / (g.dx * g.dy)) : 4) : 2, H = [];
  for (const isaret of [-1, 1]) { const gor = new Uint8Array(n); for (let i = 0; i < n; i++) { if (gor[i] || isaret * (v[i] - m) < es) continue; const st = [i], hc = []; gor[i] = 1; while (st.length) { const j = st.pop(); hc.push(j); const x = j % g.nx, y = (j / g.nx) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= g.nx || yy >= g.ny) continue; const k = yy * g.nx + xx; if (!gor[k] && isaret * (v[k] - m) >= es) { gor[k] = 1; st.push(k); } } }
      if (hc.length < enAz && (g.pc || g.nx * g.ny > 20)) continue; let x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1, pk = hc[0]; for (const j of hc) { const x = j % g.nx, y = (j / g.nx) | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); if (isaret * v[j] > isaret * v[pk]) pk = j; }
      const px = pk % g.nx, py = (pk / g.nx) | 0, tep = v[pk] - m, yari = (a, b, d) => { let s = 0; for (const yon of [-1, 1]) { let k = 1; while (true) { const q = a(k * yon); if (q === undefined || isaret * (q - m) < isaret * tep / 2) break; k++; } s += (k - 0.5) * d; } return s / 2; };
      const hx = yari(k => { const x = px + k; return x >= 0 && x < g.nx ? v[py * g.nx + x] : undefined; }, 0, g.dx), hy = yari(k => { const y = py + k; return y >= 0 && y < g.ny ? v[y * g.nx + px] : undefined; }, 0, g.dy), x12 = Math.min(hx, hy), z = Math.max(0, x12 - (g.yuk || 0) / 100);
      const kenar = mt && (px === 0 || py === 0 || px === g.nx - 1 || py === g.ny - 1); H.push({kenar, tur: isaret < 0 ? "bos" : "met", x0, x1, y0, y1, w: (x1 - x0 + 1) * g.dx, h: (y1 - y0 + 1) * g.dy, px, py, tepe: v[pk], derin: kenar ? NaN : z, derinA: kenar ? [NaN, NaN] : [z * 0.8, z * 1.3], alan: hc.length}); } }
  H.sort((a, b) => Math.abs(b.tepe - m) - Math.abs(a.tepe - m)); if (g.pc) H.length = Math.min(H.length, 20); 
  // s194: demirin artı ve eksi kutbu yan yana çıkar → tek hedef (önce eksi kutba "ODA" deniyordu)
  if (mt && AN.k !== "G") for (let i = 0; i < H.length; i++) { const h = H[i]; for (let j = i + 1; j < H.length; j++) { const e = H[j]; if (e.tur === h.tur || h.es) continue; const u = Math.hypot((h.px - e.px) * g.dx, (h.py - e.py) * g.dy); if (u <= Math.max(0.8, 1.5 * Math.max(h.w, h.h, e.w, e.h)) && u <= 4 && Math.abs(e.tepe - m) > 0.08 * Math.abs(h.tepe - m)) { h.es = {px: e.px, py: e.py, tepe: e.tepe, tur: e.tur}; h.tur = "met"; H.splice(j--, 1); } } }
  let no = {bos: 0, met: 0, eksi: 0}; H.forEach(h => { if (g.yer) h.derin = NaN; const kucuk = mt && h.tur === "bos" && Math.max(h.w, h.h) < 1; if (kucuk) { h.eksi = true; h.ad = "EKSİ-" + (++no.eksi); return; } h.ad = (g.yer ? g.yer[h.tur] : g.dem ? (h.tur === "bos" ? "ÇÖKÜNTÜ-" : "KABARIKLIK-") : (h.tur === "bos" ? "ODA-" : "METAL-")) + (++no[h.tur]); }); return H; }
function anDurum() { AN.f = $("fSec").value; AN.db = +$("anDb").value / 100; AN.gain = +$("anGain").value / 100; AN.span = +$("anSpan").value / 100; AN.es = +$("anEs").value / 10;
  $("anGainY").textContent = AN.gain.toFixed(2) + "×"; $("anSpanY").textContent = "%" + Math.round(AN.span * 100); $("anDbY").textContent = AN.db.toFixed(2); $("anEsY").textContent = AN.es.toFixed(1);
  $("kV").classList.toggle("ac", AN.k === "V"); $("kG").classList.toggle("ac", AN.k === "G"); $("kYum").classList.toggle("ac", AN.yum); $("kDuz").classList.toggle("ac", !AN.yum); $("kVeri").classList.toggle("ac", AN.veri); $("kZig").classList.toggle("ac", AN.zig); anCiz(); }
["fSec", "pSec"].forEach(i => $(i).onchange = anDurum); ["anGain", "anSpan", "anDb", "anEs"].forEach(i => $(i).oninput = anDurum);
$("kV").onclick = () => { AN.k = "V"; anDurum(); }; $("kG").onclick = () => { AN.k = "G"; anDurum(); }; $("kYum").onclick = () => { AN.yum = true; anDurum(); }; $("kDuz").onclick = () => { AN.yum = false; anDurum(); }; $("kVeri").onclick = () => { AN.veri = !AN.veri; anDurum(); }; $("kZig").onclick = () => { AN.zig = !AN.zig; anDurum(); bildir("Yön / Zigzag Çizgi Düzeltme: " + (AN.zig ? "AKTİF" : "KAPALI")); };
$("olcB").onclick = () => { AN.olcMod = !AN.olcMod; AN.olc = AN.olcMod ? [] : null; $("olcB").classList.toggle("ac", AN.olcMod); $("olcY").textContent = AN.olcMod ? "İki noktaya dokunun" : ""; anCiz(); };
const enAzRenk = g => /^telefon/.test(g.kaynak || "") && AN.k === "V" && AN.f !== "tilt" ? 1 : 1e-9;   // s194: 1 µT altı oynama kırmızı / mavi boyanmaz
const ANCIZ = {ml: 0, mt: 0, W: 0, Hh: 0, sx: 1, sy: 1};
function anCiz() {
  if (AKTIF !== "s_an") return; const c = $("isi");
  if (!G) { const [x, W, Hh] = tuval(c, 200); x.fillStyle = "#050b16"; x.fillRect(0, 0, W, Hh); ["xk", "yk", "hk"].forEach(i => { const [q, w, h] = tuval($(i)); q.fillStyle = "#050b16"; q.fillRect(0, 0, w, h); }); $("hedefler").textContent = "—"; return; }
  const g = G, P = islem(g); AN.P = P; AN.H = hedefBul(P); const Wm = g.dx * (g.nx - 1) || g.dx, Hm = g.dy * (g.ny - 1) || g.dy;
  const r = c.getBoundingClientRect(), K = DPR(), yonK = konumOf(g), ml = 46 * K, mb = (yonK ? 54 : 34) * K, mt = (yonK ? 26 : 10) * K, mr = 70 * K, Wc = r.width * K, plotW = Wc - ml - mr, plotH = Math.min(plotW * Hm / Wm, (innerWidth < 1000 ? 0.36 : 0.62) * innerHeight * K), [x, W, Hh] = tuval(c, (plotH + mt + mb) / K);
  Object.assign(ANCIZ, {ml, mt, plotW, plotH, Wm, Hm});
  const F = P.v.filter(Number.isFinite), m0 = medyan(F), mx = Math.max(...F.map(q => Math.abs(q - m0)), enAzRenk(g)), span = Math.max(1e-6, mx * AN.span / AN.gain), pal = PAL[$("pSec").value] || PAL.classic, yog = AY.yog / 100;
  x.fillStyle = "#0a1424"; x.fillRect(0, 0, W, Hh);
  const iw = Math.max(2, Math.round(plotW / (AN.yum ? 3 : 1))), ih = Math.max(2, Math.round(plotH / (AN.yum ? 3 : 1))), ic = document.createElement("canvas"); ic.width = iw; ic.height = ih; const ig = ic.getContext("2d"), I = ig.createImageData(iw, ih);
  for (let py = 0; py < ih; py++) for (let px = 0; px < iw; px++) { const X = px / (iw - 1) * Wm, Y = (1 - py / (ih - 1)) * Hm; let d = deger(P, X, Y) - m0; if (Math.abs(d) < AN.db) d *= 0.25; const t = 0.5 + 0.5 * kis(d / span, -1, 1), [rr, gg, bb] = pal(t), o = 4 * (py * iw + px);
    I.data[o] = rr * yog + 10 * (1 - yog); I.data[o + 1] = gg * yog + 20 * (1 - yog); I.data[o + 2] = bb * yog + 36 * (1 - yog); I.data[o + 3] = 255; }
  ig.putImageData(I, 0, 0); x.imageSmoothingEnabled = AN.yum; x.drawImage(ic, ml, mt, plotW, plotH);
  const tx = X => ml + X / Wm * plotW, ty = Y => mt + plotH - Y / Hm * plotH;
  // ızgara + değerler
  x.strokeStyle = "rgba(0,0,0,.25)"; x.lineWidth = 1; for (let i = 0; i < g.nx; i++) { x.beginPath(); x.moveTo(tx(i * g.dx), mt); x.lineTo(tx(i * g.dx), mt + plotH); x.stroke(); } for (let j = 0; j < g.ny; j++) { x.beginPath(); x.moveTo(ml, ty(j * g.dy)); x.lineTo(ml + plotW, ty(j * g.dy)); x.stroke(); }
  if (AN.veri) { const fs = kis(Math.min(plotW / g.nx, plotH / g.ny) * 0.28, 7 * K, 13 * K); x.font = `700 ${fs}px ui-monospace,Consolas,monospace`; x.textAlign = "center"; x.textBaseline = "middle";
    for (let j = 0; j < g.ny; j++) for (let i = 0; i < g.nx; i++) { if (P.bos[j * g.nx + i]) continue; const s = fmt(P.v[j * g.nx + i]); x.lineWidth = 3; x.strokeStyle = "rgba(0,0,0,.65)"; x.strokeText(s, tx(i * g.dx), ty(j * g.dy)); x.fillStyle = P.v[j * g.nx + i] - m0 < 0 ? "#7dd3fc" : "#fde68a"; x.fillText(s, tx(i * g.dx), ty(j * g.dy)); } x.textAlign = "left"; x.textBaseline = "alphabetic"; }
  // hedef kutuları
  x.save(); x.beginPath(); x.rect(ml, mt - 20 * K, plotW, plotH + 20 * K); x.clip();
  for (const h of AN.H) { const a = tx((h.x0 - 0.5) * g.dx), b = ty((h.y1 + 0.5) * g.dy), w = (h.x1 - h.x0 + 1) * g.dx / Wm * plotW, hh = (h.y1 - h.y0 + 1) * g.dy / Hm * plotH; x.setLineDash([7 * K, 4 * K]); x.strokeStyle = h.tur === "bos" ? "#22d3ee" : "#f87171"; x.lineWidth = 2.2 * K; x.strokeRect(a, b, w, hh); x.setLineDash([]);
    const t = `${h.ad}: ${h.w.toFixed(1)}m x ${h.h.toFixed(1)}m` + (Number.isFinite(h.derin) ? ` (~${h.derin.toFixed(1)}m)` : ""); x.font = `700 ${11 * K}px system-ui`; const tw = x.measureText(t).width + 8 * K; x.fillStyle = "rgba(0,0,0,.75)"; x.fillRect(a, b - 17 * K, tw, 16 * K); x.fillStyle = h.tur === "bos" ? "#a7f3d0" : "#fecaca"; x.fillText(t, a + 4 * K, b - 5 * K); }
  x.restore();
  // eksenler + renk çubuğu
  x.fillStyle = "#67e8f9"; x.font = `${10 * K}px system-ui`; x.textAlign = "center"; const tik = (L, px) => { const ham = L * 45 * K / Math.max(1, px); for (const a of [0.5, 1, 2, 5, 10, 20, 25, 50, 100, 200, 500]) if (a >= ham) return a; return 1000; }, adim = tik(Wm, plotW); for (let X = 0; X <= Wm + 1e-6; X += adim) x.fillText(X.toFixed(adim < 1 ? 1 : 0), tx(X), mt + plotH + 13 * K); x.fillText("X (GENİŞLİK) ↔ [Metre]", ml + plotW / 2, mt + plotH + 28 * K);
  x.textAlign = "right"; const ad2 = tik(Hm, plotH * 1.6); for (let Y = 0; Y <= Hm + 1e-6; Y += ad2) x.fillText(Y.toFixed(ad2 < 1 ? 1 : 0), ml - 5 * K, ty(Y) + 4 * K); x.save(); x.translate(12 * K, mt + plotH / 2); x.rotate(-Math.PI / 2); x.textAlign = "center"; x.fillText("Y (BOYLAM) ↔ [Metre]", 0, 0); x.restore();
  if (yonK) { const a = yonK.aci; yonPul(x, K, yonTam(a), ml + plotW / 2, 12 * K); yonPul(x, K, yonTam(a + 180), ml + plotW / 2, mt + plotH + 43 * K); yonPul(x, K, yonTam(a - 90), ml + 11 * K, mt + plotH / 2, -Math.PI / 2); yonPul(x, K, yonTam(a + 90), ml + plotW - 11 * K, mt + plotH / 2, -Math.PI / 2); }
  const cbx = ml + plotW + 12 * K; for (let i = 0; i < plotH; i++) { const [rr, gg, bb] = pal(1 - i / plotH); x.fillStyle = `rgb(${rr},${gg},${bb})`; x.fillRect(cbx, mt + i, 12 * K, 1); }
  x.fillStyle = "#cbd5e1"; x.textAlign = "left"; x.font = `${9 * K}px system-ui`; [[0, m0 + span], [0.5, m0], [1, m0 - span]].forEach(([t, v]) => x.fillText(fmt(v), cbx + 15 * K, mt + kis(t * plotH, 8 * K, plotH - 2 * K) + 3 * K));
  // imleç + ölçü
  if (AN.cur) { const [X, Y] = AN.cur; x.save(); x.beginPath(); x.rect(ml, mt, plotW, plotH); x.clip(); x.strokeStyle = "#fff"; x.lineWidth = 1.2 * K; x.setLineDash([4 * K, 3 * K]); x.beginPath(); x.moveTo(ml, ty(Y)); x.lineTo(ml + plotW, ty(Y)); x.moveTo(tx(X), mt); x.lineTo(tx(X), mt + plotH); x.stroke(); x.setLineDash([]); x.restore(); }
  if (AN.olc && AN.olc.length) { x.strokeStyle = "#ef4444"; x.lineWidth = 3 * K; x.beginPath(); AN.olc.forEach(([X, Y], i) => i ? x.lineTo(tx(X), ty(Y)) : x.moveTo(tx(X), ty(Y))); x.stroke(); AN.olc.forEach(([X, Y]) => { x.fillStyle = "#ef4444"; x.beginPath(); x.arc(tx(X), ty(Y), 4 * K, 0, 7); x.fill(); }); }
  // bilgi
  const pk = F.reduce((a, q) => Math.abs(q - m0) > Math.abs(a - m0) ? q : a, F[0]); $("anMod").textContent = `MOD: ${{ham: "HAM", medyan: "MEDYAN", keskin: "DÜŞEY TÜREV", analitik: "ANALİTİK SİNYAL", kalinti: "KALINTI", tilt: "TILT"}[AN.f]} | ${AN.k === "G" ? "GRAD" : "V (TF)"} | PEAK: ${fmt(pk)}${birim()}`;
  $("anAd").textContent = `${g.ad} · ${g.nx}×${g.ny} ızgara · ${Wm.toFixed(2)} m × ${Hm.toFixed(2)} m · adım ${(g.dx * 100).toFixed(0)}×${(g.dy * 100).toFixed(0)} cm · ${g.kaynak}` + (konumOf(g) && window.UCEK ? ` · yürüyüş yönü ${yonTam(konumOf(g).aci)} (${Math.round(konumOf(g).aci)}°)` : "") + (Number.isFinite(g.fark) ? ` · çift yön (gidiş-dönüş farkı ${fmt(g.fark)} µT)` : "") + (!g.dem && F.every(q => q === 0) ? " · ⚠ Bu kayıtta ölçüm yok: sensör veri vermemiş, bütün değerler 0" : "");
  hedefYaz(); kesitCiz(); hamCiz(); if (window.UCEK) UCEK.analiz(); }
function hedefYaz() { const d = $("hedefler"); if (!AN.H.length) { d.innerHTML = "Eşiği aşan anomali yok — Zemin homojen ve dengeli."; return; }
  d.innerHTML = AN.H.map((h, i) => `<div class="hedef ${h.tur}" data-i="${i}"><b>${h.ad}</b> · ${G.yer ? G.yer[h.tur + "A"] : G.dem ? (h.tur === "bos" ? "yüzeyde çöküntü (çevresinden alçak)" : "yüzeyde kabarıklık (çevresinden yüksek)") : h.es ? "artı ve eksi kutup yan yana (demir işareti)" : h.eksi ? "küçük eksi bölge (oda değil; demirin öbür kutbu ya da toprak olabilir)" : h.tur === "bos" ? "düşük manyetik (boşluk/yapı)" : "yüksek manyetik (metal/dipol)"} · ${h.w.toFixed(1)} m × ${h.h.toFixed(1)} m · tepe ${fmt(h.tepe, 2)}${birim()} · merkez X ${(h.px * G.dx).toFixed(2)} m / Y ${(h.py * G.dy).toFixed(2)} m` + (G.yer ? "" : G.dem ? ` · derinlik ~${h.derin.toFixed(1)} m` + "" : ` · ${derYaz(h)}`) + (yerTarif(h) ? ` · 🧭 <span style="color:#fde68a">${yerTarif(h)}</span>` : "") + (hedefLLY(h) ? ` · 📍 ${hedefLLY(h)}` : "") + `</div>`).join("");
  d.querySelectorAll(".hedef").forEach(e => e.onclick = () => { const h = AN.H[+e.dataset.i]; AN.cur = [h.px * G.dx, h.py * G.dy]; anCiz(); bilgiYaz(); }); }
const derYaz = h => h.kenar ? "alanın kenarında kesik, derinlik hesaplanmaz: alanı o yana kaydırıp yeniden çekin" : h.derinA[1] < 0.1 ? "yüzeye yakın" : `tahmini derinlik ${h.derinA[0].toFixed(2)}–${h.derinA[1].toFixed(2)} m`;
const dYaz = h => G && G.yer || !Number.isFinite(h.derin) || h.derin < 0.05 ? "" : ` ~${h.derin.toFixed(1)} m`;   // s188: bilgisayar taraması (renk / tarih / bitki) derinlik vermez
const birim = () => G && G.yer ? " " + G.yer.birim : G && G.dem ? " m" : AN.f === "tilt" ? "°" : " µT";
function bilgiYaz() { if (!AN.cur || !AN.P) return; const [X, Y] = AN.cur, v = deger(AN.P, X, Y); let dz = "—"; const h = AN.H.find(h => X >= (h.x0 - 0.5) * G.dx && X <= (h.x1 + 0.5) * G.dx && Y >= (h.y0 - 0.5) * G.dy && Y <= (h.y1 + 0.5) * G.dy); if (h && Number.isFinite(h.derin)) dz = "~" + h.derin.toFixed(2) + "m";
  $("anBilgi").innerHTML = `X: ${X.toFixed(2)}m | Y: ${Y.toFixed(2)}m | DEĞER: ${fmt(v, 2)}${birim()} | DERİNLİK: ${dz}<br><em id="anMod">${$("anMod") ? $("anMod").textContent : ""}</em>`; }
function egri(c, nok, renk, dolgu, bas, xMax) { const [x, W, Hh, K] = tuval(c); x.fillStyle = "#050b16"; x.fillRect(0, 0, W, Hh); if (!nok.length) return; const ml = 34 * K, mb = 16 * K, pw = W - ml - 6 * K, ph = Hh - mb - 6 * K, ys = nok.map(p => p[1]).filter(Number.isFinite), lo = Math.min(...ys), hi = Math.max(...ys), sp = hi - lo || 1;
  const X = v => ml + v / (xMax || 1) * pw, Y = v => 6 * K + ph - (v - lo) / sp * ph; x.strokeStyle = "#1e3a5f"; x.lineWidth = 1; for (let i = 0; i <= 4; i++) { const yy = 6 * K + ph * i / 4; x.beginPath(); x.moveTo(ml, yy); x.lineTo(ml + pw, yy); x.stroke(); }
  x.fillStyle = "#64748b"; x.font = `${9 * K}px system-ui`; x.textAlign = "right"; x.fillText(hi.toFixed(1), ml - 3 * K, 12 * K); x.fillText(lo.toFixed(1), ml - 3 * K, 6 * K + ph); x.textAlign = "center"; for (let i = 0; i <= 4; i++) x.fillText((xMax * i / 4).toFixed(1), ml + pw * i / 4, Hh - 3 * K); x.textAlign = "left";
  x.beginPath(); nok.forEach(([a, b], i) => i ? x.lineTo(X(a), Y(b)) : x.moveTo(X(a), Y(b))); if (dolgu) { x.save(); x.lineTo(X(nok[nok.length - 1][0]), 6 * K + ph); x.lineTo(X(nok[0][0]), 6 * K + ph); x.closePath(); x.fillStyle = dolgu; x.fill(); x.restore(); x.beginPath(); nok.forEach(([a, b], i) => i ? x.lineTo(X(a), Y(b)) : x.moveTo(X(a), Y(b))); }
  x.strokeStyle = renk; x.lineWidth = 2 * K; x.stroke(); if (bas) { x.fillStyle = renk; x.font = `700 ${10 * K}px system-ui`; x.fillText(bas, ml + 4 * K, 16 * K); } }
function kesitCiz() { if (!G || !AN.P) return; const Wm = ANCIZ.Wm, Hm = ANCIZ.Hm, [X, Y] = AN.cur || [Wm / 2, Hm / 2], N = 120, ax = [], ay = [];
  for (let i = 0; i < N; i++) { const t = i / (N - 1); ax.push([t * Wm, deger(AN.P, t * Wm, Y)]); ay.push([t * Hm, deger(AN.P, X, t * Hm)]); }
  $("xkB").textContent = `CANLI X-KESİTİ (İmleç Y: ${Y.toFixed(2)}m Hattı)`; $("ykB").textContent = `CANLI Y-KESİTİ (İmleç X: ${X.toFixed(2)}m Hattı)`;
  egri($("xk"), ax, "#5eead4", "rgba(20,184,166,.18)", "", Wm); egri($("yk"), ay, "#fbbf24", "rgba(185,28,28,.35)", "", Hm); }
function hamCiz() { const g = G, s = (g.sira && g.sira.length ? g.sira : g.v.map((_, i) => i)).map(i => g.v[i]).filter(Number.isFinite); egri($("hk"), s.map((v, i) => [i, v]), "#22d3ee", null, s.length + " örnek", Math.max(1, s.length - 1)); }
(function isiDokun() { const c = $("isi"); const al = e => { const r = c.getBoundingClientRect(), K = DPR(), px = (e.clientX - r.left) * K, py = (e.clientY - r.top) * K; const X = (px - ANCIZ.ml) / ANCIZ.plotW * ANCIZ.Wm, Y = (1 - (py - ANCIZ.mt) / ANCIZ.plotH) * ANCIZ.Hm; return [kis(X, 0, ANCIZ.Wm), kis(Y, 0, ANCIZ.Hm)]; };
  c.addEventListener("pointerdown", e => { if (!G) return; c.setPointerCapture(e.pointerId); const p = al(e); if (AN.olcMod) { if (AN.olc.length >= 2) AN.olc = []; AN.olc.push(p); if (AN.olc.length === 2) { const [a, b] = AN.olc, d = Math.hypot(b[0] - a[0], b[1] - a[1]); $("olcY").textContent = `Mesafe: ${d.toFixed(2)} m (ΔX ${(b[0] - a[0]).toFixed(2)} · ΔY ${(b[1] - a[1]).toFixed(2)})`; } anCiz(); return; } AN.cur = p; anCiz(); bilgiYaz(); });
  c.addEventListener("pointermove", e => { if (!G || AN.olcMod || !(e.buttons || e.pointerType === "mouse")) return; AN.cur = al(e); anCiz(); bilgiYaz(); }); })();
// rapor (yerel kural motoru)
// s216: tuzak denetimi — yanlış hedef gibi görünen izleri rapor kendisi ayırır
function tuzak() { const bx = (G.nx - 1) * G.dx, by = (G.ny - 1) * G.dy, O = []; for (const h of AN.H) { const T = []; if (h.kenar) T.push("alanın kenarında, yarısı görünmüyor: alanı o yöne büyüt"); if (h.alan <= 2) T.push("yalnız " + h.alan + " noktada çıkmış: el titremesi ya da yüzeydeki çivi olabilir, yeniden ölç"); if ((h.w > .8 * bx && h.h < .25 * by) || (h.h > .8 * by && h.w < .25 * bx)) T.push("boydan boya ince şerit: yürüyüş hattı hatası olabilir, çapraz yönde yeniden çek"); if (T.length) O.push("⚠ " + h.ad + ": " + T.join("; ")); } if (!O.length) O.push(AN.H.length ? "- Hedeflerde kenar, tek nokta ya da hat hatası görünmüyor." : "- Hedef yok."); if (AN.H.some(h => h.tur === "met" && Number.isFinite(h.derin))) O.push("- Derinlik yarı genişlikten alınır; küçük ve tek parça metal bunun yaklaşık 2 katı derinde olabilir."); return O; }
function sahaRaporu() { if (!G || !AN.P) return null;
  if (G.yer) return `BİLGİSAYAR TARAMA RAPORU — ${G.ad}\nTarih: ${new Date().toLocaleString("tr-TR")}\nIzgara: ${G.nx}x${G.ny} · ${(G.dx * (G.nx - 1)).toFixed(1)} m × ${(G.dy * (G.ny - 1)).toFixed(1)} m\nKaynak: ${G.kaynak}\n\nİzler:\n${AN.H.map(h => `- ${h.ad}: ${h.w.toFixed(1)}m x ${h.h.toFixed(1)}m, ${G.yer[h.tur + "A"]}, tepe ${fmt(h.tepe, 2)}${birim()}` + (hedefLLY(h) ? `, ${hedefLLY(h)}` : "")).join("\n") || "- belirgin iz yok"}`;
  if (G.dem) return `DEM ÖN KEŞİF RAPORU — ${G.ad}\nTarih: ${new Date().toLocaleString("tr-TR")}\nIzgara: ${G.nx}x${G.ny} · ${(G.dx * (G.nx - 1)).toFixed(1)} m × ${(G.dy * (G.ny - 1)).toFixed(1)} m · Kaynak: ${G.kaynak}\nMerkez: ${G.lat ? G.lat.toFixed(6) + ", " + G.lon.toFixed(6) : "—"}\n\nYüzey anomalileri (çevresine göre, metre):\n${AN.H.map(h => `- ${h.ad}: ${h.w.toFixed(1)}m x ${h.h.toFixed(1)}m, derinlik ~${h.derin.toFixed(1)} m, tepe ${fmt(h.tepe, 2)} m` + (hedefLLY(h) ? `, ${hedefLLY(h)}` : "")).join("\n") || "- belirgin çöküntü / kabarıklık yok"}\n\nSaha Tavsiyesi: İşaretli yerleri sahada manyetometre / GPR ile tarayın.`; const v = AN.P.v, m = medyan(v), d = v.map(q => q - m), mx = Math.max(...d.map(Math.abs)), neg = d.filter(q => q <= -0.3), pos = d.filter(q => q >= 0.3), sN = -neg.reduce((a, q) => a + q, 0), sP = pos.reduce((a, q) => a + q, 0), mad = medyan(d.map(Math.abs)) * 1.4826;
  const gur = kis(Math.round(mad / Math.max(0.1, mx) * 100), 0, 100), mineral = pos.length + neg.length > 0.42 * v.length && mad > 0.5 * mx, homojen = mx < 0.3 || !AN.H.length;
  let tur, tav, guv; const b = AN.H.find(h => h.tur === "bos" && !h.eksi), t = AN.H.find(h => h.tur === "met"), dipol = AN.H[0] && AN.H[0].es, eksi = AN.H[0] && AN.H[0].eksi;
  if (mineral) { tur = "Yüksek Zemin Paraziti / Belirgin Hedef Yok"; tav = "Aşırı mineral zemin. Eşik ayarını yükseltip eşit adımlarla tekrar tarayın."; guv = 50; }
  else if (homojen) { tur = "Nötr / Düz Zemin"; tav = "Zemin homojen ve dengeli. Belirgin bir anomali saptanmadı."; guv = 75; }
  else if (dipol) { tur = "Ferromanyetik Kütle / Metal Dipolü"; tav = "Yüksek dipol yoğunluğu. Çapraz geçişle lokal teyit taraması önerilir."; guv = 90; }
  else if (eksi) { tur = "Küçük eksi bölge"; tav = "Oda / boşluk demek için küçük. Alanı büyütüp (en az 3×3 m) çift yönlü yeniden çekin."; guv = 50; }
  else if (b && t) { tur = "Karmaşık Anomali (Boşluk + Metal)"; tav = "Karmaşık sinyal. Oda/boşluk içi metal kütlesini derinlik katmanlarıyla ayrıştırın."; guv = 76; }
  else if (b) { tur = "Yapısal Boşluk / Mahzen (düşük manyetik)"; tav = "Belirgin negatif hacim. 3D İzoyüzey ekranında sınırları inceleyin."; guv = 85; }
  else { tur = "Ferromanyetik Kütle / Metal"; tav = "Yüksek dipol yoğunluğu. Çapraz geçişle lokal teyit taraması önerilir."; guv = 85; }
  const yk = konumOf(G), uzYon = q => yk ? ["Kuzey - Güney", "Kuzeydoğu - Güneybatı", "Doğu - Batı", "Kuzeybatı - Güneydoğu"][Math.round((((yk.aci + q) % 180) + 180) % 180 / 45) % 4] + " Uzanımlı Hat" : q ? "Yan (X) uzanımlı hat" : "İleri (Y) uzanımlı hat";
  const h = AN.H[0], boy = !h ? "—" : h.alan <= 3 ? "Kompakt / Tekil Nesne" : h.alan < 11 ? "Orta Ölçekli Kütle" : "Geniş Yapısal / Katman Anomalisi", uz = !h ? "—" : h.w >= h.h * 1.6 ? uzYon(90) : h.h >= h.w * 1.6 ? uzYon(0) : "Merkezcil / Odaklanmış Nokta";
  return `YEREL SAHA ANALİZ RAPORU — ${G.ad}
Tarih: ${new Date().toLocaleString("tr-TR")}
ANALİZ: ${G.nx}x${G.ny} GRID | Adım: ${Math.round(G.dx * 100)} cm | Filtre: ${$("fSec").selectedOptions[0].text}
Yürüyüş yönü: ${yk ? `${yonTam(yk.aci)} (${Math.round(yk.aci)}°)` : "kayıtlı değil"}

Hedef Türü: ${tur}
Güven Skoru: %${guv}
Zemin Mineral Paraziti: ${gur > 60 ? "Yüksek" : gur > 30 ? "Orta" : "Düşük"} (%${gur})
Maksimum Manyetik Pik: ${fmt(mx * Math.sign(d.reduce((a, q) => Math.abs(q) > Math.abs(a) ? q : a, 0)), 2)} µT
${h ? `Hedef Merkez Konumu: X: ${(h.px * G.dx).toFixed(2)} m | Y: ${(h.py * G.dy).toFixed(2)} m
Derinlik: ${derYaz(h)} (yarı-genişlik, sensör ${G.yuk || 0} cm)
Hedef Ölçüsü: ${h.w.toFixed(2)} m x ${h.h.toFixed(2)} m` : ""}
Tahmini Kütle Boyutu: ${boy}
Morfolojik Uzanım: ${uz}
Negatif hücre: ${neg.length} (toplam ${sN.toFixed(1)}) · Pozitif hücre: ${pos.length} (toplam ${sP.toFixed(1)})

Saha Tavsiyesi: ${tav}

Tuzak denetimi:
${tuzak().join("\n")}

Hedef listesi:
${AN.H.map(h => `- ${h.ad}: ${h.w.toFixed(1)}m x ${h.h.toFixed(1)}m, tepe ${fmt(h.tepe, 2)}, X ${(h.px * G.dx).toFixed(2)} Y ${(h.py * G.dy).toFixed(2)}, ${derYaz(h)}` + (yerTarif(h) ? `, ${yerTarif(h)}` : "") + (hedefLLY(h) ? `, ${hedefLLY(h)}` : "")).join("\n") || "- yok"}`; }
$("aiB").onclick = () => { const r = sahaRaporu(); if (!r) { bildir("Veri yok"); return; } modal("🧠 SAHA ANALİZ RAPORU", `<pre class="r">${r.replace(/</g, "&lt;")}</pre><div class="sat"><button class="d" id="rPay">📤 RAPORU PAYLAŞ</button><a class="d" style="text-decoration:none" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(r.slice(0, 3500))}">💬 WhatsApp</a></div>`); $("rPay").onclick = () => paylas(G.ad + "_rapor.txt", r, "text/plain"); };
$("pdfB").onclick = () => { if (!G) return; const r = sahaRaporu(), img = $("isi").toDataURL("image/png"); $("rapor").innerHTML = `<div style="font-family:system-ui;padding:16px"><h2 style="margin:0">MAGPRO GİBİ — ANALİZ RAPORU</h2><div>Dosya: ${G.ad} · Tarih: ${new Date().toLocaleString("tr-TR")}</div><div>İstasyon Sayısı: ${G.v.filter(Number.isFinite).length} Nokta · Adım Aralığı: ${G.dx.toFixed(2)} Metre</div><h3>${G.yer ? "UYDU" : G.dem ? "YÜKSEKLİK" : "MANYETİK"} ISI HARİTASI (${AN.f === "ham" ? "HAM" : "FİLTRELİ"})</h3><img src="${img}" style="width:100%;max-width:760px;background:#0a1424"><h3>ANALİZ ÖZETİ</h3><pre style="white-space:pre-wrap;font:12px ui-monospace,monospace">${r.replace(/</g, "&lt;")}</pre></div>`; setTimeout(() => { if (window.Android && Android.yazdir) Android.yazdir(); else print(); }, 300); };
$("pngB").onclick = () => G && $("isi").toBlob(b => indir(G.ad + ".png", b, "image/png"));
function csvMetni(g) { const s = [`# MAGPRO GIBI CSV · ${g.ad} · STEP_SIZE_CM: ${Math.round(g.dx * 100)}x${Math.round(g.dy * 100)} · SENSOR_HEIGHT_CM: ${g.yuk || 0}` + (g.lat ? ` · LAT0: ${g.lat} · LON0: ${g.lon}` : "") + (konumOf(g) ? ` · KONUM: ${(k => `${k.lat.toFixed(8)} ${k.lon.toFixed(8)} ${k.aci.toFixed(1)}`)(konumOf(g))}` : ""), g.yer || g.dem ? "X_m,Y_m,Deger,Ham" : "X_m,Y_m,Deger_uT,Ham_delta_uT"];
  for (let y = 0; y < g.ny; y++) for (let x = 0; x < g.nx; x++) { const i = gIdx(g, x, y); if (Number.isFinite(g.v[i])) s.push(`${(x * g.dx).toFixed(3)},${(y * g.dy).toFixed(3)},${g.v[i].toFixed(3)},${Number.isFinite(g.r[i]) ? g.r[i].toFixed(4) : ""}`); }
  if (g.gps) { s.push("", "# GPS ham", "Enlem,Boylam,Hat,Deger_uT,Ham_delta_uT,Zaman"); g.gps.forEach(p => s.push(`${p.lat.toFixed(7)},${p.lon.toFixed(7)},${p.hat + 1},${p.v.toFixed(3)},${p.r.toFixed(4)},${p.t}`)); } return s.join("\n"); }
$("csvB").onclick = () => G && paylas(G.ad + ".csv", csvMetni(G), "text/csv");
$("grdB").onclick = () => { if (!G || !AN.P) return; const g = G, v = AN.P.v, F = v.filter(Number.isFinite), s = ["DSAA", `${g.nx} ${g.ny}`, `0 ${(g.dx * (g.nx - 1)).toFixed(4)}`, `0 ${(g.dy * (g.ny - 1)).toFixed(4)}`, `${Math.min(...F)} ${Math.max(...F)}`]; for (let y = 0; y < g.ny; y++) { const r = []; for (let x = 0; x < g.nx; x++) r.push(Number.isFinite(v[y * g.nx + x]) ? v[y * g.nx + x].toFixed(4) : "1.70141e38"); s.push(r.join(" ")); } indir(g.ad + ".grd", s.join("\n")); };
$("arsB").onclick = () => { if (!G) return; arsEkle(G); bildir("Arşive kaydedildi"); };

// ---------------- CSV aç ----------------
async function csvDosyalar(L) { let g = null, n = 0; for (const f of L) { try { g = csvOku(await f.text(), f.name.replace(/\.[^.]+$/, "")); arsEkle(g); n++; } catch (e) { bildir("⚠ " + f.name + ": " + e.message, 4); } } if (g) { anAc(g); bildir(n > 1 ? `✓ ${n} kayıt arşive eklendi` : "✓ " + g.ad + " açıldı"); } }
$("csvAc").onclick = () => { const i = document.createElement("input"); i.type = "file"; i.multiple = true; i.accept = ".csv,.txt,.xyz,.dat"; i.onchange = () => csvDosyalar([...i.files]); i.click(); };
// s177: bilgisayarda dosyayı pencereye sürükle-bırak
addEventListener("dragover", e => { e.preventDefault(); $("surukle").style.display = "flex"; }); addEventListener("dragleave", e => { if (!e.relatedTarget) $("surukle").style.display = "none"; }); addEventListener("drop", e => { e.preventDefault(); $("surukle").style.display = "none"; if (e.dataTransfer && e.dataTransfer.files.length) csvDosyalar([...e.dataTransfer.files]); });
function csvOku(t, ad) { const g = csvOku0(t, ad), m = t.match(/KONUM:\s*(-?[\d.]+) (-?[\d.]+) (-?[\d.]+)/); if (m) { const k = {lat: +m[1], lon: +m[2], aci: +m[3]}, xs = t.match(/^X_m,Y_m/m); if (xs) { const ilk = t.split("# GPS ham")[0].split(/\r?\n/).map(s => s.split(",").map(Number)).filter(r => r.length >= 3 && r.slice(0, 3).every(Number.isFinite)), x0 = Math.min(...ilk.map(r => r[0])), y0 = Math.min(...ilk.map(r => r[1])), q = yerLL(k, x0, y0); k.lat = q[0]; k.lon = q[1]; } g.konum = k; } return g; }
function csvOku0(t, ad) { const satir = t.split(/\r?\n/).map(s => s.trim()).filter(s => s && !s.startsWith("#")), say = s => s.split(/[,;\s\t]+/).map(x => parseFloat(x.replace(",", "."))), sat = satir.map(say).filter(r => r.some(Number.isFinite));
  if (!sat.length) throw new Error("CSV dosyası boş ya da geçersiz!"); const ilk = satir[0], basHarf = /[a-zA-ZğüşıöçĞÜŞİÖÇ]/.test(ilk) && !Number.isFinite(parseFloat(ilk)); let veri = []; for (const s of (basHarf ? satir.slice(1) : satir)) { if (/[a-zA-ZğüşıöçĞÜŞİÖÇ]/.test(s.replace(/e[-+]?\d/gi, ""))) break; const r = say(s); if (r.some(Number.isFinite)) veri.push(r); } if (!veri.length) throw new Error("CSV dosyası boş ya da geçersiz!");
  const m = (ilk.match(/STEP_SIZE_CM:\s*(\d+)/) || t.match(/STEP_SIZE_CM:\s*(\d+)/)), adim = m ? +m[1] / 100 : AY.adim / 100;
  if (veri[0].length >= 3 && veri.every(r => r.length >= 3)) { // x,y,değer
    const xs = [...new Set(veri.map(r => +r[0].toFixed(4)))].sort((a, b) => a - b), ys = [...new Set(veri.map(r => +r[1].toFixed(4)))].sort((a, b) => a - b);
    if (xs.length * ys.length <= veri.length * 1.6 && xs.length > 1 && ys.length > 1) { const g = gYeni(xs.length, ys.length, (xs[xs.length - 1] - xs[0]) / (xs.length - 1), (ys[ys.length - 1] - ys[0]) / (ys.length - 1), ad, "CSV"); veri.forEach(r => { const i = gIdx(g, xs.indexOf(+r[0].toFixed(4)), ys.indexOf(+r[1].toFixed(4))); g.v[i] = r[2]; if (r.length > 3 && Number.isFinite(r[3])) g.r[i] = r[3]; }); return g; }
    // dağınık nokta → IDW
    const x0 = Math.min(...veri.map(r => r[0])), x1 = Math.max(...veri.map(r => r[0])), y0 = Math.min(...veri.map(r => r[1])), y1 = Math.max(...veri.map(r => r[1])), coğ = Math.abs(x1 - x0) < 1 && Math.abs(y1 - y0) < 1 && Math.abs(x0) <= 180;
    let P = veri.map(r => ({x: r[0], y: r[1], v: r[2]})), la0 = 0, lo0 = 0; if (coğ) { la0 = (y0 + y1) / 2; lo0 = (x0 + x1) / 2; const mx = 111320 * Math.cos(la0 * Math.PI / 180); P = veri.map(r => ({x: (r[0] - lo0) * mx, y: (r[1] - la0) * 110540, v: r[2]})); }
    const X0 = Math.min(...P.map(p => p.x)), X1 = Math.max(...P.map(p => p.x)), Y0 = Math.min(...P.map(p => p.y)), Y1 = Math.max(...P.map(p => p.y)), a = Math.max(adim, Math.sqrt((X1 - X0) * (Y1 - Y0) / P.length)), nx = kis(Math.round((X1 - X0) / a) + 1, 2, 150), ny = kis(Math.round((Y1 - Y0) / a) + 1, 2, 150);
    const g = gYeni(nx, ny, (X1 - X0) / (nx - 1), (Y1 - Y0) / (ny - 1), ad, "CSV (IDW)"); if (coğ) { g.lat = la0; g.lon = lo0; }
    for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const X = X0 + x * g.dx, Y = Y0 + y * g.dy; let s = 0, w = 0; for (const p of P) { const ww = 1 / ((p.x - X) ** 2 + (p.y - Y) ** 2 + 1e-6); s += p.v * ww; w += ww; } g.v[gIdx(g, x, y)] = s / w; } return g; }
  // matris: satır = hat (Y boyunca), sütun = adım
  const nx = veri.length, ny = Math.max(...veri.map(r => r.length)), g = gYeni(nx, ny, adim, adim, ad, "CSV (matris)"); veri.forEach((r, x) => r.forEach((q, y) => g.v[gIdx(g, x, y)] = q)); return g; }

// ---------------- ARŞİV ----------------
function arsOku() { return oku("arsiv", []); }
function arsEkle(g) { const L = arsOku().filter(a => !(a.ad === g.ad && a.tarih === g.tarih)), k = Object.assign({}, g); k.v = g.v.map(q => Number.isFinite(q) ? +q.toFixed(4) : null); k.r = (g.r || []).map(q => Number.isFinite(q) ? +q.toFixed(5) : null); L.unshift(k); while (L.length > 60) L.pop(); try { localStorage.setItem("magpro_arsiv", JSON.stringify(L)); } catch (e) { L.pop(); kay("arsiv", L); bildir("⚠ Arşiv dolu — en eski kayıt silindi"); } }
function arsAc(k) { const g = Object.assign({}, k); g.v = k.v.map(q => q === null ? NaN : q); g.r = (k.r || []).map(q => q === null ? NaN : q); g.sira = g.sira || []; return g; }
function arsYaz() { const L = arsOku(), d = $("arsL"); if (!L.length) { d.textContent = "Arşiv boş."; return; }
  d.innerHTML = L.map((a, i) => `<div class="lst"><b style="color:#00e5ff">${String(a.ad).replace(/&/g, "&amp;").replace(/</g, "&lt;")}</b> <span class="not">${new Date(a.tarih).toLocaleString("tr-TR")} · ${a.nx}×${a.ny} · ${(a.dx * (a.nx - 1)).toFixed(1)}m × ${(a.dy * (a.ny - 1)).toFixed(1)}m · ${a.kaynak}</span>
   <div class="sat"><button class="d y" data-a="an" data-i="${i}">Analiz Ekranını Aç</button><button class="d" data-a="uc" data-i="${i}">3D İzoyüzey</button><button class="d" data-a="d4" data-i="${i}">4D Katman</button><button class="d" data-a="pdf" data-i="${i}">Rapor (PDF)</button><button class="d" data-a="csv" data-i="${i}">Paylaş (CSV)</button><button class="d" data-a="ad" data-i="${i}">Yeniden Adlandır</button><button class="d k" data-a="sil" data-i="${i}">Sil</button></div></div>`).join("");
  d.querySelectorAll("button").forEach(b => b.onclick = () => { const L = arsOku(), i = +b.dataset.i, a = L[i]; if (!a) return; const g = arsAc(a);
    if (b.dataset.a === "an") anAc(g); else if (b.dataset.a === "uc" || b.dataset.a === "d4") { G = g; UCM.mod = b.dataset.a === "uc" ? "iso" : "4d"; sekmeGit("s_3d"); } else if (b.dataset.a === "pdf") { anAc(g); setTimeout(() => $("pdfB").click(), 400); } else if (b.dataset.a === "csv") paylas(a.ad + ".csv", csvMetni(g), "text/csv");
    else if (b.dataset.a === "ad") { const n = prompt("Yeni ad:", a.ad); if (n) { a.ad = n.trim(); kay("arsiv", L); arsYaz(); } } else if (b.dataset.a === "sil") { if (confirm(a.ad + " silinsin mi?")) { if (window.MYER) MYER.silT(a.tarih).catch(() => {}); L.splice(i, 1); kay("arsiv", L); arsYaz(); } } }); }

// ---------------- 3D (three.js) ----------------
let THREE = null; const threeYukle = async () => { if (!THREE) { THREE = await import("./three.module.min.js"); THREE.ColorManagement.enabled = false; } return THREE; };   // s307: renkler paletteki gibi çıkar (dönüşüm yok)
function sahne(kap) { const r = new THREE.WebGLRenderer({antialias: true, preserveDrawingBuffer: true}); r.setPixelRatio(DPR()); r.outputColorSpace = THREE.LinearSRGBColorSpace; kap.innerHTML = ""; kap.appendChild(r.domElement); r.domElement.style.cssText = "width:100%;height:100%;display:block;border-radius:10px";
  const sc = new THREE.Scene(); sc.background = new THREE.Color(0x050b16); const cam = new THREE.PerspectiveCamera(45, 1, 0.01, 5000); sc.add(new THREE.AmbientLight(0xffffff, 2.5)); const dl = new THREE.DirectionalLight(0xffffff, 0.95); dl.position.set(1, 2, 1.5); sc.add(dl);
  const D = {r, sc, cam, th: -0.7, ph: 0.9, uz: 2.2, hedef: new THREE.Vector3(), boy: () => { const b = kap.getBoundingClientRect(); r.setSize(b.width, b.height, false); cam.aspect = b.width / Math.max(1, b.height); cam.updateProjectionMatrix(); }, ciz: () => { cam.position.set(D.hedef.x + D.uz * Math.cos(D.ph) * Math.sin(D.th), D.hedef.y + D.uz * Math.sin(D.ph), D.hedef.z + D.uz * Math.cos(D.ph) * Math.cos(D.th)); cam.lookAt(D.hedef); r.render(sc, cam); }};
  const P = new Map(); let d0 = 0; const el = r.domElement;
  el.addEventListener("pointerdown", e => { el.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY, e.button]); if (P.size === 2) { const [a, b] = [...P.values()]; d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); } D.basla && D.basla(e); });
  el.addEventListener("pointermove", e => { if (!P.has(e.pointerId)) return; const o = P.get(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY, o[2]]);
    if (P.size === 1) { D.th -= (e.clientX - o[0]) * 0.008; D.ph = kis(D.ph + (e.clientY - o[1]) * 0.006, 0.05, 1.55); D.ciz(); } else if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); D.uz = kis(D.uz * d0 / (d || 1), 0.3, 50); d0 = d; D.ciz(); } });
  const bit = e => P.delete(e.pointerId); el.addEventListener("pointerup", bit); el.addEventListener("pointercancel", bit);
  el.addEventListener("wheel", e => { e.preventDefault(); D.uz = kis(D.uz * (e.deltaY > 0 ? 1.12 : 0.89), 0.3, 50); D.ciz(); }, {passive: false});
  addEventListener("resize", () => { D.boy(); D.ciz(); }); D.boy(); return D; }
// s307: yumuşak ara değer. Ölçülen noktalardan geçer, dört komşu ölçümün en küçüğü / en büyüğü dışına çıkmaz (olmayan tepe üretmez).
function degerY(P, x, y) { const g = G, nx = g.nx, ny = g.ny; if (nx < 2 || ny < 2) return deger(P, x, y); const fx = kis(x / g.dx, 0, nx - 1), fy = kis(y / g.dy, 0, ny - 1), i = Math.min(nx - 2, Math.floor(fx)), j = Math.min(ny - 2, Math.floor(fy)), u = fx - i, w = fy - j, al = (a, b) => P.v[kis(b, 0, ny - 1) * nx + kis(a, 0, nx - 1)], cr = (a, b, c, d, t) => b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a))), s = [-1, 0, 1, 2].map(q => cr(al(i - 1, j + q), al(i, j + q), al(i + 1, j + q), al(i + 2, j + q), u)), K = [al(i, j), al(i + 1, j), al(i, j + 1), al(i + 1, j + 1)]; return kis(cr(...s, w), Math.min(...K), Math.max(...K)); }
// 3D / 4D yanındaki renk cetveli
function cetvel(kap, ust, ort, alt) { let e = kap.querySelector(".ctv"); if (!e) { e = document.createElement("div"); e.className = "ctv"; e.style.cssText = "position:absolute;right:8px;top:14%;width:16px;height:46%;border:1px solid rgba(255,255,255,.55);border-radius:3px;pointer-events:none;z-index:2"; e.innerHTML = [0, 50, 100].map(q => `<span style="position:absolute;right:21px;top:${q}%;transform:translateY(-50%);font:800 12px ui-monospace,monospace;color:#fff;white-space:nowrap;text-shadow:0 0 4px #000,0 0 4px #000,0 0 2px #000"></span>`).join(""); if (getComputedStyle(kap).position === "static") kap.style.position = "relative"; kap.appendChild(e); }
  const pal = PAL[$("pSec").value] || PAL.classic; e.style.background = "linear-gradient(" + Array.from({length: 13}, (_, i) => `rgb(${pal(1 - i / 12)})`).join(",") + ")"; [ust, ort, alt].forEach((s, i) => { e.children[i].textContent = s; }); }
const UCM = {mod: "yuzey", D: null, mesh: null, iso: null, oynT: null};
document.querySelectorAll("[data-u]").forEach(b => b.onclick = () => { UCM.mod = b.dataset.u; ucKur(); });
$("ucSif").onclick = () => { if (UCM.D) { Object.assign(UCM.D, {th: -0.7, ph: 0.9, uz: 2.2}); UCM.D.ciz(); } };
["ucZ", "ucIso", "d4K"].forEach(i => $(i).oninput = () => ucGuncel());
$("d4Oyn").onclick = () => { if (UCM.oynT) { clearInterval(UCM.oynT); UCM.oynT = null; $("d4Oyn").textContent = "▶ Oynat"; return; } $("d4Oyn").textContent = "⏸ Durdur"; UCM.oynT = setInterval(() => { $("d4K").value = (+$("d4K").value + 2) % 101; ucGuncel(); }, 120); };
async function ucKur() {
  document.querySelectorAll("[data-u]").forEach(b => b.classList.toggle("ac", b.dataset.u === UCM.mod)); $("isoSat").style.display = UCM.mod === "iso" ? "" : "none"; $("d4Sat").style.display = UCM.mod === "4d" ? "" : "none";
  if (!G) { $("ucBilgi").textContent = "Veri yok — önce çekim yapın ya da arşivden açın."; return; }
  try { await threeYukle(); } catch (e) { $("ucBilgi").textContent = "⚠ 3D motoru yüklenemedi (internet?)"; return; }
  if (!UCM.D) UCM.D = sahne($("uc")); else UCM.D.boy(); const D = UCM.D; while (D.sc.children.length > 2) D.sc.remove(D.sc.children[2]);
  const g = G, P = islem(g), nx = g.nx, ny = g.ny, Wm = g.dx * (nx - 1), Hm = g.dy * (ny - 1), s = 1 / Math.max(Wm, Hm, 1e-6), up = Math.max(1, Math.round(60 / Math.max(nx, ny))), NX = (nx - 1) * up + 1, NY = (ny - 1) * up + 1;
  const geo = new THREE.PlaneGeometry(Wm * s, Hm * s, NX - 1, NY - 1); geo.rotateX(-Math.PI / 2); const F = P.v.filter(Number.isFinite), m0 = medyan(F), mx = Math.max(...F.map(q => Math.abs(q - m0)), enAzRenk(g)), pal = PAL[$("pSec").value] || PAL.classic;
  const yuk = new Float32Array(NX * NY), col = new Float32Array(NX * NY * 3);
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const X = i / (NX - 1) * Wm, Y = (1 - j / (NY - 1)) * Hm, d = ((AN.yum ? degerY(P, X, Y) : deger(P, X, Y)) - m0) / mx, k = j * NX + i; yuk[k] = d; const c = pal(0.5 + 0.5 * d); col.set([c[0] / 255, c[1] / 255, c[2] / 255], 3 * k); }
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3)); // renk yüzeye keskin resim olarak serilir (eş değer çizgileriyle); ölçülmeyen hücre gri kalır
  const tn = 512, tc = document.createElement("canvas"); tc.width = tc.height = tn; const td = new Float32Array(tn * tn); for (let j = 0; j < tn; j++) for (let i = 0; i < tn; i++) { const X = i / (tn - 1) * Wm, Y = (1 - j / (tn - 1)) * Hm; td[j * tn + i] = P.bos[Math.round(Y / g.dy) * nx + Math.round(X / g.dx)] ? NaN : ((AN.yum ? degerY(P, X, Y) : deger(P, X, Y)) - m0) / mx; }
  const tex = new THREE.CanvasTexture(tc); tex.anisotropy = 8; if (UCM.tx) UCM.tx.tex.dispose(); UCM.tx = {c: tc, n: tn, d: td, tex, pal};
  const mat = new THREE.MeshLambertMaterial({map: tex, side: THREE.DoubleSide, transparent: UCM.mod === "4d", alphaTest: 0.02}); const mesh = new THREE.Mesh(geo, mat); D.sc.add(mesh);
  const tel = new THREE.LineSegments(new THREE.WireframeGeometry(geo), new THREE.LineBasicMaterial({color: 0x0e7490, transparent: true, opacity: 0.18})); D.sc.add(tel);
  const kut = new THREE.Box3Helper(new THREE.Box3(new THREE.Vector3(-Wm * s / 2, -0.3, -Hm * s / 2), new THREE.Vector3(Wm * s / 2, 0.3, Hm * s / 2)), 0x1e3a5f); D.sc.add(kut);
  UCM.yuk = yuk; UCM.geo = geo; UCM.tel = tel; UCM.mat = mat; UCM.mx = mx; UCM.m0 = m0; UCM.col0 = col.slice(); UCM.NX = NX; UCM.NY = NY; UCM.H = hedefBul(P); UCM.olc = {s, Wm, Hm};
  // s178: yönler (çekimin baktığı yöne göre)
  const kn = konumOf(g); if (kn) { const a = kn.aci * Math.PI / 180; [["KUZEY", 0], ["DOĞU", 90], ["GÜNEY", 180], ["BATI", 270]].forEach(([ad, y]) => { const q = y * Math.PI / 180 - a, X = Math.sin(q), Y = Math.cos(q), u = 1 / Math.max(Math.abs(X) / (Wm * s / 2 + 0.1), Math.abs(Y) / (Hm * s / 2 + 0.1)), c = document.createElement("canvas"); c.width = 160; c.height = 48; const x = c.getContext("2d"); x.font = "800 34px system-ui"; x.textAlign = "center"; x.lineWidth = 6; x.strokeStyle = "#000"; x.strokeText(ad, 80, 36); x.fillStyle = y ? "#e2e8f0" : "#ef4444"; x.fillText(ad, 80, 36); const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: new THREE.CanvasTexture(c), depthTest: false})); sp.scale.set(0.2, 0.06, 1); sp.position.set(X * u, -0.02, -Y * u); D.sc.add(sp); }); }
  // hedef işaretleri
  for (const h of UCM.H) { const geoK = new THREE.ConeGeometry(0.025, 0.08, 12), mk = new THREE.Mesh(geoK, new THREE.MeshBasicMaterial({color: h.tur === "bos" ? 0x22d3ee : 0xef4444})); mk.rotation.x = Math.PI; mk.position.set((h.px * g.dx - Wm / 2) * s, 0.42, -(h.py * g.dy - Hm / 2) * s); mk.userData.h = h; D.sc.add(mk); }
  // 4D KATMAN: tabanda ölçümün tam renkli haritası durur, üstünde eşiği aşan katmanlar yükselir
  UCM.tabanM = null; if (UCM.mod === "4d") { const c = document.createElement("canvas"); c.width = c.height = tn; ucBoya(c, 0, 1); const m = new THREE.Mesh(new THREE.PlaneGeometry(Wm * s, Hm * s), new THREE.MeshBasicMaterial({map: new THREE.CanvasTexture(c), side: THREE.DoubleSide})); m.rotation.x = -Math.PI / 2; m.position.y = -0.42; D.sc.add(m); UCM.tabanM = m; }
  ucGuncel(); }
// es: |sapma| eşiği (0–1); eşiğin altı a saydamlığında kalır
function ucBoya(c, es, a) { const {n, d, pal} = UCM.tx, x = c.getContext("2d"), I = x.createImageData(n, n), B = I.data, kat = q => Math.floor((q + 1) * 5 + 1e-6); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = j * n + i, q = d[k], o = 4 * k; if (!Number.isFinite(q)) { B[o] = 70; B[o + 1] = 80; B[o + 2] = 96; B[o + 3] = 255 * a; continue; } const r = pal(0.5 + 0.5 * q), L = i > 1 && j > 1 && (kat(q) !== kat(d[k - 2]) || kat(q) !== kat(d[k - 2 * n])), z = L ? 0.45 : 1, ust = Math.abs(q) >= es; B[o] = r[0] * z; B[o + 1] = r[1] * z; B[o + 2] = r[2] * z; B[o + 3] = ust ? 255 : 255 * a; } x.putImageData(I, 0, 0); }
function ucGuncel() { if (!UCM.geo) return; const z = +$("ucZ").value / 100, p = UCM.geo.attributes.position, c = UCM.geo.attributes.color, iso = +$("ucIso").value / 100, k4 = +$("d4K").value / 100;
  $("ucZY").textContent = z.toFixed(2) + "×"; $("ucIsoY").textContent = (iso * UCM.mx).toFixed(2) + birim(); $("d4KY").textContent = UCM.mod === "4d" ? `Katman eşiği ${((1 - k4) * UCM.mx).toFixed(2)}${birim()}` : "";
  for (let k = 0; k < p.count; k++) { const d = UCM.yuk[k]; p.setY(k, d * 0.3 * z); let a = 1; if (UCM.mod === "iso") a = Math.abs(d) >= iso ? 1 : 0.35; else if (UCM.mod === "4d") a = Math.abs(d) >= 1 - k4 ? 1 : 0.35;
    const b = 3 * k; c.setXYZ(k, UCM.col0[b] * a + 0.04 * (1 - a), UCM.col0[b + 1] * a + 0.07 * (1 - a), UCM.col0[b + 2] * a + 0.12 * (1 - a)); }
  if (UCM.tx) { const e = UCM.mod === "iso" ? iso : UCM.mod === "4d" ? 1 - k4 : 0, x = UCM.tx.c.getContext("2d"); if (UCM.mod === "iso") { ucBoya(UCM.tx.c, e, 0.3); x.globalCompositeOperation = "destination-over"; x.fillStyle = "#0b1626"; x.fillRect(0, 0, UCM.tx.n, UCM.tx.n); x.globalCompositeOperation = "source-over"; } else ucBoya(UCM.tx.c, e, UCM.mod === "4d" ? 0 : 1); UCM.tx.tex.needsUpdate = true; }
  cetvel(UCM.D.r.domElement.parentNode, fmt(UCM.m0 + UCM.mx, 1) + birim(), fmt(UCM.m0, 1), fmt(UCM.m0 - UCM.mx, 1));
  p.needsUpdate = true; c.needsUpdate = true; UCM.geo.computeVertexNormals(); UCM.D.sc.remove(UCM.tel); UCM.tel = new THREE.LineSegments(new THREE.WireframeGeometry(UCM.geo), new THREE.LineBasicMaterial({color: 0x000000, transparent: true, opacity: 0.12})); UCM.D.sc.add(UCM.tel);
  const metal = UCM.H.filter(h => h.tur === "met"), bos = UCM.H.filter(h => h.tur === "bos");
  $("ucBilgi").innerHTML = `${G.ad} · ⚖️ ZEMİN REFERANSI: ${fmt(UCM.m0, 2)}${birim()}` + (metal.length ? ` · 🔴 ${G.yer || G.dem ? "EN YÜKSEK" : "METAL KÜTLESİ"}: ${fmt(Math.max(...metal.map(h => h.tepe)), 2)}${birim()}` : "") + (bos.length ? ` · 🔵 ${G.yer || G.dem ? "EN DÜŞÜK" : "BOŞLUK KÜTLESİ"}: ${fmt(Math.min(...bos.map(h => h.tepe)), 2)}${birim()}` : "") + " · sürükle: döndür · iki parmak / tekerlek: yakınlaştır";
  UCM.D.ciz(); }

// ---------------- DEM İSTASYONU ----------------
const DM = Object.assign({lat: 41.264584, lon: 33.964372, z: 18}, oku("dem", {})); let DH = null, PARSEL = null, DEMV = null, DEMD = null, abMod = null, abP = [], gpsPin = null, pinGizle = false, fotoAc = false;
function demAc() { if (DH) { DH.yenile(); return; } DH = new UY.Harita($("demHarita"), {lat: DM.lat, lon: DM.lon, z: DM.z}); $("dLat").value = DM.lat.toFixed(6); $("dLon").value = DM.lon.toFixed(6);
  DH.oynadi = () => { DM.lat = DH.lat; DM.lon = DH.lon; DM.z = DH.z; kay("dem", DM); $("dLat").value = DH.lat.toFixed(6); $("dLon").value = DH.lon.toFixed(6); };
  DH.kareBit = A => { PARSEL = A; DH.kareMod = false; $("dCiz").classList.remove("ac"); panelYaz(); DH.yenile(); bildir("Parsel çizildi — 3D ANALİZ ET"); };
  DH.dokun = ll => { if (abMod) { abP.push(ll); if (abP.length > 2) abP = [ll]; DH.yenile(); if (abP.length === 2) { const d = UY.mesafe(abP[0][0], abP[0][1], abP[1][0], abP[1][1]); if (abMod === "ab") bildir(`A-B mesafe: ${d.toFixed(2)} m`, 4); else kesitProfil(); } } else if (gpsPin === "sec") { gpsPin = ll; $("dGps").classList.remove("ac"); DH.yenile(); bildir(`📍 ${ll[0].toFixed(6)}, ${ll[1].toFixed(6)}`, 4); $("dLat").value = ll[0].toFixed(6); $("dLon").value = ll[1].toFixed(6); } };
  DH.ciz.push((g, K) => {
    if (PARSEL) { const a = DH.px(PARSEL.k, PARSEL.b), b = DH.px(PARSEL.g, PARSEL.d); g.fillStyle = "rgba(34,211,238,.12)"; g.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
      if (DEMD && fotoAc === false && $("dHib").value > 0) { g.globalAlpha = 0.85; g.drawImage(DEMD.c, a[0], a[1], b[0] - a[0], b[1] - a[1]); g.globalAlpha = 1; }
      g.strokeStyle = "#22d3ee"; g.lineWidth = 2.5 * K; g.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
      if (DEMV && DEMV.H && !pinGizle) for (const h of DEMV.H.slice(0, 6)) { const ll = demLL(h.px + 0.5, h.py + 0.5), p = DH.px(...ll); g.fillStyle = "rgba(0,0,0,.8)"; g.font = `700 ${11 * K}px system-ui`; const t = `🎯 ${h.ad} ${h.w.toFixed(1)}×${h.h.toFixed(1)}m ~${h.derin.toFixed(1)}m`, w = g.measureText(t).width + 10 * K; g.fillRect(p[0] - w / 2, p[1] - 30 * K, w, 18 * K); g.fillStyle = h.tur === "bos" ? "#67e8f9" : "#fca5a5"; g.textAlign = "center"; g.fillText(t, p[0], p[1] - 17 * K); g.textAlign = "left"; g.fillStyle = "#e879f9"; g.beginPath(); g.arc(p[0], p[1], 6 * K, 0, 7); g.fill(); } }
    if (abP.length) { g.strokeStyle = "#ef4444"; g.lineWidth = 3 * K; g.beginPath(); abP.forEach((ll, i) => { const p = DH.px(...ll); i ? g.lineTo(...p) : g.moveTo(...p); }); g.stroke(); abP.forEach((ll, i) => { const p = DH.px(...ll); g.fillStyle = "#fff"; g.font = `800 ${13 * K}px system-ui`; g.fillText(i ? "B" : "A", p[0] + 6 * K, p[1] - 6 * K); g.fillStyle = "#ef4444"; g.beginPath(); g.arc(p[0], p[1], 5 * K, 0, 7); g.fill(); }); }
    if (Array.isArray(gpsPin)) { const p = DH.px(...gpsPin); g.fillStyle = "#facc15"; g.beginPath(); g.arc(p[0], p[1], 7 * K, 0, 7); g.fill(); g.strokeStyle = "#000"; g.lineWidth = 2 * K; g.stroke(); } });
  panelYaz(); }
const demLL = (gx, gy) => [PARSEL.k - (PARSEL.k - PARSEL.g) * gy / DEMV.ny, PARSEL.b + (PARSEL.d - PARSEL.b) * gx / DEMV.nx];
$("dCiz").onclick = () => { DH.kareMod = !DH.kareMod; $("dCiz").classList.toggle("ac", DH.kareMod); if (DH.kareMod) bildir("Haritada parmakla dikdörtgen çizin"); };
$("dMikro").onclick = () => { const m = 12.5, dla = m / 110540, dlo = m / (111320 * Math.cos(DH.lat * Math.PI / 180)); PARSEL = {k: DH.lat + dla, g: DH.lat - dla, b: DH.lon - dlo, d: DH.lon + dlo}; DH.z = Math.max(DH.z, 18); DH.yenile(); panelYaz(); bildir("25 m × 25 m parsel ortada"); };
$("dGps").onclick = () => { gpsPin = gpsPin === "sec" ? null : "sec"; abMod = null; $("dGps").classList.toggle("ac", gpsPin === "sec"); if (gpsPin) bildir("Haritada bir noktaya dokunun"); };
$("dAB").onclick = () => { abMod = abMod === "ab" ? null : "ab"; abP = []; $("dAB").classList.toggle("ac", abMod === "ab"); $("dKes").classList.remove("ac"); DH.yenile(); if (abMod) bildir("A ve B noktalarına dokunun"); };
$("dKes").onclick = () => { abMod = abMod === "kes" ? null : "kes"; abP = []; $("dKes").classList.toggle("ac", abMod === "kes"); $("dAB").classList.remove("ac"); DH.yenile(); if (abMod) bildir("Kesit için A ve B noktalarına dokunun"); };
$("dSil").onclick = () => { PARSEL = null; DEMV = null; DEMD = null; abP = []; abMod = null; gpsPin = null; ["dAB", "dKes", "dGps", "dCiz"].forEach(i => $(i).classList.remove("ac")); $("demProf").style.display = "none"; panelYaz(); DH.yenile(); if (DUC.D) { while (DUC.D.sc.children.length > 2) DUC.D.sc.remove(DUC.D.sc.children[2]); DUC.D.ciz(); } };
$("dKap").onclick = () => sekmeGit("s_cek");
$("dGit").onclick = () => { const la = +$("dLat").value, lo = +$("dLon").value; if (!Number.isFinite(la) || !Number.isFinite(lo) || Math.abs(la) > 90 || Math.abs(lo) > 180) { bildir("Koordinat hatalı"); return; } DH.lat = la; DH.lon = lo; const cap = +$("dCap").value || 0.15; DH.z = kis(Math.round(Math.log2(156543 * Math.cos(la * Math.PI / 180) * 400 / (cap * 1000 * 2))), 12, 20); DH.oynadi(); DH.yenile(); };
$("dYap").onclick = async () => { try { const t = await navigator.clipboard.readText(), m = t.match(/(-?\d+[.,]\d+)[\s,;]+(-?\d+[.,]\d+)/); if (!m) { bildir("Panoda koordinat yok"); return; } $("dLat").value = m[1].replace(",", "."); $("dLon").value = m[2].replace(",", "."); $("dGit").click(); } catch (e) { bildir("Pano okunamadı — izin verin"); } };
$("dKonum").onclick = () => { if (!navigator.geolocation) return; navigator.geolocation.getCurrentPosition(p => { $("dLat").value = p.coords.latitude.toFixed(6); $("dLon").value = p.coords.longitude.toFixed(6); $("dGit").click(); }, () => bildir("Konum alınamadı"), {enableHighAccuracy: true}); };
$("dAraB").onclick = async () => { const q = $("dAra").value.trim(); if (!q) return; try { const r = await UY.ara(q); if (!r) { bildir("Bulunamadı"); return; } $("dLat").value = r.lat.toFixed(6); $("dLon").value = r.lon.toFixed(6); $("dGit").click(); bildir(r.ad.slice(0, 80), 4); } catch (e) { bildir("Arama yapılamadı (internet?)"); } };
$("dAra").onkeydown = e => { if (e.key === "Enter") $("dAraB").click(); };
$("dPin").onclick = () => { pinGizle = !pinGizle; $("dPin").textContent = pinGizle ? "👁 HEDEF PİNLERİNİ GÖSTER" : "👁 HEDEF PİNLERİNİ GİZLE"; DH.yenile(); demUcKur(); };
$("dFoto").onclick = () => { fotoAc = !fotoAc; $("dFoto").classList.toggle("ac", fotoAc); if (fotoAc) $("dHib").value = 100; else $("dHib").value = 12; hibYaz(); };
function hibYaz() { $("dHibY").textContent = "%" + $("dHib").value; if (DEMV) { demRenk(); DH.yenile(); demUcDoku(); } }
$("dHib").oninput = hibYaz; $("dZ").oninput = () => { $("dZY").textContent = "x" + ($("dZ").value / 10).toFixed(1); demUcYuk(); };
$("dHas").oninput = () => { $("dHasY").textContent = ($("dHas").value / 10).toFixed(1) + "x"; if (DEMV) { demIslem(); demRenk(); panelYaz(); DH.yenile(); demUcKur(); } };
$("dFil").onchange = () => { if (DEMV) { demIslem(); demRenk(); panelYaz(); DH.yenile(); demUcKur(); } };
// DEM indir (Terrarium z15) + foto
const demOnb = new Map();
function demKaro(z, x, y) { const k = z + "/" + x + "/" + y; if (demOnb.has(k)) return demOnb.get(k); const p = new Promise((ok, no) => { const i = new Image(); i.crossOrigin = "anonymous"; i.onload = () => { const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d"); g.drawImage(i, 0, 0); const d = g.getImageData(0, 0, 256, 256).data, f = new Float32Array(65536); for (let j = 0; j < 65536; j++) f[j] = d[4 * j] * 256 + d[4 * j + 1] + d[4 * j + 2] / 256 - 32768; ok(f); }; i.onerror = () => no(new Error("yükseklik karosu alınamadı")); i.src = `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`; }); demOnb.set(k, p); p.catch(() => demOnb.delete(k)); return p; }
async function demIzgara(A, nx, ny) { const z = 15, v = new Float32Array(nx * ny), T = new Map(), L = [];
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const la = A.k - (A.k - A.g) * y / (ny - 1), lo = A.b + (A.d - A.b) * x / (nx - 1), X = UY.lon2x(lo, z) - 0.5, Y = UY.lat2y(la, z) - 0.5; L.push([y * nx + x, X, Y]); for (const tx of [Math.floor(X / 256), Math.floor((X + 1) / 256)]) for (const ty of [Math.floor(Y / 256), Math.floor((Y + 1) / 256)]) T.set(tx + "/" + ty, null); }
  await Promise.all([...T.keys()].map(async k => { const [tx, ty] = k.split("/").map(Number); T.set(k, await demKaro(z, tx, ty)); }));
  const al = (X, Y) => { const tx = Math.floor(X / 256), ty = Math.floor(Y / 256), t = T.get(tx + "/" + ty); return t[(Y - ty * 256) * 256 + (X - tx * 256)]; };
  for (const [i, X, Y] of L) { const x0 = Math.floor(X), y0 = Math.floor(Y), ax = X - x0, ay = Y - y0; v[i] = al(x0, y0) * (1 - ax) * (1 - ay) + al(x0 + 1, y0) * ax * (1 - ay) + al(x0, y0 + 1) * (1 - ax) * ay + al(x0 + 1, y0 + 1) * ax * ay; }
  return {v, mpp: UY.mpp((A.k + A.g) / 2, z)}; }
$("d3B").onclick = async () => { if (!PARSEL) { $("dMikro").click(); } const A = PARSEL, Wm = UY.mesafe(A.k, A.b, A.k, A.d), Hm = UY.mesafe(A.k, A.b, A.g, A.b); if (Wm * Hm > 4e6) { bildir("Parsel çok büyük (en çok ~2 km × 2 km)"); return; }
  const a = kis(Math.max(Wm, Hm) / 64, 0.2, 40), nx = kis(Math.round(Wm / a) + 1, 8, 96), ny = kis(Math.round(Hm / a) + 1, 8, 96); $("dPanel").textContent = "⏳ DEM ve uydu fotoğrafı indiriliyor…";
  try { const d = await demIzgara(A, nx, ny); DEMV = {nx, ny, Wm, Hm, dx: Wm / (nx - 1), dy: Hm / (ny - 1), ham: d.v, mpp: d.mpp, foto: null}; demIslem(); demRenk(); panelYaz(); DH.yenile(); demUcKur(); bildir("✓ 3D analiz hazır");
    const V = DEMV; UY.alanResmi(A, kis(Math.floor(DH.z) + 1, 15, 19)).then(f => { if (DEMV === V && f) { V.foto = f.resim; demUcDoku(); } }).catch(() => {}); }
  catch (e) { $("dPanel").textContent = "⚠ " + e.message + " (internet?)"; } };
function demIslem() { const V = DEMV, nx = V.nx, ny = V.ny, h = demDuz(V), at = (x, y) => h[kis(y, 0, ny - 1) * nx + kis(x, 0, nx - 1)], atR = (x, y) => V.ham[kis(y, 0, ny - 1) * nx + kis(x, 0, nx - 1)], has = +$("dHas").value / 10, R = Math.max(2, Math.round(Math.min(nx, ny) / (5 * has))), o = new Float32Array(nx * ny), f = $("dFil").value;
  const ort = new Float32Array(nx * ny); for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { let s = 0, c = 0; for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= nx || yy >= ny) continue; s += h[yy * nx + xx]; c++; } ort[y * nx + x] = s / c; }
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const i = y * nx + x, gx = (at(x + 1, y) - at(x - 1, y)) / (2 * V.dx), gy = (at(x, y + 1) - at(x, y - 1)) / (2 * V.dy);
    o[i] = f === "ham" ? V.ham[i] : f === "egim" ? Math.atan(Math.hypot((atR(x + 1, y) - atR(x - 1, y)) / (2 * V.dx), (atR(x, y + 1) - atR(x, y - 1)) / (2 * V.dy))) * 180 / Math.PI : f === "laplace" ? (at(x + 1, y) + at(x - 1, y) + at(x, y + 1) + at(x, y - 1) - 4 * h[i]) / (V.dx * V.dy) : h[i] - ort[i]; }
  V.v = o; const g = {nx, ny, dx: V.dx, dy: V.dy, yuk: 0, dem: true}, keep = G, keepEs = AN.es; G = g; AN.es = f === "cokoda" ? 1.2 * 2 / has : 2 / has * 1.5; const H = (f === "sapma" || f === "sematik" || f === "cokoda" || f === "laplace") ? hedefBul({v: Array.from(o)}, f === "laplace" ? 0 : 0.05).filter(q => (f === "laplace" ? q.tur === "met" : q.tur === "bos") && q.px >= R && q.px < nx - R && q.py >= R && q.py < ny - R) : []; G = keep; AN.es = keepEs;
  H.forEach((q, i) => q.ad = (f === "laplace" ? "ÇUKUR-" : "ÇÖKÜNTÜ-") + (i + 1)); V.H = H; const F = Array.from(V.ham); V.min = Math.min(...F); V.max = Math.max(...F); }
function demDuz(V) { const nx = V.nx, ny = V.ny, h = V.ham; let n = 0, sx = 0, sy = 0, sz = 0, sxx = 0, syy = 0, sxy = 0, sxz = 0, syz = 0; for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const z = h[y * nx + x]; n++; sx += x; sy += y; sz += z; sxx += x * x; syy += y * y; sxy += x * y; sxz += x * z; syz += y * z; }
  const c = coz3([[sxx, sxy, sx], [sxy, syy, sy], [sx, sy, n]], [sxz, syz, sz]), o = new Float32Array(nx * ny); for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) o[y * nx + x] = h[y * nx + x] - (c[0] * x + c[1] * y + c[2]); return o; }
function demRenk() { const V = DEMV, c = document.createElement("canvas"); c.width = V.nx; c.height = V.ny; const g = c.getContext("2d"), I = g.createImageData(V.nx, V.ny), F = Array.from(V.v), f = $("dFil").value, sorted = F.slice().sort((a, b) => a - b), lo = sorted[Math.floor(F.length * 0.02)], hi = sorted[Math.floor(F.length * 0.98)] || lo + 1;
  const pal = f === "sematik" ? dur([[10, 20, 120], [0, 110, 255], [0, 220, 255], [40, 60, 70], [40, 60, 70], [255, 150, 0], [255, 60, 0], [255, 250, 240]]) : f === "ham" ? PAL.terra : PAL.jet;
  for (let i = 0; i < F.length; i++) { const t = f === "sematik" || f === "cokoda" || f === "sapma" ? 0.5 + 0.5 * F[i] / Math.max(Math.abs(lo), Math.abs(hi), 1e-6) : (F[i] - lo) / (hi - lo || 1), [r, gg, b] = pal(t); I.data[4 * i] = r; I.data[4 * i + 1] = gg; I.data[4 * i + 2] = b; I.data[4 * i + 3] = 255; }
  g.putImageData(I, 0, 0); DEMD = {c}; }
function panelYaz() { const p = $("dPanel"); if (!PARSEL) { p.textContent = "Parsel çizin ya da 25m MİKRO ODAK'a basın, sonra 3D ANALİZ ET."; return; } const A = PARSEL, Wm = UY.mesafe(A.k, A.b, A.k, A.d), Hm = UY.mesafe(A.k, A.b, A.g, A.b);
  let s = `• Parsel Boyutu : ${Wm.toFixed(1)} m x ${Hm.toFixed(1)} m\n• Toplam Alan   : ${Math.round(Wm * Hm)} m²\n• Merkez        : ${((A.k + A.g) / 2).toFixed(6)}, ${((A.b + A.d) / 2).toFixed(6)}`;
  if (DEMV) { const V = DEMV, f = $("dFil").selectedOptions[0].text; s += `\n• Min/Max Rakım : ${V.min.toFixed(1)} m / ${V.max.toFixed(1)} m (fark ${(V.max - V.min).toFixed(2)} m)\n• DEM Çözünürlük: ~${V.mpp.toFixed(1)} m/piksel (z15) · ızgara ${V.nx}×${V.ny}\n• Filtre        : ${f}`;
    s += V.H.length ? `\n• Analiz Teşhis : ${V.H.length} yerel çöküntü/çukur` + V.H.slice(0, 6).map(h => `\n   🏛 ${h.ad}: ${h.w.toFixed(1)}x${h.h.toFixed(1)} m | ~${h.derin.toFixed(1)} m | tepe ${fmt(h.tepe, 2)}${$("dFil").value === "ham" || $("dFil").value === "egim" ? "" : " m"} | ${demLL(h.px + 0.5, h.py + 0.5).map(q => q.toFixed(6)).join(", ")}`).join("") : "\n• Analiz Teşhis : belirgin çöküntü yok"; }
  p.textContent = s; }
// A-B kesit profili
function kesitProfil() { if (abP.length < 2) return; const [a, b] = abP, D = UY.mesafe(a[0], a[1], b[0], b[1]), N = 80; const A = {k: Math.max(a[0], b[0]), g: Math.min(a[0], b[0]), b: Math.min(a[1], b[1]), d: Math.max(a[1], b[1])};
  const c = $("demProf"); c.style.display = "block"; const pts = []; for (let i = 0; i < N; i++) { const t = i / (N - 1); pts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
  (async () => { try { const z = 15, T = new Map(); for (const [la, lo] of pts) { const X = UY.lon2x(lo, z), Y = UY.lat2y(la, z); T.set(Math.floor(X / 256) + "/" + Math.floor(Y / 256), null); } await Promise.all([...T.keys()].map(async k => { const [x, y] = k.split("/").map(Number); T.set(k, await demKaro(z, x, y)); }));
    const yuk = pts.map(([la, lo]) => { const X = UY.lon2x(lo, z), Y = UY.lat2y(la, z), tx = Math.floor(X / 256), ty = Math.floor(Y / 256), t = T.get(tx + "/" + ty); return t[Math.min(255, Math.floor(Y - ty * 256)) * 256 + Math.min(255, Math.floor(X - tx * 256))]; });
    egri(c, yuk.map((h, i) => [i / (N - 1) * D, h]), "#fbbf24", "rgba(202,138,4,.25)", `A-B YANDAN KESİT · ${D.toFixed(1)} m · Δh ${(Math.max(...yuk) - Math.min(...yuk)).toFixed(2)} m`, D); } catch (e) { bildir("Kesit alınamadı: " + e.message); } })(); }
// DEM 3D
const DUC = {D: null};
async function demUcKur() { if (!DEMV) return; try { await threeYukle(); } catch (e) { bildir("3D motoru yüklenemedi"); return; } if (!DUC.D) DUC.D = sahne($("demUc")); else DUC.D.boy(); const D = DUC.D, V = DEMV; while (D.sc.children.length > 2) D.sc.remove(D.sc.children[2]);
  const s = 1 / Math.max(V.Wm, V.Hm), geo = new THREE.PlaneGeometry(V.Wm * s, V.Hm * s, V.nx - 1, V.ny - 1); geo.rotateX(-Math.PI / 2); const tex = new THREE.CanvasTexture(document.createElement("canvas")); const mat = new THREE.MeshLambertMaterial({map: tex, side: THREE.DoubleSide}); const m = new THREE.Mesh(geo, mat); D.sc.add(m);
  DUC.geo = geo; DUC.mat = mat; DUC.s = s; D.sc.add(new THREE.Box3Helper(new THREE.Box3(new THREE.Vector3(-V.Wm * s / 2, -0.02, -V.Hm * s / 2), new THREE.Vector3(V.Wm * s / 2, 0.25, V.Hm * s / 2)), 0x22d3ee));
  const yaz = (t, x, y, z, renk) => { const c = document.createElement("canvas"); c.width = 256; c.height = 48; const g = c.getContext("2d"); g.fillStyle = "rgba(0,0,0,.75)"; g.fillRect(0, 0, 256, 48); g.fillStyle = renk || "#e2e8f0"; g.font = "700 22px system-ui"; g.textAlign = "center"; g.fillText(t, 128, 32); const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: new THREE.CanvasTexture(c), depthTest: false})); sp.scale.set(0.2, 0.0375, 1); sp.position.set(x, y, z); D.sc.add(sp); };
  yaz("KUZEY (N)", 0, 0.05, -V.Hm * s / 2 - 0.06); yaz("GÜNEY (S)", 0, 0.05, V.Hm * s / 2 + 0.06); yaz("DOĞU (E)", V.Wm * s / 2 + 0.1, 0.05, 0); yaz("BATI (W)", -V.Wm * s / 2 - 0.1, 0.05, 0);
  DUC.pin = []; if (!pinGizle) for (const h of V.H.slice(0, 6)) { const x = ((h.px) * V.dx - V.Wm / 2) * s, z = (h.py * V.dy - V.Hm / 2) * s, w = h.w * s, d = h.h * s;
    const kb = new THREE.Box3Helper(new THREE.Box3(new THREE.Vector3(x - w / 2, 0, z - d / 2), new THREE.Vector3(x + w / 2, 0.12, z + d / 2)), 0x5eead4); D.sc.add(kb); DUC.pin.push(kb); yaz(`${h.ad}: ${h.w.toFixed(1)}×${h.h.toFixed(1)} m · ~${h.derin.toFixed(1)} m`, x, 0.2, z, "#67e8f9"); }
  demUcDoku(); demUcYuk(); }
function demUcDoku() { if (!DUC.mat || !DEMV) return; const V = DEMV, c = document.createElement("canvas"); c.width = 512; c.height = Math.round(512 * V.Hm / V.Wm) || 512; const g = c.getContext("2d"), hib = +$("dHib").value / 100;
  if (V.foto) { g.drawImage(V.foto, 0, 0, c.width, c.height); g.globalAlpha = 1 - hib; } g.imageSmoothingEnabled = true; g.drawImage(DEMD.c, 0, 0, c.width, c.height); g.globalAlpha = 1;
  DUC.mat.map.dispose(); DUC.mat.map = new THREE.CanvasTexture(c); DUC.mat.needsUpdate = true; DUC.D && DUC.D.ciz(); }
function demUcYuk() { if (!DUC.geo || !DEMV) return; const V = DEMV, p = DUC.geo.attributes.position, z = +$("dZ").value / 10, h = V.duz || (V.duz = demDuz(V)); let m = 1e-6; for (let k = 0; k < h.length; k++) m = Math.max(m, Math.abs(h[k])); const k0 = 0.12 * z / 6.4 / m; DUC.hk = k0; for (let k = 0; k < p.count; k++) p.setY(k, h[k] * k0); p.needsUpdate = true; DUC.geo.computeVertexNormals(); DUC.D.ciz(); }
$("dKam").onclick = () => { if (DUC.D) { Object.assign(DUC.D, {th: -0.7, ph: 0.75, uz: 1.9}); DUC.D.ciz(); } };
$("d3Gps").onclick = () => { if (!DUC.D || !DEMV) { bildir("Önce 3D ANALİZ ET"); return; } bildir("3D yüzeye dokunun"); DUC.D.basla = e => { const r = DUC.D.r.domElement.getBoundingClientRect(), ry = new THREE.Raycaster(); ry.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1), DUC.D.cam); const hit = ry.intersectObject(DUC.D.sc.children.find(o => o.isMesh)); if (!hit.length) return; const P = hit[0].point, gx = (P.x / DUC.s + DEMV.Wm / 2) / DEMV.dx, gy = (P.z / DUC.s + DEMV.Hm / 2) / DEMV.dy, ll = demLL(gx, gy);
  if (DUC.olc) { DUC.olc.push(P.clone()); if (DUC.olc.length === 2) { const [a, b] = DUC.olc, z = +$("dZ").value / 10, d = Math.hypot((a.x - b.x) / DUC.s, (a.z - b.z) / DUC.s), dh = (a.y - b.y) / DUC.hk; bildir(`3D mesafe: ${d.toFixed(2)} m · Δh ${dh.toFixed(2)} m`, 5); DUC.olc = null; DUC.D.basla = null; } return; }
  bildir(`🎯 ${ll[0].toFixed(6)}, ${ll[1].toFixed(6)} · yerel kot ${fmt(P.y / DUC.hk, 2)} m`, 6); $("dLat").value = ll[0].toFixed(6); $("dLon").value = ll[1].toFixed(6); gpsPin = ll; DH.yenile(); DUC.D.basla = null; }; };
$("d3Ol").onclick = () => { if (!DUC.D) { bildir("Önce 3D ANALİZ ET"); return; } DUC.olc = []; $("d3Gps").onclick(); bildir("3D yüzeyde iki noktaya dokunun"); };
$("dAc").onclick = () => { if (!DEMV) { bildir("Önce 3D ANALİZ ET"); return; } const V = DEMV, g = gYeni(V.nx, V.ny, V.dx, V.dy, "DEM_Surfer_" + ((PARSEL.k + PARSEL.g) / 2).toFixed(4) + "_" + ((PARSEL.b + PARSEL.d) / 2).toFixed(4) + "_" + tarihAd(), "DEM (" + $("dFil").selectedOptions[0].text + ")");
  for (let y = 0; y < V.ny; y++) for (let x = 0; x < V.nx; x++) g.v[gIdx(g, x, V.ny - 1 - y)] = V.v[y * V.nx + x]; g.yuk = 0; g.dem = true; g.lat = (PARSEL.k + PARSEL.g) / 2; g.lon = (PARSEL.b + PARSEL.d) / 2; arsEkle(g); anAc(g); };
$("dCsv").onclick = () => { if (!DEMV) { bildir("Önce 3D ANALİZ ET"); return; } const V = DEMV, s = ["Enlem,Boylam,X_m,Y_m,Rakim_m,Filtre_deger"]; for (let y = 0; y < V.ny; y++) for (let x = 0; x < V.nx; x++) { const ll = demLL(x, y); s.push(`${ll[0].toFixed(7)},${ll[1].toFixed(7)},${(x * V.dx).toFixed(2)},${((V.ny - 1 - y) * V.dy).toFixed(2)},${V.ham[y * V.nx + x].toFixed(2)},${V.v[y * V.nx + x].toFixed(4)}`); } paylas("DEM_" + tarihAd() + ".csv", s.join("\n"), "text/csv"); };
$("dRap").onclick = () => sekmeGit("s_ars");

// s177: bilgisayarda filtreler haritanın yanında (sağ sütunun başında), telefonda altında
function duzen() { const f = $("filKutu"), sag = $("xk").closest(".kutu").parentNode, sol = $("isiKutu").parentNode, h = innerWidth >= 1000 ? sag : sol; if (f.parentNode !== h) { if (h === sag) sag.prepend(f); else sol.appendChild(f); } }
duzen(); addEventListener("resize", duzen);
// ---------------- başlangıç ----------------
ayarYaz(); $("anDb").value = AY.db; $("pSec").value = AY.pal; sahaGeo(); sayacYaz(); sensorBaslat(); canliDong(); anDurum();
addEventListener("resize", () => { if (AKTIF === "s_an") anCiz(); if (AKTIF === "s_cek") canliHarCiz(); });
window.MAGPRO = {G: () => G, DH: () => DH, ornekGeldi, csvOku, anAc, islem, hedefBul, AN, sahaRaporu};
