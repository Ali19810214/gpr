// TEPEGÖZ BİRLEŞİK (T1.1, 30.12.2026): KÜRE+ motorunun masaüstü düzeni — sağda Basit Ayarlar, üstte sekmeler, termalde üç pencere.
// Yalnız ?tepegoz=1 ile açılınca yüklenir; ölçüm, işlem ve kayıt KÜRE+ ile aynıdır.
"use strict";
(function () {
const TV = "T1.1", G = document.body, el = (h, y) => { const d = document.createElement("div"); d.innerHTML = h.trim(); const e = d.firstElementChild; if (y) y.appendChild(e); return e; };
document.title = "TEPEGÖZ BİRLEŞİK " + TV; G.classList.add("tp");
const st = document.createElement("style"); st.textContent = `
body.tp{--sw:clamp(270px,24vw,350px)!important;background:#0b1226}
body.tp #yan{left:auto!important;right:0!important;border:0;border-left:1px solid #2a3a63;background:#141d38;overflow:hidden}
body.tp #yan>#tgYan{display:none!important}body.tp #yan.bizimAcik{overflow-y:auto}body.tp #yan.bizimAcik>#tpYan{display:none}
body.tp #alt{display:none!important}body.tp #ana{left:0!important;right:var(--sw)!important;top:42px!important;bottom:26px!important;overflow:hidden}
#tpUst{position:fixed;left:0;right:var(--sw);top:0;height:42px;background:#0f1730;z-index:13;display:flex;justify-content:center;border-bottom:1px solid #22305a}
#tpUst button{background:none;border:0;border-radius:0;color:#c5cfe6;font:600 15px system-ui;padding:0 26px;height:42px}#tpUst button.on{background:#25408f;color:#fff}
#tpAlt{position:fixed;left:0;right:var(--sw);bottom:0;height:26px;background:#25408f;z-index:13;display:flex;align-items:center;color:#fff;font:600 12px system-ui;padding:0 12px;overflow:hidden;white-space:nowrap}
body.tp #tpAlt #durumSatir{position:static!important;color:#fff!important;font:600 12px system-ui!important;padding:0!important;background:none!important;white-space:nowrap!important}
#tpYan{flex:1;overflow-y:auto;overflow-x:hidden;padding:0 12px 14px;scrollbar-width:thin;scrollbar-color:#46589a #141d38;color:#e8eefc}
#tpYan h2,#tpGl h2{font:800 17px system-ui;margin:10px 2px 8px;display:flex;justify-content:space-between;align-items:center}#tpYan h2 small{font:600 11px system-ui;color:#93a2c9}
#tpYan .k,#tpGl .k{border:1px solid #2b3a68;border-radius:9px;background:#1b2648;padding:9px 9px 10px;margin:0 0 10px}#tpYan .k>b,#tpGl .k>b{display:block;font:700 12px system-ui;color:#64e8d0;margin:0 0 7px 2px}
#tpYan button,#tpGl button{display:flex;align-items:center;justify-content:center;gap:7px;width:100%;margin:6px 0 0;padding:9px 6px;border:1px solid #34457c;border-radius:9px;background:#27356a;color:#eef3ff;font:600 13px system-ui;white-space:nowrap}
#tpYan button:hover,#tpGl button:hover{background:#30417f}#tpYan .s,#tpGl .s{display:flex;gap:7px}#tpYan .s button,#tpGl .s button{flex:1;min-width:0}
#tpGl{flex:1;overflow-y:auto;padding:0 12px 14px;color:#e8eefc}body.tp #yan.bizimAcik>#tpGl{display:none!important}#tpYan #tpInt:not(.ac)>:not(b){display:none}.ust4{display:flex;gap:6px}.ust4 button{flex-direction:column!important;font-size:20px!important;padding:7px 2px!important;margin:0!important}.ust4 i{font:600 11px system-ui}#tpGl button.on{outline:2px solid #5fe8a8;background:#30417f}#tpDur p{display:flex;justify-content:space-between;margin:5px 4px;font:600 12.5px system-ui}#tpDur u{text-decoration:none;color:#64e8d0}
#tpYan .port{flex:1;background:#111a36;border-radius:9px;padding:10px 12px;font:700 13.5px system-ui;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#tpYan .iki{display:flex;background:#111a36;border-radius:10px;padding:3px}#tpYan .iki button{margin:0;border:0;background:none;flex:1}#tpYan .iki button.on{background:#5fe8c8;color:#0a2a24;font-weight:800}
#tpBag.bagli{background:#d63c62!important;border-color:#d63c62!important}#tpBag{background:#1f8f6b!important;border-color:#1f8f6b!important}
#tpBas{font-size:15px!important;font-weight:800!important;padding:12px 6px!important}#tpBas.basla{background:#5fe8a8!important;color:#0a2a1c!important;border-color:#5fe8a8!important}#tpBas.dur{background:#e0486e!important;border-color:#e0486e!important}#tpBas.yeni{background:#3f6fe0!important;border-color:#3f6fe0!important}
#tpYan button:disabled{opacity:.38;cursor:default}#tpZem{background:#111a36!important;color:#64e8d0!important}
#tpYan label.tk,#tpGl label.tk{display:flex;align-items:center;gap:9px;font:600 13px system-ui;padding:6px 3px;cursor:pointer}#tpYan label.tk input,#tpGl label.tk input{width:17px;height:17px;accent-color:#5fe8c8;flex:none}#tpYan label.tk i{margin-left:auto;font:700 12px system-ui;width:19px;height:19px;border-radius:50%;background:#7fb0ff;color:#0d1730;text-align:center;line-height:19px}
#tpYan .sg{display:flex;align-items:center;gap:8px;font:600 12px system-ui;margin-top:7px}#tpYan .sg span{width:58px}#tpYan .sg input{flex:1;min-width:0;accent-color:#5fe8c8}#tpYan .sg b{width:40px;text-align:right}
#tpKB{position:absolute;display:none;height:28px;background:#131d3e;border-bottom:1px solid #2b3a68;color:#cfe0ff;font:700 12.5px system-ui;align-items:center;padding:0 8px;z-index:8;gap:7px;overflow:hidden;white-space:nowrap}
#tpKB button{padding:3px 11px;border:1px solid #3c8f86;border-radius:7px;background:#142248;color:#e4eeff;font:700 11.5px system-ui;display:none}#tpKB.islendi button.gt{display:block}#tpKB button.on{background:#1f8a70}
#tpKB .x{display:block!important;margin-left:auto;background:none!important;border:0!important;color:#ff6161!important;font-size:15px!important}
body.tp #tgTerWin{display:none!important}body.tp.termalMod.tpK #tgTerWin.tpw{display:block!important;position:absolute;inset:0;width:auto;pointer-events:none;z-index:7}
body.tp #tgTerWin .tw{position:absolute;border-radius:0;border-color:#2b3a68}body.tp #tgTerWin .twB{font-size:12.5px;padding:5px 8px;background:#131d3e}
body.tp #ekKure #pusula{position:absolute!important;left:172px!important;right:232px!important;width:auto!important;top:8px!important;z-index:6}body.tp #tgHud{position:absolute!important;top:50px!important;right:10px!important;width:215px!important}
body.tp #tgBant{left:12px!important;right:calc(var(--sw) + 12px)!important}
body.tp .ekran{background:#0b1226}
#tpDlg{position:fixed;inset:0;background:#0007;z-index:99;display:none;align-items:center;justify-content:center}#tpDlg>div{background:#f4f6fb;color:#1a2238;border-radius:10px;min-width:330px;max-width:480px;max-height:80vh;overflow:auto;padding:18px;font:500 14.5px/1.5 system-ui}#tpDlg h4{margin:0 0 8px;font:800 16px system-ui}
#tpDlg button{padding:9px 14px;border:1px solid #c4cde2;border-radius:8px;background:#fff;color:#1a2238;font:600 13.5px system-ui;margin:3px}#tpDlg button.on,#tpDlg button.ok{background:#25408f;color:#fff}`;
document.head.appendChild(st);
const tik = id => () => { const e = $(id); if (e) e.click(); }, termal = () => G.classList.contains("termalMod");
// ---- ileti penceresi
const D = el('<div id="tpDlg"><div></div></div>', G), kapat = () => { D.style.display = "none"; }; D.onclick = e => { if (e.target === D) kapat(); };
function ileti(b, t) { D.firstChild.innerHTML = `<h4>${b}</h4><div>${t}</div><div style="text-align:right;margin-top:12px"><button class="ok">Tamam</button></div>`; D.querySelector(".ok").onclick = kapat; D.style.display = "flex"; }
// ---- sağ panel
const Y = el(`<div id="tpYan"><h2>Basit Ayarlar <small>${TV}</small></h2>
<div class="k"><b>Sensör Bağlantısı</b><div class="s"><div class="port" id="tpPort">PROTON</div><button id="tpYenile" style="flex:0 0 42px;margin:0" title="Bağlantıyı yenile">⟳</button></div><div class="s"><button id="tpBag">Bağlan</button><button id="tpOto">⚡ Otomatik Bağlan</button></div></div>
<div class="k"><b>Sensör Tipi</b><div class="iki"><button data-m="Manyetik">🧲 Manyetik</button><button data-m="Termal">🌡 Termal</button></div></div>
<div class="k"><b>Kalibrasyon</b><button id="tpYaz">◉ Yazılım Kalibrasyonu</button><button id="tpYon">⊕ Yön Kalibrasyonu</button><button id="tpEgt">▷ Eğitim</button></div>
<div class="k"><b>Tarama</b><button id="tpZem"></button><button id="tpBas" class="basla" title="Cihazdan veri toplamayı başlatır. Tekrar basınca taramayı durdurup analiz moduna geçer.">▷ Taramayı Başlat</button><div class="s"><button id="tpYeni">＋ Yeni</button><button id="tpAc">🗁 Aç</button><button id="tpKay">💾 Kaydet</button></div><button id="tpVeri">⤓ Cihazdan Veri Al</button></div>
<div class="k" id="tpTer"><b>Termal Pencereler</b><label class="tk"><input type="checkbox" data-w="kam">Canlı Kamera<i title="Cihazın o an gördüğü ısı görüntüsü (16 sütun)">i</i></label><label class="tk"><input type="checkbox" data-w="iz">Hareket İzi<i title="Gezdirirken sıcak hedefin yönü ve uzaklığı">i</i></label><label class="tk"><input type="checkbox" data-w="kure">Termal Küre<i title="Süpürünce oluşan ısı haritası">i</i></label></div>
<div class="k" id="tpInt"><b style="cursor:pointer">▸ İnterpolasyon</b><div class="sg"><span>Eşik</span><input type="range" data-k="k3Esik"><b></b></div><div class="sg"><span>Güçlendir</span><input type="range" data-k="k3Guc"><b></b></div><div class="sg"><span>Yumuşat</span><input type="range" data-k="k3Yum"><b></b></div><div class="s"><button id="tpRenk">🎨 Renk</button><button id="tpIntS">Sıfırla</button></div></div>
<div class="s"><button id="tpGelA">☰ Gelişmiş Ayarlar</button><button id="tpCik" style="color:#ff8fa3">✕ Uygulamayı Kapat</button></div></div>`);
$("yan").insertBefore(Y, $("yan").firstChild);
const GL = el(`<div id="tpGl" style="display:none"><h2>Gelişmiş Ayarlar</h2>
<div class="k ust4"><button data-u="dil">🇹🇷<i>Dil</i></button><button data-u="bag">ᛒ<i>Bağlantı</i></button><button data-u="gps">📍<i id="tpGps">GPS</i></button><button data-u="info">ⓘ<i>Info</i></button></div>
<div class="k"><b>Zemin Tipi</b><button id="tpZem2"></button></div>
<div class="k"><b>Çekim Ayarları</b><div class="s"><button data-g="0">☀ Gündüz</button><button data-g="1">☾ Gece</button></div><div class="s"><button data-o="İç">⌂ İç Mekân</button><button data-o="Dış">▲ Dış Mekân</button></div></div>
<div class="k"><b>Uzaklık</b><label class="tk"><input type="checkbox" id="tpUz">Aktif</label></div>
<div class="k" id="tpDur"><b>Durum</b><p>Bluetooth<u></u></p><p>GPS<u></u></p><p>Cihaz<u></u></p><p>FPS<u></u></p></div>
<div class="k"><b>Optimizasyon</b><label class="tk"><input type="checkbox" id="tpHiz">Hızlı çizim (yavaş bilgisayar)</label></div>
<button id="tpGel">⚙ Bütün ayarlar</button><button id="tpBizim">☰ Diğer özellikler</button><button id="tpDon" style="background:#5fe8a8;color:#0a2a1c;font-weight:800">☰ Basit Ayara Dön</button></div>`);
$("yan").insertBefore(GL, Y.nextSibling); const sayfa = g => { Y.style.display = g ? "none" : ""; GL.style.display = g ? "" : "none"; };
$("tpGelA").onclick = () => sayfa(true); $("tpDon").onclick = () => sayfa(false);
$("tpCik").onclick = () => { if (CEKIM || (VERI.length && !kaydedildi)) { ileti("Uygulamayı Kapat", CEKIM ? "Önce taramayı durdurun." : "Bu tarama kaydedilmedi. Önce <b>Kaydet</b> ya da <b>Yeni</b>’ye basın."); return; } kesBag().finally(() => window.close()); };
$("tpInt").children[0].onclick = () => $("tpInt").classList.toggle("ac");
GL.querySelectorAll("[data-u]").forEach(b => b.onclick = () => ({dil: () => ileti("Dil", "Program şu anda yalnız Türkçe."), bag: () => sayfa(false), gps: () => ileti("GPS", GPS ? `Enlem ${GPS.lat.toFixed(6)}, Boylam ${GPS.lon.toFixed(6)} (±${Math.round(GPS.acc)} m)` : "GPS verisi yok."), info: () => ileti("TEPEGÖZ BİRLEŞİK " + TV, "KÜRE+ " + SURUM + " motoru. Çekimler: Belgeler \\ PROTON BIRLESIK \\ PROTON_CEKIMLER.<br>Her kayıtta .tpgz, .npy ve .csv birlikte yazılır.")})[b.dataset.u]());
$("tpUz").onchange = e => { AY.uzak = e.target.checked ? 1 : 0; yaz("proton_ayar", AY); ciz(true); }; $("tpHiz").checked = localStorage.getItem("tp_hiz") === "1"; $("tpHiz").onchange = e => { localStorage.setItem("tp_hiz", e.target.checked ? "1" : "0"); };
let kare = 0, fps = 0; (function say() { kare++; requestAnimationFrame(say); })(); setInterval(() => { fps = kare; kare = 0; PV.hizli = $("tpHiz").checked; }, 1000);
$("tpYenile").onclick = async () => { $("tpPort").textContent = "PROTON aranıyor…"; await kesBag(); setTimeout(() => baglan(), 700); };
const kesBag = async () => { const e = $("mKes"); if (e && e.onclick) await e.onclick(); }, bagliMi = () => /^Bağlı ·/.test($("bagDurum").textContent);
$("tpBag").onclick = () => bagliMi() || /Bağlanıyor/.test($("bagDurum").textContent) ? kesBag() : baglan(); $("tpOto").onclick = tik("tgOto");
$("tpYaz").onclick = tik("tgYaz"); $("tpYon").onclick = tik("tgYon"); $("tpEgt").onclick = tik("tgEgt"); $("tpGel").onclick = tik("mAyar"); $("tpBizim").onclick = tik("tgBizim");
$("tpYeni").onclick = tik("mYeni"); $("tpAc").onclick = tik("mAc"); $("tpKay").onclick = tik("mKaydet"); $("tpIntS").onclick = tik("k3Sif"); $("tpRenk").onclick = tik("tgInt");
$("tpVeri").onclick = () => ileti("Cihazdan Veri Al", "Cihazın kendi hafızasındaki çekimleri aktarma komutu henüz çözülmedi, bu yüzden şimdilik çalışmıyor. Bilgisayardaki çekimler için <b>Aç</b>’a basın.");
// sensör tipi: cihaz başka moddaysa değiştirmez (orijinaldeki gibi uyarır)
const cihazMod = () => bagliMi() && typeof HAM_N === "number" && HAM_N ? (HAM_N >= 64 ? "Termal" : HAM_N === 15 || HAM_N === 12 ? "Manyetik" : null) : null;
Y.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { const m = b.dataset.m, c = cihazMod(); if (c && c !== m) { ileti("Tarama modu", `Cihaz şu anda <b>${c}</b> modunda. Önce cihazın kendi ekranından <b>${m}</b> moduna geçin, sonra burada seçin.`); return; }
  if (CEKIM) { ileti("Tarama modu", "Önce taramayı durdurun."); return; } if ((m === "Termal") !== termal() && VERI.length) { if (!kaydedildi) { ileti("Tarama modu", "Ekranda kaydedilmemiş tarama var. Önce <b>Kaydet</b> ya da <b>Yeni</b>’ye basın."); return; } yeni(); }
  document.querySelector(`#tgYan .tgMod button[data-m="${m}"]`).click(); sekme("ekKure"); });
// zemin
$("tpZem").onclick = $("tpZem2").onclick = tik("k3Top");
// tarama düğmesi: Başlat → Durdur ve İşle → Yeni Tarama
$("tpBas").onclick = () => { if (!CEKIM && VERI.length && islendi) { if (!kaydedildi) { ileti("Yeni Tarama", "Bu tarama kaydedilmedi. Önce <b>Kaydet</b>’e basın; istemiyorsanız <b>Yeni</b> ile temizleyin."); return; } yeni(); } const dur = CEKIM; islendi = dur; $("basBtn").click(); if (dur) { if (termal()) TER.kayit = VERI.filter(x => x.g).map(x => ({t: x.t - VERI[0].t, yon: x.yon, egim: x.egim, merkez: x.v, g: x.g})); bakSabit(); } };
function bakSabit() { GOR.oto = false; GOR.merkez = merkezBul(); let e = 0; for (const x of VERI) e += x.egim; GOR.el = VERI.length ? e / VERI.length : -10; KUREDATA = null; ciz(true); }
let islendi = false;
// sürgüler KÜRE+ İnterpolasyon penceresiyle aynı ayarı değiştirir
const surgu = [...Y.querySelectorAll("[data-k]")].map(i => { const a = $(i.dataset.k); i.oninput = () => { a.value = i.value; a.dispatchEvent(new Event("input")); a.dispatchEvent(new Event("change")); }; return [i, a, i.nextElementSibling, $(i.dataset.k + "Y")]; });
GL.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { AY.gece = +b.dataset.g; yaz("proton_ayar", AY); ciz(true); });
GL.querySelectorAll("[data-o]").forEach(b => b.onclick = () => { AY.ortam = b.dataset.o; yaz("proton_ayar", AY); KUREDATA = null; ciz(true); });
// ---- üst sekmeler + alt durum satırı
const U = el('<div id="tpUst"><button data-e="ekKure">Küre</button><button data-e="ekSonar">Anomali Planı</button><button data-e="ekH3">3D Harita</button></div>', G), A = el('<div id="tpAlt"></div>', G);
function sekme(e) { sekmeAc(e); yerles(); } U.querySelectorAll("button").forEach(b => b.onclick = () => sekme(b.dataset.e)); setTimeout(() => A.appendChild($("durumSatir")), 0);
// ---- pencereler
const W = Object.assign({kam: true, iz: true, kure: true}, (() => { try { return JSON.parse(localStorage.getItem("tp_pencere") || "{}"); } catch (e) { return {}; } })());
const ana = $("ana"), kure = $("ekKure"), tw = $("tgTerWin"); tw.classList.add("tpw"); ana.appendChild(tw); kure.appendChild($("pusula")); kure.appendChild($("tgHud"));
const KB = el('<div id="tpKB"><span>🌐 TERMAL KÜRE — süpür → ısı haritası</span><button class="gt" data-j="1">Jeofaz Termal</button><button class="gt" data-j="0">Canlı Termal</button><button class="x">✕</button></div>', ana);
KB.querySelector(".x").onclick = () => sec("kure", false); KB.querySelectorAll(".gt").forEach(b => b.onclick = () => { AY.orijinal = +b.dataset.j; yaz("proton_ayar", AY); KUREDATA = null; ciz(true); });
function sec(a, v) { W[a] = v; if (!W.kam && !W.iz && !W.kure) W.kure = true; localStorage.setItem("tp_pencere", JSON.stringify(W)); yerles(); }
tw.querySelectorAll("[data-x]").forEach(b => b.onclick = () => sec(b.dataset.x, false)); Y.querySelectorAll("[data-w]").forEach(i => i.onchange = () => sec(i.dataset.w, i.checked));
const koy = (e, x, y, w, h) => { e.style.left = x + "%"; e.style.top = y + "%"; e.style.width = w + "%"; e.style.height = h + "%"; e.style.right = e.style.bottom = "auto"; };
function yerles() {
  const T = termal(), kk = T && EKRAN === "ekKure"; G.classList.toggle("tpK", kk); TWIN.kam = W.kam; TWIN.iz = W.iz; twGoster();
  const kam = $("twKam"), iz = $("twIz"), kucuk = [W.kam && kam, W.iz && iz].filter(Boolean); let K = [0, 0, 100, 100];
  if (kk) { if (kucuk.length === 2 && W.kure) { koy(kam, 0, 0, 42, 50); koy(iz, 0, 50, 42, 50); K = [42, 0, 58, 100]; } else if (kucuk.length === 2) { koy(kam, 0, 0, 100, 50); koy(iz, 0, 50, 100, 50); }
    else if (kucuk.length === 1) { koy(kucuk[0], 0, 0, 100, W.kure ? 50 : 100); K = [0, 50, 100, 50]; } }
  const bar = kk && W.kure; koy(kure, ...K); kure.style.visibility = kk && !W.kure ? "hidden" : ""; kure.style.top = bar ? `calc(${K[1]}% + 28px)` : K[1] + "%"; kure.style.height = bar ? `calc(${K[3]}% - 28px)` : K[3] + "%";
  KB.style.display = bar ? "flex" : "none"; koy(KB, K[0], K[1], K[2], 0); KB.style.height = "28px";
  U.children[0].textContent = T ? "Termal" : "Küre"; U.children[2].style.display = T ? "none" : ""; if (T && EKRAN === "ekH3") return sekme("ekKure");
  U.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.e === EKRAN)); $("tpTer").style.display = T ? "" : "none"; ciz(true); setTimeout(() => ciz(true), 60);
}
// ---- Hareket İzi: tararken eski → yeni iz; işledikten sonra soğuk ↔ sıcak sütunlar (orijinaldeki gibi)
{ const _iz = twIzCiz; twIzCiz = function () { const cv = $("twIzC"); if (!TWIN.iz) return; if (!(islendi && !CEKIM && TER.son)) { _iz(); if (!cv.width) return; const c = cv.getContext("2d"), k = devicePixelRatio || 1; c.font = `700 ${11 * k}px system-ui`; c.textAlign = "left"; const gr = c.createLinearGradient(80 * k, 0, 150 * k, 0); gr.addColorStop(0, "#3a1408"); gr.addColorStop(.6, "#ff5a1e"); gr.addColorStop(1, "#ffe05a"); c.fillStyle = "#dfe8ff"; c.fillText("eski", 48 * k, 15 * k); c.fillText("yeni", 156 * k, 15 * k); c.fillStyle = gr; c.fillRect(80 * k, 6 * k, 70 * k, 10 * k); return; }
    const r = cv.getBoundingClientRect(), k = devicePixelRatio || 1; if (r.width < 10) return; cv.width = Math.round(r.width * k); cv.height = Math.round(r.height * k); const c = cv.getContext("2d"), W = cv.width, H = cv.height, s = TER.son, S = [];
    for (let x = 0; x < TSUT; x++) { let v = 0; for (let y = 0; y < TSAT; y++) v += s.g[y * TSUT + x] / TSAT; S.push(v); } S.reverse(); const o = S.reduce((a, b) => a + b, 0) / TSUT, D = S.map(v => v - o), mx = Math.max(3, ...D.map(Math.abs));
    c.fillStyle = "#0a1433"; c.fillRect(0, 0, W, H); const iw = W - 46 * k, mes = tgMesafe(s.egim), yM = m => H - 26 * k - Math.log(Math.max(.5, Math.min(1000, m)) / .5) / Math.log(2000) * (H - 50 * k), y0 = mes == null ? H / 2 : yM(mes);
    D.forEach((v, i) => { const a = Math.min(1, Math.abs(v) / mx), x = (i + .5) / TSUT * iw, g = c.createRadialGradient(x, y0, 1, x, y0, H * .55); g.addColorStop(0, v > 0 ? `rgba(255,50,50,${.75 * a})` : `rgba(50,130,255,${.75 * a})`); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, 0, iw, H); });
    const T = D.map((v, i) => [Math.abs(v), i]).filter(([a, i]) => a >= 1.5 && a >= Math.abs(D[i - 1] || 0) && a > Math.abs(D[i + 1] || 0)).sort((a, b) => b[0] - a[0]).slice(0, 4).sort((a, b) => a[1] - b[1]);
    c.font = `700 ${11 * k}px system-ui`; T.forEach(([, i], n) => { const x = (i + .5) / TSUT * iw; c.strokeStyle = "#fff"; c.lineWidth = 1.6 * k; c.beginPath(); c.moveTo(x, 24 * k); c.lineTo(x, H - 22 * k); c.stroke(); c.fillStyle = "#ffd0dc"; c.beginPath(); c.arc(x, y0, 4 * k, 0, 7); c.fill(); c.fillStyle = "#fff"; c.fillText(n + 1, x + 6 * k, y0 - 6 * k); });
    c.textAlign = "right"; c.fillStyle = "#9fb0c8"; for (const m of [.5, 2, 10, 50, 250, 1000]) c.fillText(m >= 1000 ? "1km" : m + "m", W - 5 * k, yM(m) + 4 * k); c.textAlign = "left";
    const gr = c.createLinearGradient(56 * k, 0, 126 * k, 0); gr.addColorStop(0, "#4ad0ff"); gr.addColorStop(.5, "#1c2a6a"); gr.addColorStop(1, "#ff3a4a"); c.fillStyle = gr; c.fillRect(56 * k, 6 * k, 70 * k, 10 * k); c.fillStyle = "#dfe8ff"; c.fillText("soğuk", 14 * k, 15 * k); c.fillText("sıcak", 132 * k, 15 * k);
    c.fillText(`${T.length} hedef   ·   ${mes == null ? "uzaklık yok" : Math.floor(mes) + " m " + Math.round(mes % 1 * 100) + " cm  IMU/GYRO"}`, 12 * k, H - 8 * k); }; }
// ---- orijinal Tepe Göz gibi üç tür: .tpgz (KÜRE+ yazar), .npy (aynı içerik), .csv (yaw_deg, pitch_deg, değer, sonar_m)
window.TP_EK = function (ad, z) { const r = [], t = Object.keys(z).find(n => /\.tpgz$/i.test(n)), y180 = a => ((a + 180) % 360 + 360) % 360 - 180; if (t) r.push({ad: ad + ".npy", veri: z[t]});
  if (VERI.length) r.push({ad: ad + ".csv", veri: new TextEncoder().encode("yaw_deg,pitch_deg," + (VERI[0].g ? "thermal" : "magnetic") + ",sonar_m\n" + VERI.map(x => [y180(x.yon), x.egim, x.v || 0, x.p && x.p.length > 11 && x.p[11] > 0 ? x.p[11] / 100 : 0].map(v => v.toExponential(9)).join(",")).join("\n") + "\n")}); return r; };
// bağlıyken yıldızlı açılış yerine canlı küre
setInterval(() => { if (bagliMi() || termal()) $("dunya").style.display = "none"; else $("dunya").style.display = ""; }, 400);
{ const _t = tpgzAc; tpgzAc = function (b, ad) { try { const o = TPGZ.oku(b.slice ? b.slice(0) : b); const T = Math.max(Math.abs(o.vmin || 0), Math.abs(o.vmax || 0)) < 100, x = document.querySelector(`#tgYan .tgMod button[data-m="${T ? "Termal" : "Manyetik"}"]`); if (T !== termal() && x) x.click(); } catch (e) {} const r = _t(b, ad); islendi = true; return r; }; }
// ---- durum yenile
let onceki = ""; setInterval(() => { const t = $("bagDurum").textContent, b = bagliMi(), por = (t.match(/COM\d+/) || [""])[0];
  if (por) localStorage.setItem("tp_port", por); const p = por || localStorage.getItem("tp_port") || ""; $("tpPort").textContent = /Bağlanıyor|Bağlanamadı/.test(t) ? t : (p ? p + " — " : "") + "PROTON";
  $("tpBag").className = b ? "bagli" : ""; $("tpBag").textContent = b ? "⏻ Bağlantıyı Kes" : /Bağlanıyor/.test(t) ? "✕ Vazgeç" : "Bağlan"; $("tpOto").style.color = AY.otoBag ? "#5fe8c8" : "";
  Y.querySelectorAll("[data-m]").forEach(x => x.classList.toggle("on", (x.dataset.m === "Termal") === termal())); GL.querySelectorAll("[data-g]").forEach(x => x.classList.toggle("on", +x.dataset.g === (AY.gece ? 1 : 0))); GL.querySelectorAll("[data-o]").forEach(x => x.classList.toggle("on", x.dataset.o === AY.ortam));
  $("tpZem").textContent = "Zemin Türü: " + tgZemin(); $("tpZem2").textContent = tgZemin() + " ▾"; $("tpUz").checked = AY.uzak !== 0; { const u = $("tpDur").querySelectorAll("u"); u[0].textContent = p || "—"; u[1].textContent = GPS ? "Açık" : "Kapalı"; u[2].textContent = b ? "Bağlandı" : "Bağlı değil"; u[3].textContent = fps; } $("tpInt").children[0].textContent = ($("tpInt").classList.contains("ac") ? "▾" : "▸") + " İnterpolasyon"; if (!CEKIM && !VERI.length) islendi = false; else if (!CEKIM) islendi = true;
  const s = CEKIM ? "dur" : islendi ? "yeni" : "basla", B = $("tpBas"); if (B.className !== s) { B.className = s; B.textContent = {dur: "■ Taramayı Durdur ve İşle", yeni: "▷ Yeni Tarama", basla: "▷ Taramayı Başlat"}[s]; }
  $("tpYeni").disabled = $("tpAc").disabled = CEKIM; $("tpKay").disabled = CEKIM || !VERI.length; KB.classList.toggle("islendi", islendi && !CEKIM); KB.querySelectorAll(".gt").forEach(x => x.classList.toggle("on", +x.dataset.j === (AY.orijinal === 0 ? 0 : 1)));
  for (const [i, a, y, ay] of surgu) { if (i.max !== a.max || i.min !== a.min || i.step !== a.step) { i.min = a.min; i.max = a.max; i.step = a.step; } if (!i.matches(":active")) i.value = a.value; y.textContent = ay && ay.textContent || a.value; } Y.querySelectorAll("[data-w]").forEach(i => { i.checked = W[i.dataset.w]; });
  const an = termal() + EKRAN; if (an !== onceki) { onceki = an; yerles(); } if (termal() && TER.son) $("durumSatir").textContent = `Termal: ${TTEM.n} kare  •  Min ${Math.round(TER.son.mn)}  Maks ${Math.round(TER.son.mx)}`; }, 250);
addEventListener("resize", () => setTimeout(yerles, 150)); yerles(); try { document.body.classList.add("tg"); } catch (e) {}
})();
