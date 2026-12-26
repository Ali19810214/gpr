// KÜRE+ 4.20 (s287, 27.12.2026): 🔁 İki çekimi karşılaştır (yalnız ikisinde de çıkan yer) · ✋ bitiş/kayıt sırasında oynama denetimi · açılışta kendiliğinden güncelleme
// Kendi kodumuz; tepegoz_birlesik.html ve kerteriz.js'den sonra yüklenir.
(function () {
"use strict";
const YAKIN = 6, KAPSAM = 0.02, DENEME_SAY = 300;
const pencere = v => { v = ((v % 360) + 360) % 360; return v > 180 ? v - 360 : v; };

// ---------- AÇILIŞTA KENDİLİĞİNDEN GÜNCELLEME ----------
const ACILIS = Date.now();
const bosta = () => !CEKIM && !DENEME && !VERI.length && kaydedildi && (!sonVeriT || sonVeriT < 0 || performance.now() / 1000 - sonVeriT > 5) && !document.querySelector(".pen.acik");
if ("serviceWorker" in navigator) navigator.serviceWorker.addEventListener("message", e => { const d = e.data; if (!d || d.tip !== "yeniHazir" || d.sayfa !== "tepegoz_birlesik.html") return;
  let son = 0; try { son = +sessionStorage.getItem("ciftYeni") || 0; } catch (x) {}
  if (Date.now() - ACILIS > 40000 || Date.now() - son < 120000 || !bosta()) return;      // iş varken yenilemez: üstteki "Yeni sürüm · Aç" düğmesi kalır
  try { sessionStorage.setItem("ciftYeni", Date.now()); } catch (x) { return; }
  uyar("🆕 Yeni sürüm açılıyor…", 3); setTimeout(() => { if (bosta()) location.reload(); }, 900); });

// ---------- OYNAMA DENETİMİ ----------
let KIRPIK = null, REF = null, OYNAMA = 0, otti = false;
function sonuKirp() {     // taramayı bitirirken cihaz indirildiyse (hızlı dönme + 10°'den çok eğim değişimi) o son parça çıkarılır
  KIRPIK = null; const n = VERI.length; if (n < 60 || DENEME) return; const tS = VERI[n - 1].t; let i = n - 1;
  while (i > 0 && VERI[i].gyro > SALLANMA && tS - VERI[i].t < 3) i--;
  const adet = n - 1 - i; if (adet < 5 || Math.abs(VERI[n - 1].egim - VERI[i].egim) < 10) return;
  VERI.length = i + 1; hucreleriYenidenKur(); KIRPIK = {adet, sn: tS - VERI[i].t};
}
{ const eski = cekimDurdur; cekimDurdur = function () { const vardi = CEKIM; if (vardi) try { sonuKirp(); } catch (e) { console.warn(e); } const r = eski.apply(this, arguments);
    const kr = KIRPIK; if (vardi && kr) setTimeout(() => uyar(`✋ Bitirirken cihaz indirildi: son ${kr.sn.toFixed(1)} sn hesaba katılmadı`, 5), 2500); return r; }; }
{ const eski = dosyalarHazirla; dosyalarHazirla = function (isim, bilgi) {
    if (KIRPIK) bilgi += `\nBitiş          : cihaz indirildi, son ${KIRPIK.sn.toFixed(1)} sn (${KIRPIK.adet} ölçüm) hesaba katılmadı (ham veride duruyor)`;
    if (REF) bilgi += `\nKayıt sırasında : cihaz ${OYNAMA > 3 ? "oynadı (" + OYNAMA.toFixed(0) + "°)" : "sabit"}`;
    return eski(isim, bilgi); }; }
const kP = $("pKaydet").querySelector("h3"), kD = document.createElement("div"); kD.style.cssText = "font:700 13px system-ui;margin:4px 0"; kP.after(kD);
setInterval(() => { try {
  if (!$("pKaydet").classList.contains("acik")) { REF = null; return; }
  const s = IS.son; if (!s || performance.now() / 1000 - sonVeriT > 1.5) { kD.textContent = ""; return; }
  if (!REF) { REF = {yon: s.yon, egim: s.egim}; OYNAMA = 0; otti = false; }
  OYNAMA = Math.max(OYNAMA, Math.hypot(fark(s.yon, REF.yon), s.egim - REF.egim));
  if (OYNAMA > 3) { kD.style.color = "#ffb020"; kD.textContent = `✋ Cihaz oynadı (${OYNAMA.toFixed(0)}°) · çekim durduğunda donduruldu, kayıt bozulmaz`; if (!otti) { otti = true; bip("uyari"); } }
  else { kD.style.color = "#3cf09a"; kD.textContent = "✓ Cihaz sabit"; }
} catch (e) {} }, 200);

// ---------- İKİ ÇEKİM ----------
// aynı lekenin tepeleri tek yer sayılır: 10° içindeki aynı işaretli zayıf tepeler güçlüsüne katılır
function birlestir(L) { const o = []; for (const a of L.slice().sort((x, y) => y.kat - x.kat)) if (!o.some(b => b.isaret === a.isaret && uz(a, b) < 10)) o.push(a); return o; }
function hesapla() { KUREDATA = null; kureHesap(); const an = birlestir(anomaliler()), K = KUREDATA; return {Vk: K.Vk, cov: K.cov, an, E: esik(), n: VERI.length, yer: kayitKoken(), sahte: !!(VERI[0] && VERI[0].deneme)}; }
// ekrandaki çekime dokunmadan kaydı hesaplar: her şey saklanır, sonra aynen geri konur
function kayittan(metin, gps) {
  const S = {VERI, HUC, GECIS, sonYonDeg, sonYonYon, gecUc, YB_HAZIR, KUREDATA, SON_AN, KAYIT_GPS, AKTIF_KAYIT, kaydedildi, G: Object.assign({}, GOR), o: Object.assign({}, IS.ofsetHam), h: Object.assign({}, IS.gurHam), g: Object.assign({}, IS.gurultu), R: TG.rapor};
  const eU = uyar, eC = ciz, eS = sonucYaz; uyar = ciz = sonucYaz = () => {};
  try { csvAc(metin, "karsilastirma"); if (!KAYIT_GPS && gps && gps.lat) KAYIT_GPS = gps; return hesapla(); }
  finally { uyar = eU; ciz = eC; sonucYaz = eS; ({VERI, HUC, GECIS, sonYonDeg, sonYonYon, gecUc, YB_HAZIR, KUREDATA, SON_AN, KAYIT_GPS, AKTIF_KAYIT, kaydedildi} = S); Object.assign(GOR, S.G); Object.assign(IS.ofsetHam, S.o); Object.assign(IS.gurHam, S.h); Object.assign(IS.gurultu, S.g); TG.rapor = S.R; }
}
const uz = (a, b, dy = 0, de = 0) => Math.hypot(fark(a.yon + dy, b.yon) * Math.cos(rad(a.egim)), a.egim + de - b.egim);
function esle(A, B, dy = 0, de = 0) {     // aynı işaret, en çok YAKIN° uzak; her yer bir kez kullanılır
  const L = []; A.forEach((a, i) => B.forEach((b, j) => { if (a.isaret === b.isaret) { const d = uz(a, b, dy, de); if (d <= YAKIN) L.push([d, i, j]); } })); L.sort((x, y) => x[0] - y[0]);
  const p = new Set(), q = new Set(), S = []; for (const [d, i, j] of L) if (!p.has(i) && !q.has(j)) { p.add(i); q.add(j); S.push([i, j, d]); } return S;
}
const kap = (R, a) => R.cov[(kis(Math.round(a.egim), -89, 89) + 90) * W + ((Math.round(a.yon) % 360) + 360) % 360] > KAPSAM;
function karsilastir(R1, R2) {
  const S = esle(R1.an, R2.an), i1 = new Set(S.map(x => x[0])), i2 = new Set(S.map(x => x[1]));
  const ortak = S.map(([i, j, d]) => { const a = R1.an[i], b = R2.an[j], yon = (a.yon + fark(b.yon, a.yon) / 2 + 360) % 360, egim = (a.egim + b.egim) / 2; return {yon, egim, isaret: a.isaret, k1: a.kat, k2: b.kat, d, uzaklik: egim < -1 ? AY.yuk / Math.tan(rad(-egim)) : null}; }).sort((x, y) => Math.min(y.k1, y.k2) - Math.min(x.k1, x.k2));
  // rastgele tutma: 1. çekimin yerleri bütünüyle kaydırılır, kaçı yine tutuyor? (kaydırma taranan alan içinde sarılır)
  let r = 29, t = 0; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  const cy = [], ce = []; let ox = 0, oy = 0; for (let k = 0; k < R2.cov.length; k++) if (R2.cov[k] > KAPSAM) { const a = k % W, e = (k / W | 0) - 90; cy.push(a); ce.push(e); ox += Math.sin(rad(a)); oy += Math.cos(rad(a)); }
  const orta = der(Math.atan2(ox, oy)); let a0 = 0, a1 = 0, e0 = 90, e1 = -90; for (let k = 0; k < cy.length; k++) { const q = fark(cy[k], orta); a0 = Math.min(a0, q); a1 = Math.max(a1, q); e0 = Math.min(e0, ce[k]); e1 = Math.max(e1, ce[k]); }
  const ga = a1 - a0 + 1, ge = e1 - e0 + 1, sar = (v, b, g) => b + ((v - b) % g + g) % g;
  let say = 0; for (let k = 0; k < DENEME_SAY; k++) { const dy = (rnd() - .5) * ga, de = (rnd() - .5) * ge; if (Math.hypot(dy, de) < 2 * YAKIN) continue; say++;
    t += esle(R1.an.map(a => ({isaret: a.isaret, yon: orta + sar(fark(a.yon, orta) + dy, a0, ga), egim: sar(a.egim + de, e0, ge)})), R2.an).length; }
  const g1 = R1.yer, g2 = R2.yer, m = g1 && g2 ? GEO.uzak(g1, g2) : null;
  return {ortak, tek1: R1.an.filter((a, i) => !i1.has(i)).map(a => Object.assign({bakildi: kap(R2, a)}, a)), tek2: R2.an.filter((a, i) => !i2.has(i)).map(a => Object.assign({bakildi: kap(R1, a)}, a)), rast: say ? t / say : null, orta, a0, a1, e0, e1, mesafe: m, uzakYer: m !== null && m > Math.max(4, ((g1.acc || 5) + (g2.acc || 5)) * 0.8), sahte: R1.sahte || R2.sahte};
}
function resim(cv, R1, R2, K) {
  const k = 2, Wc = cv.width, Hc = cv.height, c = cv.getContext("2d"); const az0 = K.orta + K.a0 - 4, gen = Math.max(20, K.a1 - K.a0 + 8), el1 = Math.min(90, K.e1 + 4), yuk = Math.max(12, el1 - Math.max(-90, K.e0 - 4));
  const nx = Math.ceil(gen) * 4, ny = Math.ceil(yuk) * 4, t = document.createElement("canvas"); t.width = nx; t.height = ny; const g = t.getContext("2d"), im = g.createImageData(nx, ny);
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const a = ((Math.round(az0 + (x + .5) / nx * gen) % 360) + 360) % 360, e = Math.round(el1 - (y + .5) / ny * yuk), o = (y * nx + x) * 4; let r = [14, 22, 44];
    if (e > -90 && e < 90) { const i = (e + 90) * W + a, c1 = R1.cov[i] > KAPSAM, c2 = R2.cov[i] > KAPSAM; if (c1 && c2) { const p = R1.Vk[i], q = R2.Vk[i], v = Math.sign(p) === Math.sign(q) ? Math.sign(p) * Math.min(Math.abs(p), Math.abs(q)) : 0; r = jet(0.5 + 0.5 * kis(v / AY.guc, -1, 1)); } else if (c1 || c2) r = [52, 60, 78]; }
    im.data[o] = r[0]; im.data[o + 1] = r[1]; im.data[o + 2] = r[2]; im.data[o + 3] = 255; }
  g.putImageData(im, 0, 0); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = "high"; c.drawImage(t, 0, 0, Wc, Hc);
  const X = a => (fark(a, K.orta) - K.a0 + 4) / gen * Wc, Y = e => (el1 - e) / yuk * Hc; c.font = `600 ${11 * k}px system-ui`; c.lineWidth = 1;
  const ad = gen > 120 ? 30 : gen > 50 ? 15 : 10; for (let a = Math.ceil(az0 / ad) * ad; a < az0 + gen; a += ad) { const x = (a - az0) / gen * Wc, q = ((a % 360) + 360) % 360; c.strokeStyle = "#ffffff30"; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, Hc); c.stroke(); c.fillStyle = "#fff"; c.fillText(`${q}° ${yonAdi(q)}`, x + 4, 13 * k); }
  for (let e = -80; e <= 80; e += 10) { const y = Y(e); if (y < 30 * k || y > Hc - 6) continue; c.strokeStyle = "#ffffff30"; c.beginPath(); c.moveTo(0, y); c.lineTo(Wc, y); c.stroke(); c.fillStyle = "#fff"; c.fillText(`${e}°${e < 0 ? "  " + (AY.yuk / Math.tan(rad(-e))).toFixed(1) + " m" : ""}`, 5, y - 4); }
  c.setLineDash([8, 7]); c.lineWidth = 2 * k; for (const a of K.tek1.concat(K.tek2)) { c.strokeStyle = "#cfd6e6"; c.beginPath(); c.arc(X(a.yon), Y(a.egim), 9 * k, 0, 7); c.stroke(); } c.setLineDash([]);
  K.ortak.forEach((a, i) => { const x = X(a.yon), y = Y(a.egim); c.fillStyle = a.isaret > 0 ? "#e00000" : "#1546ff"; c.strokeStyle = "#fff"; c.lineWidth = 2.5 * k; c.beginPath(); c.arc(x, y, 12 * k, 0, 7); c.fill(); c.stroke(); c.fillStyle = "#fff"; c.font = `800 ${14 * k}px system-ui`; c.textAlign = "center"; c.fillText(i + 1, x, y + 5 * k); c.textAlign = "left"; });
}
const st = document.createElement("style"); st.textContent = `#pCift select{width:100%;padding:9px;border-radius:8px;margin:3px 0 8px;font:14px system-ui}#pCift canvas{position:static!important;width:100%!important;height:auto!important;border-radius:10px;display:block;margin:8px 0}#cfOz{font:800 15px/1.4 system-ui;color:#3cf09a;margin-top:8px}#cfL{font:14px/1.5 system-ui}#cfL .s{padding:6px 0;border-top:1px solid #22304a}#cfL .z{opacity:.75}`; document.head.appendChild(st);
document.body.insertAdjacentHTML("beforeend", `<div class="pen" id="pCift"><div class="kutu"><button class="kapat">✕</button><h3>🔁 İki çekimi karşılaştır</h3><label>1. çekim</label><select id="cf1"></select><label>2. çekim</label><select id="cf2"></select><div class="satir"><button id="cfK" class="yesil" style="flex:1">Karşılaştır</button><button id="cfP" style="flex:1">📤 Resmi gönder</button></div><div id="cfOz"></div><canvas id="cfC" width="1600" height="800" hidden></canvas><div id="cfL"></div></div></div>`);
const pen = $("pCift"); pen.querySelector(".kapat").onclick = () => pKapat("pCift"); pen.addEventListener("click", e => { if (e.target === pen) pKapat("pCift"); });
let LISTE = [], SONUC = null;
async function ac() { if (CEKIM) { uyar("Önce taramayı durdur", 3); return; }
  ["pKer", "pAc"].forEach(i => pKapat(i)); pAc("pCift"); $("cfOz").textContent = ""; $("cfL").innerHTML = ""; $("cfC").hidden = true; SONUC = null;
  try { LISTE = (await dbListe()).filter(k => k.olcum > 20).sort((a, b) => b.tarih.localeCompare(a.tarih)); } catch (e) { LISTE = []; }
  const o = []; if (VERI.length > 20 && !(AKTIF_KAYIT && LISTE.some(k => k.ad === AKTIF_KAYIT))) o.push(["ekran", "Ekrandaki çekim"]); LISTE.forEach((k, i) => o.push([String(i), k.ad.replace(/^cekim_/, "") + ` · ${k.olcum} ölçüm`]));
  for (const [id, v] of [["cf1", 1], ["cf2", 0]]) { const e = $(id); e.innerHTML = ""; o.forEach(([d, t]) => e.add(new Option(t, d))); if (o.length > v) e.selectedIndex = v; }
  if (o.length < 2) $("cfOz").textContent = "Aynı yerden iki çekim gerekli: birini kaydet, cihazı oynatmadan yeniden tara"; }
async function oku1(d) { if (d === "ekran") return null; const k = LISTE[+d], z = zipOku(await k.zip.arrayBuffer()), c = z["veri_tum_olcumler.csv"]; if (!c) throw new Error("kayıtta ölçüm yok"); return {m: new TextDecoder().decode(c), gps: k.gps}; }
const satirY = (a, i) => `<div class="s"><b>${i}</b> ${a.isaret > 0 ? "🔴" : "🔵"} ${YON_UZUN[yonAdi(a.yon)]} ${Math.round(a.yon)}° · eğim ${Math.round(a.egim)}°${a.uzaklik ? " · yerde " + a.uzaklik.toFixed(1) + " m" : ""}`;
async function calis() {
  const a = $("cf1").value, b = $("cf2").value; if (!a || !b || a === b) { $("cfOz").textContent = "İki ayrı çekim seç"; return; }
  if (CEKIM) return; $("cfOz").textContent = "Hesaplanıyor…";
  try { const x = await oku1(a), y = await oku1(b); if (CEKIM) return; const R = q => q ? kayittan(q.m, q.gps) : hesapla(), R1 = R(x), R2 = R(y), K = karsilastir(R1, R2); SONUC = K;
    $("cfOz").textContent = `${K.sahte ? "DENEME · " : ""}İkisinde de çıkan: ${K.ortak.length} yer (1. çekim ${R1.an.length}, 2. çekim ${R2.an.length})` + (K.rast !== null && K.ortak.length ? ` · rastgele tutma ortalaması ${K.rast.toFixed(1)}` : "") + (K.uzakYer ? ` · ⚠ iki çekim ${K.mesafe.toFixed(0)} m ayrı yerden` : "");
    $("cfC").hidden = false; resim($("cfC"), R1, R2, K);
    $("cfL").innerHTML = K.ortak.map((o, i) => satirY(o, i + 1) + ` · ${o.k1.toFixed(1)} / ${o.k2.toFixed(1)} kat</div>`).join("") + [["1.", K.tek1], ["2.", K.tek2]].map(([n, L]) => L.map(o => satirY(o, "◌").replace('"s"', '"s z"') + ` · yalnız ${n} çekimde${o.bakildi ? "" : " (öbüründe taranmadı)"}</div>`).join("")).join("");
  } catch (e) { $("cfOz").textContent = "Karşılaştırılamadı: " + e.message; }
}
$("cfK").onclick = calis; $("cfP").onclick = () => { if (!SONUC) { $("cfOz").textContent = "Önce karşılaştır"; return; } $("cfC").toBlob(b => paylas(b, `KURE_iki_cekim_${zamanAd()}.png`), "image/png"); };
{ const h = $("tgKer"); if (h) { const b = h.cloneNode(true); b.id = "tgCift"; const w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) n.nodeValue = n.nodeValue.replace("📐", "🔁").replace("Kerteriz · Öğren · İşaret", "İki çekimi karşılaştır").replace("İŞARETLER", "KARŞILAŞTIR"); b.onclick = ac; h.after(b); }
  const m = $("mKer"); if (m) { const b = document.createElement("button"); b.className = "mb"; b.id = "mCift"; b.innerHTML = '<span class="ik">🔁</span><div>İki çekimi karşılaştır<small>Yalnız ikisinde de çıkan yerleri gösterir</small></div>'; b.onclick = ac; m.after(b); }
  const p = document.createElement("button"); p.textContent = "🔁 İki çekimi karşılaştır"; p.style.cssText = "width:100%;margin:4px 0 8px"; p.onclick = ac; $("pAc").querySelector("h3").after(p); }
window.CIFT = {karsilastir, esle, kayittan, hesapla, ac, calis, sonuc: () => SONUC, kirpik: () => KIRPIK, bosta};
})();
