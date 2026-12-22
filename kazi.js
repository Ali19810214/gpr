/* ===== KAZI DEFTERİ + NEDEN? + 3 YÖNDEN GİT (s271, 22.12.2026) — GPR OTOMATİK ve GR-4 ÇEKİM ortak kullanır =====
   1) ❓ Neden?      : her hedefin ölçülen değerleri tek kutuda (yalnız ölçülen / hesaplanan sayılar)
   2) ⛏ Kazı defteri: “Doğru, buydu / Yanlış, başka şeydi / Boş çıktı” + gerçek derinlik; yeni hedefte ölçüsü yakın eski kazıları gösterir
   3) 🎯 3 yönden git: aynı hedefe üç ayrı yönden gel, her varışta taş koy; metreyle ölçülen üç aralıktan orta noktayı söyler
   Kayıtlar yalnız bu telefonda / bilgisayarda (localStorage) durur, internete gitmez. */
(function () {
  if (window.KAZI) return;
  var AN = "kaziDefteri", AH = "kaziHedef";
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var vir = function (v, n) { return isFinite(v) ? (+v).toFixed(n == null ? 2 : n).replace(".", ",") : "–"; };
  var sayi = function (s) { var v = parseFloat(String(s == null ? "" : s).replace(",", ".")); return isFinite(v) ? v : null; };
  var ortanca = function (a) { var q = a.slice().sort(function (x, y) { return x - y; }), n = q.length; return n ? (n % 2 ? q[n >> 1] : (q[n / 2 - 1] + q[n / 2]) / 2) : NaN; };
  function soyle(m) { try { if (!window.speechSynthesis) return; speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(m); u.lang = "tr-TR"; speechSynthesis.speak(u); } catch (e) {} }

  /* bilinen eski sonuçlar (kullanıcının söylediği gerçekler) — ölçüsü saklanmadığı için yalnız gerçek derinlikle karşılaştırılır */
  var ESKI = [["GPR", "Tandır", 3, "21.12.2026 avlu"], ["GPR", "Küp (toprak dolu)", 5, "28.11.2026"], ["GPR", "Çelik su borusu", 1.16, "03.11.2026"], ["GPR", "Plastik boru", 1, "Kasım 2026, yaklaşık"],
    ["GPR", "Alüminyum tel", 0.3, "Ekim 2026, yaklaşık"], ["GPR", "Boş plastik boru", 0.4, "21.12.2026, açık çukur"], ["GR-4", "Demir / çelik boru", 1.5, "02.12.2026, yaklaşık"]]
    .map(function (e, i) { return { id: "eski" + i, cihaz: e[0], ne: e[1], gercek: e[2], cekim: e[3], sonuc: "bilinen" }; });
  function oku() { try { var d = JSON.parse(localStorage.getItem(AN) || "[]"); return Array.isArray(d) ? d.filter(function (k) { return k && k.id; }) : []; } catch (e) { return []; } }
  function yaz(d) { try { localStorage.setItem(AN, JSON.stringify(d)); return true; } catch (e) { alert("Kayıt yapılamadı: telefonda yer yok ya da gizli sekme."); return false; } }
  var AD = { dogru: "✅ Doğru çıktı", yanlis: "❌ Başka şey çıktı", bos: "⬜ Boş çıktı", bilinen: "📌 Bilinen yer" };

  function stil() {
    if (document.getElementById("kzSt")) return; var s = document.createElement("style"); s.id = "kzSt";
    s.textContent = ".kz{color:#e2e8f0;font:14px/1.45 system-ui,sans-serif}.kz *{box-sizing:border-box}.kz details{border:1px solid #2b3f55;border-radius:10px;margin-top:8px;background:#111c29}.kz summary{padding:11px 12px;cursor:pointer;font-weight:700}" +
      ".kz .ic{padding:0 12px 12px}.kz .t{width:100%;border-collapse:collapse}.kz .t td{padding:4px 0;border-bottom:1px solid #22344a;vertical-align:top;font-size:14px;white-space:normal;text-align:left}.kz .t td:first-child{color:#9fb3c8;padding-right:10px;width:42%}.kz .t td:last-child{font-weight:700}" +
      ".kz .dk{margin-top:8px;padding:8px 10px;border-left:3px solid #f59e0b;background:#2a2210;border-radius:6px}.kz .bz{margin-top:8px;padding:8px 10px;border-left:3px solid #38bdf8;background:#0f2536;border-radius:6px}" +
      ".kz .dg{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.kz button{flex:1 1 auto;width:auto;margin:0;min-height:44px;border:0;border-radius:9px;padding:9px 12px;font:700 14px system-ui;color:#fff;background:#1e4a72;cursor:pointer}" +
      ".kz button.y{background:#15803d}.kz button.k{background:#b42318}.kz button.g{background:#475569}.kz button.s{outline:3px solid #fde047}.kz button.kc{min-height:38px;padding:6px 10px;flex:0 0 auto;font-weight:600}" +
      ".kz input{width:100%;min-height:44px;margin:4px 0 0;padding:8px 10px;border-radius:8px;border:1px solid #3a5270;background:#0b1520;color:#fff;font:16px system-ui}.kz label{display:block;margin-top:8px;color:#9fb3c8;font-size:13px}" +
      ".kzP{position:fixed;inset:0;z-index:2147483100;background:#0b1520;overflow:auto;padding:calc(12px + env(safe-area-inset-top,0px)) 14px calc(20px + env(safe-area-inset-bottom,0px))}.kzP>div{max-width:680px;margin:0 auto}.kzP h2{margin:0;font-size:20px;color:#fff}.kzP .ust{display:flex;align-items:center;gap:8px;margin-bottom:8px}.kzP .ust h2{flex:1}.kzP .ust button{flex:0 0 auto}";
    document.head.appendChild(s);
  }
  function pencere(baslik) { stil(); var e = document.getElementById("kzP"); if (e) e.remove(); var p = document.createElement("div"); p.id = "kzP"; p.className = "kzP kz";
    p.innerHTML = '<div><div class="ust"><h2>' + esc(baslik) + '</h2><button class="g" data-kapat>✕ Kapat</button></div><div class="govde"></div></div>'; document.body.appendChild(p);
    p.querySelector("[data-kapat]").onclick = function () { p.remove(); if (p.kapan) p.kapan(); }; return p; }

  /* ---------- benzer eski kazılar: aynı cihaz, derinliği ±%35, genişliği (ikisinde de varsa) ±%50 ---------- */
  function benzer(h, cihaz, kimlik) {
    if (!isFinite(h.d) || h.d == null) return [];
    return oku().concat(ESKI).filter(function (k) { if (k.cihaz !== cihaz || k.id === kimlik) return false; var d = k.tahmin != null ? k.tahmin : k.gercek; if (d == null || !(d > 0)) return false;
      if (Math.abs(d - h.d) > 0.35 * Math.max(d, h.d)) return false; if (k.gen > 0 && h.gen > 0 && Math.abs(k.gen - h.gen) > 0.5 * Math.max(k.gen, h.gen)) return false; return true; })
      .sort(function (a, b) { var f = function (k) { return Math.abs((k.tahmin != null ? k.tahmin : k.gercek) - h.d); }; return f(a) - f(b); }).slice(0, 4);
  }
  function benzerYazi(L, h) { return L.length ? '<div class="bz"><b>Ölçüsü yakın eski kazılar:</b><br>' + L.map(function (k) { return "• " + esc(k.sonuc === "bos" ? "Boş çıktı" : k.ne || AD[k.sonuc]) + (k.gercek != null ? ", " + vir(k.gercek) + " m" : "") + " (" + esc(k.cekim) + (k.tahmin != null && k.gen > 0 && h.gen > 0 ? "" : "; yalnız derinliği yakın") + ")"; }).join("<br>") + "</div>" : ""; }
  function parmak(L) { var h = 2166136261; for (var i = 0; i < L.length; i++) { h ^= Math.round((+L[i] || 0) * 100) | 0; h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }   /* aynı adlı iki çekim karışmasın: ölçümün özeti */

  /* ---------- hedef listesi: her hedefe Neden? + sonuç düğmeleri ---------- */
  function liste(kap, o) {
    stil(); kap.classList.add("kz"); kap.innerHTML = "";
    if (!o.hedefler.length) { kap.innerHTML = "<div>Bu çekimde açıklanacak hedef yok.</div>"; return; }
    o.hedefler.forEach(function (h) {
      var kim = [o.cihaz, o.parmak || o.cekim, h.no, h.yer].join("|"), d = document.createElement("details"); kap.appendChild(d);
      var ciz = function (acik) {
        var k = oku().find(function (q) { return q.id === kim; });
        d.innerHTML = "<summary>❓ " + esc(h.no) + " · " + esc(h.derinYazi) + (h.guc ? " · " + esc(h.guc) : "") + (k ? " · " + AD[k.sonuc] : "") + '</summary><div class="ic"><table class="t">' +
          h.sat.map(function (s) { return "<tr><td>" + esc(s[0]) + "</td><td>" + esc(s[1]) + "</td></tr>"; }).join("") + "</table>" +
          (h.dikkat.length ? '<div class="dk"><b>Dikkat:</b> ' + h.dikkat.map(esc).join(" · ") + "</div>" : "") + benzerYazi(benzer(h, o.cihaz, kim), h) +
          (k ? '<div class="bz"><b>' + AD[k.sonuc] + "</b>" + (k.ne ? ": " + esc(k.ne) : "") + (k.gercek != null ? " · gerçek derinlik " + vir(k.gercek) + " m" : "") + (k.not ? "<br>" + esc(k.not) : "") + "</div>" : "") +
          '<div class="dg"><button class="y" data-s="dogru">✅ Doğru, buydu</button><button class="k" data-s="yanlis">❌ Yanlış, başka şeydi</button><button class="g" data-s="bos">⬜ Boş çıktı</button><button data-anlat>🔊 Anlat</button></div><div class="frm"></div></div>';
        d.open = !!acik;
        d.querySelector("[data-anlat]").onclick = function () { soyle(h.no + ". " + h.derinYazi.replace("≈", "yaklaşık ").replace("≤", "en çok ").replace(/ m\b/, " metre") + ". " + h.sat.map(function (s) { return s[0] + ": " + s[1]; }).join(". ") + (h.dikkat.length ? ". Dikkat: " + h.dikkat.join(". ") : "")); };
        d.querySelectorAll("[data-s]").forEach(function (b) { b.onclick = function () {
          d.querySelectorAll("[data-s]").forEach(function (x) { x.classList.toggle("s", x === b); });
          var s = b.dataset.s, f = d.querySelector(".frm"), v = k || {};
          f.innerHTML = (s === "bos" ? "" : '<label>Gerçekte ne çıktı?<input data-ne value="' + esc(v.ne || "") + '" placeholder="örn. demir boru"></label><div class="dg">' + ["Demir", "Boru", "Küp", "Tandır", "Taş", "Tel", "Tahta", "Dolgu toprak"].map(function (x) { return '<button class="kc g" data-c>' + x + "</button>"; }).join("") + "</div>") +
            "<label>" + (s === "bos" ? "Kaç metreye kadar kazıldı?" : "Gerçek derinlik (m)") + '<input data-d inputmode="decimal" value="' + (v.gercek != null ? vir(v.gercek) : s === "bos" && v.kazilan != null ? vir(v.kazilan) : "") + '" placeholder="örn. 1,20"></label><label>Not<input data-n value="' + esc(v.not || "") + '"></label><div class="dg"><button class="y" data-kay>💾 Kaydet</button>' + (k ? '<button class="k" data-sil>🗑 Sonucu sil</button>' : "") + "</div>";
          f.querySelectorAll("[data-c]").forEach(function (c) { c.onclick = function () { f.querySelector("[data-ne]").value = c.textContent; }; });
          f.querySelector("[data-kay]").onclick = function () { var ne = f.querySelector("[data-ne]"), m = sayi(f.querySelector("[data-d]").value), kay = { id: kim, t: Date.now(), cihaz: o.cihaz, cekim: o.cekim, no: h.no, yer: h.yer, tahmin: isFinite(h.d) ? +(+h.d).toFixed(3) : null, enCok: !!h.enCok, gen: h.gen || null, kat: h.kat || null, tur: h.tur || "", sonuc: s, ne: ne ? ne.value.trim() : "", not: f.querySelector("[data-n]").value.trim() };
            if (m != null && (m < 0 || m > 50)) { alert("Derinliği metre olarak yaz (0–50)."); return; }
            if (s === "bos") { kay.gercek = null; kay.kazilan = m; } else kay.gercek = m;
            var L = oku().filter(function (q) { return q.id !== kim; }); L.unshift(kay); if (yaz(L)) { soyle("Kaydedildi"); ciz(true); } };
          var sil = f.querySelector("[data-sil]"); if (sil) sil.onclick = function () { if (confirm("Bu hedefin kazı sonucu silinsin mi?") && yaz(oku().filter(function (q) { return q.id !== kim; }))) ciz(true); };
        }; });
      };
      ciz(false);
    });
  }

  /* ---------- defter ---------- */
  function derinOzet(L, c) { var q = L.filter(function (k) { return k.cihaz === c && k.tahmin > 0 && k.gercek > 0 && !k.enCok; }); if (q.length < 3) return "";
    var o = ortanca(q.map(function (k) { return k.gercek / k.tahmin; })); return "<br>" + c + " derinliği, " + q.length + " kazıda: gerçek derinlik programın dediğinin ortalama " + vir(o) + " katı" + (Math.abs(o - 1) < 0.1 ? " (uyuşuyor)." : o > 1 ? " (hedefler daha derinde çıktı)." : " (hedefler daha sığda çıktı)."); }
  function indir(ad, m, tip) { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([m], { type: tip })); a.download = ad; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 3000); }
  function defter() {
    var p = pencere("⛏ Kazı defteri"), g = p.querySelector(".govde");
    var ciz = function () {
      var L = oku(), say = function (s) { return L.filter(function (k) { return k.sonuc === s; }).length; };
      g.innerHTML = '<div class="bz"><b>' + L.length + " kazı kaydı</b>" + (L.length ? " · doğru " + say("dogru") + " · başka şey " + say("yanlis") + " · boş " + say("bos") : ". Hedefin altındaki düğmelerle sonuç ekle.") + derinOzet(L, "GPR") + derinOzet(L, "GR-4") + "</div>" +
        '<div class="dg"><button data-y>💾 Yedekle</button><button data-a>📂 Yedeği aç</button><button data-c>📊 Tablo (CSV)</button></div><input type="file" accept=".json,application/json" style="display:none">' +
        L.concat(ESKI).map(function (k) { return "<details><summary>" + AD[k.sonuc] + (k.ne ? ": " + esc(k.ne) : "") + (k.gercek != null ? " · " + vir(k.gercek) + " m" : "") + '</summary><div class="ic">' + esc(k.cihaz) + " · " + esc(k.cekim) + (k.no ? " · hedef " + esc(k.no) + " (" + esc(k.yer) + ")" : "") +
          (k.tahmin != null ? "<br>Program: " + (k.enCok ? "en çok " : "yaklaşık ") + vir(k.tahmin) + " m" + (k.tur ? ", " + esc(k.tur) : "") : "") + (k.kazilan != null ? "<br>Kazılan: " + vir(k.kazilan) + " m" : "") + (k.not ? "<br>Not: " + esc(k.not) : "") + (k.t ? "<br>" + new Date(k.t).toLocaleString("tr-TR") : "") + "</div></details>"; }).join("");
      var gun = new Date().toISOString().slice(0, 10), dos = g.querySelector("input[type=file]");
      g.querySelector("[data-y]").onclick = function () { indir("KAZI_DEFTERI_" + gun + ".json", JSON.stringify(oku(), null, 1), "application/json"); };
      g.querySelector("[data-c]").onclick = function () { var t = function (v) { v = String(v == null ? "" : v); if (/^[=+@-]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
        indir("KAZI_DEFTERI_" + gun + ".csv", "\ufeffCihaz;Çekim;Hedef;Yer;Tahmin_m;Gerçek_m;Sonuç;Ne çıktı;Not\r\n" + oku().concat(ESKI).map(function (k) { return [k.cihaz, k.cekim, k.no, k.yer, k.tahmin == null ? "" : vir(k.tahmin), k.gercek == null ? "" : vir(k.gercek), AD[k.sonuc].slice(2).trim(), k.ne, k.not].map(t).join(";"); }).join("\r\n"), "text/csv;charset=utf-8"); };
      g.querySelector("[data-a]").onclick = function () { dos.click(); };
      dos.onchange = function () { var f = dos.files[0]; if (!f) return; f.text().then(function (m) { var y = JSON.parse(m); if (!Array.isArray(y)) throw 0; var M = {}; oku().forEach(function (k) { M[k.id] = k; });
        y.forEach(function (k) { if (k && typeof k.id === "string" && AD[k.sonuc] && k.cihaz && !(M[k.id] && M[k.id].t >= k.t)) { ["tahmin", "gercek", "kazilan", "gen", "kat"].forEach(function (a) { k[a] = typeof k[a] === "number" ? k[a] : null; }); M[k.id] = k; } });
        if (yaz(Object.keys(M).map(function (i) { return M[i]; }).sort(function (a, b) { return (b.t || 0) - (a.t || 0); }))) ciz(); }).catch(function () { alert("Bu dosya kazı defteri yedeği değil."); }); };
    }; ciz();
  }

  /* ---------- 3 yönden git ---------- */
  var U = { h: null, tas: [], uzak: null }, sonG = null, wid = null, pus = null, pusT = 0;
  try { U.h = JSON.parse(localStorage.getItem(AH) || "null"); } catch (e) {}
  function gps() { try { if (window.SI && SI.anlik) { var s = SI.anlik(); if (s && Date.now() - s.t < 10000) return s; } } catch (e) {} return sonG && Date.now() - sonG.t < 10000 ? sonG : null; }
  function pusD(e) { var h = null; if (e.webkitCompassHeading != null) h = e.webkitCompassHeading; else if (e.absolute && e.alpha != null) h = (360 - e.alpha) % 360; if (h == null) return;
    pus = pus == null ? h : (pus + (((h - pus + 540) % 360) - 180) * 0.3 + 360) % 360; pusT = Date.now(); }
  function ac(a, b) { return Math.abs(((a - b + 540) % 360) - 180); }
  function fark(a, b) { var x = (b.lon - a.lon) * 111320 * Math.cos(a.lat * Math.PI / 180), y = (b.lat - a.lat) * 110574; return { m: Math.hypot(x, y), az: (Math.atan2(x, y) * 180 / Math.PI + 360) % 360 }; }
  function yonAdi(a) { return ["kuzey", "kuzeydoğu", "doğu", "güneydoğu", "güney", "güneybatı", "batı", "kuzeybatı"][Math.round(a / 45) % 8]; }
  function hedefKur(h) { if (!h || !isFinite(h.lat) || !isFinite(h.lon)) return; U.h = { lat: +h.lat, lon: +h.lon, ad: h.ad || "Hedef" }; U.tas = []; U.uzak = null; try { localStorage.setItem(AH, JSON.stringify(U.h)); } catch (e) {} }
  /* üç taşın orta noktası (ağırlık merkezi): 1–2 arasının ortasından 3. taşa doğru, aradaki yolun üçte biri */
  function orta(a, b, c) { /* a=1–2, b=2–3, c=1–3 */ if (!(a >= 0 && b >= 0 && c >= 0)) return null; var s = [a, b, c].sort(function (x, y) { return x - y; }); if (s[2] <= 0) return { ucte: 0, yol: 0, enUzak: 0, aykiri: 0 };
    if (s[2] > s[0] + s[1] + 0.05 * s[2]) return null; var md = function (p, q, r) { return 0.5 * Math.sqrt(Math.max(0, 2 * p * p + 2 * q * q - r * r)); }, m3 = md(b, c, a), m2 = md(a, b, c), m1 = md(a, c, b);
    var ayk = s[2] >= 1.5 && s[1] > 2.5 * Math.max(s[0], 0.2) ? (s[0] === a ? 3 : s[0] === b ? 1 : 2) : 0; return { yol: m3, ucte: m3 / 3, enUzak: 2 / 3 * Math.max(m1, m2, m3), aykiri: ayk }; }
  function ucYon() {
    var p = pencere("🎯 3 yönden git"), g = p.querySelector(".govde"), tik = null, sonM = null, sesT = 0, olcum = null;
    if (!(window.SI && SI.anlik) && navigator.geolocation) wid = navigator.geolocation.watchPosition(function (q) { sonG = { lat: q.coords.latitude, lon: q.coords.longitude, acc: q.coords.accuracy, t: Date.now() }; }, function () {}, { enableHighAccuracy: true, maximumAge: 0, timeout: 20000 });
    addEventListener("deviceorientationabsolute", pusD); addEventListener("deviceorientation", pusD);
    p.kapan = function () { clearInterval(tik); tik = null; if (wid != null) { navigator.geolocation.clearWatch(wid); wid = null; } removeEventListener("deviceorientationabsolute", pusD); removeEventListener("deviceorientation", pusD); };
    var secim = function () {
      clearInterval(tik); tik = null; olcum = null; var kon = null; try { kon = typeof konum !== "undefined" && konum && isFinite(konum.lat) ? konum : null; } catch (e) {}
      g.innerHTML = '<div class="bz">Hedefe üç ayrı yönden yürü, her varışta yere bir taş koy. Üç taşın ortası hedeftir.</div>' + (U.h ? '<div class="dg"><button class="y" data-dev>▶ ' + esc(U.h.ad) + " hedefine git</button></div>" : "") +
        '<label>Koordinat yapıştır<input data-k inputmode="text" placeholder="41.311081, 69.240562"></label><div class="dg"><button data-kul>✔ Bu koordinata git</button><button data-bur>📍 Durduğum yeri hedef yap</button>' + (kon ? "<button data-kon>🚩 Çekimin başlangıç köşesi</button>" : "") + '</div><div data-m style="margin-top:8px"></div>';
      var q = function (s) { return g.querySelector(s); }; if (q("[data-dev]")) q("[data-dev]").onclick = git;
      q("[data-kul]").onclick = function () { var m = q("[data-k]").value.match(/(-?\d{1,3}\.\d+)\s*[,; ]\s*(-?\d{1,3}\.\d+)/); if (!m || Math.abs(+m[1]) > 90 || Math.abs(+m[2]) > 180) { q("[data-m]").textContent = "Koordinatı şöyle yaz: 41.311081, 69.240562"; return; } hedefKur({ lat: +m[1], lon: +m[2], ad: "Koordinat" }); git(); };
      if (kon) q("[data-kon]").onclick = function () { hedefKur({ lat: kon.lat, lon: kon.lon, ad: "Başlangıç köşesi" }); git(); };
      q("[data-bur]").onclick = function () { if (olcum) return; olcum = { L: [], t0: Date.now(), sonT: 0 }; soyle("Hedefin üstünde kıpırdamadan dur");
        tik = setInterval(function () { var s = gps(), e = q("[data-m]"); if (!e) return; if (s && s.t !== olcum.sonT) { olcum.sonT = s.t; olcum.L.push(s); } var kal = Math.ceil(15 - (Date.now() - olcum.t0) / 1000);
          if (kal > 0) { e.textContent = "Kıpırdama… " + kal + " sn · " + olcum.L.length + " ölçüm" + (s ? " · hata payı ±" + Math.round(s.acc) + " m" : " · GPS bekleniyor"); return; }
          clearInterval(tik); tik = null; var L = olcum.L; olcum = null; if (L.length < 3) { e.textContent = "GPS gelmedi. Açık havada tekrar dene."; return; }
          var w = 0, la = 0, lo = 0; L.forEach(function (x) { var k = 1 / Math.pow(Math.max(1, x.acc || 10), 2); w += k; la += k * x.lat; lo += k * x.lon; }); hedefKur({ lat: la / w, lon: lo / w, ad: "Kaydettiğim yer" }); soyle("Hedef kaydedildi"); secim(); }, 500); };
    };
    var git = function () {
      clearInterval(tik); sonM = null; if (U.tas.length >= 3) { bitis(); return; }
      g.innerHTML = '<div class="bz"><b>' + esc(U.h.ad) + "</b> · " + U.h.lat.toFixed(6) + ", " + U.h.lon.toFixed(6) + '</div><div data-n style="text-align:center;font-size:17px;font-weight:700;margin-top:10px"></div><svg viewBox="-60 -60 120 120" style="display:block;width:min(56vw,240px);margin:6px auto"><circle r="56" fill="#101f30" stroke="#38bdf8" stroke-width="2"/><g data-ok><path d="M0-46L26 8L9 3L9 40L-9 40L-9 3L-26 8Z" fill="#38bdf8" stroke="#fff" stroke-width="2"/></g></svg><div data-u style="text-align:center;font-size:44px;font-weight:800;line-height:1.1"></div><div data-y style="text-align:center;font-size:16px;margin-top:4px"></div><div data-a style="text-align:center;color:#fbbf24;margin-top:4px"></div><div class="dg"><button class="y" data-tas style="min-height:56px;font-size:17px"></button></div><div class="dg"><button class="g" data-geri>↩ Son taşı geri al</button><button class="g" data-bas>Hedefi değiştir</button></div>';
      var q = function (s) { return g.querySelector(s); };
      q("[data-bas]").onclick = secim; q("[data-geri]").onclick = function () { U.tas.pop(); U.uzak = null; ciz(); };
      q("[data-tas]").onclick = function () { var s = gps(); if (!s) { soyle("G P S yok"); return; } var f = fark(s, U.h), sinir = Math.max(3, Math.min(8, (s.acc || 5) * 0.5)); if (f.m > sinir) { q("[data-a]").textContent = "Hedefe daha " + vir(f.m, 1) + " m var. Önce oku izle."; soyle("Daha varmadın"); return; }
        var yon = U.uzak; if (yon == null) { q("[data-a]").textContent = "Önce hedeften en az 8 m uzaklaş, sonra gel."; soyle("Önce uzaklaş, sonra gel"); return; }
        if (U.tas.some(function (t) { return ac(t.yon, yon) < 50; })) { q("[data-a]").textContent = "Bu yönden zaten geldin. Uzaklaş, başka yönden gel."; soyle("Bu yönden zaten geldin"); return; }
        U.tas.push({ yon: yon, acc: s.acc }); U.uzak = null; sonM = null; if (U.tas.length === 3) { soyle("Üç taş tamam. Aralarını metreyle ölç."); bitis(); } else { soyle(U.tas.length + ". taş tamam. En az on metre uzaklaş, başka yönden gel."); ciz(); } };
      var ciz = function () {
        if (!q("[data-n]")) return; var n = U.tas.length, s = gps(), am = q("[data-a]"); if (am.textContent !== am._m) { am._m = am.textContent; am._t = Date.now(); } else if (am._m && Date.now() - am._t > 6000) am.textContent = ""; q("[data-tas]").textContent = "🪨 " + (n + 1) + ". taşı koydum"; q("[data-geri]").style.display = n ? "" : "none";
        if (!s) { q("[data-n]").textContent = "GPS bekleniyor… açık havada dur"; q("[data-u]").textContent = "–"; q("[data-y]").textContent = ""; q("[data-ok]").style.opacity = 0.2; return; }
        var f = fark(s, U.h); if (f.m >= 8) U.uzak = f.az;   /* geliş yönü = en son 8 m dışındayken hedefe bakılan yön */
        var boy = U.tas.map(function (t) { return t.yon; }), oneri = n === 1 ? (boy[0] + 120) % 360 : n === 2 ? [0, 45, 90, 135, 180, 225, 270, 315].sort(function (a, b) { var m = function (z) { return Math.min(ac(z, boy[0]), ac(z, boy[1])); }; return m(b) - m(a); })[0] : null;
        q("[data-n]").textContent = "Taş " + n + " / 3" + (n && U.uzak == null ? " · en az 10 m uzaklaş, " + yonAdi((oneri + 180) % 360) + " tarafından gel" : ""); q("[data-u]").textContent = vir(f.m, 1) + " m";
        var pv = pus != null && Date.now() - pusT < 3000, d = pv ? ((f.az - pus + 540) % 360) - 180 : f.az; q("[data-ok]").setAttribute("transform", "rotate(" + d.toFixed(0) + ")"); q("[data-ok]").style.opacity = 1;
        q("[data-y]").textContent = pv ? (Math.abs(d) < 15 ? "Düz git" : (d > 0 ? "Sağa dön " : "Sola dön ") + Math.round(Math.abs(d)) + "°") + " · hata payı ±" + Math.round(s.acc || 0) + " m" : yonAdi(f.az) + " yönünde (pusula yok, üst = kuzey) · hata payı ±" + Math.round(s.acc || 0) + " m";
        if (U.uzak != null && Date.now() - sesT > 6000 && (sonM == null || Math.abs(sonM - f.m) >= 1)) { sesT = Date.now(); sonM = f.m; soyle(f.m < 1.5 ? "Hedefin üstündesin, taşı koy" : Math.round(f.m) + " metre" + (pv && Math.abs(d) >= 15 ? d > 0 ? ", sağa" : ", sola" : "")); }
      }; tik = setInterval(ciz, 400); ciz();
    };
    var bitis = function () {
      clearInterval(tik); tik = null; var ha = Math.round(ortanca(U.tas.map(function (t) { return t.acc || 0; })));
      g.innerHTML = '<div class="bz"><b>Üç taş tamam.</b> Metreyle taşların arasını ölç, yaz.</div><label>1. ile 2. taş arası (m)<input data-1 inputmode="decimal"></label><label>2. ile 3. taş arası (m)<input data-2 inputmode="decimal"></label><label>1. ile 3. taş arası (m)<input data-3 inputmode="decimal"></label><div class="dg"><button class="y" data-h>Ortasını bul</button><button class="g" data-y>↻ Baştan</button></div><div data-s></div>';
      g.querySelector("[data-y]").onclick = function () { U.tas = []; U.uzak = null; git(); };
      g.querySelector("[data-h]").onclick = function () { var v = ["1", "2", "3"].map(function (i) { return sayi(g.querySelector("[data-" + i + "]").value); }), e = g.querySelector("[data-s]");
        if (v.some(function (x) { return x == null || x < 0; })) { e.innerHTML = '<div class="dk">Üç aralığı da yaz.</div>'; return; } var o = orta(v[0], v[1], v[2]); if (!o) { e.innerHTML = '<div class="dk">Bu üç ölçü bir üçgen yapmıyor. Birini yanlış ölçmüşsün, tekrar ölç.</div>'; return; }
        var a = v[0], c = v[2], b = v[1], x3 = a > 0 ? (a * a + c * c - b * b) / (2 * a) : 0, y3 = Math.sqrt(Math.max(0, c * c - x3 * x3)), P = [[0, 0], [a, 0], [x3, y3]], mx = Math.min(0, x3), Mx = Math.max(a, x3), k = 180 / Math.max(Mx - mx, y3, 0.1), X = function (x) { return 40 + (x - mx) * k; }, Y = function (y) { return 210 - y * k; }, ox = (a + x3) / 3, oy = y3 / 3;
        var tx = '<circle cx="' + X(ox) + '" cy="' + Y(oy) + '" r="9" fill="#ef4444" stroke="#fff" stroke-width="3"/>';
        e.innerHTML = '<svg viewBox="0 0 260 245" style="display:block;width:min(88vw,360px);margin:10px auto;background:#101f30;border-radius:10px"><path d="M' + P.map(function (q) { return X(q[0]) + " " + Y(q[1]); }).join("L") + 'Z" fill="none" stroke="#64748b" stroke-width="2"/><path d="M' + X(a / 2) + " " + Y(0) + "L" + X(ox) + " " + Y(oy) + '" stroke="#fde047" stroke-width="3"/>' + P.map(function (q, i) { return '<circle cx="' + X(q[0]) + '" cy="' + Y(q[1]) + '" r="12" fill="#94a3b8" stroke="#fff"/><text x="' + X(q[0]) + '" y="' + (Y(q[1]) + 5) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#0b1520">' + (i + 1) + "</text>"; }).join("") + tx + "</svg>" +
          '<div class="bz" style="font-size:16px"><b>Hedef (kırmızı):</b> 1. ve 2. taşın tam ortasında dur. Oradan 3. taşa doğru <b>' + vir(o.ucte) + " m</b> git.</div>" + (o.aykiri ? '<div class="dk"><b>' + o.aykiri + ". taş ötekilerden uzak.</b> O yönden bir kez daha gelip taşı yeniden koy.</div>" : "") +
          '<div style="margin-top:8px">Taşlar ortadan en çok ' + vir(o.enUzak) + " m uzakta. Telefonun GPS hata payı ±" + ha + " m; kazmadan önce bu çevreyi cihazla tara.</div>"; soyle("Bir ve ikinci taşın ortasında dur, üçüncü taşa doğru " + vir(o.ucte, 1) + " metre git"); };
    };
    secim();
  }
  function menu(kap) { stil(); kap.classList.add("kz"); kap.innerHTML = '<div class="dg" style="margin-top:0"><button data-d>⛏ Kazı defteri</button><button data-u>🎯 3 yönden git</button></div>'; kap.querySelector("[data-d]").onclick = defter; kap.querySelector("[data-u]").onclick = ucYon; }

  /* ---------- GPR hedefleri → Neden? ---------- */
  function gprHedef(r, sinif) {
    return r.gruplar.map(function (g) { var u = g.uyeler || [], en = u.length ? u.reduce(function (a, b) { return b.z > a.z ? b : a; }) : {}, gen = u.length ? Math.max.apply(0, u.map(function (a) { return a.genislik_m || 0; })) : 0, ds = u.map(function (a) { return a.d; }).filter(isFinite), dk = [], vh = u.filter(function (a) { return a.vH; });
      var h = r.hatlar.find(function (q) { return q.ad === en.hatAd; }), n = g.hatlar.length;
      if (n === 1 && r.hatlar.length > 1) dk.push("yalnız bir hatta görünüyor"); if (r.penD && g.d > 0.9 * r.penD) dk.push("sinyalin zayıfladığı derinlikte"); if (h && en.x_m != null && (en.x1_m <= 0.1 || en.x2_m >= h.L - 0.1)) dk.push("iz hattın ucunda, yarım kalmış olabilir"); if (/varsay/.test(r.vKay)) dk.push("toprak hızı varsayılan değer, derinlik kayabilir"); if (/^TAHM/.test(r.uzKay)) dk.push("hat uzunluğu varsayıldı");
      var s = [["Derinlik", "≈" + vir(g.d) + " m" + (ds.length > 1 && Math.max.apply(0, ds) - Math.min.apply(0, ds) >= 0.05 ? " (hatlarda " + vir(Math.min.apply(0, ds)) + "–" + vir(Math.max.apply(0, ds)) + ")" : "")], ["Yer", "X " + vir(g.X) + " m, Y " + vir(g.Y) + " m"], ["Yansıma gücü", vir(g.z, 1) + " (gürültü birimi; zemin 0, eşik " + vir(h && h.esik || 5, 1) + ")"], ["Çekimin en güçlüsüne göre", "%" + Math.round(100 * g.z / r.zRef)]];
      if (gen > 0) s.push(["Hat boyunca genişlik", vir(gen) + " m"]); s.push(["Göründüğü hat", n + " / " + r.hatlar.length + " (" + g.hatlar.join(", ") + ")"], ["Şekil", g.sekil || en.sekil || "–"]); if (vh.length) s.push(["Hiperbolden hız", vir(ortanca(vh.map(function (a) { return a.vH; })), 3) + " m/ns"]); if (en.cinlama != null) s.push(["Çınlama (alt alta tekrar)", vir(en.cinlama, 0)]); s.push(["Tip tahmini", g.tip]);
      return { no: String(g.no), yer: vir(g.X) + "/" + vir(g.Y), d: g.d, derinYazi: "≈" + vir(g.d) + " m", guc: sinif(g.z, r.zRef), gen: gen, kat: g.z, tur: g.tip, sat: s, dikkat: dk }; }); }
  /* ---------- GR-4 (GPR OTOMATİK içinde açılan dosya) ---------- */
  function gr4Hedef(r) { var tum = [].concat.apply([], r.S.map(function (q) { return Array.from(q); })).filter(isFinite), zem = ortanca(tum), dx = r.xs.length > 1 ? Math.abs(r.xs[1] - r.xs[0]) : 0, dy = r.ys.length > 1 ? Math.abs(r.ys[1] - r.ys[0]) : 0;
    return r.an.map(function (a) { var v = r.S[a.by] && r.S[a.by][a.bx], dk = [], dv = isFinite(a.derinlik) && a.tur !== "genis", ex = r.yon ? r.yon.ex : "X", ey = r.yon ? r.yon.ey : "Y";
      if (a.derinAcik) dk.push("iz alanın dışına taşıyor, daha derin olabilir"); if (a.kenar) dk.push("iz alanın kenarında, yarım kalmış olabilir"); if (a.tur === "nokta") dk.push("tek nokta: üstünde bir kez daha ölç"); if (a.tur === "esikalti") dk.push("eşiğin altında, çok zayıf");
      var s = [["Derinlik", dv ? (a.derinSinir ? "en çok " : "≈") + vir(a.derinlik) + " m" : "bu izden hesaplanamıyor"], ["Yer", (a.hucre ? "hücre " + a.hucre + ", " : "") + ex + " " + vir(a.X) + " m, " + ey + " " + vir(a.Y) + " m"]];
      if (isFinite(v)) s.push(["Ölçülen değer", vir(v, 1)], ["Zemin (ortanca)", vir(zem, 1)], ["Zeminden fark", (v - zem > 0 ? "+" : "") + vir(v - zem, 1)]); if (!r.seyrek && isFinite(a.z)) s.push(["Gürültüye göre güç", vir(a.z, 1) + " kat"]);
      if (a.alan > 0) s.push(["Boyut", a.alan + " nokta" + (dx && dy ? " (≈" + vir(a.alan * dx * dy) + " m²)" : "")]); if (isFinite(a.fwhm)) s.push(["Yarı genişlik", vir(a.fwhm) + " m"]); if (isFinite(a.modelZ)) s.push(["2. yöntem (model)", "≈" + vir(a.modelZ) + " m"]); s.push(["İşaret", a.isaret > 0 ? "zeminden yüksek" : "zeminden düşük"], ["Artı–eksi çift", a.dipol ? "var" : "yok"]);
      return { no: String(a.no), yer: a.hucre || vir(a.X) + "/" + vir(a.Y), d: dv ? a.derinlik : NaN, enCok: !!a.derinSinir, derinYazi: dv ? (a.derinSinir ? "≤" : "≈") + vir(a.derinlik) + " m" : "derinlik ?", gen: isFinite(a.fwhm) ? a.fwhm : 0, kat: a.z, tur: a.isaret > 0 ? "yüksek iz" : "düşük iz", sat: s, dikkat: dk }; }); }
  /* ---------- GR-4 ÇEKİM: izAnaliz() sonucu ---------- */
  function izHedef(A) { var V = [].concat.apply([], A.SG).filter(function (v) { return v === v; }), md = ortanca(V), sig = 1.4826 * ortanca(V.map(function (v) { return Math.abs(v - md); }));
    return A.T.map(function (t, k) { var v = A.SG[t.y][t.x], c = Object.keys(A.sahip).filter(function (q) { return A.sahip[q].k === k; }).map(function (q) { return q.split(",").map(Number); }); if (!c.length) c = [[t.x, t.y]];
      var o = A.sahip[t.x + "," + t.y], b = o && o.k === k ? o : null, xs = c.map(function (q) { return q[0]; }), ys = c.map(function (q) { return q[1]; }), en = (Math.max.apply(0, xs) - Math.min.apply(0, xs) + 1) * A.a, by = (Math.max.apply(0, ys) - Math.min.apply(0, ys) + 1) * A.a, f = v - A.zemin, dk = [], ust = /^≤/.test(t.yaz), d = b && b.cm != null ? b.cm / 100 : NaN;
      if (c.some(function (q) { return q[0] === 0 || q[1] === 0 || q[0] === A.w - 1 || q[1] === A.h - 1; })) dk.push("iz alanın kenarında, yarım kalmış olabilir"); if (c.length === 1) dk.push("tek nokta: üstünde bir kez daha ölç"); if (t.sev === "çok zayıf") dk.push("çok zayıf, gürültü olabilir");
      var s = [["Derinlik", t.yaz === "?" ? "bu izden hesaplanamıyor" : t.yaz], ["Yer", "hat " + (t.x + 1) + " / nokta " + (t.y + 1) + " (x " + vir(t.x * A.a) + " m, y " + vir(t.y * A.a) + " m)"], ["Ölçülen değer", vir(v, 1)], ["Zemin (ortanca)", vir(A.zemin, 1)], ["Zeminden fark", (f > 0 ? "+" : "") + vir(f, 1)], ["Çevresinden fark", (t.ex > 0 ? "+" : "") + vir(t.ex, 1)], ["Zemin oynaması (σ)", vir(sig, 1) + (sig > 0 ? " · fark bunun " + vir(Math.abs(f) / sig, 1) + " katı" : "")], ["Boyut", vir(en, 1) + " × " + vir(by, 1) + " m, " + c.length + " nokta"], ["İz", (t.dusuk ? "düşük" : "yüksek") + ", " + t.sev]]; if (t.sinif) s.push(["±15 kuralı (G-Portal)", t.sinif]);
      return { no: String(k + 1), yer: "hat " + (t.x + 1) + "/nokta " + (t.y + 1), d: d, enCok: ust, derinYazi: t.yaz === "?" ? "derinlik ?" : t.yaz, guc: t.sev, gen: Math.max(en, by), kat: sig > 0 ? Math.abs(f) / sig : null, tur: t.dusuk ? "düşük iz" : "yüksek iz", sat: s, dikkat: dk }; }); }

  window.KAZI = { liste: liste, parmak: parmak, defter: defter, ucYon: ucYon, hedefKur: hedefKur, menu: menu, gprHedef: gprHedef, gr4Hedef: gr4Hedef, izHedef: izHedef, _orta: orta, _fark: fark, _U: U };
})();
