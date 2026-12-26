// KÜRE+ 4.19 (s286, 27.12.2026): 🚩 İşaretle · 📐 Çapraz kerteriz · 🎓 Hedef öğren · 〰 30 sn sinyal şeridi · ⏱ Otomatik işaret
// Kendi kodumuz. Yalnız Proton'un ölçtüğü değeri (s.v / s.kat, yön, eğim) ve telefonun GPS'ini kullanır. tepegoz_birlesik.html'den sonra yüklenir.
(function () {
"use strict";
const YON_HATA = 5, ACI_EN_AZ = 15, KILIT_SN = 1, SERIT_SN = 30;
const ANAHTAR = "kure_kerteriz";
const D = Object.assign({liste: [], ornek: null, oto: 1, serit: 1, no: 1}, oku(ANAHTAR, {}));
function sakla() { yaz(ANAHTAR, Object.assign({}, D, {liste: D.liste.filter(m => !m.deneme), ornek: D.ornek && D.ornek.deneme ? null : D.ornek})); }
const gun = t => { const d = new Date(t); return `${iki(d.getDate())}.${iki(d.getMonth() + 1)} ${iki(d.getHours())}:${iki(d.getMinutes())}:${iki(d.getSeconds())}`; };
const sayiY = v => v == null ? "—" : (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(Math.round(v)).toLocaleString("tr-TR");
const kac = t => String(t).replace(/[<>&"]/g, c => ({"<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;"}[c]));

// ---------- ÇAPRAZ KERTERİZ HESABI ----------
function coz2(L) {           // L: [{x, y, b}] metre + derece (0 = kuzey, saat yönü) → çizgilere en yakın nokta
  let a = 0, b = 0, c = 0, p = 0, q = 0;
  for (const l of L) { const dx = Math.sin(rad(l.b)), dy = Math.cos(rad(l.b)), m11 = 1 - dx * dx, m12 = -dx * dy, m22 = 1 - dy * dy;
    a += m11; b += m12; c += m22; p += m11 * l.x + m12 * l.y; q += m12 * l.x + m22 * l.y; }
  const det = a * c - b * b; return Math.abs(det) < 1e-6 ? null : [(c * p - b * q) / det, (a * q - b * p) / det];
}
const onde = (l, P) => (P[0] - l.x) * Math.sin(rad(l.b)) + (P[1] - l.y) * Math.cos(rad(l.b));
function kesisim(M) {        // M: [{lat, lon, acc, yon}]
  const K = M.filter(m => m.lat != null && m.lon != null); if (K.length < 2) return {durum: "az", n: K.length};
  const o = K[0], kx = 111320 * Math.cos(rad(o.lat)), ky = 110574;
  const L = K.map(m => ({x: (m.lon - o.lon) * kx, y: (m.lat - o.lat) * ky, b: m.yon, acc: m.acc || 5}));
  let aci = 0, taban = 0; for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const d = Math.abs(fark(L[i].b, L[j].b)); aci = Math.max(aci, Math.min(d, 180 - d)); taban = Math.max(taban, Math.hypot(L[i].x - L[j].x, L[i].y - L[j].y)); }
  if (aci < ACI_EN_AZ) return {durum: "dar", aci, taban, n: L.length};
  const P = coz2(L); if (!P || L.some(l => onde(l, P) <= 0)) return {durum: "kesismez", aci, taban, n: L.length};
  let s = 20261227; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, nor = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd());
  const U = []; for (let i = 0; i < 400; i++) { const S = L.map(l => ({x: l.x + nor() * l.acc / 1.5, y: l.y + nor() * l.acc / 1.5, b: l.b + nor() * YON_HATA})), Q = coz2(S); U.push(!Q || S.some(l => onde(l, Q) <= 0) ? Infinity : Math.hypot(Q[0] - P[0], Q[1] - P[1])); }
  U.sort((a, b) => a - b); const hata = U[Math.floor(U.length * 0.68)];
  return {durum: "var", lat: o.lat + P[1] / ky, lon: o.lon + P[0] / kx, hata, aci, taban, n: L.length, uzak: L.map(l => onde(l, P))};
}
let KES = {durum: "az", n: 0};
function yenile() { KES = kesisim(D.liste.filter(m => m.kul)); sakla(); panelYaz(); cubukYaz(); try { ciz(true); } catch (e) {} }
function kesYazi() {
  if (KES.durum === "az") return KES.n ? "1 yön var — başka yerden bir işaret daha al" : "İki ayrı yerden işaret al";
  if (KES.durum === "dar") return `Çizgiler neredeyse paralel (${Math.round(KES.aci)}°) — daha yandan bir işaret al`;
  if (KES.durum === "kesismez") return "Çizgiler önünde kesişmiyor — hatalı işareti kapat ya da yenisini al";
  return `Kesişim · son işaretten ${KES.uzak[KES.uzak.length - 1].toFixed(1)} m · ${isFinite(KES.hata) ? "± " + Math.max(1, Math.round(KES.hata)) + " m" : "± belirsiz"} · ${KES.n} çizgi · açı ${Math.round(KES.aci)}°`;
}

// ---------- İŞARET ----------
const SONSN = [];            // son 30 sn: {t, v, kat, yon, egim}
const taze = () => performance.now() / 1000 - sonVeriT < 1.5;
const gpsTaze = () => GPS && Date.now() - GPS.t < 15000 ? GPS : null;
function ekle(o) {
  const g = gpsTaze(), m = Object.assign({no: D.no++, t: Date.now(), lat: g ? g.lat : null, lon: g ? g.lon : null, acc: g ? g.acc : null, kul: true, oto: false, deneme: !!DENEME}, o);
  D.liste.push(m); if (D.liste.length > 200) D.liste.shift(); yenile(); return m;
}
function isaretle() {
  konumOto(); let o;
  if (taze() && SONSN.length) { const S = SONSN.filter(x => x.t >= SONSN[SONSN.length - 1].t - 1); let x = 0, y = 0, e = 0, en = S[0];
    for (const s of S) { x += Math.sin(rad(s.yon)); y += Math.cos(rad(s.yon)); e += s.egim; if (Math.abs(s.kat) > Math.abs(en.kat)) en = s; }
    o = {yon: (der(Math.atan2(x, y)) + 360) % 360, egim: e / S.length, v: en.v, kat: en.kat, kaynak: "Proton"};
  } else { const t = telefonYonu(); if (!t) { uyar("Yön yok: Proton'u bağla", 4); bip("uyari"); return; }
    o = {yon: (t.yon + (AY.arOfset ? 0 : MANY_SAPMA) + 360) % 360, egim: t.egim, v: null, kat: null, kaynak: "telefon"}; }
  const m = ekle(o); bip("iyi"); try { navigator.vibrate && navigator.vibrate(60); } catch (e) {}
  uyar(`🚩 ${m.no} · ${YON_UZUN[yonAdi(m.yon)]} ${Math.round(m.yon)}°${m.lat == null ? " · konum bekleniyor, haritada çizilmez" : ""} · ${kesYazi()}`, 5);
}
// sinyal eşiğin üstünde 1 sn'den uzun kalırsa en güçlü an işaretlenir (yalnız tarama sürerken)
let KIL = null;
function kilitBitir() { const k = KIL; KIL = null; if (!k || k.son - k.bas <= KILIT_SN) return;
  const e = k.en, es = D.liste.find(m => m.oto && Date.now() - m.t < 120000 && Math.sign(m.v) === Math.sign(e.v) && Math.abs(fark(m.yon, e.yon)) < 6 && Math.abs(m.egim - e.egim) < 6 && (!m.lat || !GPS || GEO.uzak(m, GPS) < 5));
  if (es) { if (Math.abs(e.kat) > Math.abs(es.kat)) { Object.assign(es, {yon: e.yon, egim: e.egim, v: e.v, kat: e.kat, t: Date.now()}); yenile(); } return; }
  const m = ekle({yon: e.yon, egim: e.egim, v: e.v, kat: e.kat, kaynak: "Proton", oto: true, kul: false, sure: k.son - k.bas}); bip("cift"); uyar(`⏱ Otomatik işaret ${m.no} · ${Math.round(m.yon)}° · ${sayiY(m.v)}`, 3);
}
function kilit(s) {
  if (!D.oto || !CEKIM) { if (KIL) kilitBitir(); return; }
  const E = esik(), yon = Math.sign(s.v);
  if (KIL && (s.t - KIL.son > 0.5 || yon !== KIL.isr || Math.abs(s.kat) < E * 0.8 || s.t - KIL.bas > 8)) kilitBitir();
  if (Math.abs(s.kat) < E * (KIL ? 0.8 : 1)) return;
  if (!KIL) KIL = {bas: s.t, son: s.t, isr: yon, en: s}; else { KIL.son = s.t; if (Math.abs(s.kat) > Math.abs(KIL.en.kat)) KIL.en = s; }
}

// ---------- HEDEF ÖĞREN ----------
let OGR = null;
function ogrenBasla() {
  if (!taze()) { uyar("Önce Proton'u bağla", 4); return; } if (!IS.hazir) { uyar("Önce ⊙ Sıfırla", 4); return; } if (CEKIM) { uyar("Önce taramayı durdur", 4); return; }
  OGR = {asama: "bos", t: null, a: []}; ogrYaz("Metali uzaklaştır, cihazı sabit tut…"); }
function ogrBit(t, iyi) { OGR = null; ogrYaz(t); bip(iyi ? "iyi" : "uyari"); soyle(t, "ogr", 0); panelYaz(true); cubukYaz(); }
function ogrYaz(t) { const e = $("kzOgrD"); if (e) e.textContent = t; if (OGR) uyar(t, 3); }
function ogren(s) {
  const O = OGR, K = aktifK(), orta = (a, k) => med(a.map(x => x[k])); if (O.t === null) O.t = s.t;
  if (O.asama === "bos") { O.a.push(s.hamd); if (s.t - O.t < 2.5) return;
    O.taban = {}; O.gur = {}; for (const k of K) { O.taban[k] = orta(O.a, k); O.gur[k] = Math.max(IS.gurHam[k] || 150, med(O.a.map(x => Math.abs(x[k] - O.taban[k]))) * 1.5); }
    O.asama = "bekle"; O.t = s.t; O.a = []; bip("cift"); ogrYaz("Şimdi metali sensöre tut…"); soyle("Şimdi metali sensöre tut", "ogr1", 0); return; }
  let en = K[0]; for (const k of K) if (Math.abs(s.hamd[k] - O.taban[k]) > Math.abs(s.hamd[en] - O.taban[en])) en = k;
  const fk = s.hamd[en] - O.taban[en], var1 = Math.abs(fk) > 6 * O.gur[en];
  if (O.asama === "bekle") { if (var1) { O.once = O.once || s.t; if (s.t - O.once > 1) { O.asama = "al"; O.t = s.t; O.a = []; O.doy = 0; ogrYaz("Kıpırdatma…"); } } else O.once = null;
    if (O.asama === "bekle" && s.t - O.t > 20) ogrBit("Bu metal sensörde sinyal vermedi", false); return; }
  O.a.push(s.hamd); if (s.doymus && s.doymus.length) O.doy++;
  if (s.t - O.t < 2) return;
  if (O.doy > O.a.length * 0.2) return ogrBit("Sinyal doydu — metali biraz uzaklaştırıp yeniden öğret", false);
  let kk = K[0], v = 0; for (const k of K) { const x = orta(O.a, k) - O.taban[k]; if (Math.abs(x) > Math.abs(v)) { v = x; kk = k; } }
  const oyn = med(O.a.map(x => Math.abs(x[kk] - O.taban[kk] - v)));
  if (Math.abs(v) < 6 * O.gur[kk] || oyn > Math.abs(v) * 0.2) return ogrBit("Metal oynadı — yeniden dene", false);
  D.ornek = {ad: (($("kzAd") || {}).value || "Örnek").trim().slice(0, 24) || "Örnek", v, tup: kk, t: Date.now(), deneme: !!DENEME}; sakla(); ogrBit(`Öğrenildi: ${D.ornek.ad} ${sayiY(v)}`, true);
}
function oran() { const s = IS.son, o = D.ornek; if (!o || !s || !taze() || s.v == null) return null; return Math.sign(s.v) !== Math.sign(o.v) ? 0 : Math.abs(s.v) / Math.abs(o.v) * 100; }

// ---------- VERİ AKIŞI ----------
{ const eski = ornekGeldi; ornekGeldi = function (s) { eski(s);
    if (!s.manyetik || s.termal || s.v == null) return;
    try { SONSN.push({t: s.t, v: s.v, kat: s.kat || 0, yon: s.yon, egim: s.egim}); while (SONSN.length && SONSN[0].t < s.t - SERIT_SN) SONSN.shift();
      if (OGR) ogren(s); kilit(s); } catch (e) { console.warn(e); } }; }
{ const eski = cekimDurdur; cekimDurdur = function () { try { if (KIL) kilitBitir(); } catch (e) {} return eski.apply(this, arguments); }; }
{ const eski = dosyalarHazirla; dosyalarHazirla = function (isim, bilgi) { const r = eski(isim, bilgi);
    try { if (D.liste.length) { let c = "\uFEFFno;zaman;tur;kaynak;yon;egim;sinyal;gurultu_kati;enlem;boylam;gps_hata_m;kerterizde;ornek_veri\n";
        for (const m of D.liste) c += [m.no, new Date(m.t).toISOString(), m.oto ? "otomatik" : "elle", m.kaynak, m.yon.toFixed(1), m.egim.toFixed(1), m.v == null ? "" : m.v.toFixed(0), m.kat == null ? "" : m.kat.toFixed(2), m.lat == null ? "" : m.lat.toFixed(7), m.lon == null ? "" : m.lon.toFixed(7), m.acc == null ? "" : Math.round(m.acc), m.kul ? "evet" : "hayir", m.deneme ? "evet" : ""].join(";") + "\n";
        if (KES.durum === "var") c += `KESISIM;;;;;;;;${KES.lat.toFixed(7)};${KES.lon.toFixed(7)};${isFinite(KES.hata) ? KES.hata.toFixed(1) : ""};${KES.n} cizgi;\n`;
        r.push({ad: "isaretler_kerteriz.csv", veri: new TextEncoder().encode(c)}); } } catch (e) {}
    return r; }; }

// ---------- HARİTA ----------
{ const eski = haritaHedefCiz; haritaHedefCiz = function (ctx, yer, k, Wc) { eski(ctx, yer, k, Wc); try { haritaIsaret(ctx, yer, k); } catch (e) {} }; }
function haritaIsaret(ctx, yer, k) {
  ctx.save(); ctx.font = `bold ${Math.round(12 * k)}px system-ui`;
  const pxm = (() => { const m = HAR.merkez || GPS; if (!m) return 1; const a = yer(m.lat, m.lon), b = yer(m.lat + 0.001, m.lon); return Math.abs(b[1] - a[1]) / 110.574; })();
  for (const m of D.liste) { if (m.lat == null) continue; const [x, y] = yer(m.lat, m.lon), i = D.liste.filter(q => q.kul && q.lat != null).indexOf(m);
    if (m.kul) { const uz = (KES.durum === "var" ? Math.max(10, KES.uzak[i] * 1.25) : 60) * pxm; ctx.strokeStyle = "#000a"; ctx.lineWidth = 5 * k; const cz = () => { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(rad(m.yon)) * uz, y - Math.cos(rad(m.yon)) * uz); ctx.stroke(); }; cz(); ctx.strokeStyle = "#4df0c0"; ctx.lineWidth = 2.5 * k; cz(); }
    ctx.fillStyle = m.oto ? "#ffb020" : "#4df0c0"; ctx.strokeStyle = "#000"; ctx.lineWidth = 2 * k; ctx.beginPath(); ctx.arc(x, y, 8 * k, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#04130e"; ctx.textAlign = "center"; ctx.fillText(m.no, x, y + 4 * k); }
  if (KES.durum === "var") { const [x, y] = yer(KES.lat, KES.lon); if (isFinite(KES.hata)) { ctx.fillStyle = "rgba(255,40,160,.18)"; ctx.strokeStyle = "#ff28a0"; ctx.lineWidth = 2 * k; ctx.beginPath(); ctx.arc(x, y, Math.max(8 * k, KES.hata * pxm), 0, 7); ctx.fill(); ctx.stroke(); }
    ctx.strokeStyle = "#ff28a0"; ctx.lineWidth = 4 * k; ctx.beginPath(); ctx.moveTo(x - 11 * k, y - 11 * k); ctx.lineTo(x + 11 * k, y + 11 * k); ctx.moveTo(x + 11 * k, y - 11 * k); ctx.lineTo(x - 11 * k, y + 11 * k); ctx.stroke();
    const t = `KESİŞİM ${isFinite(KES.hata) ? "±" + Math.max(1, Math.round(KES.hata)) + " m" : ""}`; ctx.font = `bold ${Math.round(14 * k)}px system-ui`; ctx.lineWidth = 4 * k; ctx.strokeStyle = "#000"; ctx.strokeText(t, x, y - 18 * k); ctx.fillStyle = "#ff8fd0"; ctx.fillText(t, x, y - 18 * k); }
  ctx.restore();
}

// ---------- EKRAN ----------
const st = document.createElement("style"); st.textContent = `
#kzBar{position:absolute;left:8px;z-index:12;display:none;gap:6px;align-items:center;flex-wrap:wrap}
#kzBar button{padding:9px 12px;border-radius:12px;font:700 14px system-ui;background:#0f6b4fe6;color:#fff;border:1px solid #4df0c066}
#kzBar #kzAc{background:#16294de6;border-color:#3d5a8f}
#kzOran{display:none;position:relative;width:150px;height:34px;border-radius:10px;background:#081227e6;border:1px solid #3d5a8f;overflow:hidden;color:#fff;font:700 12px/34px system-ui;text-align:center}
#kzOran i{position:absolute;left:0;top:0;bottom:0;width:0;background:#c98a00}#kzOran span{position:relative;text-shadow:0 1px 3px #000}
#ana #kzSerit{position:absolute;left:8px;top:auto;right:auto;width:calc(100% - 16px)!important;height:46px!important;z-index:11;display:none;border-radius:8px;pointer-events:none}
#kzListe .kz{display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px solid #22304a;font:13px/1.35 system-ui}#kzListe .kz div{flex:1}#kzListe input{width:22px;height:22px}
#kzSonuc{font:700 15px/1.4 system-ui;color:#ffb3dc;margin:8px 0}
#pKer .satir{flex-wrap:wrap}#pKer h4{margin:14px 0 4px;font:800 14px system-ui;color:#4df0c0}`; document.head.appendChild(st);
const ana = $("ana");
ana.insertAdjacentHTML("beforeend", `<canvas id="kzSerit"></canvas><div id="kzBar"><button id="kzIs">🚩 İşaretle</button><button id="kzAc">📐 Kerteriz</button><div id="kzOran"><i></i><span></span></div></div>`);
document.body.insertAdjacentHTML("beforeend", `<div class="pen" id="pKer"><div class="kutu"><button class="kapat">✕</button><h3>📐 Çapraz kerteriz ve işaretler</h3>
<div id="kzSonuc"></div>
<div class="satir"><button id="kzIs2" class="yesil" style="flex:1">🚩 İşaretle</button><button id="kzHar" style="flex:1">🗺 Haritada gör</button><button id="kzGit" style="flex:1">🎯 Kesişime git</button><button id="kzKml" style="flex:1">🌍 KML</button></div>
<div class="not">Hedefe nişan al → İşaretle. Yana doğru yürü, aynı hedefe yeniden nişan al → İşaretle.</div>
<div id="kzListe"></div>
<div class="satir"><button id="kzSil">Hepsini sil</button><button id="kzOto" style="flex:1"></button><button id="kzSer" style="flex:1"></button></div>
<h4>🎓 Hedef öğren</h4><div id="kzOrn" class="not"></div>
<div class="satir"><input id="kzAd" placeholder="Örneğin adı" maxlength="24" style="flex:1;min-width:120px;padding:9px;border-radius:8px"><button id="kzOgr" class="yesil">Öğren</button><button id="kzOgrS">Örneği sil</button></div>
<div id="kzOgrD" style="font:700 14px system-ui;margin-top:6px"></div></div></div>`);
const pen = $("pKer"); pen.querySelector(".kapat").onclick = () => pKapat("pKer"); pen.addEventListener("click", e => { if (e.target === pen) pKapat("pKer"); });
function panelYaz(zorla) {
  if (!zorla && !pen.classList.contains("acik")) return;
  $("kzSonuc").textContent = kesYazi(); $("kzGit").disabled = $("kzKml").disabled = false; $("kzGit").style.opacity = KES.durum === "var" ? 1 : .45;
  $("kzOto").textContent = "⏱ Otomatik işaret: " + (D.oto ? "açık" : "kapalı"); $("kzSer").textContent = "〰 Sinyal şeridi: " + (D.serit ? "açık" : "kapalı");
  $("kzOrn").textContent = D.ornek ? `${D.ornek.ad}${D.ornek.deneme ? " (DENEME)" : ""}: ${sayiY(D.ornek.v)} · tüp ${D.ornek.tup} · ${gun(D.ornek.t)}` : "Örnek yok";
  $("kzListe").innerHTML = D.liste.slice().reverse().map(m => `<div class="kz"><input type="checkbox" data-kz="${m.no}" ${m.kul ? "checked" : ""} aria-label="Kerterizde kullan"><div><b>${m.oto ? "⏱" : "🚩"} ${m.no}</b>${m.deneme ? " DENEME" : ""} · ${YON_UZUN[yonAdi(m.yon)]} ${Math.round(m.yon)}° · eğim ${Math.round(m.egim)}°${m.v == null ? "" : " · sinyal " + sayiY(m.v)}<br><small>${gun(m.t)} · ${kac(m.kaynak)} · ${m.lat == null ? "konum yok" : "GPS ±" + Math.round(m.acc) + " m"}</small></div><button data-kzs="${m.no}">Sil</button></div>`).join("");
}
$("kzListe").addEventListener("change", e => { const m = D.liste.find(q => q.no === +e.target.dataset.kz); if (m) { m.kul = e.target.checked; yenile(); } });
$("kzListe").addEventListener("click", e => { const n = e.target.dataset.kzs; if (n) { D.liste = D.liste.filter(m => m.no !== +n); yenile(); } });
const haritaGoster = () => { pKapat("pKer"); const b = document.querySelector("#sekmeler button[data-harita]"); if (b) b.click(); if (!HARITA) harDegis(true); if (KES.durum === "var") HAR.merkez = {lat: KES.lat, lon: KES.lon}; ciz(true); };
$("kzIs").onclick = $("kzIs2").onclick = isaretle; const panelAc = () => { pAc("pKer"); panelYaz(true); }; $("kzAc").onclick = panelAc;
$("kzHar").onclick = haritaGoster;
$("kzGit").onclick = () => { if (KES.durum !== "var") { $("kzSonuc").textContent = kesYazi(); return; } haritaGoster(); hedefGpsSec({ad: "Kesişim", lat: KES.lat, lon: KES.lon, isaret: 1}); };
$("kzKml").onclick = () => { const h = D.liste.filter(m => m.lat != null).map(m => ({lat: m.lat, lon: m.lon, ad: `İşaret ${m.no} · yön ${Math.round(m.yon)}°`, isaret: m.v < 0 ? -1 : 1})); if (KES.durum === "var") h.unshift({lat: KES.lat, lon: KES.lon, ad: `KESİŞİM ${isFinite(KES.hata) ? "±" + Math.round(KES.hata) + " m" : ""}`, isaret: 1});
  if (!h.length) { $("kzSonuc").textContent = "Konumlu işaret yok"; return; } paylasCok([new File([kmlYap("KÜRE+ kerteriz " + zamanAd(), [{ad: "Kerteriz", koken: null, hedefler: h}])], `KURE_kerteriz_${zamanAd()}.kml`, {type: "application/vnd.google-earth.kml+xml"})]); };
$("kzSil").onclick = () => { if (D.liste.length && confirm(`${D.liste.length} işaret silinsin mi?`)) { D.liste = []; D.no = 1; yenile(); } };
$("kzOto").onclick = () => { D.oto = D.oto ? 0 : 1; KIL = null; yenile(); }; $("kzSer").onclick = () => { D.serit = D.serit ? 0 : 1; yenile(); };
$("kzOgr").onclick = ogrenBasla; $("kzOgrS").onclick = () => { D.ornek = null; OGR = null; ogrYaz(""); yenile(); };
function cubukYaz() { const n = D.liste.filter(m => m.kul).length; $("kzAc").textContent = "📐 Kerteriz" + (n ? ` ${n}` : ""); }
// menü satırları (sol panel + eski menü)
{ const h = $("tgHedef"); if (h) { const b = h.cloneNode(true); b.id = "tgKer"; const w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) n.nodeValue = n.nodeValue.replace("🎯", "📐").replace("Hedefe git · KML", "Kerteriz · Öğren · İşaret").replace("KONUM", "İŞARETLER"); b.onclick = panelAc; h.after(b); }
  const m = $("mHedefGit"); if (m) { const b = document.createElement("button"); b.className = "mb"; b.id = "mKer"; b.innerHTML = '<span class="ik">📐</span><div>Çapraz kerteriz<small>İşaretler · hedef öğren · otomatik işaret · sinyal şeridi</small></div>'; b.onclick = panelAc; m.after(b); } }

function seritCiz(cv) {
  const r = cv.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 2), W0 = Math.round(r.width * k), H0 = Math.round(r.height * k); if (!W0) return; if (cv.width !== W0 || cv.height !== H0) { cv.width = W0; cv.height = H0; }
  const c = cv.getContext("2d"), son = performance.now() / 1000, E = esik(), yM = H0 / 2; c.clearRect(0, 0, W0, H0); c.fillStyle = "rgba(6,12,24,.78)"; c.fillRect(0, 0, W0, H0);
  let mx = E * 1.6; for (const s of SONSN) mx = Math.max(mx, Math.abs(s.kat)); const Y = v => yM - v / mx * (yM - 3 * k), X = t => W0 - (son - t) / SERIT_SN * W0;
  c.setLineDash([5 * k, 5 * k]); c.lineWidth = k; for (const [v, r1] of [[E, "#ff6b6b99"], [-E, "#6b9bff99"]]) { c.strokeStyle = r1; c.beginPath(); c.moveTo(0, Y(v)); c.lineTo(W0, Y(v)); c.stroke(); } c.setLineDash([]);
  // piksel sütunu başına en güçlü değer: dolu tepe
  const st2 = 2 * k, B = new Map(); for (const s of SONSN) { const x = Math.floor(X(s.t) / st2); if (x < 0) continue; const o = B.get(x); if (o === undefined || Math.abs(s.kat) > Math.abs(o)) B.set(x, s.kat); }
  for (const [x, v] of B) { c.fillStyle = Math.abs(v) >= E ? (v > 0 ? "#ff3b30" : "#3b82ff") : "#46dc6e"; const y = Y(v); c.fillRect(x * st2, Math.min(y, yM), st2 + .5, Math.max(k, Math.abs(y - yM))); }
  c.fillStyle = "#fff"; c.font = `700 ${11 * k}px system-ui`; c.fillText("30 sn", 6 * k, 13 * k); c.textAlign = "right"; c.fillText(taze() && IS.son ? sayiY(IS.son.v) : "veri yok", W0 - 6 * k, 13 * k); c.textAlign = "left";
}
setInterval(() => { try {
  if (document.hidden) return;
  const ter = document.body.classList.contains("termalMod"), har = EKRAN === "ekSonar" && HARITA, ac = EKRAN === "ekAr" || har || (EKRAN === "ekKure" && !ter), canli = SONSN.length && performance.now() / 1000 - SONSN[SONSN.length - 1].t < SERIT_SN;
  const ser = ac && !har && D.serit && canli; let alt = 6;
  const ad = EKRAN === "ekAr" ? document.querySelector("#ekAr .altDug") : har ? $("harAlt") : null; if (ad && ad.offsetHeight && getComputedStyle(ad).visibility !== "hidden") alt = ad.offsetHeight + 14;
  const cv = $("kzSerit"); cv.style.display = ser ? "block" : "none"; if (ser) { const kr = EKRAN === "ekKure"; cv.style.left = kr ? "78px" : "8px"; cv.style.setProperty("width", kr ? "calc(100% - 200px)" : "calc(100% - 16px)", "important"); cv.style.bottom = alt + "px"; seritCiz(cv); alt += 52; }
  const b = $("kzBar"); b.style.display = ac ? "flex" : "none"; b.style.bottom = (alt + (EKRAN === "ekAr" ? 34 : har ? 24 : 0)) + "px"; b.style.left = EKRAN === "ekKure" ? "78px" : "8px";
  const o = oran(), oe = $("kzOran"); oe.style.display = D.ornek ? "block" : "none"; if (D.ornek) { oe.firstElementChild.style.width = Math.min(100, o || 0) + "%"; oe.lastElementChild.textContent = `${D.ornek.ad} ${o === null ? "—" : "%" + Math.min(999, Math.round(o))}`; }
} catch (e) { console.warn(e); } }, 150);
KES = kesisim(D.liste.filter(m => m.kul)); cubukYaz();
window.KERTERIZ = {D, kesisim, isaretle, durum: () => KES, ogrenBasla, ogr: () => OGR, SONSN};
})();
