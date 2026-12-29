/* MAGPRO AR 2 (s305: soldan / sağdan başlama, isim yazıp kaydetme) — kamerada yere yapışan tarama şeritleri + zemine serilen ısı haritası. Kendi kodumuz.
   MAGPRO uygulaması bu sayfayı telefonun içinden (http://localhost:8770) Chrome'da açar; manyetik ölçüm /akis'ten gelir, yer WebXR'den (ARCore).
   Alan ekseni: x = sağa, y = ileri (metre); başlangıç H1'in başı. Telefonun yeri şeride düşmüyorsa ölçüm yazılmaz. */
"use strict";
(() => {
  const $ = i => document.getElementById(i), Q = new URLSearchParams(location.search), K = Q.get("k") || "", {kis, med, pal} = MHES;
  const YER = "localhost" === location.hostname, EN = 0.2, ADIM = 0.1;
  const A = {n: kis(+Q.get("n") || 3, 1, 40), L: kis(+Q.get("L") || 5, 1, 50), a: kis(+Q.get("a") || 1, 0.25, 5), yol: Q.get("yol") === "z" ? "z" : "p", bas: "sol"};
  try { if (localStorage.getItem("ar_bas") === "sag") A.bas = "sag"; } catch (e) {}
  const kol = h => A.bas === "sag" ? A.n - 1 - h : h, hatX = h => kol(h) * A.a;   // 1. hat solda ya da sağda; x her zaman soldan sağa
  const M = {b: NaN, xyz: null, t: 0, ema: NaN, taban: NaN, tareL: null}, D = {asama: "yok", hit: null, bas: null, ileri: null, hat: 0, ilerle: 0, orn: [], bitti: [], yukL: [], yon: [0, 0, 0], g: null, sa: 0.6, ha: 1, deg: false, der: false, konum: null, takip: true};
  const f2 = (v, n = 2) => v.toFixed(n), isr = v => (v >= 0 ? "+" : "") + v.toFixed(2);
  const SES = m => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(m); u.lang = "tr-TR"; speechSynthesis.speak(u); } catch (e) {} };

  // ---------- manyetik ölçüm ----------
  function olcum(x, y, z) { const b = Math.hypot(x, y, z); if (!Number.isFinite(b)) return; M.xyz = [x, y, z]; M.b = b; M.t = performance.now(); M.ema = Number.isFinite(M.ema) ? M.ema + (b - M.ema) * 0.4 : b; if (M.tareL) { M.tareL.push(b); if (M.tareL.length >= 30) { M.taban = M.tareL.reduce((p, q) => p + q, 0) / M.tareL.length; M.tareL = null; } } if (D.asama === "tara") kaydet(); }
  const canli = () => performance.now() - M.t < 1500;
  function bagla() { if (!YER) { $("sens").innerHTML = "Bu ekran <b>MAGPRO uygulamasının</b> içinden açılır: uygulamada 🏠 MENÜ → AR PHOTO-GRID."; return; }
    const es = new EventSource("/akis?k=" + encodeURIComponent(K)); es.onmessage = e => { try { const d = JSON.parse(e.data); olcum(d.x, d.y, d.z); } catch (q) {} }; es.onerror = () => { $("sens").textContent = "⚠ Uygulama ile bağlantı koptu — MAGPRO'ya dönüp AR'ı yeniden açın."; }; }
  setInterval(() => { if (D.asama === "yok") { $("olc").textContent = canli() ? f2(M.ema) + " µT" : "— µT"; if (canli() && !D.kay) $("sens").textContent = "✓ Manyetik sensör çalışıyor"; $("basla").disabled = !canli(); } }, 200);
  $("don").href = "intent://ar#Intent;scheme=magpro;package=uz.xoliyor.magpro2;end";

  // ---------- geometri ----------
  const sag = f => [-f[1], f[0]];   // yatay düzlem (x, z); yukarıdan bakınca ilerinin sağı
  const dunya = (X, Y) => { const f = D.ileri, s = sag(f); return [D.bas[0] + s[0] * X + f[0] * Y, D.bas[2] + s[1] * X + f[1] * Y]; };
  const alan = (x, z) => { const f = D.ileri, s = sag(f), dx = x - D.bas[0], dz = z - D.bas[2]; return [dx * s[0] + dz * s[1], dx * f[0] + dz * f[1]]; };
  const cevir = (q, v) => { const {x, y, z, w} = q, [a, b, c] = v, tx = 2 * (y * c - z * b), ty = 2 * (z * a - x * c), tz = 2 * (x * b - y * a); return [a + w * tx + y * tz - z * ty, b + w * ty + z * tx - x * tz, c + w * tz + x * ty - y * tx]; };
  const ters = () => A.yol === "z" && D.hat % 2 === 1;       // zigzagda çift hatlar geri yürünür
  const hatBasi = () => [hatX(D.hat), ters() ? A.L : 0];

  // ---------- tarama ----------
  let poz = null;   // {x, y, z, q, X, Y, yuk}
  function kaydet() { if (!poz || !D.takip || D.git) return; const t = ters() ? A.L - poz.Y : poz.Y, yan = Math.abs(poz.X - hatX(D.hat));
    if (yan > Math.max(0.35, A.a * 0.5)) { D.uz = true; return; } D.uz = false; if (t < -0.15 || t > A.L + 0.15) return;
    if (D.ilerle === 0 && t > 0.7) { D.uz = true; return; }   // hattın ortasından başlanmaz
    D.orn.push([D.hat, kis(poz.Y, 0, A.L), M.b, poz.yuk]); D.yukL.push(poz.yuk); D.ilerle = Math.max(D.ilerle, kis(t, 0, A.L));
    if (M.xyz) { const w = cevir(poz.q, M.xyz), n = Math.hypot(w[0], w[2]); if (n > 5) { D.yon[0] += w[0] / n; D.yon[1] += w[2] / n; D.yon[2]++; } }
    if (D.ilerle >= A.L - 0.08) hatBitti(); }
  function hatBitti() { D.bitti[D.hat] = true; if (navigator.vibrate) navigator.vibrate(120); if (D.hat + 1 >= A.n) { bitir(); return; } D.hat++; D.ilerle = 0; D.git = true; SES(`${D.hat}. hat bitti. Kırmızı hedefe git.`); }
  function hedefBak() { if (!D.git || !poz) return; const h = hatBasi(), u = Math.hypot(poz.X - h[0], poz.Y - h[1]); D.uzak = u; if (u < 0.35) { D.git = false; D.ilerle = 0; if (navigator.vibrate) navigator.vibrate(60); SES(`${D.hat + 1}. hat, yürü.`); } }
  // hedef ekranda değilse hangi yanda: ↑ → ↓ ←
  function okYon() { if (!poz || !poz.on) return ""; let f = [poz.on[0], poz.on[2]]; if (Math.hypot(...f) < 0.35) f = [poz.ust[0], poz.ust[2]]; const h = dunya(...hatBasi()), dx = h[0] - poz.x, dz = h[1] - poz.z, s = sag(f), a = Math.atan2(dx * s[0] + dz * s[1], dx * f[0] + dz * f[1]) * 180 / Math.PI; return Math.abs(a) < 45 ? "↑" : Math.abs(a) > 135 ? "↓" : a > 0 ? "→" : "←"; }
  // ölçülen noktalardan ızgara: hücre = o hücrede alınan ölçümlerin ortalaması; ölçülmeyen hücre boş
  function gridYap() { const taban = Number.isFinite(M.taban) ? M.taban : med(D.orn.map(o => o[2])), ad = A.L <= 6 ? 0.25 : A.L <= 20 ? 0.5 : 1, ny = Math.max(2, Math.round(A.L / ad) + 1), dy = A.L / (ny - 1), nx = A.n, S = new Array(nx * ny).fill(0), C = S.slice();
    for (const [h, y, b] of D.orn) { const i = Math.round(y / dy) * nx + kol(h); S[i] += b; C[i]++; } const v = S.map((s, i) => C[i] ? s / C[i] - taban : NaN);
    // hızlı geçilen tek hücrelik boşluk, aynı hattaki iki komşusunun ortası
    for (let x = 0; x < nx; x++) for (let y = 1; y < ny - 1; y++) { const i = y * nx + x; if (!C[i] && C[i - nx] && C[i + nx]) v[i] = (v[i - nx] + v[i + nx]) / 2; }
    return {nx, ny, dx: nx > 1 ? A.a : A.a, dy, v, taban, yuk: D.yukL.length ? Math.round(med(D.yukL) * 100) : 25}; }
  function bitir() { if (!D.orn.length) { $("msj").textContent = "Henüz ölçüm yok — şerit boyunca yürüyün"; return; } D.git = false; D.asama = "son"; D.g = gridYap(); D.hed = MHES.hedef(D.g); D.dokuD = true; $("p2").hidden = true; $("p3").hidden = false; $("renk").style.display = "block"; $("nisan").style.display = "block"; $("arti").style.display = "none"; panel(); gonder(); SES("Tarama bitti, sonuç zeminde."); }
  function kayit() { const g = D.g, y = D.yon, R = y[2] ? Math.hypot(y[0], y[1]) / y[2] : 0, aci = v => Math.atan2(v[0], -v[1]) * 180 / Math.PI, z = new Date(), p = n => String(n).padStart(2, "0");
    return {ad: `AR_Grid_${z.getFullYear()}${p(z.getMonth() + 1)}${p(z.getDate())}_${p(z.getHours())}${p(z.getMinutes())}`, tarih: z.toISOString(), nx: g.nx, ny: g.ny, dx: g.dx, dy: g.dy, r: g.v.map(q => Number.isFinite(q) ? +q.toFixed(4) : null), taban: +g.taban.toFixed(3), yuk: g.yuk, yol: A.yol, bas: A.bas, ornek: D.orn.length,
      manYon: R > 0.9 ? +(((aci(D.ileri) - aci(y)) % 360 + 360) % 360).toFixed(1) : null, lat: D.konum ? D.konum.lat : null, lon: D.konum ? D.konum.lon : null, acc: D.konum ? D.konum.acc : null}; }
  const postala = async o => { try { return (await fetch("/kayit?k=" + encodeURIComponent(K), {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(o)})).ok; } catch (e) { return false; } };
  // bitince önce otomatik adla kaydedilir (kaybolmasın); isim yazılınca aynı çekim (aynı tarih) yeni adıyla bir daha gider, arşivde tek kalır
  async function gonder() { D.kay = kayit(); $("msj").textContent = await postala(D.kay) ? "✓ Kaydedildi • İsim yazmak için 💾" : "⚠ Uygulamaya kaydedilemedi, PAYLAŞ ile dosya olarak alın"; }
  function isimSor() { $("kAd").value = ""; $("kNot").value = ""; $("kAd").placeholder = D.kay.ad; $("kBilgi").textContent = `${D.kay.nx} hat · ${f2(A.L, 1)} m · ${D.kay.ornek} ölçüm · ${A.yol === "z" ? "zigzag" : "paralel"} · ${A.bas === "sag" ? "sağdan" : "soldan"}`; $("kDur").textContent = ""; $("isim").hidden = false; $("giris").hidden = true; }
  const isimKapa = () => { $("isim").hidden = true; $("giris").hidden = false; };
  $("kKay").onclick = async () => { const ad = $("kAd").value.trim().slice(0, 60), nt = $("kNot").value.trim().slice(0, 300), y = Object.assign({}, D.kay, {ad: ad || D.kay.ad, adli: true}); if (nt) y.notu = nt; $("kKay").disabled = true; const ok = await postala(y); $("kKay").disabled = false; if (!ok) { $("kDur").textContent = "⚠ Kaydedilemedi. MAGPRO'nun arkada açık olduğuna bakıp yeniden basın."; return; } D.kay = y; isimKapa(); $("sens").innerHTML = "✓ <b></b> kaydedildi. Yeri: MAGPRO → 📁 ARŞİV. Görmek için aşağıdaki düğmeye basın."; $("sens").querySelector("b").textContent = y.ad; };
  $("kSil").onclick = async () => { if (!D.silS) { D.silS = true; $("kSil").textContent = "SİL? TEKRAR BAS"; setTimeout(() => { D.silS = false; $("kSil").textContent = "🗑 SİL"; }, 3000); return; } if (!await postala({sil: D.kay.tarih})) { $("kDur").textContent = "⚠ Silinemedi."; return; } D.kay = null; isimKapa(); $("sens").textContent = "Çekim silindi."; };
  const sekil = () => document.querySelectorAll("#sekil button").forEach(b => b.classList.toggle("ac", b.dataset.b === A.bas && b.dataset.y === A.yol)), basKoy = b => { A.bas = b; try { localStorage.setItem("ar_bas", b); } catch (e) {} };
  document.querySelectorAll("#sekil button").forEach(b => b.onclick = () => { basKoy(b.dataset.b); A.yol = b.dataset.y; sekil(); }); sekil();
  const csv = () => { const g = D.g, s = [`# MAGPRO GIBI CSV · ${D.kay.ad} · STEP_SIZE_CM: ${Math.round(g.dx * 100)}x${Math.round(g.dy * 100)} · SENSOR_HEIGHT_CM: ${g.yuk} · YURUYUS: ${A.yol === "z" ? "zigzag" : "paralel"} · BASLANGIC: ${A.bas === "sag" ? "sag-alt" : "sol-alt"}`, "X_m,Y_m,Deger_uT,Ham_delta_uT"]; g.v.forEach((q, i) => { if (Number.isFinite(q)) s.push(`${(i % g.nx * g.dx).toFixed(3)},${(((i / g.nx) | 0) * g.dy).toFixed(3)},${q.toFixed(3)},${q.toFixed(4)}`); }); return s.join("\n"); };
  // ilerleme bilgisayar yayınına da gider
  setInterval(() => { if (!YER || D.asama !== "tara" && D.asama !== "son") return; if (D.asama === "son" && D.sonG) return; D.sonG = D.asama === "son"; const g = D.g || (D.orn.length ? gridYap() : null); if (!g) return; fetch("/durum?k=" + encodeURIComponent(K), {method: "POST", body: JSON.stringify({ekran: "AR PHOTO-GRID", taban: Number.isFinite(M.taban) ? M.taban : null, k: 1, hat: D.hat + 1, hedef: A.n, ornek: D.orn.length, grid: {nx: g.nx, ny: g.ny, dx: g.dx, dy: g.dy, v: g.v.map(q => Number.isFinite(q) ? +q.toFixed(3) : null)}})}).catch(() => {}); }, 1000);

  // ---------- WebGL ----------
  let gl, pr, doku, tuvalD;
  const VS = "attribute vec3 p;attribute vec4 c;attribute vec2 u;uniform mat4 m;varying vec4 r;varying vec2 w;void main(){gl_Position=m*vec4(p,1.);r=c;w=u;}", FS = "precision mediump float;varying vec4 r;varying vec2 w;uniform sampler2D t;uniform float d;void main(){vec4 q=mix(vec4(1.),texture2D(t,w),d)*r;gl_FragColor=vec4(q.rgb*q.a,q.a);}";
  function glKur() { const c = document.createElement("canvas"); c.id = "glT"; gl = c.getContext("webgl", {xrCompatible: true, alpha: true, antialias: true}); const y = (t, s) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); return h; };
    pr = gl.createProgram(); gl.attachShader(pr, y(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, y(gl.FRAGMENT_SHADER, FS)); ["p", "c", "u"].forEach((n, i) => gl.bindAttribLocation(pr, i, n)); gl.linkProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); for (const [i, n, o] of [[0, 3, 0], [1, 4, 12], [2, 2, 28]]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 36, o); }
    doku = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, doku); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([255, 255, 255, 255])); return c; }
  const carp = (a, b) => { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = s; } return o; };
  function ucgen(V, L, r) { for (const [X, Y, u, v] of L) { const [x, z] = dunya(X, Y); V.push(x, D.bas[1] + 0.004, z, ...r, u || 0, v || 0); } }
  const dort = (V, x0, y0, x1, y1, r) => ucgen(V, [[x0, y0], [x1, y0], [x1, y1], [x0, y0], [x1, y1], [x0, y1]], r);
  function serit(V, h, y0, y1, r, okVar) { const x = hatX(h), t = A.yol === "z" && h % 2 === 1, w = Math.min(EN, A.a * 0.4) / 2, uc = Math.min(0.45, A.L * 0.15), cz = (a, b) => t ? dort(V, x - w, A.L - b, x + w, A.L - a, r) : dort(V, x - w, a, x + w, b, r), g = A.L - uc;
    if (y0 < Math.min(y1, g)) cz(y0, Math.min(y1, g)); if (okVar && y1 > g) { const Y = q => t ? A.L - q : q, b = Math.max(y0, g), W = q => w * 2.4 * (1 - (q - g) / uc); ucgen(V, [[x - W(b), Y(b)], [x + W(b), Y(b)], [x + W(y1), Y(y1)], [x - W(b), Y(b)], [x + W(y1), Y(y1)], [x - W(y1), Y(y1)]], r); } }
  const YES = [0.13, 0.88, 0.45, 0.82], TUR = [0.18, 0.83, 0.68, 0.62], BEY = [0.93, 0.89, 0.86, 0.55], KIR = [0.93, 0.1, 0.14, 0.85];
  function sahne() { const V = []; if (!D.ileri || D.asama === "son") return V;
    if (D.asama === "kilit") { for (let h = 0; h < A.n; h++) serit(V, h, 0, A.L, TUR, true); const b = [hatX(0), 0]; dort(V, b[0] - 0.17, b[1] - 0.17, b[0] + 0.17, b[1] + 0.17, KIR); return V; }
    for (let h = 0; h < A.n; h++) { if (h === D.hat) { if (D.git) { serit(V, h, 0, A.L, TUR, true); const b = hatBasi(); dort(V, b[0] - 0.17, b[1] - 0.17, b[0] + 0.17, b[1] + 0.17, KIR); } else { serit(V, h, 0, D.ilerle, YES, true); serit(V, h, D.ilerle, A.L, BEY, true); } } else serit(V, h, 0, A.L, D.bitti[h] ? YES : TUR, true); } return V; }
  // zemine serilen ısı haritası (resim: alt kenar = başlangıç)
  function dokuCiz() { const g = D.g, bx = Math.max(g.dx * (g.nx - 1), g.dx), by = g.dy * (g.ny - 1), kx = g.dx / 2, ky = g.dy / 2, W0 = bx + (g.nx > 1 ? 2 * kx : 0), H0 = by + 2 * ky, o = kis(Math.max(W0, H0), 0.1, 100), pp = 1024 / o, W = Math.max(8, Math.round(W0 * pp)), H = Math.max(8, Math.round(H0 * pp)), F = g.v.filter(Number.isFinite), m0 = med(F), mx = Math.max(1, ...F.map(q => Math.abs(q - m0))), sp = mx / D.ha;
    const w = Math.max(2, W >> 2), h = Math.max(2, H >> 2), c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"), I = x.createImageData(w, h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = (i + 0.5) / w * W0 - (g.nx > 1 ? kx : 0), Y = (1 - (j + 0.5) / h) * H0 - ky, q = MHES.ara(g, X, Y); if (!Number.isFinite(q)) continue; const r = pal(0.5 + 0.5 * kis((q - m0) / sp, -1, 1)); I.data.set([r[0], r[1], r[2], 255], 4 * (j * w + i)); } x.putImageData(I, 0, 0);
    tuvalD = document.createElement("canvas"); tuvalD.width = W; tuvalD.height = H; const t = tuvalD.getContext("2d"); t.globalAlpha = D.sa; t.imageSmoothingEnabled = true; t.drawImage(c, 0, 0, W, H); t.globalAlpha = 1; const PX = X => (X + (g.nx > 1 ? kx : 0)) / W0 * W, PY = Y => (1 - (Y + ky) / H0) * H; t.textAlign = "center"; t.textBaseline = "middle"; t.lineJoin = "round";
    const yaz = (s, a, b, b0, r) => { t.font = `800 ${b0}px system-ui`; t.lineWidth = b0 * 0.22; t.strokeStyle = "rgba(0,0,0,.85)"; t.strokeText(s, a, b); t.fillStyle = r; t.fillText(s, a, b); };
    if (D.deg) { const b0 = kis(Math.min(W / g.nx * 0.3, H / g.ny * 0.6), 12, 46); g.v.forEach((q, i) => { if (Number.isFinite(q)) yaz(q.toFixed(1), PX(i % g.nx * g.dx), PY(((i / g.nx) | 0) * g.dy), b0, "#fff"); }); }
    if (D.der) for (const q of D.hed) { const a = PX(q.X), b = PY(q.Y), R = kis(0.2 * pp, 14, 90); t.strokeStyle = "#ffe600"; t.lineWidth = R * 0.12; t.beginPath(); t.arc(a, b, R, 0, 7); t.stroke(); const b0 = kis(0.13 * pp, 16, 48), s = Number.isFinite(q.derin) ? q.derin * 1.3 < 0.1 ? "yüzeye yakın" : `~${f2(q.derin * 0.8, 1)}–${f2(q.derin * 1.3, 1)} m` : "derinlik yok", y = b - R - b0 < b0 ? b + R + b0 : b - R - b0 * 0.8; yaz(s, kis(a, W * 0.2, W * 0.8), y, b0, "#ffe600"); }
    D.boy = [g.nx > 1 ? -kx : -W0 / 2, -ky, g.nx > 1 ? bx + kx : W0 / 2, by + ky]; D.ren = [m0 + sp, m0, m0 - sp]; ["rU", "rO", "rA"].forEach((i, n) => $(i).textContent = isr(D.ren[n]) + " µT"); $("renk").style.background = "linear-gradient(" + [1, 0.8, 0.6, 0.5, 0.4, 0.2, 0].map(q => `rgb(${pal(q)})`).join(",") + ")";
    gl.bindTexture(gl.TEXTURE_2D, doku); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, tuvalD); for (const p of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, p, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); }

  // ---------- AR oturumu ----------
  let otr = null, uz = null, bak = null, hitK = null, capa = null;
  async function ac() { D.kay = null; if (!navigator.xr || !await navigator.xr.isSessionSupported("immersive-ar").catch(() => false)) { $("sens").textContent = "⚠ Bu telefonda AR açılmıyor. Play Store'dan “Google Play Services for AR” kurulu olmalı."; return; }
    try { otr = await navigator.xr.requestSession("immersive-ar", {requiredFeatures: ["hit-test", "dom-overlay"], optionalFeatures: ["anchors", "local-floor"], domOverlay: {root: $("kat")}}); } catch (e) { $("sens").textContent = "⚠ Kamera açılamadı: " + (e.message || e) + " — kamera iznini verin."; return; }
    if (!gl) glKur(); await gl.makeXRCompatible(); otr.updateRenderState({baseLayer: new XRWebGLLayer(otr, gl)}); uz = await otr.requestReferenceSpace("local"); bak = await otr.requestReferenceSpace("viewer"); hitK = await otr.requestHitTestSource({space: bak}); otr.addEventListener("end", kapandi);
    Object.assign(D, {asama: "ara", hit: null, bas: null, ileri: null, hat: 0, ilerle: 0, orn: [], bitti: [], yukL: [], yon: [0, 0, 0], g: null, git: false, sonG: false}); capa = null; $("kat").classList.add("ac"); $("gir").style.display = "none"; $("p1").hidden = false; $("p2").hidden = $("p3").hidden = true; $("renk").style.display = $("nisan").style.display = "none"; $("arti").style.display = ""; $("msj").textContent = ""; panel();
    if (navigator.geolocation) navigator.geolocation.getCurrentPosition(p => { D.konum = {lat: p.coords.latitude, lon: p.coords.longitude, acc: Math.round(p.coords.accuracy)}; }, () => {}, {enableHighAccuracy: true, timeout: 20000, maximumAge: 5000});
    otr.requestAnimationFrame(kare); }
  function kapandi() { otr = null; hitK = null; capa = null; D.asama = "yok"; $("kat").classList.remove("ac"); $("gir").style.display = ""; sekil(); if (D.kay) isimSor(); else isimKapa(); }
  function kare(t, fr) { const s = fr.session; s.requestAnimationFrame(kare); const L = s.renderState.baseLayer, vp = fr.getViewerPose(uz); D.takip = !!vp && !vp.emulatedPosition; gl.bindFramebuffer(gl.FRAMEBUFFER, L.framebuffer); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); if (!vp) { poz = null; panel(); return; }
    const p = vp.transform.position, o = vp.transform.orientation, on = cevir(o, [0, 0, -1]), ust = cevir(o, [0, 1, 0]);
    if (hitK) { const h = fr.getHitTestResults(hitK); if (h.length) { const q = h[0].getPose(uz); if (q) { const y = cevir(q.transform.orientation, [0, 1, 0]); if (y[1] > 0.8 && q.transform.position.y < p.y - 0.1) { D.hit = [q.transform.position.x, q.transform.position.y, q.transform.position.z]; D.hitR = h[0]; if (D.asama === "ara") D.asama = "bul"; } } } }
    // çapa: ARCore zemini düzelttikçe şeritler de onunla kayar
    if (capa && capa.a && D.bas) { try { const c = fr.getPose(capa.a.anchorSpace, uz); if (c) { const q = c.transform.position, u = capa.son || [q.x, q.y, q.z]; D.bas = [D.bas[0] + q.x - u[0], D.bas[1] + q.y - u[1], D.bas[2] + q.z - u[2]]; capa.son = [q.x, q.y, q.z]; } } catch (e) { capa = null; } }
    if (D.ileri) { const [X, Y] = alan(p.x, p.z); poz = {x: p.x, y: p.y, z: p.z, q: o, X, Y, yuk: Math.max(0, p.y - D.bas[1])}; } else poz = {x: p.x, y: p.y, z: p.z, q: o, on, ust}; poz.on = on; poz.ust = ust;
    if (D.asama === "tara") hedefBak();
    if (D.asama === "son" && D.dokuD) { dokuCiz(); D.dokuD = false; }
    const V = sahne(), S = D.asama === "son" ? (() => { const v = [], [a, b, c, e] = D.boy; ucgen(v, [[a, b, 0, 0], [c, b, 1, 0], [c, e, 1, 1], [a, b, 0, 0], [c, e, 1, 1], [a, e, 0, 1]], [1, 1, 1, 1]); return v; })() : V;
    if (S.length) { gl.useProgram(pr); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST); gl.bindTexture(gl.TEXTURE_2D, doku); gl.uniform1f(gl.getUniformLocation(pr, "d"), D.asama === "son" ? 1 : 0); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(S), gl.DYNAMIC_DRAW); for (const v of vp.views) { const q = L.getViewport(v); gl.viewport(q.x, q.y, q.width, q.height); gl.uniformMatrix4fv(gl.getUniformLocation(pr, "m"), false, carp(v.projectionMatrix, v.transform.inverse.matrix)); gl.drawArrays(gl.TRIANGLES, 0, S.length / 9); } }
    if (t - (kare.t || 0) > 100) { kare.t = t; panel(); } }
  // kilit: şeritler telefonun baktığı yöne hizalanır, ortadaki şerit önünüze gelir
  function kilitle() { if (!D.hit || !poz) { $("msj").textContent = "Zemin daha bulunmadı — kamerayı yere doğru gezdirin"; return; } let f = [poz.on[0], poz.on[2]], n = Math.hypot(...f); if (n < 0.35) { f = [poz.ust[0], poz.ust[2]]; n = Math.hypot(...f) || 1; } f = [f[0] / n, f[1] / n]; const s = sag(f), y = D.hit[1], g = (A.n - 1) * A.a / 2, ile = 0.6;
    D.ileri = f; D.bas = [poz.x + f[0] * ile - s[0] * g, y, poz.z + f[1] * ile - s[1] * g]; D.asama = "kilit"; capa = null; if (D.hitR && D.hitR.createAnchor) D.hitR.createAnchor().then(a => { capa = {a}; }).catch(() => {}); if (navigator.vibrate) navigator.vibrate(60); panel(); }
  const yaz = (i, s) => { const e = $(i); if (e.textContent !== s) e.textContent = s; };
  function panel() { const a = D.asama; if (a === "yok") return; yaz("yn", String(A.n)); yaz("yL", f2(A.L, 1) + " m"); yaz("ya", f2(A.a) + " m"); yaz("yol", A.yol === "z" ? "Zigzag (git - gel)" : "Paralel (hep aynı yön)"); yaz("bas", A.bas === "sag" ? "SAĞDAN →  1. hat sağda" : "SOLDAN →  1. hat solda");
    $("tara").disabled = a !== "kilit"; $("kilit").disabled = a === "ara";
    if (a === "ara" || a === "bul") { yaz("ustS", a === "ara" ? "Aşama 1: Zemin aranıyor" : "Aşama 1: Zemin bulundu"); yaz("ustG", `0.00 / ${f2(A.L, 1)} m`); yaz("msj", a === "ara" ? "Zemin aranıyor... Kamerayı yere doğru gezdirin" : "Yürüyeceğin yöne bak • Zemini Kilitle'ye bas"); }
    else if (a === "kilit") { yaz("ustS", `Zemin Kilitlendi (${A.n} hat)`); yaz("ustG", `0.00 / ${f2(A.L, 1)} m`); yaz("msj", "Kırmızı kare = 1. hattın başı • Taramayı Başlat'a basın"); }
    else if (a === "tara") { const e = $("cub").firstChild; e.style.width = (D.git ? 100 : D.ilerle / A.L * 100) + "%"; yaz("deg", canli() && Number.isFinite(M.taban) ? isr(M.ema - M.taban) + " µT" : "sıfırlanıyor…");
      if (D.git) { yaz("ustS", `Sıradaki: H${D.hat + 1} / H${A.n}`); yaz("ustG", `Hedef: ${f2(D.uzak || 0)} m ${okYon()}`); } else { yaz("ustS", `Hat: H${D.hat + 1} / H${A.n}`); yaz("ustG", `${f2(D.ilerle)} / ${f2(A.L, 1)} m`); }
      yaz("msj", !canli() ? "⚠ Manyetik ölçüm gelmiyor" : !D.takip ? "⚠ Takip kayboldu — kamerayı yere tutup yavaşla" : D.git ? `H${D.hat} BİTTİ • H${D.hat + 1} KIRMIZI HEDEFE GİDİN` : D.uz ? D.ilerle === 0 ? `Beyaz şeridin başına gel (H${D.hat + 1})` : "Şeritten çıktın — şeridin üstüne dön" : "Telefonu 25 cm indirin ve şerit boyunca yürüyün"); }
    else if (a === "son") { yaz("deg", ""); let m = "zemine tut"; if (poz && poz.on[1] < -0.05) { const u = (D.bas[1] - poz.y) / poz.on[1], [X, Y] = alan(poz.x + poz.on[0] * u, poz.z + poz.on[2] * u), g = D.g, q = X >= -g.dx / 2 && X <= (g.nx - 0.5) * g.dx && Y >= -g.dy / 2 && Y <= (g.ny - 0.5) * g.dy ? MHES.ara(g, X, Y) : NaN; m = `X=${f2(X)}m, Y=${f2(Y)}m` + (Number.isFinite(q) ? ` (${isr(q)} µT)` : " (alan dışı)"); } yaz("ustS", "AR Alan Analizi • 🎯 Orta Nokta: " + m); yaz("ustG", ""); yaz("saY", `Isı Haritası Şeffaflığı: %${Math.round(D.sa * 100)}`); yaz("haY", `Anomali Hassasiyeti: ${f2(D.ha, 1)}×`); } }

  document.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { const k = b.dataset.a, d = +b.dataset.d; if (k === "n") A.n = kis(A.n + d, 1, 40); else if (k === "L") A.L = kis(A.L + d * (A.L + d * 0.1 > 10 ? 1 : 0.5), 1, 50); else A.a = kis(Math.round((A.a + d * 0.25) * 100) / 100, 0.25, 5); if (D.asama === "kilit") kilitle(); panel(); });
  $("yol").onclick = () => { A.yol = A.yol === "z" ? "p" : "z"; panel(); };
  $("bas").onclick = () => { basKoy(A.bas === "sag" ? "sol" : "sag"); panel(); };
  $("basla").onclick = ac; $("kilit").onclick = kilitle; const cik = () => otr && otr.end(); $("iptal").onclick = () => { D.kay = null; cik(); }; $("iptal2").onclick = () => { if (D.orn.length > 20 && !D.ipt) { D.ipt = true; $("iptal2").textContent = "SİL? TEKRAR BAS"; setTimeout(() => { D.ipt = false; $("iptal2").textContent = "İPTAL"; }, 3000); return; } D.kay = null; cik(); };
  $("tara").onclick = () => { if (D.asama !== "kilit") return; M.taban = NaN; M.tareL = []; const bek = setInterval(() => { if (!Number.isFinite(M.taban)) return; clearInterval(bek); if (D.asama !== "bekle") return; D.asama = "tara"; D.orn = []; D.bitti = []; D.hat = 0; D.ilerle = 0; { const u = poz ? Math.hypot(poz.X - hatX(0), poz.Y) : 0; D.git = u > 1; if (D.git) D.uzak = u; } $("p1").hidden = true; $("p2").hidden = false; SES(D.git ? "Kırmızı hedefe git." : "Birinci hat, yürü."); }, 50); D.asama = "bekle"; $("msj").textContent = "Zemin değeri alınıyor, telefonu 1 saniye sabit tut"; };
  $("atla").onclick = () => { if (D.asama === "tara") hatBitti(); }; $("bitir").onclick = bitir;
  $("sa").oninput = e => { D.sa = +e.target.value / 100; D.dokuD = true; panel(); }; $("ha").oninput = e => { D.ha = +e.target.value / 100; D.dokuD = true; panel(); };
  $("bDeg").onclick = () => { D.deg = !D.deg; $("bDeg").classList.toggle("ac", D.deg); D.dokuD = true; }; $("bDer").onclick = () => { D.der = !D.der; $("bDer").classList.toggle("ac", D.der); D.dokuD = true; if (D.der && !D.hed.length) $("msj").textContent = "Eşiği aşan iz yok — derinlik hesaplanmaz"; };
  $("bPay").onclick = async () => { const f = new File([csv()], D.kay.ad + ".csv", {type: "text/csv"}); try { if (navigator.canShare && navigator.canShare({files: [f]})) { await navigator.share({files: [f]}); return; } } catch (e) { if (e.name === "AbortError") return; } const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); };
  $("bKap").onclick = cik; $("kat").addEventListener("beforexrselect", e => { if (e.target.closest && e.target.closest("#alt")) e.preventDefault(); });
  window.MAR = {A, D, M, olcum, poz: () => poz, kayit, csv};
  bagla();
})();
