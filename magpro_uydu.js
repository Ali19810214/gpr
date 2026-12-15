/* MAGPRO GİBİ — uydu haritası üzerinde çekim (s173). magpro_gibi.js'den sonra yüklenir, onun G / C / S / AN değişkenlerini kullanır.
   UCEK.konumAl(): çekim başlarken ızgaranın yeri; UCEK.ciz(): canlı çizim (true → uydu görünümü açık); UCEK.analiz(): ANALİZ'deki harita.
   GPS de yok, elle de konmadıysa yer kaydedilmez (uydurma konum yazılmaz); sonra haritaya dokunarak konabilir. */
"use strict";
(() => {
  const GENIS = () => innerWidth >= 1000, ZEN = 23, DR = Math.PI / 180;
  let gorunum = oku("gorunum", "uydu"), YER = null, oto = true, yon = null, yonT = 0, sonYon = null;

  // ---------- pusula: telefonun mutlak yönü; yoksa (telefon yatık) manyetometrenin X/Y'sinden ----------
  const yonKoy = a => { a = (a % 360 + 360) % 360; if (yon == null) yon = a; else yon = (yon + (((a - yon + 540) % 360) - 180) * 0.2 + 360) % 360; };
  addEventListener("deviceorientationabsolute", e => { if (e.alpha == null || !e.absolute) return; yonT = performance.now(); yonKoy(360 - e.alpha + ((screen.orientation && screen.orientation.angle) || 0)); });
  function yonOku() { if (performance.now() - yonT > 2000 && S.xy && performance.now() - S.son < 1000 && Math.hypot(...S.xy) > 5) yonKoy(Math.atan2(-S.xy[0], S.xy[1]) / DR); return yon; }

  // ---------- plan: seçili modun alanı (metre) ----------
  const say = (id, v) => { const q = +$(id).value; return q > 0 ? q : v; };
  function plan() {
    if (C.mod === "grid") { const a = say("gAd", 50) / 100; return {nx: Math.max(2, Math.round(say("gX", 10))), ny: Math.max(2, Math.round(say("gY", 10))), dx: a, dy: a, hucre: true, zig: $("gYol").value === "z"}; }
    if (C.mod === "saha") { const W = say("sW", 10), L = say("sL", 10), n = Math.max(2, Math.round(say("sN", 10))), a = say("sAd", 50) / 100, ny = Math.max(2, Math.round(L / a) + 1); return {nx: n, ny, dx: W / (n - 1), dy: L / (ny - 1), zig: $("sYol").value === "z"}; }
    if (C.mod === "logger") { const a = AY.adim / 100; return {nx: Math.max(1, Math.round(say("lN", 5))), ny: 2, dx: a, dy: 10, zig: true, acik: true}; }
    const W = say("pW", 5), n = Math.max(1, Math.round(say("pN", 5))); return {nx: n, ny: 2, dx: n > 1 ? W / (n - 1) : W, dy: say("pL", 5), zig: true}; }
  const boyut = p => [Math.max(p.dx, (p.nx - 1) * p.dx), Math.max(p.dy, (p.ny - 1) * p.dy)];

  // ---------- çizim yardımcıları ----------
  function renkli(g, v, m0, span, db, bosMu) { const c = document.createElement("canvas"); c.width = g.nx; c.height = g.ny; const x = c.getContext("2d"), I = x.createImageData(g.nx, g.ny), pal = PAL[AKTIF === "s_an" ? $("pSec").value : AY.pal] || PAL.classic;
    for (let i = 0; i < v.length; i++) { if (!Number.isFinite(v[i]) || (bosMu && bosMu[i])) continue; let d = v[i] - m0; if (Math.abs(d) < db) d *= 0.25; const [r, gg, b] = pal(0.5 + 0.5 * kis(d / span, -1, 1)); I.data.set([r, gg, b, 255], 4 * i); }
    x.putImageData(I, 0, 0); return c; }
  // hücre (x, y) birim karesi → ekran
  function donusum(g, H, k, p, f) { const q = (x, y) => H.px(...yerLL(k, (x - 0.5) * p.dx, (y - 0.5) * p.dy)), o = q(0, 0), a = q(p.nx, 0), b = q(0, p.ny); g.save(); g.transform((a[0] - o[0]) / p.nx, (a[1] - o[1]) / p.nx, (b[0] - o[0]) / p.ny, (b[1] - o[1]) / p.ny, o[0], o[1]); f(g); g.restore(); }
  const cizgi = (g, H, k, X0, Y0, X1, Y1) => { const a = H.px(...yerLL(k, X0, Y0)), b = H.px(...yerLL(k, X1, Y1)); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); return [a, b]; };
  function ok(g, K, a, b, renk, kal) { const t = Math.atan2(b[1] - a[1], b[0] - a[0]), s = 9 * K; g.strokeStyle = g.fillStyle = renk; g.lineWidth = kal * K; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); g.beginPath(); g.moveTo(b[0] + s * 0.4 * Math.cos(t), b[1] + s * 0.4 * Math.sin(t)); g.lineTo(b[0] - s * Math.cos(t - 0.45), b[1] - s * Math.sin(t - 0.45)); g.lineTo(b[0] - s * Math.cos(t + 0.45), b[1] - s * Math.sin(t + 0.45)); g.fill(); }
  function etiket(g, K, t, x, y, renk, zem) { g.font = `700 ${12 * K}px system-ui`; const w = g.measureText(t).width + 10 * K; g.fillStyle = zem || "rgba(0,0,0,.78)"; g.fillRect(x - w / 2, y - 9 * K, w, 18 * K); g.fillStyle = renk || "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(t, x, y); g.textAlign = "left"; g.textBaseline = "alphabetic"; }
  function ben(g, H, K) { const p = C.gpsSon; if (!p) return; const q = H.px(p.lat, p.lon), r = p.acc / UY.mpp(H.lat, H.z) * K; g.fillStyle = "rgba(59,130,246,.12)"; g.strokeStyle = "rgba(96,165,250,.75)"; g.lineWidth = 1.2 * K; g.beginPath(); g.arc(q[0], q[1], r, 0, 7); g.fill(); g.stroke();
    const a = yonOku(); if (a != null) { g.save(); g.translate(...q); g.rotate(a * DR); g.fillStyle = "rgba(59,130,246,.85)"; g.beginPath(); g.moveTo(0, -26 * K); g.lineTo(-8 * K, -10 * K); g.lineTo(8 * K, -10 * K); g.fill(); g.restore(); }
    g.fillStyle = "#fff"; g.beginPath(); g.arc(q[0], q[1], 9 * K, 0, 7); g.fill(); g.fillStyle = "#2563eb"; g.beginPath(); g.arc(q[0], q[1], 6.5 * K, 0, 7); g.fill(); }
  function olcek(g, H, K) { const mp = UY.mpp(H.lat, H.z) / K, en = [0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000].find(m => m / mp > 50 * K) || 10000, w = en / mp, x = 10 * K, y = 18 * K; g.strokeStyle = "#000"; g.lineWidth = 5 * K; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.stroke(); g.strokeStyle = "#fff"; g.lineWidth = 2.5 * K; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.stroke(); etiket(g, K, en < 1000 ? en + " m" : en / 1000 + " km", x + w / 2, y + 14 * K); }
  function sigdir(H, k, p) { const [W, L] = boyut(p), c = yerLL(k, W / 2, L / 2), r = H.cer.getBoundingClientRect(), m = Math.hypot(W + p.dx, L + p.dy); H.lat = c[0]; H.lon = c[1]; H.z = kis(Math.log2(156543.03392 * Math.cos(c[0] * DR) * Math.min(r.width || 360, r.height || 360) * 0.8 / m), 3, ZEN); H.yenile(); }
  // alanın çevresindeki karoları sakla (sahada internet olmasa da görünsün)
  let sonInen = ""; function karoSakla(la, lo) { const a = Math.floor(UY.lon2x(lo, 17) / 128) + "/" + Math.floor(UY.lat2y(la, 17) / 128); if (a === sonInen || !navigator.onLine) return; sonInen = a;
    for (let z = 15; z <= 19; z++) { const r = 130 / UY.mpp(la, z), X = UY.lon2x(lo, z), Y = UY.lat2y(la, z); for (let y = Math.floor((Y - r) / 256); y <= Math.floor((Y + r) / 256); y++) for (let x = Math.floor((X - r) / 256); x <= Math.floor((X + r) / 256); x++) UY.karo(z, x, y); } }

  // ---------- harita kutusu ----------
  function kutu(kok, alt, kur) { kok.className = "uy"; kok.innerHTML = `<div class="uyUst"><button class="d" data-k="kapat">✕</button><span class="dg"></span><span class="bl"></span></div>${kur}<div class="uyHar"><canvas></canvas><div class="uyYan"><button data-k="tam">⛶</button><button class="yt" data-k="arti">＋</button><button class="yt" data-k="eksi">−</button><button class="yt" data-k="sig">▣</button><button class="yt" data-k="ben">📍</button><button class="yt" data-k="say">◐</button></div><div class="uyYaz"></div></div>${alt}`;
    const b = {}; kok.querySelectorAll("[data-k]").forEach(e => b[e.dataset.k] = e); const cv = kok.querySelector("canvas"), H = new UY.Harita(cv, {lat: DM.lat, lon: DM.lon, z: 18, zEn: ZEN}), M = {kok, b, H, dg: kok.querySelector(".dg"), bl: kok.querySelector(".bl"), yaz: kok.querySelector(".uyYaz"), say: 0.8, gez: false};
    M.tam = a => { kok.classList.toggle("tam", a); document.body.classList.toggle("uyTam", !!document.querySelector(".uy.tam")); b.tam.textContent = a ? "🗗" : "⛶"; cv.style.pointerEvents = a || GENIS() ? "" : "none"; M.gez = false; if (a) gpsIzle(); requestAnimationFrame(() => { M.sig(); H.yenile(); }); };
    cv.style.pointerEvents = GENIS() ? "" : "none"; kok.querySelector(".uyHar").addEventListener("click", e => { if (!GENIS() && !kok.classList.contains("tam") && !e.target.closest("button")) M.tam(true); });   // küçükken sayfa kayar, dokununca tam ekran
    b.tam.onclick = () => M.tam(!kok.classList.contains("tam")); b.kapat.onclick = () => M.tam(false);
    b.arti.onclick = () => { M.gez = true; H.z = Math.min(ZEN, H.z + 0.7); H.yenile(); }; b.eksi.onclick = () => { M.gez = true; H.z = Math.max(3, H.z - 0.7); H.yenile(); }; b.sig.onclick = () => { M.gez = false; M.sig(); };
    b.ben.onclick = () => { gpsIzle(); if (!C.gpsSon) { bildir("GPS bekleniyor…"); return; } M.gez = true; H.lat = C.gpsSon.lat; H.lon = C.gpsSon.lon; H.yenile(); M.benim && M.benim(); };
    b.say.onclick = () => { M.say = M.say > 0.7 ? 0.5 : M.say > 0.4 ? 0.25 : 0.8; H.yenile(); }; H.oynadi = () => { M.gez = true; }; return M; }

  // ================= ÇEKİM =================
  const CK = kutu($("cekUydu"), `<div class="uyAlt"><button class="d y ana" data-k="ana">▶ ÇEKİME BAŞLA</button><button class="d" data-k="hat">SONRAKİ HAT ➔</button><button class="d" data-k="geri">↶ Geri</button><button class="d s" data-k="dur">⏸ Dur</button><button class="d v" data-k="kay">💾 KAYDET</button></div>`,
    `<div class="uyKur"><div class="uyGit"><input type="text" data-k="koor" placeholder="Koordinat ya da yer adı"><button class="d" data-k="yap">📋</button><button class="d y" data-k="git">🎯 GİT</button></div><button class="d" data-k="alan">▭ Alan çiz</button><button class="d" data-k="bana">📍 Bana getir</button><label>Yön <input type="range" data-k="yon" min="0" max="359" value="0"><b data-k="yonY">0°</b></label></div>`), CH = CK.H;
  const YONAD = ["K", "KD", "D", "GD", "G", "GB", "B", "KB"], yonAd = a => Math.round(a) % 360 + "° " + YONAD[Math.round(a / 45) % 8];
  // ızgaranın şu anki yeri: çekimdeyse donmuş konum; değilse elle konan ya da GPS + pusula. null → yer bilinmiyor
  function yer(plan) { if (C.aktif && !plan) return C.konum; if (oto && C.gpsSon) { const y = yonOku(); if (y != null && (sonYon == null || Math.abs((y - sonYon + 540) % 360 - 180) > 3)) sonYon = y; YER = {lat: C.gpsSon.lat, lon: C.gpsSon.lon, aci: sonYon == null ? (YER ? YER.aci : 0) : sonYon}; } return YER; }
  function yerGor() { const k = yer(); if (k) return k; const p = canliP(), [W, L] = boyut(p), m = 111320 * Math.cos(CH.lat * DR); return {lat: CK.sab ? CK.sab.lat : (CK.sab = {lat: CH.lat - L / 2 / 110540, lon: CH.lon - W / 2 / m}).lat, lon: CK.sab.lon, aci: 0}; }
  function canliG() { if (!C.aktif) return null; return C.mod === "grid" ? G : C.mod === "gps" ? null : hatlardanG(true); }
  function canliP() { const g = canliG(), p = plan(); return g ? Object.assign(p, {nx: Math.max(p.acik ? p.nx : 0, g.nx), ny: g.ny, dx: g.dx, dy: g.dy}) : p; }
  CK.sig = () => sigdir(CH, yerGor(), canliP());
  CH.ciz.push((g, K) => { const gg = canliG(), p = canliP(), k = yerGor(), X = (p.nx - 1) * p.dx, Y = (p.ny - 1) * p.dy;
    if (gg) { const F = gg.v.filter(Number.isFinite), m = Math.max(AY.span / 100, ...F.map(Math.abs)), c = renkli(gg, gg.v, 0, m, 0); donusum(g, CH, k, {nx: gg.nx, ny: gg.ny, dx: gg.dx, dy: gg.dy}, x => { x.globalAlpha = CK.say; x.imageSmoothingEnabled = false; x.drawImage(c, 0, 0); }); }
    g.strokeStyle = "rgba(255,255,255,.45)"; g.lineWidth = K;
    if (p.hucre) { for (let i = 0; i <= p.nx; i++) cizgi(g, CH, k, (i - 0.5) * p.dx, -0.5 * p.dy, (i - 0.5) * p.dx, Y + 0.5 * p.dy); for (let j = 0; j <= p.ny; j++) cizgi(g, CH, k, -0.5 * p.dx, (j - 0.5) * p.dy, X + 0.5 * p.dx, (j - 0.5) * p.dy); }
    else for (let i = 0; i < p.nx; i++) cizgi(g, CH, k, i * p.dx, 0, i * p.dx, Y);
    const ck = p.hucre ? 0.5 : 0; g.strokeStyle = "#22d3ee"; g.lineWidth = 2.5 * K; const A = [[-ck, -ck], [p.nx - 1 + ck, -ck], [p.nx - 1 + ck, p.ny - 1 + ck], [-ck, p.ny - 1 + ck]].map(([a, b]) => CH.px(...yerLL(k, a * p.dx, b * p.dy))); g.beginPath(); A.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.closePath(); g.stroke();
    // GPS çekimi: her örnek gerçek konumunda
    if (C.aktif && C.mod === "gps" && C.gps.length) { const m = Math.max(AY.span / 100, ...C.gps.map(q => Math.abs(q.v))), pal = PAL[AY.pal] || PAL.classic, r = Math.max(5 * K, 0.3 / UY.mpp(CH.lat, CH.z) * K); for (const q of C.gps) { const s = CH.px(q.lat, q.lon), c = pal(0.5 + 0.5 * q.v / m); g.fillStyle = `rgba(${c},${Math.min(1, CK.say + 0.15)})`; g.beginPath(); g.arc(s[0], s[1], r, 0, 7); g.fill(); } }
    // yürünecek hat + sıradaki hücre
    let h = 0, dev = false, sy = 0; if (C.aktif && C.mod === "grid" && G) { const s = sonrakiK(G); if (s >= 0) { const [a, b] = hucreSira(G, s); h = a; sy = b; } else h = -1; } else if (C.aktif) h = C.hat; dev = p.zig && h % 2 === 1; if (!C.aktif && p.hucre) sy = 0;
    if (h >= 0 && h < p.nx) { const a = p.hucre ? sy : dev ? p.ny - 1 : 0, b = dev ? 0 : p.ny - 1; if (a !== b) ok(g, K, CH.px(...yerLL(k, h * p.dx, a * p.dy)), CH.px(...yerLL(k, h * p.dx, b * p.dy)), "#facc15", 2.5);
      const c = CH.px(...yerLL(k, h * p.dx, a * p.dy)); if (p.hucre) donusum(g, CH, k, p, x => { x.beginPath(); x.rect(h, a, 1, 1); x.restore(); x.save(); x.strokeStyle = "#fff"; x.lineWidth = 3.5 * K; x.stroke(); }); else { g.fillStyle = "#facc15"; g.beginPath(); g.arc(c[0], c[1], 6 * K, 0, 7); g.fill(); }
      etiket(g, K, C.aktif ? "HAT " + (h + 1) : "BAŞLA", c[0], c[1] + 20 * K, "#facc15"); }
    ben(g, CH, K); });
  CH.ust.push((g, K) => olcek(g, CH, K));
  CH.dokun = ll => { if (C.aktif && C.konum && C.mod === "grid" && G) { const [X, Y] = llYer(C.konum, ...ll), x = Math.round(X / G.dx), y = Math.round(Y / G.dy); if (x < 0 || y < 0 || x >= G.nx || y >= G.ny) return; C.sec = siraK(G, gIdx(G, x, y)); C.hat = x; sayacYaz(); CK.ciz(); return; }   // sıradaki hücreyi seç
    if (C.aktif && (C.konum || C.mod === "gps")) return; const k = yerGor(); YER = {lat: ll[0], lon: ll[1], aci: k.aci}; oto = false; if (C.aktif) { C.konum = YER; if (G) G.konum = YER; } kay("yer", YER); CK.ciz(); };
  CH.kareBit = A => { CH.kareMod = false; CK.b.alan.classList.remove("ac"); const W = UY.mesafe(A.g, A.b, A.g, A.d), L = UY.mesafe(A.g, A.b, A.k, A.b), yz = (i, v) => $(i).value = v, y1 = v => Math.round(v * 10) / 10; let ek = 0;
    if (C.mod === "grid") { const a0 = say("gAd", 50), a = Math.min(500, Math.max(a0, Math.ceil(Math.max(W / 80, L / 120) * 20) * 5)); yz("gAd", a); yz("gX", kis(Math.round(W * 100 / a), 2, 80)); yz("gY", kis(Math.round(L * 100 / a), 2, 120)); ek = a / 200; }
    else if (C.mod === "saha") { yz("sW", kis(y1(W), 1, 200)); yz("sL", kis(y1(L), 1, 200)); yz("sN", kis(Math.round(W / (say("sAd", 50) / 100)) + 1, 2, 100)); sahaGeo(); }
    else if (C.mod === "logger") yz("lN", kis(Math.round(W * 100 / AY.adim) + 1, 1, 100)); else { yz("pW", kis(y1(W), 1, 500)); yz("pL", kis(y1(L), 1, 500)); yz("pN", kis(Math.round(W) + 1, 2, 100)); }
    YER = {lat: A.g, lon: A.b, aci: 0}; const q = yerLL(YER, ek, ek); YER.lat = q[0]; YER.lon = q[1]; oto = false; kay("yer", YER); sayacYaz(); CK.gez = false; CK.sig(); CK.ciz(); bildir(`${W.toFixed(1)} m × ${L.toFixed(1)} m`); };
  CK.b.alan.onclick = () => { CH.kareMod = !CH.kareMod; CK.b.alan.classList.toggle("ac", CH.kareMod); if (CH.kareMod) bildir("Haritada parmakla dikdörtgen çizin"); };
  CK.b.bana.onclick = () => { oto = true; CK.gez = false; sonYon = null; gpsIzle(); if (!C.gpsSon) bildir("GPS bekleniyor…"); CK.sig(); CK.ciz(); };
  CK.b.yon.oninput = () => { const k = yerGor(); YER = {lat: k.lat, lon: k.lon, aci: +CK.b.yon.value}; oto = false; kay("yer", YER); CK.ciz(); };
  CK.b.ana.onclick = () => { sesHazir(); if (!C.aktif) cekBaslat(); else if (C.dur) duraklat(); else if (C.mod === "grid" && $("gKip").value === "m") ornekAl(); else if (C.mod !== "grid") sonrakiHat(); };
  CK.b.hat.onclick = sonrakiHat; CK.b.geri.onclick = geriAl; CK.b.dur.onclick = duraklat; CK.b.kay.onclick = cekKaydet;
  CK.ciz = () => { const k = C.aktif, gr = C.mod === "grid", elM = gr && $("gKip").value === "m", y = yer(), kn = CK.b; kn.ana.textContent = !k ? "▶ ÇEKİME BAŞLA" : C.dur ? "▶ DEVAM ET" : elM ? "● ÖRNEK AL" : gr ? "● OTOMATİK ÇEKİM…" : "● KAYITTA · SONRAKİ HAT ➔"; kn.ana.className = "d ana " + (k && !C.dur ? "v" : "y"); kn.kay.className = "d";
    ["geri", "dur", "kay"].forEach(i => kn[i].style.display = k ? "" : "none"); kn.hat.style.display = k && gr ? "" : "none"; kn.geri.style.display = k && C.mod !== "gps" ? "" : "none"; kn.dur.textContent = C.dur ? "▶ Devam" : "⏸ Dur"; CK.kok.querySelector(".uyKur").style.display = k ? "none" : "";
    const a = y ? y.aci : 0; if (document.activeElement !== kn.yon) kn.yon.value = Math.round(a); kn.yonY.textContent = yonAd(a); CK.bilgi();
    if (!CK.gez && !k && oto && y && UY.mesafe(CH.lat, CH.lon, y.lat, y.lon) > 0.3) CK.sig(); CH.yenile(); };
  CK.bilgi = () => { const p = plan(), [W, L] = boyut(p), q = C.gpsSon; CK.dg.textContent = (S.var ? S.deg.toFixed(1) : "—") + " µT"; CK.bl.innerHTML = `${$("sayac").textContent}<br>${p.acik ? p.nx + " hat" : W.toFixed(1) + " × " + L.toFixed(1) + " m"} · ${q ? "GPS ±" + Math.round(q.acc) + " m" : "GPS bekleniyor"}`;
    CK.yaz.textContent = C.aktif && C.mod !== "gps" && !C.konum ? "📍 Çekim yeri için haritaya dokunun" : ""; };

  // ================= ANALİZ =================
  const AK = kutu($("anUydu"), "", `<div class="uyKur"><button class="d" data-k="koy">📍 Yerine koy</button><button class="d" data-k="git">🧭 Hedefe git</button><button class="d" data-k="png">⇩ PNG</button><label>Yön <input type="range" data-k="yon" min="0" max="359" value="0"><b data-k="yonY">0°</b></label></div>`), AH = AK.H; let koyM = false, secH = null, gitM = false, nokta = null, ac = null, acA = "";
  const gp = () => ({nx: G.nx, ny: G.ny, dx: G.dx, dy: G.dy});
  AK.sig = () => { const k = konumOf(G); if (k) sigdir(AH, k, gp()); };
  function konumKaydet() { const L = arsOku(), a = L.find(q => q.ad === G.ad && q.tarih === G.tarih); if (a) { a.konum = G.konum; kay("arsiv", L); } hedefYaz(); }
  AH.ciz.push((g, K) => { if (!G || !AN.P) return; const k = konumOf(G); if (k) { const p = gp(); if (ac) donusum(g, AH, k, p, x => { x.globalAlpha = AK.say; x.imageSmoothingEnabled = AN.yum; x.drawImage(ac, 0, 0); });
      for (const h of AN.H) { const r = h.tur === "bos" ? "#22d3ee" : "#f87171", A = [[h.x0, h.y0], [h.x1 + 1, h.y0], [h.x1 + 1, h.y1 + 1], [h.x0, h.y1 + 1]].map(([a, b]) => AH.px(...yerLL(k, (a - 0.5) * p.dx, (b - 0.5) * p.dy))); g.strokeStyle = r; g.lineWidth = (h === secH ? 4 : 2.2) * K; g.beginPath(); A.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.closePath(); g.stroke(); const ust = A.reduce((a, q) => q[1] < a[1] ? q : a); etiket(g, K, `${h.ad} ~${h.derin.toFixed(1)} m`, (A[0][0] + A[2][0]) / 2, ust[1] - 11 * K, r); }
      if (gitM && secH && C.gpsSon) { const t = hedefLL(secH), a = AH.px(C.gpsSon.lat, C.gpsSon.lon), b = AH.px(...t); ok(g, K, a, b, "#facc15", 3); } }
    if (nokta) { const q = AH.px(...nokta); g.strokeStyle = "#fff"; g.lineWidth = 2 * K; g.beginPath(); g.moveTo(q[0] - 10 * K, q[1]); g.lineTo(q[0] + 10 * K, q[1]); g.moveTo(q[0], q[1] - 10 * K); g.lineTo(q[0], q[1] + 10 * K); g.stroke(); }
    if (gitM || !k) ben(g, AH, K); });
  AH.ust.push((g, K) => olcek(g, AH, K));
  AH.dokun = ll => { if (!G) return; const k = konumOf(G); if (koyM || !k) { G.konum = {lat: ll[0], lon: ll[1], aci: k ? k.aci : 0}; koyM = false; AK.b.koy.classList.remove("ac"); konumKaydet(); AK.sig(); AK.ciz(); return; }
    const [X, Y] = llYer(k, ...ll), ic = X >= -G.dx / 2 && Y >= -G.dy / 2 && X <= (G.nx - 0.5) * G.dx && Y <= (G.ny - 0.5) * G.dy; nokta = ll; if (ic) { AN.cur = [kis(X, 0, ANCIZ.Wm), kis(Y, 0, ANCIZ.Hm)]; secH = AN.H.find(h => X >= (h.x0 - 0.5) * G.dx && X <= (h.x1 + 0.5) * G.dx && Y >= (h.y0 - 0.5) * G.dy && Y <= (h.y1 + 0.5) * G.dy) || secH; anCiz(); bilgiYaz(); } AK.ciz(); };
  AK.b.koy.onclick = () => { koyM = !koyM; AK.b.koy.classList.toggle("ac", koyM); if (koyM) bildir("Başlangıç köşesinin yerine dokunun"); };
  AK.b.yon.oninput = () => { const k = G && konumOf(G); if (!k) return; G.konum = {lat: k.lat, lon: k.lon, aci: +AK.b.yon.value}; AK.ciz(); }; AK.b.yon.onchange = () => { if (G && G.konum) konumKaydet(); };
  AK.b.git.onclick = () => { if (!G || !AN.H.length || !konumOf(G)) { bildir("Haritada hedef yok"); return; } gitM = !gitM; secH = AN.H.includes(secH) ? secH : AN.H[0]; AK.b.git.classList.toggle("ac", gitM); gpsIzle(); AK.ciz(); };
  AK.b.png.onclick = () => { if (!G) return; AH.cizim(); try { AH.cv.toBlob(b => b && indir(G.ad + "_uydu.png", b, "image/png")); } catch (e) { bildir("Resim kaydedilemedi"); } };
  AK.ciz = () => { if (!G) return; const k = konumOf(G); if (document.activeElement !== AK.b.yon) AK.b.yon.value = k ? Math.round(k.aci) : 0; AK.b.yonY.textContent = yonAd(k ? k.aci : 0); let t = k ? "" : "📍 Bu kaydın yeri yok — çekimin başladığı köşeye dokunun";
    if (nokta && k) { const [X, Y] = llYer(k, ...nokta); t = `${nokta.map(q => q.toFixed(6)).join(", ")}` + (X >= -G.dx && Y >= -G.dy && X <= G.nx * G.dx && Y <= G.ny * G.dy ? ` · ${fmt(deger(AN.P, X, Y), 2)}${birim()}` : ""); }
    if (gitM && secH && k) { const h = hedefLL(secH), q = C.gpsSon; t = q ? `${secH.ad}: ${UY.mesafe(q.lat, q.lon, ...h).toFixed(1)} m (GPS ±${Math.round(q.acc)} m)` : "GPS bekleniyor…"; } AK.yaz.textContent = t; AK.dg.textContent = ""; AK.bl.textContent = G.ad; AH.yenile(); };

  // ================= UYDU ANALİZ ile birleşik (s174) =================
  let UF = null, uyG = null; const kopru = () => { try { return UF && UF.contentWindow.KOPRU || null; } catch (e) { return null; } };
  function uyduAc() { if (UF) { const k = kopru(); k && k.yenile(); return; } UF = document.createElement("iframe"); UF.allow = "geolocation; clipboard-read; clipboard-write; web-share; accelerometer; gyroscope; magnetometer"; UF.style.cssText = "width:100%;height:100%;border:0;display:block"; UF.src = "uydu_analiz_gibi.html?magpro=1" + (C.gpsSon ? `&lat=${C.gpsSon.lat.toFixed(7)}&lon=${C.gpsSon.lon.toFixed(7)}` : ""); $("s_uy").appendChild(UF); }
  document.querySelector('#sekme [data-s="s_uy"]').addEventListener("click", uyduAc);
  // uydu analizinin resmi ve izleri → çekim ve sonuç haritalarına (ızgaranın altına)
  const uyduKat = (H, M) => (g, K) => { const k = kopru(); if (!k || M.uyKapa) return; for (const a of k.analizler()) { if (!a.ovl) continue; const p = H.px(a.A.k, a.A.b), q = H.px(a.A.g, a.A.d); g.save(); g.globalAlpha = 0.4; g.drawImage(a.ovl, p[0], p[1], q[0] - p[0], q[1] - p[1]); g.restore(); g.strokeStyle = "#bef264"; g.lineWidth = 1.5 * K; g.strokeRect(p[0], p[1], q[0] - p[0], q[1] - p[1]);
      a.ad2.forEach((t, i) => { const c = H.px(t.lat, t.lon); g.fillStyle = UY.TUR_RENK[t.tur] || "#fff"; g.beginPath(); g.arc(c[0], c[1], 5 * K, 0, 7); g.fill(); etiket(g, K, `${i + 1} ${t.tur}`, c[0], c[1] - 15 * K, "#d9f99d"); }); }
    const h = k.hedef(); if (h) { const c = H.px(h.lat, h.lon); g.strokeStyle = "#ef4444"; g.lineWidth = 3 * K; g.beginPath(); g.arc(c[0], c[1], 11 * K, 0, 7); g.stroke(); } };
  CH.ciz.unshift(uyduKat(CH, CK)); AH.ciz.unshift(uyduKat(AH, AK));
  [CK, AK].forEach(M => { const b = document.createElement("button"); b.className = "yt ac"; b.textContent = "🌍"; b.title = "Uydu analizi"; b.onclick = () => { M.uyKapa = !M.uyKapa; b.classList.toggle("ac", !M.uyKapa); M.H.yenile(); }; M.kok.querySelector(".uyYan").appendChild(b); });
  // manyetik çekim → UYDU haritasına
  function katman(g, K, H) { if (!G || !Array.isArray(G.v)) return; const k = C.aktif ? C.konum : konumOf(G); if (!k) return; const v = C.aktif ? G.v : (AN.P && AN.P.v.length === G.v.length ? AN.P.v : G.v), F = v.filter(Number.isFinite); if (!F.length) return; if (C.aktif || !uyG || uyG.v !== v) { const m0 = C.aktif ? 0 : medyan(F); uyG = {v, c: renkli(G, v, m0, Math.max(0.1, ...F.map(q => Math.abs(q - m0))), 0)}; }
    const p = {nx: G.nx, ny: G.ny, dx: G.dx, dy: G.dy}; donusum(g, H, k, p, x => { x.globalAlpha = 0.75; x.drawImage(uyG.c, 0, 0); }); const c = H.px(...yerLL(k, 0, 0)); etiket(g, K, "🧲 " + G.ad, c[0], c[1] + 14 * K, "#67e8f9");
    if (!C.aktif && AN.H) for (const h of AN.H) { const ll = yerLL(k, h.px * G.dx, h.py * G.dy), q = H.px(...ll); g.fillStyle = h.tur === "bos" ? "#22d3ee" : "#ef4444"; g.beginPath(); g.arc(q[0], q[1], 5 * K, 0, 7); g.fill(); etiket(g, K, h.ad, q[0], q[1] - 14 * K); } }
  // uyduda seçilen yer → çekim alanının ortası
  function burada(la, lo) { if (C.aktif) { bildir("Kayıt devam ediyor! Önce durdurun / kaydedin."); return; } const [W, L] = boyut(plan()), q = yerLL({lat: la, lon: lo, aci: 0}, -W / 2, -L / 2); YER = {lat: q[0], lon: q[1], aci: 0}; oto = false; kay("yer", YER); gorunum = "uydu"; gorunumYaz(); sekmeGit("s_cek"); CK.tam(true); CK.ciz(); karoSakla(la, lo); }

  // ================= s175: koordinat / yer adı gir → çekim alanı oraya =================
  function koorOku(t) { const ds = [...t.matchAll(/(\d+)\s*°\s*(\d+)\s*['′’]\s*([\d.,]+)?\s*(?:["″”]|'')?\s*([NSEWKGDB])?/gi)]; let a, b;
    if (ds.length >= 2) [a, b] = ds.map(m => (+m[1] + m[2] / 60 + parseFloat((m[3] || "0").replace(",", ".")) / 3600) * (/[SWGB]/i.test(m[4] || "") ? -1 : 1)); else { const m = t.match(/(-?\d{1,3}[.,]\d+)[^\d-]+(-?\d{1,3}[.,]\d+)/); if (!m) return null; a = +m[1].replace(",", "."); b = +m[2].replace(",", "."); }
    return Math.abs(a) <= 90 && Math.abs(b) <= 180 ? [a, b] : null; }
  async function koorGit(t) { t = (t || "").trim(); if (!t) return; let q = koorOku(t); if (!q) { try { const r = await UY.ara(t); if (!r) { bildir("Bulunamadı"); return; } q = [r.lat, r.lon]; bildir(r.ad.slice(0, 80), 4); } catch (e) { bildir("Yer adı aramak için internet gerekli"); return; } } $("cKoor").value = CK.b.koor.value = q.map(v => v.toFixed(6)).join(", "); document.activeElement && document.activeElement.blur(); burada(q[0], q[1]); }
  const yapis = async () => { try { koorGit(await navigator.clipboard.readText()); } catch (e) { bildir("Pano okunamadı — kutuya basılı tutup yapıştırın"); } };
  $("cGit").onclick = () => koorGit($("cKoor").value); CK.b.git.onclick = () => koorGit(CK.b.koor.value); $("cYap").onclick = CK.b.yap.onclick = yapis;
  [$("cKoor"), CK.b.koor].forEach(e => e.onkeydown = v => { if (v.key === "Enter") koorGit(e.value); });
  // sensör yok (Chrome): boş çekim yerine uygulama ya da o yerin yükseklik (DEM) verisi
  function sensorYok() { const pc = !window.Android && !/Android|iPhone|iPad/i.test(navigator.userAgent); if (pc) { modal("🧲 Bilgisayarda manyetik sensör yok", `<p style="line-height:1.5">Çekimi telefonda MAGPRO uygulamasıyla yapın, ARŞİV → Paylaş (CSV) ile bilgisayara gönderin, burada açın.</p><button class="d y buyuk" id="csvB2" style="width:100%">📥 TELEFON ÇEKİMİNİ AÇ (CSV)</button><button class="d buyuk" id="demB" style="width:100%;margin-top:8px">⛰ BU YERİN YÜKSEKLİK (DEM) ANALİZİ</button>`); $("csvB2").onclick = () => { $("mod").style.display = "none"; $("csvAc").click(); }; $("demB").onclick = () => { $("mod").style.display = "none"; demCek(); }; return; }
    const apk = !window.Android; modal("🧲 Manyetik sensör okunamıyor", `<p style="line-height:1.5">${apk ? "Chrome bu telefonun manyetik sensörünü vermiyor. Manyetik çekim MAGPRO uygulamasında çalışır." : "Bu telefonda manyetik sensör veri vermiyor."}</p>${apk ? `<a class="apkB" href="MAGPRO.apk" download="MAGPRO.apk">📱 MAGPRO UYGULAMASINI İNDİR</a><a class="apkB" style="margin-top:8px;background:#15803d;color:#fff" href="intent:#Intent;action=android.intent.action.MAIN;category=android.intent.category.LAUNCHER;package=uz.xoliyor.magpro;S.browser_fallback_url=${encodeURIComponent(new URL("MAGPRO.apk", location.href).href)};end">▶ KURULUYSA AÇ</a>` : ""}<button class="d buyuk" id="demB" style="width:100%;margin-top:8px">⛰ BU YERİN YÜKSEKLİK (DEM) ANALİZİ</button>`); $("demB").onclick = () => { $("mod").style.display = "none"; demCek(); }; }
  function demCek() { const k = yerGor(), p = plan(), X = (p.nx - 1) * p.dx, Y = (p.ny - 1) * p.dy, L = [[0, 0], [X, 0], [X, Y], [0, Y]].map(q => yerLL(k, ...q)), la = L.map(q => q[0]), lo = L.map(q => q[1]), oLa = (Math.min(...la) + Math.max(...la)) / 2, oLo = (Math.min(...lo) + Math.max(...lo)) / 2, mx = 111320 * Math.cos(oLa * DR);
    const h = Math.max(12.5, (Math.max(...la) - Math.min(...la)) * 110540 / 2) / 110540, w = Math.max(12.5, (Math.max(...lo) - Math.min(...lo)) * mx / 2) / mx; sekmeGit("s_dem"); PARSEL = {k: oLa + h, g: oLa - h, b: oLo - w, d: oLo + w}; DH.lat = oLa; DH.lon = oLo; DH.z = 18; DH.oynadi(); DH.yenile(); panelYaz(); $("d3B").click(); requestAnimationFrame(() => $("demUcY").parentNode.scrollIntoView()); }

  // ================= köprü =================
  window.UCEK = {CK, AK, yonOku, katman, burada, sensorYok, koorOku, indir: (ad, b) => indir(ad, b, b.type),
    konumAl: () => { const k = yer(true); return k ? {lat: k.lat, lon: k.lon, aci: k.aci} : null; },
    basladi: () => { if (C.konum && C.gpsSon && C.mod !== "gps") { const u = UY.mesafe(C.gpsSon.lat, C.gpsSon.lon, C.konum.lat, C.konum.lon); if (u > 50 + C.gpsSon.acc + Math.hypot(...boyut(plan()))) bildir(`Çekim alanı sizden ${u < 1000 ? Math.round(u) + " m" : (u / 1000).toFixed(1) + " km"} uzakta`, 5); } if (gorunum === "uydu" && AKTIF === "s_cek") { CK.gez = false; CK.tam(true); } const k = C.konum; if (k) karoSakla(k.lat, k.lon); CK.ciz(); },
    ciz: () => { if (gorunum !== "uydu") return false; CK.ciz(); return true; },
    analiz: () => { $("anUyduK").style.display = G ? "" : "none"; if (!G || !AN.P) return; if (!AN.H.includes(secH)) { const e = secH; secH = e ? AN.H.find(h => h.ad === e.ad) || null : null; } const v = AN.P.v, F = v.filter(Number.isFinite), m0 = medyan(F), mx = Math.max(...F.map(q => Math.abs(q - m0)), 1e-9); ac = renkli(G, v, m0, Math.max(1e-6, mx * AN.span / AN.gain), AN.db, AN.P.bos); const a = G.ad + G.tarih; if (a !== acA) { acA = a; nokta = null; secH = null; gitM = false; AK.b.git.classList.remove("ac"); const k = konumOf(G); if (!k && C.gpsSon) { AH.lat = C.gpsSon.lat; AH.lon = C.gpsSon.lon; AH.z = 19; } requestAnimationFrame(AK.sig); } AK.ciz(); }};
  function gorunumYaz() { const u = gorunum === "uydu"; $("gorU").classList.toggle("ac", u); $("gorI").classList.toggle("ac", !u); $("cekUydu").style.display = u ? "" : "none"; $("canliHar").style.display = u ? "none" : ""; kay("gorunum", gorunum); canliHarCiz(); }
  $("gorU").onclick = () => { gorunum = "uydu"; gorunumYaz(); gpsIzle(); CK.sig(); }; $("gorI").onclick = () => { gorunum = "izgara"; gorunumYaz(); };
  document.querySelectorAll("#sekme button").forEach(b => b.addEventListener("click", () => { [CK, AK].forEach(m => { if (m.kok.classList.contains("tam")) m.tam(false); }); if (AKTIF === "s_cek") requestAnimationFrame(() => CK.ciz()); }));
  document.querySelectorAll("#modlar button").forEach(b => b.addEventListener("click", () => { if (!C.aktif) { CK.sab = null; CK.gez = false; CK.sig(); canliHarCiz(); } }));
  document.querySelectorAll("#s_cek input, #s_cek select").forEach(e => e.addEventListener("input", () => { if (!C.aktif && !CK.kok.contains(e)) { sayacYaz(); if (!CK.gez) CK.sig(); canliHarCiz(); } }));
  let ilk = true; setInterval(() => { if (document.hidden) return; if (C.gpsSon && ilk) { ilk = false; karoSakla(C.gpsSon.lat, C.gpsSon.lon); DM.lat = C.gpsSon.lat; DM.lon = C.gpsSon.lon; if (AKTIF === "s_cek" && oto) CK.sig(); }
    if (AKTIF === "s_cek" && gorunum === "uydu") CK.ciz(); else if (AKTIF === "s_an" && gitM) AK.ciz(); }, 250);
  const e0 = oku("yer", null); if (e0 && Number.isFinite(e0.lat)) { CH.lat = e0.lat; CH.lon = e0.lon; }
  gorunumYaz(); if (gorunum === "uydu") gpsIzle(); requestAnimationFrame(() => { CK.sig(); });

  const sp = new URLSearchParams(location.search); if (Number.isFinite(parseFloat(sp.get("lat"))) && Number.isFinite(parseFloat(sp.get("lon")))) requestAnimationFrame(() => burada(+sp.get("lat"), +sp.get("lon")));

  // yeni sürüm inince sayfa kendisi yenilenir (çekim sürüyorsa bekler, çekim bitince)
  if ("serviceWorker" in navigator) { let bir = false; navigator.serviceWorker.addEventListener("message", async e => { const d = e.data; if (bir || !d || d.tip !== "yeniHazir" || (d.sayfa && d.sayfa !== location.pathname.split("/").pop())) return; bir = true;
    try { const c = await caches.open("gpr-otomatik"); for (const f of ["uydu_ortak.js", "magpro_gibi.js", "magpro_uydu.js"]) { const u = new URL(f, location.href), r = await fetch(u.href + "?_=" + Date.now(), {cache: "no-store"}); if (r.ok) await c.put(u.origin + u.pathname, r); } } catch (x) { }
    const bek = () => { if (C.aktif || G) return setTimeout(bek, 3000); bildir("🆕 Yeni sürüm indi, açılıyor…"); setTimeout(() => location.reload(), 900); }; bek(); }); }
})();
