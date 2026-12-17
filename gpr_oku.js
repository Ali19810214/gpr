/* GPR DOSYASI OKUMA (s216): gpr.html içindeki kendi okuyucumuz, SURFER OTO da kullansın diye ayrı dosyada. gpr.html değişmedi. */
(function (K) {
const enCok = a => { let m = -Infinity; for (const v of a) if (v > m) m = v; return m; }, enAz = a => { let m = Infinity; for (const v of a) if (v < m) m = v; return m; };
const BPS = { 1: 4, 2: 4, 3: 2, 5: 4, 8: 1 };
function ibm2ieee(u) {
  const sign = (u >>> 31) & 1, exp = (u >>> 24) & 0x7f, frac = (u & 0x00ffffff) / 16777216;
  return (1 - 2 * sign) * frac * Math.pow(16, exp - 64);
}
function metinBaslik(bytes) {
  const t = bytes.subarray(0, 3200); let yuksek = 0; for (const b of t) if (b > 127) yuksek++;
  const ebc = " ".repeat(64) + " ...........<(+|&.........!$*);^-/.........,%_>?.........`:#@'=\".abcdefghi.......jklmnopqr......~stuvwxyz......................ABCDEFGHI......JKLMNOPQR.......STUVWXYZ......0123456789......";
  let s = "";
  for (const b of t) s += yuksek > 400 ? (ebc[b] || " ") : (b >= 32 && b < 127 ? String.fromCharCode(b) : " ");
  const sat = []; for (let i = 0; i < s.length; i += 80) { const x = s.slice(i, i + 80).trimEnd(); if (x.trim()) sat.push(x); }
  return sat.join("\n");
}
function segyOkuAsil(buf, ad) {
  const bytes = new Uint8Array(buf), dv = new DataView(buf), boyut = buf.byteLength;
  if (boyut < 3840) throw new Error("Dosya çok küçük, SEG-Y değil gibi");
  const adaylar = [];
  for (const le of [false, true]) {
    const dtB = dv.getUint16(3216, le), nsB = dv.getUint16(3220, le), fmtB = dv.getInt16(3224, le), nextB = dv.getInt16(3504, le);
    const nsT = dv.getUint16(3600 + 114, le), dtT = dv.getUint16(3600 + 116, le);
    const ext = (nextB > 0 && nextB < 100) ? nextB : 0, bas = 3600 + ext * 3200;
    const fmts = [fmtB, ...[5, 1, 3, 2, 8].filter(f => f !== fmtB)];
    for (const ns of new Set([nsB, nsT])) {
      if (!(ns >= 8 && ns <= 65535)) continue;
      for (const f of fmts) {
        if (!BPS[f]) continue;
        const tsz = 240 + ns * BPS[f];
        const tam = (boyut - bas) % tsz === 0; if ((tam || (f === fmtB && ns === nsB && ns === nsT)) && (boyut - bas) / tsz >= 2) {
          const puan = (f === fmtB ? 3 : 0) + (ns === nsB ? 2 : 0) + (ns === nsT ? 1 : 0) + (tam ? 4 : 0);
          adaylar.push({ puan, le, ns, f, bas, tsz, dtB, dtT });
        }
      }
    }
  }
  if (!adaylar.length) throw new Error("SEG-Y yapısı çözülemedi");
  adaylar.sort((a, b) => b.puan - a.puan);
  for (const c of adaylar.slice(0, 6)) {
    const ntr = Math.floor((boyut - c.bas) / c.tsz), traces = [];
    let ok = true, mx = 0;
    for (let j = 0; j < ntr && ok; j++) {
      const o = c.bas + j * c.tsz + 240, tr = new Float64Array(c.ns);
      for (let i = 0; i < c.ns; i++) {
        let v;
        if (c.f === 1) v = ibm2ieee(dv.getUint32(o + 4 * i, c.le));
        else if (c.f === 2) v = dv.getInt32(o + 4 * i, c.le);
        else if (c.f === 3) v = dv.getInt16(o + 2 * i, c.le);
        else if (c.f === 5) v = dv.getFloat32(o + 4 * i, c.le);
        else v = dv.getInt8(o + i);
        if (!isFinite(v) || Math.abs(v) > 1e15) { ok = false; break; }
        tr[i] = v; if (Math.abs(v) > mx) mx = Math.abs(v);
      }
      traces.push(tr);
    }
    if (!ok || mx === 0) continue;
    const alan = (off, tip) => { const a = new Float64Array(ntr); for (let j = 0; j < ntr; j++) { const o = c.bas + j * c.tsz + off; a[j] = tip === "h" ? dv.getInt16(o, c.le) : dv.getInt32(o, c.le); } return a; };
    return {
      traces, ns: c.ns, ntr, ad,
      bilgi: {
        endian: c.le ? "little" : "big", format: { 1: "IBM float", 2: "int32", 3: "int16", 5: "IEEE float", 8: "int8" }[c.f],
        ns: c.ns, ntr, dtB: c.dtB, dtT: c.dtT, metin: metinBaslik(bytes),
        scalco: alan(70, "h"), sx: alan(72, "i"), sy: alan(76, "i"), cdpx: alan(180, "i"), cdpy: alan(184, "i"),
      },
    };
  }
  throw new Error("Örnekler okunamadı");
}
/* ===== s80 / GPR 58: HER TÜRLÜ GPR DOSYASI — program/cihaz sormaz, dosyanın İÇİNE bakıp kendisi tanır =====
   SEG-Y (.sgy/.segy/.seg: Tork, Prism, RadExplorer, ReflexW çıktısı, IBM/IEEE float, int8/16/32, büyük/küçük endian, uzun metin başlığı,
   başlıksız Seismic Unix .su, sonu yarım kalmış dosya) · SEG-2 (.sg2/.seg2/.dat) · GSSI (.dzt, çok kanallıda 1. kanal) ·
   Sensors & Software (.dt1, yanında .hd varsa ondan da okur) · MALA (.rd3/.rd7 + .rad) · ImpulseRadar (.iprb + .iprh).
   Uzantı yanlış olsa da içeriğe bakar. Sadece dosyadaki ölçüm: tanınmayan dosya "tanınmadı" der, uydurmaz. */
var GPR_EKLER = {};   /* yanındaki başlık dosyaları (.rad .iprh .hd): ad (uzantısız, küçük harf) → metin */
function gprEkAdi(ad) { return String(ad || "").toLowerCase().replace(/^.*[\\/]/, "").replace(/\.[^.]+$/, ""); }
function gprBaslikDosyasiMi(ad) { return /\.(rad|iprh|hd)$/i.test(ad || ""); }
function gprMetinMi(bytes, bas, n) { const son = Math.min(bytes.length, bas + (n || 2000)); if (son <= bas) return false; let y = 0, t = 0;
  for (let i = bas; i < son; i++) { const b = bytes[i]; t++; if ((b >= 32 && b < 127) || b === 9 || b === 10 || b === 13 || b >= 192) y++; } return y / t > 0.92; }
async function gprEkleriTopla(dosyalar) { for (const f of dosyalar) if (gprBaslikDosyasiMi(f.name)) { try { GPR_EKLER[gprEkAdi(f.name)] = await f.text(); } catch (e) {} } }
function gprSonuc(traces, ad, o) { const ns = traces[0].length, ntr = traces.length, sif = new Float64Array(ntr);
  return { traces, ns, ntr, ad, bilgi: { endian: o.endian || "little", format: o.format, ns, ntr, dtB: 0, dtT: 0, metin: o.metin || "", scalco: sif, sx: sif, sy: sif, cdpx: sif, cdpy: sif,
    dt: o.dt || null, dtKay: o.dtKay || "", L: o.L || null, Lkay: o.Lkay || "", tur: o.tur } }; }
function gprAnahtar(metin, ...adlar) { for (const a of adlar) { const m = metin.match(new RegExp("^\\s*" + a + "\\s*[:=]\\s*([-0-9.,eE+]+)", "im")); if (m) { const v = parseFloat(m[1].replace(",", ".")); if (isFinite(v)) return v; } } return null; }
/* SEG-2 */
function seg2Oku(buf, ad) { const dv = new DataView(buf), le = dv.getUint16(0, true) === 0x3a55; const g16 = o => dv.getUint16(o, le), g32 = o => dv.getUint32(o, le);
  const ntr = g16(6), traces = []; let dtS = null; const bytes = new Uint8Array(buf);
  for (let j = 0; j < ntr; j++) { const p = g32(32 + 4 * j); if (g16(p) !== 0x4422) throw new Error("SEG-2 iz bloğu bozuk"); const bl = g16(p + 2), ns = g32(p + 8), fmt = bytes[p + 12], o = p + bl, tr = new Float64Array(ns);
    if (dtS == null) { let s = ""; for (let i = p + 32; i < p + bl; i++) s += bytes[i] ? String.fromCharCode(bytes[i]) : "\n"; const m = s.match(/SAMPLE_INTERVAL\s+([-0-9.eE+]+)/); if (m) dtS = +m[1]; }
    for (let i = 0; i < ns; i++) tr[i] = fmt === 1 ? dv.getInt16(o + 2 * i, le) : fmt === 2 ? dv.getInt32(o + 4 * i, le) : fmt === 4 ? dv.getFloat32(o + 4 * i, le) : fmt === 5 ? dv.getFloat64(o + 8 * i, le) : NaN;
    if (tr.some(v => !isFinite(v))) throw new Error("SEG-2 örnek biçimi desteklenmiyor (" + fmt + ")"); traces.push(tr); }
  const ns0 = traces[0].length, T = traces.map(t => { if (t.length === ns0) return t; const r = new Float64Array(ns0); r.set(t.subarray(0, ns0)); return r; });
  let dt = null; if (dtS) for (const k of [1e9, 1e6, 1]) { const d = dtS * k; if (d * ns0 >= 5 && d * ns0 <= 2000) { dt = d; break; } }
  return gprSonuc(T, ad, { format: "SEG-2", dt, dtKay: dt ? "SEG-2 başlığından" : "", tur: "SEG-2" }); }
/* GSSI DZT */
function dztMi(dv, boyut) { if (boyut < 1100) return false; const tag = dv.getUint16(0, true), ns = dv.getUint16(4, true), bits = dv.getUint16(6, true), rng = dv.getFloat32(26, true), nch = dv.getUint16(52, true) || 1;
  return (tag & 0xff) === 0xff && [8, 16, 32].includes(bits) && ns >= 16 && ns <= 16384 && rng > 1 && rng < 20000 && nch >= 1 && nch <= 8; }
function dztOku(buf, ad) { const dv = new DataView(buf), rd = dv.getUint16(2, true), ns = dv.getUint16(4, true), bits = dv.getUint16(6, true), spm = dv.getFloat32(14, true), rng = dv.getFloat32(26, true), nch = dv.getUint16(52, true) || 1;
  const bas = rd < 1024 ? 1024 * Math.max(1, rd) : 1024 * nch, bp = bits / 8, sz = ns * bp, nTop = Math.floor((buf.byteLength - bas) / sz), ntr = Math.floor(nTop / nch); if (ntr < 2) throw new Error("GSSI dosyasında iz yok");
  const traces = []; for (let j = 0; j < ntr; j++) { const o = bas + j * nch * sz, t = new Float64Array(ns);
    for (let i = 0; i < ns; i++) t[i] = bits === 8 ? dv.getUint8(o + i) - 128 : bits === 16 ? dv.getUint16(o + 2 * i, true) - 32768 : dv.getInt32(o + 4 * i, true);
    t[0] = t[2]; t[1] = t[2]; traces.push(t); }   /* ilk 2 örnek GSSI iz işareti: ölçüm değil */
  const L = spm > 0.5 && spm < 10000 ? ntr / spm : null;
  return gprSonuc(traces, ad, { format: bits + " bit", dt: rng / ns, dtKay: "GSSI başlığından (pencere " + Math.round(rng) + " ns)", L, Lkay: L ? "GSSI başlığından (" + spm.toFixed(1) + " iz/m)" : "", tur: "GSSI DZT" + (nch > 1 ? " (" + nch + " kanal, 1. kanal)" : "") }); }
/* Sensors & Software DT1 */
function dt1Mi(dv, boyut) { if (boyut < 400) return false; const ns = dv.getFloat32(8, true), bp = dv.getFloat32(20, true); return ns >= 16 && ns <= 16384 && Math.round(ns) === ns && (bp === 2 || bp === 0) && boyut % (128 + ns * 2) === 0; }
function dt1Oku(buf, ad) { const dv = new DataView(buf), ns = dv.getFloat32(8, true), tsz = 128 + ns * 2, ntr = buf.byteLength / tsz, traces = [], poz = [];
  for (let j = 0; j < ntr; j++) { const o = j * tsz, t = new Float64Array(ns); poz.push(dv.getFloat32(o + 4, true)); for (let i = 0; i < ns; i++) t[i] = dv.getInt16(o + 128 + 2 * i, true); traces.push(t); }
  const hd = GPR_EKLER[gprEkAdi(ad)] || ""; let pen = dv.getFloat32(24, true); const penH = hd ? gprAnahtar(hd, "TOTAL TIME WINDOW") : null; if (penH) pen = penH;
  let L = Math.abs(poz[poz.length - 1] - poz[0]), Lk = "DT1 iz konumlarından"; if (!(L > 0.2 && L < 1000)) { const st = hd ? gprAnahtar(hd, "STEP SIZE USED") : null; L = st ? st * (ntr - 1) : null; Lk = "HD başlığından (adım)"; }
  return gprSonuc(traces, ad, { format: "int16", metin: hd, dt: pen > 1 && pen < 20000 ? pen / ns : null, dtKay: "DT1/HD başlığından (pencere " + Math.round(pen) + " ns)", L, Lkay: L ? Lk : "", tur: "Sensors & Software DT1" }); }
/* MALA .rd3/.rd7 + .rad, ImpulseRadar .iprb + .iprh */
function radOku(buf, ad, hd, tur) { const ns = gprAnahtar(hd, "SAMPLES"); if (!ns) throw new Error("başlıkta SAMPLES yok");
  const dv = new DataView(buf); let bp = /\.rd7$/i.test(ad) ? 4 : 2; const ver = gprAnahtar(hd, "DATA VERSION"); if (ver === 32) bp = 4; else if (ver === 16) bp = 2;
  const ntr = Math.floor(buf.byteLength / (ns * bp)); if (ntr < 2) throw new Error("iz yok"); const traces = [];
  for (let j = 0; j < ntr; j++) { const o = j * ns * bp, t = new Float64Array(ns); for (let i = 0; i < ns; i++) t[i] = bp === 2 ? dv.getInt16(o + 2 * i, true) : dv.getInt32(o + 4 * i, true); traces.push(t); }
  let pen = gprAnahtar(hd, "TIMEWINDOW", "TIME WINDOW"), dt = pen ? pen / ns : null; const fr = gprAnahtar(hd, "FREQUENCY"); if (!dt && fr) dt = 1000 / fr;
  const di = gprAnahtar(hd, "DISTANCE INTERVAL"), L = di && di > 0 ? di * (ntr - 1) : null;
  return gprSonuc(traces, ad, { format: (bp * 8) + " bit", metin: hd, dt, dtKay: "başlık dosyasından", L, Lkay: L ? "başlık dosyasından (iz aralığı " + di + " m)" : "", tur }); }
/* SEG-Y, başlıksız Seismic Unix (.su) dahil */
function suOku(buf, ad) { const dv = new DataView(buf); for (const le of [true, false]) { const ns = dv.getUint16(114, le), dtu = dv.getUint16(116, le); if (!(ns >= 8 && ns <= 32768)) continue;
    const tsz = 240 + ns * 4; if (buf.byteLength % tsz) continue; const ntr = buf.byteLength / tsz, traces = []; let ok = true;
    for (let j = 0; j < ntr && ok; j++) { const t = new Float64Array(ns), o = j * tsz + 240; for (let i = 0; i < ns; i++) { const v = dv.getFloat32(o + 4 * i, le); if (!isFinite(v) || Math.abs(v) > 1e15) { ok = false; break; } t[i] = v; } traces.push(t); }
    if (!ok || ntr < 2) continue; let dt = null; for (const k of [1e-3, 1]) { const d = dtu * k; if (d * ns >= 5 && d * ns <= 2000) { dt = d; break; } }
    return gprSonuc(traces, ad, { format: "IEEE float", endian: le ? "little" : "big", dt, dtKay: "iz başlığından", tur: "Seismic Unix (başlıksız SEG-Y)" }); }
  throw new Error("SU değil"); }
function segyOku(buf, ad) {
  const bytes = new Uint8Array(buf), dv = new DataView(buf), boyut = buf.byteLength, uz = (String(ad || "").match(/\.([^.]+)$/) || [, ""])[1].toLowerCase(), hatalar = [];
  if (boyut < 64) throw new Error("dosya çok küçük");
  const dene = (f, ...a) => { try { return f(buf, ad, ...a); } catch (e) { hatalar.push(e.message); return null; } };
  let r = null;
  if (dv.getUint16(0, true) === 0x3a55 || dv.getUint16(0, false) === 0x3a55) r = dene(seg2Oku);
  if (!r && dztMi(dv, boyut)) r = dene(dztOku);
  if (!r && /^(sgy|segy|seg|sg|sy)$/.test(uz)) r = dene(segyOkuAsil);
  if (!r && /^(rd3|rd7|iprb)$/.test(uz)) { const hd = GPR_EKLER[gprEkAdi(ad)]; if (!hd) throw new Error("yanındaki başlık dosyasını da seç (" + (uz === "iprb" ? ".iprh" : ".rad") + ")"); r = dene(radOku, hd, uz === "iprb" ? "ImpulseRadar" : "MALA"); }
  if (!r && dt1Mi(dv, boyut)) r = dene(dt1Oku);
  if (!r && boyut >= 3840 && !gprMetinMi(bytes, 3600, 4000)) r = dene(segyOkuAsil);   /* uzantı başka ama içi SEG-Y */
  if (!r && boyut > 400 && !gprMetinMi(bytes, 240, 2000)) r = dene(suOku);
  if (!r) { const hd = GPR_EKLER[gprEkAdi(ad)]; if (hd && /SAMPLES/i.test(hd)) r = dene(radOku, hd, "başlık dosyalı ham"); }
  if (!r) throw new Error(gprMetinMi(bytes, 0, 2000) ? "metin dosyası, GPR değil" : "GPR biçimi tanınmadı" + (hatalar.length ? " (" + hatalar[hatalar.length - 1] + ")" : ""));
  if (!r.bilgi.tur) r.bilgi.tur = "SEG-Y";
  return r;
}
function dtYorumla(b) {
  if (b.dt) return [b.dt, b.dtKay || b.tur || "dosyadan"];
  for (const ham of [b.dtB, b.dtT]) {
    if (!ham) continue;
    for (const [carpan, birim] of [[1e-3, "ps"], [1, "ns"], [1e-6, "fs"]]) {
      const dt = ham * carpan, p = dt * b.ns;
      if (p >= 5 && p <= 2000 && dt >= 0.005 && dt <= 5) return [dt, `dosya başlığından (${ham} ${birim})`];
    }
  }
  const m = b.metin.toUpperCase().match(/(?:WINDOW|RANGE|TIME|PENCERE)[^0-9]{0,20}(\d+(?:\.\d+)?)\s*NS/);
  if (m) { const p = +m[1]; if (p >= 5 && p <= 2000) return [p / b.ns, `metin başlığından (pencere ${p} ns)`]; }
  return [null, "bulunamadı"];
}
function mesafeYorumla(b) {
  if (b.L) return [b.L, b.Lkay || "dosyadan"];
  for (const [xk, yk] of [["sx", "sy"], ["cdpx", "cdpy"]]) {
    const x0 = b[xk], y0 = b[yk];
    if (x0.every(v => v === x0[0]) && y0.every(v => v === y0[0])) continue;
    const x = x0.map((v, j) => { const s = b.scalco[j]; return v * (s < 0 ? -1 / s : (s === 0 ? 1 : s)); });
    const y = y0.map((v, j) => { const s = b.scalco[j]; return v * (s < 0 ? -1 / s : (s === 0 ? 1 : s)); });
    let top = 0;
    const derece = enCok(x.map(Math.abs)) <= 180 && enCok(y.map(Math.abs)) <= 90 && (enCok(x) - enAz(x)) < 0.05;
    for (let j = 1; j < x.length; j++) {
      let dx = x[j] - x[j - 1], dy = y[j] - y[j - 1];
      if (derece) { dx = dx * Math.PI / 180 * 6371000 * Math.cos(y[j] * Math.PI / 180); dy = dy * Math.PI / 180 * 6371000; }
      top += Math.hypot(dx, dy);
    }
    for (const [bolen, birim] of [[1, "m"], [100, "cm"], [1000, "mm"]]) {
      const L = top / bolen, ort = L / Math.max(1, x.length - 1);
      if (L >= 0.5 && L <= 300 && ort >= 0.002 && ort <= 0.5) return [L, `dosyadaki koordinatlardan (${birim})`];
    }
  }
  const m = b.metin.toUpperCase().match(/(?:LENGTH|DISTANCE|UZUNLUK|MESAFE)[^0-9]{0,20}(\d+(?:\.\d+)?)\s*M\b/);
  if (m) return [+m[1], "metin başlığından"];
  return [null, "dosyada yok (tekerlek yok)"];
}
K.GPRD = {segyOku, dtYorumla, mesafeYorumla, gprEkleriTopla, gprBaslikDosyasiMi};
})(typeof window === "undefined" ? globalThis : window);
