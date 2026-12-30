// KÜRE+ 4.29 (s310, 30.12.2026): Göster: En güçlü / Hepsi · süzgeç derinliği değiştirmez.
// KÜRE+ 4.28 (s308, 30.12.2026): 3D HARİTADA BÜTÜN HEDEFLER çizgili, numaralı, metreli (kaç m ileride, kaç m derinde).
// KÜRE+ 4.26 (s302, 28.12.2026): 3D HARİTA orijinal Tepe Göz videosundaki gibi (yer altında kütle, cihaz, derinlik cetveli) ·
// İNTERPOLASYON sağ üstte küçük pencere, orijinal anlamlarıyla (Eşik / Güç = IDW üssü / Yumuşat) ve ayrı iş parçacığında · orijinal kayıt açma penceresi.
// Kendi çizimimiz. tepegoz_birlesik.html'den sonra yüklenir.
"use strict";
(function () {
const $i = i => document.getElementById(i), tgMi = () => document.body.classList.contains("tg");
const css = document.createElement("style"); document.head.appendChild(css);

// ================= BOŞTA ÇİZİM: cihaz bağlı değilken aynı resmi saniyede 30 kez yeniden çizmez =================
{ const _a = cizAra; cizAra = function () { const canli = CEKIM || DENEME || OYNAT.aktif || EKRAN === "ekAr" || (sonVeriT > 0 && performance.now() / 1000 - sonVeriT < 3); return canli ? _a() : 700; }; }

// ================= İNTERPOLASYON =================
if (!AY.int421) { AY.int421 = 1; AY.esik = AY.ortam === "İç" ? 6 : 4; AY.guc = 12; AY.yum = 1.25; AY.idwGuc = 3; AY.idwYum = 2; AY.intEsik = 0; yaz("proton_ayar", AY); }   // eski sürgüler başka şeyi ayarlıyordu: orijinal başlangıç 0 / 3.0 / 2.00
const pI = $i("pInt");
pI.innerHTML = `<div class="kutu"><button class="kapat">✕</button><h3>☰ İnterpolasyon</h3><button id="k3Ren" title="Renk Ayarları"><canvas width="180" height="14"></canvas>▾</button><div id="k3RenL"></div>
 ${[["Esik", "Eşik", "|değer| < eşik gizlenir"], ["Guc", "Güç", "IDW üssü · büyük = keskin"], ["Yum", "Yumuşat", "kırmızı geçişi yumuşatma"]].map(([k, ad, acik]) => `<div class="iB"><b>${ad}</b><i id="k3${k}Y"></i></div><small>${acik}</small><div class="iS"><button data-i="${k}" data-y="-1">−</button><input type="range" id="k3${k}"><button data-i="${k}" data-y="1">+</button></div>`).join("")}
 <button id="k3Sif">Sıfırla</button></div>`;
pI.querySelector("#k3RenL").insertAdjacentHTML("afterend", `<button id="k3Top"><canvas width="44" height="22"></canvas><span>Toprak<b></b></span>▾</button>`);
pI.querySelector(".kapat").onclick = () => pKapat("pInt");
const SUR = {Esik: {a: "intEsik", v: 0, y: v => String(Math.round(v))}, Guc: {a: "idwGuc", v: 3, min: 1, max: 30, st: .5, y: v => v.toFixed(1)}, Yum: {a: "idwYum", v: 2, min: .2, max: 60, st: .2, y: v => v.toFixed(2)}};
function esikUst() { return PV.raw && HUC.size ? Math.max(10, Math.ceil(Math.max(PV.vmax - PV.taban, PV.taban - PV.vmin))) : 500; }
function surYaz() { const u = esikUst(), e = $i("k3Esik"); e.min = 0; e.max = u; e.step = u > 200 ? Math.max(1, Math.round(u / 200)) : u > 40 ? 1 : .5;
  for (const k in SUR) { const S = SUR[k], el = $i("k3" + k); if (S.max) { el.min = S.min; el.max = S.max; el.step = S.st; } const v = AY[S.a] ?? S.v; el.value = v; $i("k3" + k + "Y").textContent = S.y(+v); } }
let surT = 0, surK = 0;
function surDegis(k, v) { const S = SUR[k], el = $i("k3" + k); v = Math.max(+el.min, Math.min(+el.max, v)); AY[S.a] = v; el.value = v; $i("k3" + k + "Y").textContent = S.y(v);
  if (!surK) surK = requestAnimationFrame(() => { surK = 0; ciz(true); }); clearTimeout(surT); surT = setTimeout(() => yaz("proton_ayar", AY), 400); }
for (const k in SUR) $i("k3" + k).oninput = e => surDegis(k, +e.target.value);
pI.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { const k = b.dataset.i, el = $i("k3" + k); surDegis(k, +el.value + b.dataset.y * (k === "Esik" ? Math.max(+el.step, +el.max / 40) : k === "Guc" ? .5 : 1)); });
$i("k3Sif").onclick = () => { for (const k in SUR) AY[SUR[k].a] = SUR[k].v; yaz("proton_ayar", AY); surYaz(); ciz(true); };
intYaz = function () { surYaz(); };
// videodaki eğitmenin de söylediği sorun: Eşik kaldığı yerde kalınca sonraki çekim "boş" görünüyor → yeni taramada ve kayıt açınca kendiliğinden başlangıca döner
function intSifir() { let d = false; for (const k in SUR) if ((AY[SUR[k].a] ?? SUR[k].v) !== SUR[k].v) { AY[SUR[k].a] = SUR[k].v; d = true; } if (d) yaz("proton_ayar", AY); surYaz(); }
{ const _c = cekimBaslat, _y = yeni; cekimBaslat = function (...a) { intSifir(); return _c(...a); }; yeni = function (...a) { intSifir(); return _y(...a); }; for (const f of ["tpgzAc", "csvAc", "xyzAc"]) { const _f = window[f]; window[f] = function (...a) { const o = VERI, x = _f(...a); if (VERI !== o) { intSifir(); ciz(true); } return x; }; } }
{ const ac = () => { surYaz(); pI.classList.toggle("acik"); }; for (const i of ["mInt", "tgInt"]) if ($i(i)) $i(i).onclick = () => { if (i === "mInt") menu(false); ac(); }; }

// ---- RENK (orijinal Küre "Renk Ayarları"): 28.12.2026 videosunda (17:08–18:50) görünen 5 şerit; yalnız boyama değişir, ölçüm değişmez ----
{ const lut = f => { const t = new Uint8ClampedArray(768); for (let i = 0; i < 256; i++) t.set(f(i / 255), i * 3); return t; }, dur = (D, x) => { const q = x * (D.length - 1), i = Math.min(D.length - 2, Math.floor(q)), t = q - i; return D[i].map((v, j) => v + (D[i + 1][j] - v) * t); };
  const K4 = "40ca005ee000a3d200bad700efbd0095e53d1bbd6a20e3793bbb7c64f27d76de8091b67eb2ed85d6cd84f7d67894cf9a00e1f314e9ff2bc1f956e7ff70dafb9fbcf6a7d0fad07aedfc9cebe96ca6df3452d2060fd11c00a65104717f0100d20000e505018d600048790000e60d0cf33f3cff736bf9a49eff".match(/.{6}/g).map(h => [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)));
  const PLT = [null, lut(x => dur([[255, 0, 0], [255, 255, 0], [0, 255, 0], [0, 255, 255], [0, 0, 255], [255, 0, 255], [255, 0, 20]], x)),
    lut(x => { const a = x * 20.9; return [.75 * Math.sin((a + .25) * Math.PI) + .67, .75 * Math.sin((a - .25) * Math.PI) + .33, -1.1 * Math.sin(a * Math.PI)].map(v => v * 255); }), lut(x => dur(K4, x)), lut(x => [0, 255 * x, 255 - 127 * x])];
  const AD = ["Mavi · yeşil · kırmızı (varsayılan)", "Gökkuşağı", "Çizgili", "Çok renkli", "Mavi · yeşil"], serit = (c, L) => { const g = c.getContext("2d"), w = c.width; for (let x = 0; x < w; x++) { const q = Math.round(x / (w - 1) * 255) * 3; g.fillStyle = `rgb(${L[q]},${L[q + 1]},${L[q + 2]})`; g.fillRect(x, 0, 1, c.height); } };
  const uygula = () => { const L = PLT[AY.palet || 0]; window.K3_PAL = L || null; serit($i("k3Ren").firstChild, L || VB_LUT); [...li.children].forEach((b, i) => b.classList.toggle("on", i === (AY.palet || 0))); };
  const li = $i("k3RenL"); PLT.forEach((L, i) => { const b = document.createElement("button"), c = document.createElement("canvas"); c.width = 180; c.height = 14; serit(c, L || VB_LUT); b.append(c, AD[i]); b.onclick = () => { AY.palet = i; yaz("proton_ayar", AY); uygula(); li.classList.remove("acik"); ciz(true); }; li.appendChild(b); });
  $i("k3Ren").onclick = () => li.classList.toggle("acik"); uygula(); }

// ---- IDW: önce kaba (hemen), sonra ince (ayrı iş parçacığında, ekran donmaz) ----
function idwIzgara(C, guc, yum, taban, sol, st) { const GW = 360 / st, GH = 180 / st, G = new Float32Array(GW * GH), R = Math.PI / 180, s2 = Math.pow(Math.max(.1, yum) * R, 2), p2 = guc / 2, n = C.length / 4;
  for (let gy = 0; gy < GH; gy++) { const el = (-90 + (gy + .5) * st) * R, ce = Math.cos(el), se = Math.sin(el);
    for (let gx = 0; gx < GW; gx++) { const az = (gx + .5) * st * R, x = Math.sin(az) * ce, z = Math.cos(az) * ce; let sw = 0, sv = 0, dm = 4;
      for (let o = 0; o < n * 4; o += 4) { let d0 = 2 * (1 - (x * C[o] + se * C[o + 1] + z * C[o + 2])); if (d0 < 0) d0 = 0; if (d0 < dm) dm = d0; const d2 = d0 + s2, w = p2 === 1.5 ? 1 / (d2 * Math.sqrt(d2)) : Math.pow(d2, -p2); sw += w; sv += w * C[o + 3]; }
      G[gy * GW + gx] = taban + ((sw > 0 ? sv / sw : taban) - taban) * Math.exp(-dm / sol); } }
  return G; }
function idwAc(G, st) { const GW = 360 / st, GH = 180 / st, F = new Float32Array(360 * 180);
  for (let y = 0; y < 180; y++) { const fy = Math.min(GH - 1.001, Math.max(0, (y + .5) / st - .5)), y0 = Math.floor(fy), ty = fy - y0;
    for (let x = 0; x < 360; x++) { const fx = (x + .5) / st - .5, x0 = Math.floor(fx), tx = fx - x0, a = (x0 + GW) % GW, b = (x0 + 1) % GW, i = y0 * GW, j = i + GW;
      F[y * 360 + x] = (G[i + a] * (1 - tx) + G[i + b] * tx) * (1 - ty) + (G[j + a] * (1 - tx) + G[j + b] * tx) * ty; } }
  return F; }
function sikistir(C, st) { const B = new Map(); for (let o = 0; o < C.length; o += 4) { const e = Math.asin(C[o + 1]), k = Math.floor((e * 57.3 + 90) / st) * 1000 + Math.floor((Math.atan2(C[o], C[o + 2]) * 57.3 + 180) / st), b = B.get(k); if (b) { for (let j = 0; j < 4; j++) b[j] += C[o + j]; b[4]++; } else B.set(k, [C[o], C[o + 1], C[o + 2], C[o + 3], 1]); }
  const S = new Float32Array(B.size * 4); let i = 0; for (const b of B.values()) { const n = Math.hypot(b[0], b[1], b[2]) || 1; S.set([b[0] / n, b[1] / n, b[2] / n, b[3] / b[4]], i); i += 4; } return S; }
let ISCI = null, mesgul = null, bekleyen = null; const IDW = {ince: null};
try { ISCI = new Worker(URL.createObjectURL(new Blob([idwIzgara.toString() + ";onmessage=e=>{const d=e.data;postMessage({k:d.k,G:idwIzgara(d.C,d.g,d.y,d.t,d.s,2)})}"], {type: "text/javascript"})));
  ISCI.onerror = () => { ISCI = null; mesgul = bekleyen = null; };
  ISCI.onmessage = e => { mesgul = null; IDW.ince = {k: e.data.k, F: idwAc(e.data.G, 2)}; if (bekleyen) { const b = bekleyen; bekleyen = null; gonder(b); } PV.ik = null; ciz(true); };
} catch (e) { ISCI = null; }
function gonder(b) { if (mesgul) { if (mesgul.k !== b.k) bekleyen = b; return; } mesgul = b; ISCI.postMessage(b); }
window.idwAl = function (C, g, y, t, s) { let h = C.length; for (let i = 3; i < C.length; i += 4) h = (h * 31 + Math.round(C[i] * 8) + Math.round(C[i - 1] * 999)) | 0;
  const k = [h, g, y, t, s].join("|"); if (IDW.ince && IDW.ince.k === k) return IDW.ince.F;
  if (!ISCI) { const F = idwAc(idwIzgara(C, g, y, t, s, 2), 2); IDW.ince = {k, F}; return F; }
  gonder({k, C, g, y, t, s}); return idwAc(idwIzgara(C.length > 1200 ? sikistir(C, 6) : C, g, y, t, s, 6), 6); };

// ================= ORİJİNAL .dat BİREBİR: 16386 köşenin değeri olduğu gibi (yeniden bulandırılmaz) =================
window.k3xAcik = () => !!(window.K3X && VERI.length && VERI[0].xyz && !FILT_ON && !document.body.classList.contains("termalMod"));
function koseDolgu(C, guc, yum, ust, st) { const n = C.length / 4, R = Math.PI / 180, s = Math.max(.35, yum - 2 + .35), Rd = Math.min(30, Math.max(guc >= 3 ? 5 : guc >= 2 ? 9 : 16, 2.6 * s)); if (Rd > 12) st = Math.max(st, 2); else if (Rd > 6) st = Math.max(st, 1);
  const h = 2 * Math.sin(Rd * R / 2), m = Math.ceil(2 / h) + 2, B = new Map(), K = (x, y, z) => (Math.floor((x + 1) / h) + 1) * 1e6 + (Math.floor((y + 1) / h) + 1) * 1e3 + Math.floor((z + 1) / h) + 1; for (let i = 0; i < n; i++) { const k = K(C[i * 4], C[i * 4 + 1], C[i * 4 + 2]), b = B.get(k); b ? b.push(i * 4) : B.set(k, [i * 4]); }
  const GW = 360 / st, GH = 180 / st, G = new Float32Array(GW * GH), p2 = guc / 2, s2 = Math.pow(s * R, 2), h2 = h * h, son = Math.min(GH, Math.ceil((ust + 90) / st) + 1);
  for (let gy = 0; gy < son; gy++) { const el = Math.min(ust, -90 + (gy + .5) * st) * R, ce = Math.cos(el), se = Math.sin(el); for (let gx = 0; gx < GW; gx++) { const az = (gx + .5) * st * R, x = Math.sin(az) * ce, z = Math.cos(az) * ce, k0 = K(x, se, z); let sw = 0, sv = 0;
      for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) { const L = B.get(k0 + a * 1e6 + b * 1e3 + c); if (!L) continue; for (const o of L) { const dx = C[o] - x, dy = C[o + 1] - se, dz = C[o + 2] - z, d = dx * dx + dy * dy + dz * dz; if (d > h2) continue; const w = Math.pow(d + s2, -p2) * (1 - d / h2); sw += w; sv += w * C[o + 3]; } }
      G[gy * GW + gx] = sw ? sv / sw : 0; } }
  for (let gy = son; gy < GH; gy++) for (let gx = 0; gx < GW; gx++) G[gy * GW + gx] = G[(son - 1) * GW + gx]; return {G, st}; }
function ac720({G, st}, w, h) { if (360 / st === w) return G; const GW = 360 / st, GH = 180 / st, F = new Float32Array(w * h); for (let y = 0; y < h; y++) { const fy = Math.min(GH - 1.001, Math.max(0, (y + .5) * 180 / h / st - .5)), y0 = Math.floor(fy), ty = fy - y0; for (let x = 0; x < w; x++) { const fx = (x + .5) * 360 / w / st - .5, x0 = Math.floor(fx), tx = fx - x0, a = (x0 + GW) % GW, b = (x0 + 1) % GW, i = y0 * GW, j = i + GW; F[y * w + x] = (G[i + a] * (1 - tx) + G[i + b] * tx) * (1 - ty) + (G[j + a] * (1 - tx) + G[j + b] * tx) * ty; } } return F; }
{ let kose = null, isci = null, mes = null, bek = null, ince = null;
  try { isci = new Worker(URL.createObjectURL(new Blob([koseDolgu.toString() + ";onmessage=e=>{const d=e.data;postMessage({k:d.k,r:koseDolgu(d.C,d.g,d.y,d.u,.5)})}"], {type: "text/javascript"}))); isci.onerror = () => { isci = null; }; isci.onmessage = e => { mes = null; ince = {k: e.data.k, F: ac720(e.data.r, 720, 360)}; if (bek) { const b = bek; bek = null; yolla(b); } PV.ik = null; ciz(true); }; } catch (e) { isci = null; }
  const yolla = b => { if (mes) { if (mes.k !== b.k) bek = b; return; } mes = b; isci.postMessage(b); };
  const koseler = () => { if (kose && kose.v === VERI) return kose; const C = new Float32Array(VERI.length * 4); let u = -90; VERI.forEach((s, i) => { const a = rad(s.yon), e = rad(s.egim); if (s.egim > u) u = s.egim; C.set([Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e), s.temiz[KAN[0]]], i * 4); }); return kose = {v: VERI, C, ust: u + .4, no: Date.now()}; };
  const _i = window.idwAl; window.idwAl = function (C, g, y, t, s) { if (!k3xAcik()) { PV.hiF = null; return _i(C, g, y, t, s); } const K = koseler(), k = [K.no, g, y].join("|"); PV.hiUst = K.ust;
    if (ince && ince.k === k) PV.hiF = ince.F; else if (isci) { yolla({k, C: K.C, g, y, u: K.ust}); PV.hiF = ac720(koseDolgu(K.C, g, y, K.ust, 2), 720, 360); } else { const F = ac720(koseDolgu(K.C, g, y, K.ust, .5), 720, 360); ince = {k, F}; PV.hiF = F; }
    const F = PV.hiF, o = new Float32Array(64800); for (let b = 0; b < 180; b++) for (let a = 0; a < 360; a++) { const i = b * 1440 + a * 2; o[b * 360 + a] = (F[i] + F[i + 1] + F[i + 720] + F[i + 721]) / 4; } return o; };
  const _p = pvVeri; let sonN = null; pvVeri = function () { const D = _p(); if (!k3xAcik() || !PV.hiF) { PV.hi = null; sonN = null; return D; } if (sonN === PV.renk) return D; sonN = PV.renk;
    const F = PV.hiF, N = new Float32Array(F.length), t = PV.taban, up = Math.max(1e-6, PV.vmax - t), dn = Math.max(1e-6, t - PV.vmin), es = AY.intEsik || 0; for (let i = 0; i < N.length; i++) { const d = F[i] - t; N[i] = Math.abs(d) < es ? 0 : d >= 0 ? d / up : d / dn; } PV.hi = N; return D; };
  pvHam = function (az, el) { const F = PV.hi && PV.hiF; if (F) { const x = ((Math.floor(az * 2) % 720) + 720) % 720, y = kis(Math.floor((el + 90) * 2), 0, 359); return F[y * 720 + x]; } const R = PV.raw; if (!R) return 0; return R[kis(Math.round(el) + 90, 0, 179) * 360 + ((Math.round(az) % 360) + 360) % 360]; };
  const _d = pvDeger; pvDeger = function (az, el) { if (!PV.hi) return _d(az, el); return el > PV.hiUst ? null : pvHam(az, el) / gMax(); }; }

// ================= HER ŞEY BAKILAN YÖNE GÖRE: pusula, kayıt raporu, cetvel, uzaklık, derinlik =================
const canliMi = () => IS.son && sonVeriT > 0 && performance.now() / 1000 - sonVeriT < 3 && GOR.oto;
const bakis = () => EKRAN === "ekSonar" && TGS.bak !== null ? {yon: TGS.bak, egim: GOR.el} : EKRAN === "ekKure3" && K3.yaw !== null ? {yon: K3.yaw, egim: K3.pitch} : {yon: GOR.merkez ?? merkezBul(), egim: GOR.el};
const derece = a => ((a % 360) + 360) % 360, mCm = m => m == null ? "—" : m >= 999 ? "∞" : `${Math.floor(m + .005)} m ${Math.round((m - Math.floor(m + .005)) * 100)} cm`;
{ const _p = pusulaCiz; pusulaCiz = function () { if (!tgMi() || canliMi() || !HUC.size) return _p(); const o = IS.son, b = bakis(); IS.son = {...(o || {}), yon: derece(b.yon), egim: b.egim}; try { _p(); } finally { IS.son = o; } };
  window.k3Hud = () => { if (!HUC.size) return false; const b = bakis(), m = tgMesafe(b.egim); tgHucre("hPoz", "ok", "KAYIT"); tgHucre("hYon", "ok", `${Math.round(derece(b.yon)) % 360}° ${tgYonTr(derece(b.yon))}`); tgHucre("hMes", "ok", m == null ? "ufuk üstü" : m >= 999 ? "∞" : m.toFixed(2) + " m"); tgKalYaz(); return true; };
  const _h = tgHud; tgHud = s => _h(canliMi() || !HUC.size ? s : null); }
// Düz Küre: orijinaldeki gibi ortada nişan + bilgi yazısı; değer cetveli nişana göre oynar
function nisanCiz(ctx, Wc, Hc, kk) { const cx = Wc / 2, cy = Hc / 2, az = derece(GOR.merkez), el = GOR.el, gps = KAYIT_GPS || (VERI.find(v => v.gps) || {}).gps, m = tgMesafe(el), hv = pvDeger(az, el), dr = hv === null ? null : tgDerin(hv, az, el), Y = [];
  if (gps) { const h = m != null && m < 999 ? hedefKonum(gps.lat, gps.lon, az, m) : gps, la = h.lat ?? h[0], lo = h.lon ?? h[1]; if (la != null) Y.push("Enlem : " + (+la).toFixed(7), "Boylam : " + (+lo).toFixed(7)); }
  Y.push("Yön : " + Math.round(az) % 360 + "° " + tgYonTr(az), "Hesaplanan Uzaklık : " + mCm(m), "Derinlik : " + mCm(dr));
  ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.6 * kk; ctx.beginPath(); ctx.arc(cx, cy, 17 * kk, 0, 7); ctx.moveTo(cx - 25 * kk, cy); ctx.lineTo(cx + 25 * kk, cy); ctx.moveTo(cx, cy - 9 * kk); ctx.lineTo(cx, cy + 9 * kk); ctx.stroke();
  if (PV.surukle) { ctx.fillStyle = "#fff"; for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(i * Math.PI / 2); ctx.beginPath(); [[0, -46], [12, -34], [6, -34], [6, -25], [-6, -25], [-6, -34], [-12, -34]].forEach(([x, y], j) => j ? ctx.lineTo(x * kk, y * kk) : ctx.moveTo(x * kk, y * kk)); ctx.fill(); ctx.restore(); } }
  ctx.font = `700 ${Math.round(12 * kk)}px system-ui`; ctx.textAlign = "left"; const w = Math.max(...Y.map(t => ctx.measureText(t).width)) + 16 * kk, bx = cx + 54 * kk, by = cy - (Y.length * 16 + 8) * kk; ctx.fillStyle = "rgba(0,0,0,.45)"; ctx.fillRect(bx, by, w, (Y.length * 16 + 8) * kk); ctx.fillStyle = "#fff"; Y.forEach((t, i) => ctx.fillText(t, bx + 8 * kk, by + (17 + i * 16) * kk)); }

// ================= DÜZ KÜRE + 3D KÜRE + kayıt resmi: aynı dolgu, aynı renk, aynı ayar =================
// (4.23'te renk ve sürgüler yalnız yuvarlak Küre'de çalışıyordu; düz görünüm eski boyamayla kalıyordu)
{ let icte = false, son = null; const _k = kureResmi, trm = () => document.body.classList.contains("termalMod");
  kureResmi = function () { const D = _k(); if (icte || !tgMi() || trm() || !HUC.size || (EKRAN === "ekKure" && pvAcik())) return D; icte = true; try { pvVeri(); } finally { icte = false; }
    const P = window.K3_PAL || (orjModu() ? VB_LUT : JET_LUT); if (son && son.kr === KR_ON && son.n === PV.renk && son.p === P) return D; son = {kr: KR_ON, n: PV.renk, p: P};
    const A = arkaHazirla(), g = off.getContext("2d"), im = g.createImageData(W, H), d = im.data, N = PV.renk, C = PV.cov;
    for (let y = 0; y < H; y++) for (let x = 0, i = y * W, o = (H - 1 - y) * W * 4; x < W; x++, i++, o += 4) { const c = C ? C[i] : 1, al = c < .05 ? 0 : Math.min(1, (c - .05) / .12) * .97; let q = (127.5 + N[i] * 127.5) | 0; q = (q < 0 ? 0 : q > 255 ? 255 : q) * 3;
      for (let j = 0; j < 3; j++) d[o + j] = A[i * 3 + j] * (1 - al) + P[q + j] * al; d[o + 3] = 255; }
    g.putImageData(im, 0, 0); g.drawImage(off, 0, 0, W, H, W, 0, W, H);
    if (PV.hi) { const c = PV.offH || (PV.offH = Object.assign(document.createElement("canvas"), {width: 1440, height: 360})), gh = c.getContext("2d"), ih = gh.createImageData(720, 360), dh = ih.data, h = PV.hi; for (let y = 0; y < 360; y++) { const ac = -90 + (y + .5) / 2 <= PV.hiUst; for (let x = 0; x < 720; x++) { const i = y * 720 + x, o = ((359 - y) * 720 + x) * 4, a = ((y >> 1) * 360 + (x >> 1)) * 3; let q = (127.5 + h[i] * 127.5) | 0; q = (q < 0 ? 0 : q > 255 ? 255 : q) * 3; const al = ac ? .97 : 0; for (let j = 0; j < 3; j++) dh[o + j] = A[a + j] * (1 - al) + P[q + j] * al; dh[o + 3] = 255; } } gh.putImageData(ih, 0, 0); gh.drawImage(c, 0, 0, 720, 360, 720, 0, 720, 360); }
    return D; };
  const _c = cetvelCiz; cetvelCiz = function (ctx, Wc, Hc, D, kk) { if (!tgMi() || trm() || !PV.renk) return _c(ctx, Wc, Hc, D, kk); const x = 16 * kk, y0 = 52 * kk, h = Hc - 118 * kk, w = 11 * kk, P = PAL || JET_LUT, ek = k3xAcik() ? K3X.orta : 0, mx = PV.vmax + ek, mn = PV.vmin + ek, tb = PV.taban + ek, Y = v => y0 + (mx - kis(v, mn, mx)) / Math.max(1e-9, mx - mn) * h;
    ctx.fillStyle = "rgba(0,0,0,.5)"; ctx.fillRect(x - 8 * kk, y0 - 10 * kk, 86 * kk, h + 20 * kk);
    for (let i = 0; i < h; i++) { const v = mx - i / h * (mx - mn), q = v >= tb ? .5 + .5 * (v - tb) / Math.max(1e-9, mx - tb) : .5 - .5 * (tb - v) / Math.max(1e-9, tb - mn), j = Math.round(kis(q, 0, 1) * 255) * 3; ctx.fillStyle = `rgb(${P[j]},${P[j + 1]},${P[j + 2]})`; ctx.fillRect(x, y0 + i, 5 * kk, 1.5); }
    const hv = pvDeger(derece(GOR.merkez), GOR.el), sv = hv === null ? null : pvHam(derece(GOR.merkez), GOR.el) + ek, s0 = Y(kis(0, mn, mx)), bx = x + 7 * kk;
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.2 * kk; ctx.strokeRect(bx, y0, w, h); if (sv !== null) { const y = Y(sv); ctx.fillStyle = "#e01b24"; ctx.fillRect(bx + kk, Math.min(y, s0), w - 2 * kk, Math.max(1.5 * kk, Math.abs(y - s0))); }
    ctx.textAlign = "left"; ctx.font = `700 ${Math.round(10 * kk)}px system-ui`; const n = Math.max(6, Math.min(20, Math.floor(h / (19 * kk)))), ys = sv === null ? -99 : Y(sv);
    for (let k = 0; k <= n; k++) { const v = mx - k / n * (mx - mn), y = Y(v); ctx.fillStyle = "#fff"; ctx.fillRect(bx + w, y, 5 * kk, 1.2 * kk); if (Math.abs(y - ys) > 12 * kk) ctx.fillText(Math.round(v), bx + w + 8 * kk, y + 3.5 * kk); }
    if (sv !== null) { ctx.fillStyle = "#e01b24"; ctx.fillRect(bx + w + 5 * kk, ys - 8 * kk, 48 * kk, 16 * kk); ctx.fillStyle = "#fff"; ctx.font = `800 ${Math.round(12 * kk)}px system-ui`; ctx.fillText(Math.round(sv), bx + w + 8 * kk, ys + 4 * kk); } nisanCiz(ctx, Wc, Hc, kk); }; }

{ const _n = tgRenkNorm; tgRenkNorm = v => PV.raw && Math.abs(v - (PV.taban || 0)) < (AY.intEsik || 0) ? 0 : _n(v); }   // Eşik Sonar'da da

// ================= ORİJİNAL KAYIT AÇMA =================
{ const _h = hucreEkle; hucreEkle = function (s) { if (!s.xyz) return _h(s); const o = AY.gokYaz; AY.gokYaz = 1; try { _h(s); } finally { AY.gokYaz = o; } }; }   // açılan orijinal kayıtta ufkun üstündeki ölçüm atılmaz
const pE = document.createElement("div"); pE.className = "pen"; pE.id = "pElic"; pE.innerHTML = `<div class="kutu"><button class="kapat">✕</button><h3 id="elB"></h3><div id="elM"></div>
 <label class="mb yesil" style="justify-content:center;margin-top:10px">📄 .dat dosyasını seç<input type="file" id="elD" style="display:none"></label><button class="mb" id="elI" style="justify-content:center">📁 Klasörü izle: .dat gelince kendisi açsın</button><p class="not" id="elN"></p></div>`; document.body.appendChild(pE);
pE.querySelector(".kapat").onclick = () => pKapat("pElic"); pE.addEventListener("click", e => { if (e.target === pE) pKapat("pElic"); });
function elicPen(ad) { $i("elB").textContent = "Bu kayıt şifreli: " + ad;
  $i("elM").innerHTML = `<ol style="line-height:1.7;margin:4px 0;padding-left:22px"><li>Orijinal <b>Proton ELIC Küre</b>’yi aç → <b>AÇ</b> → bu dosyayı seç.</li><li><b>KAYDET</b> → kayıt türünden <b>Voxler Grid (*.dat)</b> seç.</li><li>O <b>.dat</b> dosyasını buradan seç ya da fareyle KÜRE+’nın üstüne bırak.</li></ol>`; pAc("pElic"); }
function hataPen(ad, m) { $i("elB").textContent = "Açılamadı: " + ad; $i("elM").innerHTML = `<p>${m}</p>`; pAc("pElic"); }
async function dosyaAc(f) { if (!f) return; const b = new Uint8Array(await f.arrayBuffer()), ad = f.name.replace(/\.(zip|tpgz|npy|csv|txt|dat)$/i, ""), once = VERI;
  pKapat("pAc"); pKapat("pElic"); UYARI = "";
  try {
    if (b[0] === 0x93 && b[1] === 78) tpgzAc(b, ad); else if (b[0] === 0x50 && b[1] === 0x4b) await zipAc(b.buffer, ad);
    else { const u16 = b[0] === 0xff && b[1] === 0xfe ? "utf-16le" : b[0] === 0xfe && b[1] === 0xff ? "utf-16be" : null; let kon = 0; const N = Math.min(b.length, 4096); if (!u16) for (let i = 0; i < N; i++) if (b[i] < 9 || (b[i] > 13 && b[i] < 32)) kon++;
      if (/\.elic$/i.test(f.name) || kon > N * .02) { elicPen(f.name); return; }
      let m; if (u16) m = new TextDecoder(u16).decode(b); else try { m = new TextDecoder("utf-8", {fatal: true}).decode(b); } catch (x) { m = new TextDecoder("windows-1254").decode(b); }
      if (xyzMi(m)) { xyzAc(m, f.name); if (VERI !== once && VERI.length) hedefeBak(); } else csvAc(m, f.name); }
  } catch (x) { hataPen(f.name, x.message); return; }
  if (VERI === once || !VERI.length) hataPen(f.name, UYARI || "Dosyada ölçüm bulunamadı."); }
let UYARI = ""; { const _u = uyar; uyar = function (t, sn) { UYARI = t; return _u(t, sn); }; }
function hedefeBak() { let en = null; const L = [...HUC.values()].map(h => [h, hd(h)]), o = L.reduce((s, x) => s + x[1], 0) / (L.length || 1); for (const x of L) if (!en || Math.abs(x[1] - o) > Math.abs(en[1] - o)) en = x; if (!en) return; GOR.oto = false; GOR.merkez = en[0].a; GOR.el = kis(en[0].e, -70, 70); GOR.yuk = 70; H3.yaw = null; SECIM = null; ciz(true); }
for (const i of ["acDosya", "elD"]) $i(i).onchange = async e => { const f = e.target.files[0]; await dosyaAc(f); e.target.value = ""; };
addEventListener("dragover", e => { e.preventDefault(); }); addEventListener("drop", e => { e.preventDefault(); if (e.dataTransfer.files.length) dosyaAc(e.dataTransfer.files[0]); });
let IZLE = null; if (!window.showDirectoryPicker) $i("elI").style.display = "none";
$i("elI").onclick = async () => { let d; try { d = await showDirectoryPicker({id: "proton-dat"}); } catch (x) { return; } clearInterval(IZLE); const bas = Date.now(); let bak = false; $i("elN").textContent = `“${d.name}” izleniyor. Orijinalde .dat olarak kaydet, burada kendisi açılır.`;
  IZLE = setInterval(async () => { if (bak || CEKIM) return; bak = true; try { let en = null; for await (const h of d.values()) if (h.kind === "file" && /\.dat$/i.test(h.name)) { const f = await h.getFile(); if (f.lastModified >= bas - 1000 && Date.now() - f.lastModified > 1200 && f.size > 200 && (!en || f.lastModified > en.lastModified)) en = f; } if (en) { clearInterval(IZLE); IZLE = null; $i("elN").textContent = ""; await dosyaAc(en); } } catch (x) { clearInterval(IZLE); IZLE = null; $i("elN").textContent = "Klasör okunamadı: " + x.message; } bak = false; }, 1500); };

// ================= 3D HARİTA =================
Object.assign(H3, {pitch: 14, zoom: 1, px: 0, py: 0, tum: false, sec: null}); let SAH = null;
const panel = document.createElement("div"); panel.id = "k3Pan"; $i("ekH3").appendChild(panel);
panel.innerHTML = `<div id="k3Hed"></div><button id="k3Inc">Veriyi İncele</button><div class="k3Iki"><button id="k3Mk">+MAKS</button><button id="k3Mm">−MAKS</button></div><button id="k3Tek"></button><button id="k3Izg">▦ Izgara</button><div class="k3Iki"><button id="k3Kc">−</button><button id="k3By">+</button></div>`;
const guzel = x => { const p = Math.pow(10, Math.floor(Math.log10(x))); return [1, 2, 5, 10].map(k => k * p).find(v => v >= x * .999); };
const mt = x => (Math.abs(x) >= 9.95 ? x.toFixed(0) : x.toFixed(1)) + " m";
function sahne() {
  // 4.28: yer listesi hep güncel (tarama sürerken saniyede bir; süzgeç / ayar / kayıt değişince hemen)
  const anK = [HUC.size, HUC_SAY, FILT_K, AY.gosterim, AY.ortam, AY.esik, AY.yum, CEKIM].join("|"); if (sahne.huc !== HUC || (sahne.anK !== anK && (!CEKIM || Date.now() - sahne.t > 1000))) { sahne.huc = HUC; sahne.anK = anK; sahne.t = Date.now(); sahne.no = (sahne.no || 0) + 1; KUREDATA = null; SON_AN = HUC.size ? anomaliler() : []; }
  const anh = [sahne.no, H3.tekTur === filt().tur ? H3.tek : "?", HUC_SAY, HUC.size, FILT_K, tgZemin(), H3.tum, AY.intEsik || 0, H3.boyut, AY.renk, aktifK().join()].join("|"); if (SAH && SAH.huc === HUC && SAH.k === anh) return SAH;
  const L = []; let t = 0, mn = Infinity, mx = -Infinity, ht = 0, hn = Infinity, hx = -Infinity; for (const h of HUC.values()) { const v = hd(h), ham = FILT_ON ? hucreDeger(h.v) : v; L.push({a: h.a, e: h.e, v, ham}); ht += ham; if (ham < hn) hn = ham; if (ham > hx) hx = ham; t += v; if (v < mn) mn = v; if (v > mx) mx = v; }
  const zem = L.length ? t / L.length : 0, ar = mx - mn, kz = TG_ZEMIN[tgZemin()], es = AY.intEsik || 0;
  for (const c of L) { const s = c.v - zem; c.d = tgMesafe(c.e); c.der = hx > hn ? Math.min(Math.abs(c.ham - ht / L.length) * kz / (hx - hn), kz * TG_TAVAN) : 0;   /* 4.29: süzgeç derinliği değiştirmez */ c.n = Math.abs(s) < es ? 0 : s >= 0 ? s / Math.max(1e-9, mx - zem) : s / Math.max(1e-9, zem - mn); }
  const yer = L.filter(c => c.d != null && c.d <= 60);   // ufka çok yakın yönlerde uzaklık yüzlerce metreye gider: haritaya sığmaz
  const gm = gMax(), sin = esik() * gm, var_ = c => Math.abs(c.v - zem) >= sin && destekli(c, (c.v - zem) / gm);   // 4.28: ±MAKS da eşiği geçmeli; boş yerde hedef ve kütle çizilmez
  let P = null, N = null; for (const c of yer) { if (c.n > .3 && (!P || c.n > P.n) && var_(c)) P = c; if (c.n < -.3 && (!N || c.n < N.n) && var_(c)) N = c; }
  const bas = [P, N].filter(Boolean), hepsi = SON_AN.map(a => L.find(c => c.a === a.yon && c.e === Math.round(a.egim))).filter(c => c && c.n && !bas.some(b => Math.hypot(fark(b.a, c.a), b.e - c.e) < (b.n * c.n > 0 ? 5 : 3)));
  // 4.29: yalnız en güçlü (kütlesi çizilen) hedefler ya da hepsi. Sadece metal / sadece boşluk seçilince kendiliğinden en güçlü; düğmeyle değişir
  const tur = filt().tur; if (H3.tekTur !== tur) { H3.tekTur = tur; H3.tek = tur !== "ikisi"; } const diger = H3.tek ? hepsi.filter(c => Math.abs(c.n) >= .72) : hepsi;
  [...bas, ...diger].forEach((c, i) => { c.no = i + 1; });   // 4.28: haritadaki numara = listedeki numara
  const uz0 = Math.max(1, ...bas.map(c => c.d)), uz = Math.max(uz0, ...diger.map(c => c.d != null && c.d <= Math.max(20, 2 * uz0) ? c.d : 0)), adim = guzel(uz * 1.45 / 5), M = adim * Math.ceil(uz * 1.45 / adim), Rb = M * 1.3, dm = Math.max(.01, ...bas.map(c => c.der), ...diger.map(c => c.d != null ? c.der : 0)), zk = dm < .3 * M ? .45 * M / dm : dm > .9 * M ? .9 * M / dm : 1;
  const G = {ap: [], an: [], zp: [], zn: []}; for (const c of yer) { if (c.d > Rb || !c.n) continue; const g = P && c.n >= .72 ? "ap" : N && c.n <= -.72 ? "an" : !H3.tum || Math.abs(c.n) < .12 ? null : c.n > 0 ? "zp" : "zn"; if (!g) continue;
    const a = rad(c.a), s = Math.min(.085 * M, Math.max(.055 * M, c.d * c.d / TG.YUK * .0175 * .7)) * (H3.boyut || 1); G[g].push([Math.sin(a) * c.d, Math.cos(a) * c.d, -c.der * zk, s]); }
  const U = []; for (const g in G) if (G[g].length) kutle(G[g], g, U);
  SAH = {huc: HUC, k: [sahne.no, H3.tek, ...anh.split("|").slice(2)].join("|"), top: bas.length + hepsi.length, L, P, N, diger, M, adim, Rb, zk, U, mx, mn, zem, dm}; panelYaz(); return SAH; }
// ölçülen hücrelerden kütle: her hücre kendi yerinde (yön, uzaklık, derinlik) küçük top; toplar birleşince dış yüzeyi köşeli çizilir
function kutle(T, tur, U) {
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const p of T) for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], p[i] - p[3] * 1.6); hi[i] = Math.max(hi[i], p[i] + p[3] * 1.6); }
  const smin = Math.min(...T.map(p => p[3])), h = Math.max(smin * .85, Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / (tur[0] === "z" ? 26 : 34)), n = lo.map((l, i) => Math.ceil((hi[i] - l) / h) + 2), F = new Float32Array(n[0] * n[1] * n[2]), ix = (i, j, k) => (k * n[1] + j) * n[0] + i;
  for (const p of T) { const r = p[3] * 1.6, a = [0, 1, 2].map(i => Math.max(0, Math.floor((p[i] - r - lo[i]) / h))), b = [0, 1, 2].map(i => Math.min(n[i] - 1, Math.ceil((p[i] + r - lo[i]) / h)));
    for (let k = a[2]; k <= b[2]; k++) for (let j = a[1]; j <= b[1]; j++) for (let i = a[0]; i <= b[0]; i++) { const w = Math.exp(-.5 * ((lo[0] + i * h - p[0]) ** 2 + (lo[1] + j * h - p[1]) ** 2 + (lo[2] + k * h - p[2]) ** 2) / (p[3] * p[3])), q = ix(i, j, k); if (w > F[q]) F[q] = w; } }
  const ISO = .6, KS = [[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]], DT = [[0,5,1,6],[0,1,2,6],[0,2,3,6],[0,3,7,6],[0,7,4,6],[0,4,5,6]];
  const ekle = (a, b, c, d) => { const u = [b[0]-a[0], b[1]-a[1], b[2]-a[2]], v = [c[0]-a[0], c[1]-a[1], c[2]-a[2]]; let N = [u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0]]; const l = Math.hypot(...N); if (l < 1e-9) return; const s = N[0]*d[0]+N[1]*d[1]+N[2]*d[2] < 0 ? -1 / l : 1 / l; U.push({t: tur, a, b, c, n: [N[0]*s, N[1]*s, N[2]*s]}); };
  for (let k = 0; k < n[2] - 1; k++) for (let j = 0; j < n[1] - 1; j++) for (let i = 0; i < n[0] - 1; i++) {
    const V = KS.map(([x, y, z]) => F[ix(i + x, j + y, k + z)]); let c = 0; for (const v of V) if (v > ISO) c++; if (!c || c === 8) continue;
    const Q = KS.map(([x, y, z]) => [lo[0] + (i + x) * h, lo[1] + (j + y) * h, lo[2] + (k + z) * h]), ara = (p, q) => { const t = (ISO - V[p]) / (V[q] - V[p]); return Q[p].map((x, m) => x + (Q[q][m] - x) * t); };
    for (const T4 of DT) { const ic = T4.filter(p => V[p] > ISO), di = T4.filter(p => V[p] <= ISO); if (!ic.length || !di.length) continue; const or = S => [0, 1, 2].map(m => S.reduce((s, p) => s + Q[p][m], 0) / S.length), A = or(ic), B = or(di), yon = [B[0]-A[0], B[1]-A[1], B[2]-A[2]];
      if (ic.length === 1) ekle(ara(ic[0], di[0]), ara(ic[0], di[1]), ara(ic[0], di[2]), yon); else if (di.length === 1) ekle(ara(ic[0], di[0]), ara(ic[1], di[0]), ara(ic[2], di[0]), yon);
      else { const a = ara(ic[0], di[0]), b = ara(ic[0], di[1]), c2 = ara(ic[1], di[1]), d = ara(ic[1], di[0]); ekle(a, b, c2, yon); ekle(a, c2, d, yon); } } }
}
const RENK = {ap: [255, 140, 26, 1], an: [38, 150, 255, 1], zp: [150, 170, 30, .3], zn: [20, 160, 125, .3]};
function kasede(cv, kayit = false) {
  const ctx = cv.getContext("2d"), W1 = cv.width, H1 = cv.height, k = kayit ? W1 / 1100 : EKRAN_KAT, S = sahne(), {M, Rb, zk} = S, hed = S.P || S.N;
  ctx.fillStyle = "#070c17"; ctx.fillRect(0, 0, W1, H1);
  if (H3.yaw === null) H3.yaw = (hed ? hed.a : GOR.merkez ?? merkezBul()) - 55;
  const ya = rad(H3.yaw), pa = rad(kis(H3.pitch, 2, 89)), cy = Math.cos(ya), sy = Math.sin(ya), cp = Math.cos(pa), sp = Math.sin(pa), Db = Rb * .95, dar = W1 / k < 760, sagP = kayit ? 0 : dar ? 150 * k : 190 * k, kam = 3.4 * Rb, piv = -Db * .42, ol = Math.min((W1 - sagP) / (2.15 * Rb), H1 / (1.32 * Rb)) * H3.zoom, ox = (W1 - sagP) / 2 + H3.px * k, oy = H1 * .5 + H3.py * k;
  const pr = (X, Y, z) => { const x1 = X * cy - Y * sy, y1 = X * sy + Y * cy, z1 = z - piv, d = y1 * cp - z1 * sp, u = y1 * sp + z1 * cp, f = kam / Math.max(kam * .08, kam + d); return [ox + x1 * ol * f, oy - u * ol * f, d, f]; }, pol = (a, r, z) => pr(Math.sin(rad(a)) * r, Math.cos(rad(a)) * r, z);
  // kase
  if (H3.izgara !== false) { ctx.strokeStyle = "rgba(96,140,190,.2)"; ctx.lineWidth = Math.max(.6, .7 * k); ctx.beginPath(); const kr = t => Rb * Math.pow(Math.cos(t), .55), T = 1.32;
    for (let i = 0; i <= 26; i++) { const t = T * i / 26, r = kr(t), z = -Db * Math.sin(t); for (let a = 0; a <= 360; a += 6) { const q = pol(a, r, z); a ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } }
    for (let a = 0; a < 360; a += 6) for (let i = 0; i <= 14; i++) { const t = T * i / 14, q = pol(a, kr(t), -Db * Math.sin(t)); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); }
  ctx.strokeStyle = "rgba(190,215,240,.5)"; ctx.lineWidth = 1 * k; for (let r = S.adim; r <= M + .001; r += S.adim) { ctx.beginPath(); for (let a = 0; a <= 360; a += 4) { const q = pol(a, r, 0); a ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); }
  ctx.textBaseline = "middle"; const kut = []; const et = (t, x, y, renk = "#9fb3c8", yazi = "#e9f1fa", zor = false) => { ctx.font = `600 ${Math.round(10.5 * k)}px system-ui`; const w = ctx.measureText(t).width + 11 * k, h = 15 * k; if (!zor && kut.some(o => Math.abs(o[0] - x) < (o[2] + w) / 2 && Math.abs(o[1] - y) < h)) return; kut.push([x, y, w]); ctx.fillStyle = "rgba(16,24,40,.86)"; ctx.fillRect(x - w / 2, y - h / 2, w, h); ctx.fillStyle = renk; ctx.fillRect(x - w / 2, y - h / 2, 2.5 * k, h); ctx.textAlign = "center"; ctx.fillStyle = yazi; ctx.fillText(t, x + 1.5 * k, y); };
  // cisimler: uzaktan yakına
  const o = pr(0, 0, 0), kap = {}, sira = [];
  for (const u of S.U) { const A = pr(...u.a), B = pr(...u.b), C = pr(...u.c), nx = u.n[0] * cy - u.n[1] * sy, ny = u.n[0] * sy + u.n[1] * cy, nd = ny * cp - u.n[2] * sp, nu = ny * sp + u.n[2] * cp, sey = u.t[0] === "z"; if (nd > .15) continue; sira.push([A[2] + B[2] + C[2], A, B, C, u.t, .5 + .5 * Math.max(0, nu * .62 - nd * .55 - nx * .5), sey]); }
  sira.sort((a, b) => b[0] - a[0]); ctx.lineWidth = .8 * k; ctx.lineJoin = "round";
  for (const [, A, B, C, t, p, sey] of sira) { const r = RENK[t], q = `rgba(${r[0] * p | 0},${r[1] * p | 0},${r[2] * p | 0},${r[3]})`; ctx.fillStyle = q; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(C[0], C[1]); ctx.closePath(); ctx.fill(); if (!sey) { ctx.strokeStyle = q; ctx.stroke(); } }
  // yön oku (yazıların altında kalsın)
  if (hed) { const a = rad(hed.a), f = .55, q = pr(Math.sin(a) * hed.d * f, Math.cos(a) * hed.d * f, -hed.der * zk * f * .5), g = Math.atan2(q[1] - o[1], q[0] - o[0]); ctx.strokeStyle = ctx.fillStyle = "#5fffcd"; ctx.lineWidth = 2 * k; ctx.beginPath(); ctx.moveTo(o[0], o[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); ctx.beginPath(); ctx.moveTo(q[0] + 9 * k * Math.cos(g), q[1] + 9 * k * Math.sin(g)); ctx.lineTo(q[0] + 6 * k * Math.cos(g + 2.3), q[1] + 6 * k * Math.sin(g + 2.3)); ctx.lineTo(q[0] + 6 * k * Math.cos(g - 2.3), q[1] + 6 * k * Math.sin(g - 2.3)); ctx.fill(); }
  // cihaz → yüzey → hedef çizgileri. 4.28: BÜTÜN hedefler (cihazdan kaç metre ileride, kaç metre derinde); haritadan uzak olan kenarda ▸ ile
  const oku = kayit ? null : TGS; if (oku) oku.h3 = []; const YR = [], ANA = [], secMi = c => !kayit && H3.sec && H3.sec.a === c.a && H3.sec.e === c.e;
  const cizgi = (c, renk, ana) => { const a = rad(c.a), r = Math.min(c.d, Rb), X = Math.sin(a) * r, Y = Math.cos(a) * r, y = pr(X, Y, 0), b = pr(X, Y, -c.der * zk), buyuk = ana || secMi(c);
    ctx.save(); ctx.globalAlpha = buyuk ? 1 : .6; ctx.setLineDash(buyuk ? [6 * k, 4 * k] : [3 * k, 4 * k]); ctx.strokeStyle = renk; ctx.lineWidth = (buyuk ? 1.6 : 1.1) * k; ctx.beginPath(); ctx.moveTo(o[0], o[1]); ctx.lineTo(y[0], y[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.restore();
    ctx.strokeStyle = renk; ctx.lineWidth = 1.4 * k; ctx.beginPath(); ctx.arc(y[0], y[1], (buyuk ? 3 : 2) * k, 0, 7); ctx.stroke();
    if (oku) oku.h3.push({x: b[0], y: b[1], c}); YR.push({c, b, renk, ana}); kut.push([b[0], b[1], 15 * k]);
    if (ana) for (const z of [[mt(c.d), (o[0] + y[0]) / 2, (o[1] + y[1]) / 2 + (c === S.P ? 9 : -9) * k], ["−" + mt(c.der), (y[0] + b[0]) / 2 + (c === S.P ? 26 : -26) * k, (y[1] + b[1]) / 2]]) { kut.push([z[1], z[2], 48 * k]); ANA.push([...z, renk]); } };
  for (const c of S.diger) if (c.d != null) cizgi(c, c.n > 0 ? "#ff8b80" : "#8dbaff", false);
  if (S.N) cizgi(S.N, "#4a90ff", true); if (S.P) cizgi(S.P, "#ff5247", true);
  // cetveller
  const ca = (hed ? hed.a : H3.yaw + 55) + 28; for (let r = S.adim; r <= M + .001; r += S.adim) { const q = pol(ca, r, 0); et(mt(r), q[0], q[1] - 9 * k); }
  if (hed) { const da = guzel(Math.max(S.dm, .1) * 1.6 / 8); for (let z = da; z <= S.dm * 1.6 + .001 && z * zk < Db; z += da) { const q = pol(ca, M * .98, -z * zk); et("−" + (da < .1 ? z.toFixed(2) + " m" : mt(z)), q[0], q[1]); } }
  ctx.font = `700 ${Math.round(12 * k)}px system-ui`; ctx.textAlign = "center"; ctx.fillStyle = "#aebdd0"; for (const [a, t] of [[0, "K"], [90, "D"], [180, "G"], [270, "B"]]) { const q = pol(a, Rb * 1.05, 0); ctx.fillText(t, q[0], q[1]); }
  { const q = pr(0, 0, -Db * .97); et("Maks " + mt(Rb), q[0], q[1], "#ffb52e", "#ffd98a"); }
  // cihaz + yön oku
  const ha = hed ? hed.a : H3.yaw + 55, b0 = Rb * .045, kos = [[-1.2, -.5, -1], [1.2, -.5, -1], [1.2, .5, -1], [-1.2, .5, -1], [-1.2, -.5, 1], [1.2, -.5, 1], [1.2, .5, 1], [-1.2, .5, 1]].map(([x, y, z]) => { const a = rad(ha), X = x * b0, Y = y * b0; return pr(X * Math.cos(a) + Y * Math.sin(a), -X * Math.sin(a) + Y * Math.cos(a), z * b0 + b0); });
  [[[0, 1, 2, 3], "#5a3a10"], [[0, 1, 5, 4], "#ffe34d"], [[1, 2, 6, 5], "#a8701c"], [[2, 3, 7, 6], "#8a5a14"], [[3, 0, 4, 7], "#a8701c"], [[4, 5, 6, 7], "#c98a2a"]].map(([f, r]) => [f.reduce((s, i) => s + kos[i][2], 0), f, r]).sort((a, b) => b[0] - a[0]).forEach(([, f, r]) => { ctx.fillStyle = r; ctx.strokeStyle = "#2a1a06"; ctx.lineWidth = .8 * k; ctx.beginPath(); f.forEach((i, j) => j ? ctx.lineTo(kos[i][0], kos[i][1]) : ctx.moveTo(kos[i][0], kos[i][1])); ctx.closePath(); ctx.fill(); ctx.stroke(); });
  // hedef numaraları ve yazıları: "3 · 10.3 m ↓0.40 m" (3 = listedeki numara); üst üste binmez, uzağa düşerse ince çizgiyle bağlanır
  { const uf = c => c.d >= 100 ? "ufukta" : mu(c.d), md = x => (x < 9.95 ? x.toFixed(2) : x.toFixed(1)) + " m", mu = x => (x < 99.5 ? x.toFixed(1) : x.toFixed(0)) + " m", hh = 15 * k, sag = W1 - sagP - 4 * k;
    for (const {c, b, renk, ana} of YR) { ctx.beginPath(); ctx.arc(b[0], b[1], 7 * k, 0, 7); ctx.fillStyle = "rgba(8,13,24,.92)"; ctx.fill(); ctx.strokeStyle = renk; ctx.lineWidth = (ana ? 2 : 1.4) * k; ctx.stroke(); ctx.font = `800 ${Math.round(9 * k)}px system-ui`; ctx.textAlign = "center"; ctx.fillStyle = "#fff"; ctx.fillText(c.no, b[0], b[1] + .5 * k); }
    for (const [t, x, y, r] of ANA) et(t, x, y, r, "#fff", true);
    for (const {c, b, renk, ana} of YR) { if (ana) continue; const t = `${c.no} · ${c.d > Rb ? "▸ " : ""}${uf(c)} ↓${md(c.der)}`; ctx.font = `600 ${Math.round(10.5 * k)}px system-ui`; const w = ctx.measureText(t).width + 11 * k, bos = (x, y) => x - w / 2 > 4 * k && x + w / 2 < sag && y > 26 * k && y < H1 - 8 * k && !(x - w / 2 < 125 * k && y > H1 - 66 * k) && !kut.some(q => Math.abs(q[0] - x) < (q[2] + w) / 2 + 2 * k && Math.abs(q[1] - y) < hh + 1 * k);
      let yer = null; for (let h = 0; h < 14 && !yer; h++) for (const [sx, sy] of [[1, 0], [-1, 0], [1, 1], [-1, 1], [1, -1], [-1, -1], [0, 1], [0, -1]]) { const x = b[0] + sx * (w / 2 + (11 + (sy ? 0 : h * 14)) * k), y = b[1] + sy * (sx ? h * 16 + 8 : h * 16 + 17) * k; if (bos(x, y)) { yer = [x, y]; break; } }
      if (!yer) yer = [kis(b[0], w / 2 + 4 * k, sag - w / 2), b[1] + 17 * k];
      const kx = kis(b[0], yer[0] - w / 2, yer[0] + w / 2), ky = kis(b[1], yer[1] - hh / 2, yer[1] + hh / 2), L = Math.hypot(kx - b[0], ky - b[1]); if (L > 14 * k) { ctx.strokeStyle = renk; ctx.lineWidth = .8 * k; ctx.beginPath(); ctx.moveTo(b[0] + (kx - b[0]) * 7 * k / L, b[1] + (ky - b[1]) * 7 * k / L); ctx.lineTo(kx, ky); ctx.stroke(); }
      et(t, yer[0], yer[1], renk, "#fff", true); } }
  // seçilen hedef kartı
  const sc = !kayit && H3.sec && TGS.h3.find(x => x.c.a === H3.sec.a && x.c.e === H3.sec.e); if (sc) kart(ctx, sc, S, W1 - sagP, H1, k);
  ctx.textAlign = "left"; ctx.font = `${Math.round(10.5 * k)}px system-ui`; ctx.fillStyle = "#9fb0c8"; ctx.fillText(HUC.size ? "Etiket: no · kaç m ileride ↓ derinlik" + (kayit ? "" : " · 1 parmak: döndür · 2 parmak: kaydır / yakınlaş") : "Tarama yapınca ya da kayıt açınca hedefler burada görünür", 12 * k, 14 * k);
  [["#ff5247", "Yüksek Sinyal"], ["#4a90ff", "Düşük Sinyal"], ["#fff", "Cihaz"]].forEach(([c, t], i) => { const y = H1 - 52 * k + i * 16 * k; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(20 * k, y, 4.5 * k, 0, 7); ctx.fill(); ctx.fillStyle = "#dfe8f3"; ctx.fillText(t, 31 * k, y + .5); }); ctx.textBaseline = "alphabetic"; }
function kart(ctx, s, S, W1, H1, k) { const c = s.c, ust = c.n > 0, r = ust ? "#ff5247" : "#4a90ff", w = 176 * k, h = 82 * k; ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5 * k; ctx.beginPath(); ctx.arc(s.x, s.y, 8 * k, 0, 7); ctx.moveTo(s.x + 3 * k, s.y); ctx.arc(s.x, s.y, 3 * k, 0, 7); ctx.stroke();
  const x = Math.min(W1 - w - 46 * k, Math.max(6 * k, s.x + 18 * k)), y = Math.min(H1 - h - 60 * k, Math.max(24 * k, s.y + 14 * k)); ctx.fillStyle = "rgba(12,18,32,.95)"; ctx.strokeStyle = r; ctx.beginPath(); ctx.roundRect(x, y, w, h, 7 * k); ctx.fill(); ctx.stroke();
  ctx.textAlign = "left"; ctx.fillStyle = r; ctx.beginPath(); ctx.arc(x + 13 * k, y + 14 * k, 4 * k, 0, 7); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `800 ${Math.round(11.5 * k)}px system-ui`; ctx.fillText((ust ? "Yüksek Sinyal" : "Düşük Sinyal") + (c === S.P ? " · +MAKS" : c === S.N ? " · −MAKS" : "") + " · " + c.no, x + 23 * k, y + 14 * k);
  [["Sinyal Şiddeti", (c.v > 0 ? "+" : "") + c.v.toFixed(Math.abs(c.v) < 100 ? 1 : 0)], ["Derinlik", c.der.toFixed(2) + " m"], ["IMU/Gyro Mesafe", c.d.toFixed(2) + " m"]].forEach(([a, b], i) => { const yy = y + (33 + i * 17) * k; ctx.font = `${Math.round(10.5 * k)}px system-ui`; ctx.fillStyle = "#aebbcd"; ctx.textAlign = "left"; ctx.fillText(a, x + 11 * k, yy); ctx.font = `700 ${Math.round(10.5 * k)}px system-ui`; ctx.fillStyle = "#fff"; ctx.textAlign = "right"; ctx.fillText(b, x + w - 10 * k, yy); });
  const gx = x + w + 6 * k, yy = v => y + h - (v - S.mn) / Math.max(1e-9, S.mx - S.mn) * h, z0 = yy(S.zem), z1 = yy(c.v); ctx.fillStyle = r; ctx.fillRect(gx, Math.min(z0, z1), 13 * k, Math.abs(z1 - z0)); ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.2 * k; ctx.strokeRect(gx, y, 13 * k, h); ctx.fillStyle = "#e64bd0"; ctx.fillRect(gx - 2 * k, z0 - 1 * k, 17 * k, 2 * k); }
function panelYaz() { const S = SAH, sat = (c, no) => `<div class="k3H" data-a="${c.a}" data-e="${c.e}"><b style="color:${c.n > 0 ? "#ff6a5e" : "#6aa5ff"}">● ${no} ${c.n > 0 ? "Yüksek" : "Düşük"} Sinyal</b><span>Derinlik<i>${c.der.toFixed(2)} m</i></span><span>IMU/Gyro<i>${c.d == null ? "ufuk üstü" : c.d >= 100 ? "ufukta" : c.d.toFixed(2) + " m"}</i></span></div>`; let h = ""; for (const c of [S.P, S.N, ...S.diger]) if (c) h += sat(c, c.no);
  $i("k3Hed").innerHTML = `<h4>Hedefler${S.top ? ` ${S.diger.length + !!S.P + !!S.N}${H3.tek ? " / " + S.top : ""}` : ""}</h4><p>Sensör tipi<b>${document.body.classList.contains("termalMod") ? "Termal" : "Manyetik"}</b></p><div class="k3L">${h || (HUC.size && !CEKIM ? "<p>Hedef yok</p>" : "<p>Henüz hedef yok</p>")}</div>`;
  $i("k3Tek").textContent = H3.tek ? "Göster: En güçlü" : "Göster: Hepsi"; $i("k3Tek").classList.toggle("on", !!H3.tek);
  $i("k3Hed").querySelectorAll(".k3H").forEach(e => e.onclick = () => { H3.sec = {a: +e.dataset.a, e: +e.dataset.e}; ciz(true); }); }
{ const _h = h3Ciz; h3Ciz = function (cv, kayit = false) { if (kayit) { const y = [H3.yaw, H3.zoom, H3.px, H3.py]; H3.zoom = 1; H3.px = H3.py = 0; try { return kasede(cv, true); } finally { [H3.yaw, H3.zoom, H3.px, H3.py] = y; } } if (!tgMi()) return _h(cv, kayit); kasede(cv); };
  $i("k3Tek").onclick = () => { H3.tek = !H3.tek; H3.sec = null; ciz(true); };
  $i("k3Inc").onclick = () => { H3.tum = !H3.tum; $i("k3Inc").classList.toggle("on", H3.tum); ciz(true); };
  const mk = ust => { const c = sahne()[ust ? "P" : "N"]; if (!c) { uyar("Bu işarette hedef yok"); return; } H3.sec = {a: c.a, e: c.e}; ciz(true); }; $i("k3Mk").onclick = () => mk(true); $i("k3Mm").onclick = () => mk(false);
  $i("k3Izg").onclick = () => { H3.izgara = H3.izgara === false; $i("k3Izg").classList.toggle("on", H3.izgara); ciz(true); }; $i("k3Izg").classList.add("on");
  const by = f => { H3.boyut = kis((H3.boyut || 1) * f, .5, 2.5); ciz(true); }; $i("k3Kc").onclick = () => by(1 / 1.25); $i("k3By").onclick = () => by(1.25);
  const sf = document.querySelector('[data-h3="o"]'); sf.onclick = () => { Object.assign(H3, {yaw: null, pitch: 14, zoom: 1, px: 0, py: 0, sec: null, boyut: 1, dokundu: false}); ciz(true); };
  const cv = $i("h3C"), dk = new Map(); let bas = null, ort = null; cv.style.touchAction = "none"; cv.addEventListener("contextmenu", e => e.preventDefault());
  cv.addEventListener("pointerdown", e => { dk.set(e.pointerId, [e.clientX, e.clientY]); bas = dk.size === 1 ? [e.clientX, e.clientY] : null; ort = null; });
  cv.addEventListener("pointermove", e => { if (!dk.has(e.pointerId)) return; dk.set(e.pointerId, [e.clientX, e.clientY]); if (dk.size === 2) { const [a, b] = [...dk.values()], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (ort) { H3.px += m[0] - ort[0]; H3.py += m[1] - ort[1]; } ort = m; } else if (e.buttons & 2) { H3.px += e.movementX; H3.py += e.movementY; } });
  cv.addEventListener("pointerup", e => { dk.delete(e.pointerId); ort = null; if (!tgMi() || !bas || Math.hypot(e.clientX - bas[0], e.clientY - bas[1]) > 6) return; const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * EKRAN_KAT, y = (e.clientY - r.top) * EKRAN_KAT; let en = null; for (const t of TGS.h3 || []) { const d = Math.hypot(t.x - x, t.y - y); if (d < 26 * EKRAN_KAT && (!en || d < en[0])) en = [d, t.c]; } H3.sec = en ? {a: en[1].a, e: en[1].e} : null; ciz(true); });
  cv.addEventListener("pointercancel", e => { dk.delete(e.pointerId); ort = null; }); cv.addEventListener("wheel", e => { e.preventDefault(); H3.zoom = kis(H3.zoom * Math.exp(-e.deltaY * .0012), .4, 6); ciz(true); }, {passive: false}); }
css.textContent = `#pInt,.k3Kose{inset:auto;top:10px;right:10px;padding:0;background:none;display:none}#pInt.acik,.k3Kose.acik{display:block}
#pInt .kutu,.k3Kose .kutu{width:226px;padding:9px 11px;background:#111826f5;border:1px solid #2c3a52;box-shadow:0 6px 22px #0009;max-height:calc(100vh - 20px)}#pInt h3,.k3Kose h3{font-size:13px;margin:0 0 7px;color:#fff}#pInt .kapat,.k3Kose .kapat{background:none;border:0;padding:3px 7px;top:5px;right:5px}
#k3Ren{width:100%;display:flex;align-items:center;gap:7px;background:#1b2638;border:1px solid #2c3a52;border-radius:8px;padding:6px 8px;color:#fff;margin-bottom:8px}#k3Ren canvas,#k3RenL canvas{width:100%;height:14px;border-radius:3px;display:block;min-width:0;flex:1}#k3RenL{display:none;margin-bottom:8px}#k3RenL.acik{display:block}#k3RenL button{width:100%;background:none;border:1px solid transparent;border-radius:7px;padding:5px;color:#b9c7da;font-size:10.5px;text-align:left}#k3RenL button.on{border-color:#5fffcd;color:#fff}#pInt .iB,.k3Kose .iB{display:flex;justify-content:space-between;font-size:13px;color:#fff}#pInt .iB i,.k3Kose .iB i{font-style:normal;font-weight:800;color:#5fffcd}#pInt small,.k3Kose small{font-size:10.5px;color:#8ea3c2}#pInt .iS,.k3Kose .iS{display:flex;gap:7px;align-items:center;margin:3px 0 8px}#pInt .iS input,.k3Kose .iS input{flex:1;min-width:0;accent-color:#5fffcd}#pInt .iS button,.k3Kose .iS button{width:32px;height:28px;padding:0;background:#1b2638;color:#fff;border:0;border-radius:7px;font-size:16px}#k3Sif,.k3Dz{width:100%;padding:6px;font-size:12px;background:#1b2638;color:#fff;border:1px solid #2c3a52;border-radius:8px}
.k3Tb{display:flex;align-items:center;gap:10px;background:#1b2436;border-radius:9px;padding:9px 11px;margin:6px 0}.k3Tb>i{width:20px;height:20px;border-radius:5px}.k3Tb>div{flex:1}.k3Tb b{font-size:13.5px;color:#fff}.k3Tb u{display:block;position:relative;height:5px;border-radius:3px;background:#2c3850;margin-top:6px;text-decoration:none}.k3Tb s{position:absolute;top:0;bottom:0;border-radius:3px}.k3Tb em{font-style:normal;font-weight:800;color:#5fffcd;font-size:13px;white-space:nowrap}.k3Dz{margin-top:6px}#k3Top{width:100%;display:flex;align-items:center;gap:8px;background:#1b2638;border:1px solid #2c3a52;border-radius:8px;padding:5px 8px;color:#fff;margin-bottom:8px;font-size:12px;text-align:left}#k3Top canvas{border-radius:4px}#k3Top span{flex:1}#k3Top b{display:block;color:#5fffcd}#pToprak .kutu{width:min(760px,100%)}#k3TopL{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}#k3TopL button{background:#1b2436;border:2px solid transparent;border-radius:9px;padding:4px 4px 7px;color:#fff;font-size:12px}#k3TopL canvas{width:100%;display:block;border-radius:6px;margin-bottom:5px}#k3TopL button.on{border-color:#5fffcd;background:#1d6b58}
#tgSonUi .k3Ok{position:absolute;top:48%;width:40px;height:40px;min-width:0;border-radius:50%;padding:0;font-size:22px;z-index:3}#k3Pan{display:none}body.tg #k3Pan{display:flex;flex-direction:column;gap:6px;position:absolute;right:8px;top:8px;width:178px;max-height:calc(100% - 130px);z-index:3}body.tg #ekH3 .ustDug,body.tg #ekH3 #h3Liste{display:none!important}
#k3Hed{background:#0d1423f2;border:1px solid #3a4c69;border-radius:9px;padding:8px 9px;min-height:0;display:flex;flex-direction:column;overflow:hidden}#k3Hed h4{margin:0;font-size:12.5px;color:#fff}#k3Hed p{margin:2px 0 4px;font-size:11px;color:#9fb0c8;display:flex;justify-content:space-between}#k3Hed p b{color:#fff}.k3L{overflow-y:auto;min-height:0}
.k3H{padding:4px 0;border-top:1px solid #1f2b40;cursor:pointer;font-size:11.5px}.k3H span{display:flex;justify-content:space-between;color:#9fb0c8;padding-left:12px;font-size:11px}.k3H i{font-style:normal;color:#fff;font-weight:700}
#k3Pan>button,.k3Iki button{background:#1b2436;color:#fff;border:1px solid #2c3a52;border-radius:8px;padding:7px 4px;font:700 12px system-ui;flex:none}#k3Pan>button.on{background:#1d6b58}.k3Iki{display:flex;gap:6px;flex:none}.k3Iki button{flex:1}#k3Mk{background:#e23a35}#k3Mm{background:#2d73f0}
body.tg #ekH3 .altDug{left:auto;right:8px;bottom:8px;width:126px;display:grid;grid-template-columns:repeat(3,38px);gap:4px;justify-content:end}body.tg #ekH3 .altDug button{padding:0;height:34px;margin:0}
${[["l", 2, 1], ["u", 1, 2], ["d", 3, 2], ["r", 2, 3], ["-", 3, 1], ["+", 3, 3], ["o", 2, 2]].map(([d, r, c]) => `body.tg #ekH3 [data-h3="${d}"]{grid-row:${r};grid-column:${c}}`).join("")}
@media(max-height:520px),(max-width:760px){body.tg #ekH3 .altDug{display:none}body.tg #k3Pan{width:142px;max-height:calc(100% - 12px);top:6px;right:6px;gap:4px}#k3Pan>button,.k3Iki button{padding:5px 2px;font-size:11px}}`;
// ================= SONAR: noktaya dokun → uzaklık + kart; ‹ › ile çevir (orijinal) =================
window.k3SonarEk = function (ctx, k) { const g = TGS.geo; if (!g) return; const {cx, cy, R, menzil} = g;
  ctx.strokeStyle = "#58b8f2"; ctx.lineWidth = 2.4 * k; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy - R); ctx.stroke();
  ctx.fillStyle = "#e6eef8"; ctx.font = `700 ${Math.round(10.5 * k)}px system-ui`; ctx.textAlign = "center"; for (const a of [-1, 1]) ctx.fillText("60° tarama", cx + a * Math.sin(rad(38)) * (R + 4 * k), cy - Math.cos(rad(38)) * (R + 4 * k));
  const c = TGS.sec; if (!c || c.d > menzil || Math.abs(fark(c.a, TGS.bak)) > 90) return; const t = rad(fark(c.a, TGS.bak)), r = c.d / menzil * R, x = cx + Math.sin(t) * r, y = cy - Math.cos(t) * r, d = tgDerin(c.v / gMax(), c.a, c.e), v = c.v - (PV.taban || 0);
  ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.6 * k; ctx.beginPath(); ctx.moveTo(x - 9 * k, y); ctx.lineTo(x + 9 * k, y); ctx.moveTo(x, y - 9 * k); ctx.lineTo(x, y + 9 * k); ctx.stroke();
  const w = 172 * k, h = 66 * k, bx = Math.min(ctx.canvas.width - w - 34 * k, x + 12 * k), by = Math.min(cy - h - 6 * k, y + 2 * k), m = c.d.toFixed(1) + " m"; ctx.font = `800 ${Math.round(14 * k)}px system-ui`; const mw = ctx.measureText(m).width + 14 * k;
  ctx.fillStyle = "rgba(20,16,6,.94)"; ctx.strokeStyle = "#ffbf3c"; ctx.beginPath(); ctx.roundRect(bx, by - 25 * k, mw, 22 * k, 5 * k); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#ffbf3c"; ctx.textAlign = "left"; ctx.fillText(m, bx + 7 * k, by - 13.5 * k);
  ctx.fillStyle = "rgba(10,18,32,.95)"; ctx.strokeStyle = "#5fb8a0"; ctx.beginPath(); ctx.roundRect(bx, by, w, h, 6 * k); ctx.fill(); ctx.stroke();
  [["DERİNLİK", d == null ? "—" : d.toFixed(2) + " m", "#5fffcd"], ["IMU/GYRO MESAFE", c.d.toFixed(2) + " m", "#fff"], ["SİNYAL", (v > 0 ? "+" : "") + (Math.abs(v) < 100 ? v.toFixed(1) : Math.round(v)), v >= 0 ? "#ff6257" : "#6aa5ff"]].forEach(([a, b, q], i) => { const yy = by + (15 + i * 18) * k; ctx.textAlign = "left"; ctx.font = `${Math.round(9.5 * k)}px system-ui`; ctx.fillStyle = "#9fb0c8"; ctx.fillText(a, bx + 9 * k, yy); ctx.textAlign = "right"; ctx.font = `800 ${Math.round(11.5 * k)}px system-ui`; ctx.fillStyle = q; ctx.fillText(b, bx + w - 9 * k, yy); });
  const gx = bx + w + 6 * k, up = PV.vmax - PV.taban, dn = PV.taban - PV.vmin, Y = q => by + (up - kis(q, -dn, up)) / Math.max(1e-9, up + dn) * h; ctx.fillStyle = "#0a1220"; ctx.fillRect(gx, by, 10 * k, h); ctx.fillStyle = v >= 0 ? "#ff5a3c" : "#3d86ff"; ctx.fillRect(gx, Math.min(Y(0), Y(v)), 10 * k, Math.abs(Y(v) - Y(0))); ctx.strokeStyle = "#dfe8f3"; ctx.lineWidth = k; ctx.strokeRect(gx, by, 10 * k, h); ctx.textAlign = "center"; };
{ const ui = $i("tgSonUi"); ui.insertAdjacentHTML("beforeend", '<button class="k3Ok" id="k3Sl" style="left:10px">‹</button><button class="k3Ok" id="k3Sr" style="right:10px">›</button>');
  const cev = a => { TGS.takip = false; $i("tsBak").classList.remove("yesil"); TGS.bak = derece((TGS.bak ?? 0) + a); ciz(true); }; $i("k3Sl").onclick = () => cev(-15); $i("k3Sr").onclick = () => cev(15);
  const maks = u => { pvVeri(); let en = null; for (const p of tgNoktalar()) if (p.d <= 60 && (!en || (u ? p.v > en.v : p.v < en.v))) en = p; if (en) { TGS.sec = en; TGS.bak = en.a; } ciz(true); }; $i("tsMk").onclick = () => maks(true); $i("tsMm").onclick = () => maks(false);
  const _b = $i("tsBas").onclick; $i("tsBas").onclick = () => { TGS.sec = null; _b(); };
  const c = $i("sonarC"); let b = null; c.addEventListener("pointerdown", e => { b = [e.clientX, e.clientY]; }); c.addEventListener("pointerup", e => { if (!tgMi() || HARITA || !b || Math.hypot(e.clientX - b[0], e.clientY - b[1]) > 6 || !TGS.geo) return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) * EKRAN_KAT, y = (e.clientY - r.top) * EKRAN_KAT, g = TGS.geo; let en = null; for (const p of g.P) { const f = fark(p.a, TGS.bak); if (p.d > g.menzil || Math.abs(f) > 90) continue; const q = p.d / g.menzil * g.R, d = Math.hypot(g.cx + Math.sin(rad(f)) * q - x, g.cy - Math.cos(rad(f)) * q - y); if (!en || d < en[0]) en = [d, p]; } TGS.sec = en && en[0] < 30 * EKRAN_KAT ? en[1] : null; ciz(true); });
  for (const f of ["yeni", "xyzAc", "csvAc", "tpgzAc"]) { const _f = window[f]; window[f] = function (...a) { TGS.sec = null; TGS.bak = null; H3.sec = null; return _f(...a); }; } }

// ================= DEĞER TABLOSU: üstteki düğmeden boş açılıyordu; satırlar orijinaldeki gibi çubuklu =================
window.k3Man = () => `<div class="tbBas">V-1 Serileri — Manyetik Sensör</div>` + [["Altın", "#e79a35", 31000, 37000], ["Gümüş", "#eef1f8", 29000, 31000], ["Bakır / Bronz", "#9c5a2c", 28000, 29000], ["Demirli Cisimler", "#5a6373", 0, 28000]].map(([a, c, x, y]) => `<div class="k3Tb"><i style="background:${c}"></i><div><b>${a}</b><u><s style="left:${x / 400}%;width:${(y - x) / 400}%;background:${c}"></s></u></div><em>${x ? (x / 1000).toFixed(3) : 0} – ${(y / 1000).toFixed(3)}</em></div>`).join("");
{ const _a = pAc; pAc = function (id) { if (id === "pTablo") tabloYaz(); return _a(id); }; }

// ================= TOPRAK AYARLARI: resimli seçim (kendi çizdiğimiz dokular), kaydedince sorulur =================
const DOKU = {"Hava": ["#a9a097", 1, .10], "Mil": ["#8a5a35", 3, .30], "Kazılıp Kapatılmış Toprak": ["#5d4426", 0, .55], "Tatlı Su": ["#4f8f92", 2, .22], "Tuzlu Su": ["#17466b", 2, .30], "Beton": ["#9b9c9b", 1, .22], "Donmuş Toprak": ["#8a7a6c", 4, .60], "Kum": ["#cfa468", 2, .12], "Kumtaşı": ["#b87e42", 3, .22], "Kalker": ["#c0a67d", 3, .34], "Şist": ["#4a4e50", 3, .50], "Silis": ["#bfae9c", 0, .34], "Kil": ["#94502b", 1, .24], "Kumlu Toprak": ["#a87d50", 0, .30], "Killi Toprak": ["#6e3f22", 0, .36], "Kar": ["#e4ebf0", 2, .10], "Kömür": ["#25262a", 0, .55], "Granit": ["#8d8783", 4, .50], "Tuz": ["#dcd6d0", 0, .16]};
function dokuCiz(c, ad) { const [rk, tip, g] = DOKU[ad] || ["#888", 0, .3], x = c.getContext("2d"), w = c.width, h = c.height, im = x.createImageData(w, h), R = [1, 3, 5].map(i => parseInt(rk.substr(i, 2), 16)), sx = [.16, .05, .045, .035, .11][tip], sy = [.16, .05, .16, .22, .13][tip]; for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) { let n = pvNoise(i * sx + 7, y * sy + 3) * .5 + pvNoise(i * sx * 2.3, y * sy * 2.3 + 40) * .3 + pvNoise(i * .9, y * .9) * .2; if (tip === 4) n = n > .52 ? n + .22 : n - .12; const k = 1 + (n - .5) * 2 * g, o = (y * w + i) * 4; for (let j = 0; j < 3; j++) im.data[o + j] = R[j] * k; im.data[o + 3] = 255; } x.putImageData(im, 0, 0); }
const pT = document.createElement("div"); pT.className = "pen"; pT.id = "pToprak"; pT.innerHTML = `<div class="kutu"><button class="kapat">✕</button><h3>🌐 Toprak Ayarları</h3><p class="not" style="text-align:center;margin:0 0 8px">Derinlik hesabı için zemin seç</p><div id="k3TopL"></div></div>`; document.body.appendChild(pT);
pT.querySelector(".kapat").onclick = () => pKapat("pToprak"); pT.addEventListener("click", e => { if (e.target === pT) pKapat("pToprak"); });
function toprakYaz() { const z = tgZemin(), b = $i("k3Top"); b.querySelector("b").textContent = z === "Hava" ? "Nötr (Hava)" : z; dokuCiz(b.firstChild, z); [...$i("k3TopL").children].forEach(e => e.classList.toggle("on", e.dataset.z === z)); }
function toprakAc() { const L = $i("k3TopL"); if (!L.children.length) for (const ad in TG_ZEMIN) { const b = document.createElement("button"), c = document.createElement("canvas"); c.width = 230; c.height = 66; dokuCiz(c, ad); b.dataset.z = ad; b.append(c, ad === "Hava" ? "Nötr (Hava)" : ad); b.onclick = () => { AY.zemin = ad; yaz("proton_ayar", AY); SAH = null; toprakYaz(); pKapat("pToprak"); try { ayarYaz(); } catch (e) {} ciz(true); if (HUC.size) sonucYaz(); }; L.appendChild(b); } toprakYaz(); pAc("pToprak"); }
$i("k3Top").onclick = toprakAc; toprakYaz();
{ const z = $i("aZem"); if (z) { const b = document.createElement("button"); b.className = "mb"; b.textContent = "🌐 Toprak: resimli seç"; b.style.justifyContent = "center"; b.onclick = () => { pKapat("pAyar"); toprakAc(); }; z.parentNode.insertBefore(b, z); }
  const _k = $i("kTamam").onclick; $i("kTamam").onclick = async e => { const b = $i("kTamam"), y = b.textContent, t0 = Date.now(), z = setInterval(() => { b.textContent = `⏳ Kaydediliyor… ${Math.round((Date.now() - t0) / 1000)} sn`; }, 300); b.disabled = true; b.textContent = "⏳ Kaydediliyor…"; try { await _k(e); } finally { clearInterval(z); b.disabled = false; b.textContent = y; } if (!$i("pKaydet").classList.contains("acik")) toprakAc(); };
  const _v = animasyonVideo; animasyonVideo = async function (...a) { return VERI.length && VERI[0].xyz ? null : _v(...a); }; }   // .dat kaydında çekim sırası yok: uydurma animasyon yapılmaz

// ================= YÖN KALİBRASYONU: X / Y / Z sürgüleri (orijinal) + 4 yönlü pusula ayarımız =================
const EK = AY.yonEk || (AY.yonEk = {x: 0, y: 0, z: 0});
{ const _a = acilar; acilar = function (p) { const a = _a(p); if (EK.x || EK.y || EK.z) { a.yon = derece(a.yon + EK.x); a.egim = kis(a.egim + EK.y, -90, 90); a.yana = (a.yana || 0) + EK.z; } return a; };
  const pY = document.createElement("div"); pY.className = "pen k3Kose"; pY.id = "pYonK"; pY.innerHTML = `<div class="kutu"><button class="kapat">✕</button><h3>⊕ Yön Kalibrasyonu</h3>${[["x", "X · Yaw"], ["y", "Y · Pitch"], ["z", "Z · Roll"]].map(([k, t]) => `<div class="iB"><b>${t}</b><i id="yk${k}"></i></div><div class="iS"><button data-k="${k}" data-d="-1">−</button><input type="range" min="-45" max="45" step="1" data-r="${k}"><button data-k="${k}" data-d="1">+</button></div>`).join("")}<button class="k3Dz" id="ykS">Sıfırla</button><button class="k3Dz" id="yk4">🧭 4 yönlü pusula ayarı</button></div>`; document.body.appendChild(pY);
  const yz = () => { for (const k of "xyz") { $i("yk" + k).textContent = (EK[k] >= 0 ? "+" : "") + EK[k] + "°"; pY.querySelector(`[data-r="${k}"]`).value = EK[k]; } yaz("proton_ayar", AY); };
  pY.querySelector(".kapat").onclick = () => pKapat("pYonK"); pY.querySelectorAll("[data-r]").forEach(e => e.oninput = () => { EK[e.dataset.r] = +e.value; yz(); }); pY.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { EK[b.dataset.k] = kis(EK[b.dataset.k] + +b.dataset.d, -45, 45); yz(); });
  $i("ykS").onclick = () => { EK.x = EK.y = EK.z = 0; yz(); }; const t = $i("tgYon"), _t = t.onclick; $i("yk4").onclick = e => { pKapat("pYonK"); _t ? _t.call(t, e) : 0; }; t.onclick = () => { yz(); pY.classList.toggle("acik"); }; yz(); }

{ const c = $i("kureC"); let z = 0; const bas = () => { PV.surukle = true; PV.hizli = true; clearTimeout(z); }, bit = () => { clearTimeout(z); z = setTimeout(() => { PV.surukle = false; PV.hizli = false; ciz(true); }, 180); }; c.addEventListener("pointermove", e => { if (e.buttons || e.pressure) bas(); }); for (const t of ["pointerup", "pointercancel"]) c.addEventListener(t, bit); }
surYaz();
})();
