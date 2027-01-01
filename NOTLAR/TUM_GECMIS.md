# TÜM GEÇMİŞ — Xoliyor'un cihaz programları (Claude için: yeni sohbette ÖNCE bunu oku)

Son güncelleme: 17.12.2026 — site **Sürüm 204**

Bu klasör (NOTLAR) GitHub'da kalıcıdır, sohbet değişse de kaybolmaz.
Yeni sohbette "devam gpr" / "devam proton" denirse: buradaki dosyaları oku, bitmiş işleri tekrar yapma.

## Dosyalar
- `TUM_GECMIS.md` — bu dosya: tarih sırasıyla bütün istekler ve yapılanlar
- `GECMIS_VE_NOTLAR.txt` — kurallar, cihazlar, bilgisayarlar, özet
- `ARSIV_BILGI.txt` — ana arşiv zip'i ve tek tık kurulum
- `GPR_VIZYON_OKU_BENI.txt` — PC GPR VIZYON sürüm listesi

## Kullanıcının kuralları (hep geçerli)
- Sadece GERÇEK ölçüm gösterilir; hiçbir analiz/nokta uydurulmaz (müşteri önünde mahcup olmamak için).
- Kullanıcıya adım yaptırma: her şeyi hazır ver, o sadece çalıştırsın. Hep Türkçe yaz.
- Yeni özellik ve güncellemeleri SORMADAN ekle (telefon + PC + GitHub).
- Her yeni özellik her yerde çalışsın: canlı çekim, eski/açılan dosyalar, analiz, AR, telefon ve PC.
- Programlar kapatınca arkada çalışmaz, COM portunu tutmaz, birbirini engellemez.
- Cihaz bağlanınca program kendisi bağlanır; kaydederken klasörü ve adı kullanıcı seçer.
- Sahada fare yok: ekranlar kaydırmadan tek bakışta sığmalı.
- Tuşlar her programda aynı: S = başlat, Q = durdur, R = kaydet.
- Sürüm numarası ekranda görünsün, her sürümde ne değiştiği yazılsın.
- SURUMLER klasöründe son 3 yedek kalsın.
- Dünyada çıkan yeni yöntemleri takip et, programlara uygun olanları ekle.
- Kullanıcı unutabilir — Claude unutmamalı: her yeni istek bu dosyaya eklenir.

## Bilgisayarlar
- Eski PC **DESKTOP-PT9UQ38** (kullanıcı Ali; Proton COM3, GPS COM9). GPR işleri için ana PC.
- **alfa-620c** (kullanıcı torkp; OneDrive\Desktop; Proton COM6, GPS COM8).
- **"alfa 2"** (de alfa-620c görünür, kullanıcı torkk) — yeni; kurulum klasörü Downloads\PROGRAMLAR_KURULUM_07-12-2026 (HEPSINI_KUR.bat) hazır.
- desktop-v147vaf = OĞLUNUN bilgisayarı, orada çalışma.

## Cihazlar
Proton ELIC (BRN-I KOP 4S CLASS; tüpler S10, S13, S14, S15), Tork GPR, Groundtech GR-4 Dual, Minelab Vanquish 540 Pro.
Telefon: Samsung Galaxy S25 Ultra (ARCore var). İş akışı: Proton/GR-4 yeri bulur → GPR doğrular → Vanquish demir mi → Proton pinpoint.
Aranan: demir dışı metal (altın, gümüş, bakır); demir = çöp. Cihazların kullanımını Claude kendisi öğrensin, tekrar sormasın.

---

## GPR — tarih sırası

- GPR VIZYON (HTML + gpr_canli.py) Tork GPR için; PC'de masaüstü simgesi. Tek klasör: "GPR CLAUDE YANGI INTERNETSIZ SIMGE".
- 22.11: tuşlar S/R/Q Proton ile aynı.
- Test yeri Şehrisabz (kavanoz kapağı ~30-40 cm, kola kutusu ~80-90 cm).
- 23.11: beton zemin y1-y10 (9 m, 40 cm ara, zikzak) ve tahta zeminli oda x1-x10 (11 m, 40 cm ara) çekimleri (Desktop\Çekimler\23-11-2026).
- Telefon programı GPR OTOMATİK → ali19810214.github.io/gpr (bu depo).
- 29.11: Sürüm 15 (Çekim Haritası), Sürüm 16 (GR-4 zemin öğrenme, sesli derinlik), Sürüm 18 (GR-4 DEDEKTÖR ayrı program).
- İstekler: PI modunda demir / demir dışı ayrımı (G-Portal gibi), derin, canlı derinlik + 3D.
- 30.11: "koklatma" modu (bir metali öğret, 4-5 hedef yuvası). G-Portal 2.0.3 komutları → Sürüm 26.
- 30.11: çift ekran canlı çekim (üst 150 ns / alt 75 ns, elle seçilir, sadece gerçek ölçüm) → Sürüm 32; PC için de istendi.
- 02.12: GR-4 DEDEKTÖR'e AR ısı haritası → Sürüm 39; Canlı Çekim'e de AR → Sürüm 40.
- 03.12: bütün programlar ATILGAN ZEMİN / SGS / LMX200 gibi: canlı GPS izi, anomali noktaları, KML, derinlik dilimleri yerde; DURDUR'dan sonra direkt dilimler/5D; cihaz ve GPS bağlı mı sesli.
- 03.12: PC GPR VIZYON 3.44-3.45 (tam ekran radargram, Time Slice, cihaz ne kadar ölçtüyse o derinlik).
- 04.12: 3.46 hafif SGS tarzı 3D ("Şimdi süper"). Telefon: Sürüm 75 (AR), 76 (büyük harita canlı iz), 78 (internetsiz, hızlı, sürüm rozeti), 79 (planlı AR çekim: hat boyu/aralık gir), 80 (her cihazın SGY'sini açar, otomatik güncellenir), 81 (eski dosyalar her yerde), 82 (Voxler/Surfer dışa aktarım), 83 (gerçek uygulama gibi tam ekran), 85 (GPS güvenilmez uyarısı, AR'de hat metresi, AR'de canlı radargram).
- 07.12: Sürüm 88 (GPR 65, GR-4 59, Dedektör 54, Harita 52). Sürüm 89: ORTAK HARİTA (Proton + GPR KML). Sürüm 90-91 + PC 3.47-3.48: NET dilim / NET hacim (migrasyon, Hilbert, hiperbolden hız), analizde de; dx yanlış dosya düzeltmesi; filtre kutucukları.
- 07.12: Cevaplar — 4.12 BETON 5x10 iki ayrı çekim (3 hat + 5 hat); 02.12 GR-4 boru sığ.
- 07.12: **Sürüm 92** — GR-4 CANLI ÇEKİM 60 / GPR OTOMATİK 68: GR-4 "çukur deseni" (Lidya GR-4 test videosuna göre, sadece ölçülen ızgara değerleri). **GitHub'a yüklendi 07.12.2026.**
- Not: PC GPR VIZYON 3.48'de çukur deseni yok (GR-4'e özel, telefonda). "alfa 2"ye programlar henüz kurulmadı (HEPSINI_KUR.bat hazır).

## PROTON — tarih sırası (kısa)

- PROTON_CEKIM.py (Proton Cekim) — 1.1.x sürümleri; otomatik kalibrasyon, telefon GPS'i, harita, dedektör modu, Serbest mod (yön komutu yok), KML.
- 1.1.36'yı başka yapay zeka yaptı, tuşları bozdu → düzeltildi. Şimdi 1.1.40 iki PC'de (sesli komut, S/Q/R).
- Proton AR (Android APK, eski PC'de derlenir: PROTON_AR_DERLE.pyw) — kamera görüntüsü, hedefler yerinde sabit, PROTON PRO ikinci simge; son v4.2.
- PROTON PRO (Tepe Göz + orijinal Küre kopyası) 1.2 → 1.27: Küre/Sonar/3D Harita, termal, 5 sensör modu, sahte hedef korumaları (tüpsüz, yana yatırma, pusula sıçraması, tek tüp doyması), Tüp Bul, ham veri, orijinal görünüm, DEDEKTÖR, MENZİL 5-30 m, kapatınca portu bırakır.
- PROTON BİRLEŞİK (PRO + Cekim bir arada) 2.6. Üç program ayrı da kalıyor.
- Tüpler: sol ön S10, arka S13, orta ön S15, köşe S14 (gevşek temas, yerine oturtunca çalıştı). Yeni takılınca ~2 dk bekle, cihazda SIFIRLA.
- 23.11 çekimlerinin %88-95'i dönme kayması → KESİN nokta için 2 geçiş + iki yön şartı.
- Açık işler: lazer/lidar ham veri testi (sütun 11 mesafe mi?), S13 tüp/kablo şüphesi, telefon Proton AR'a PC 1.13-1.15 korumaları.

## Diğer
- TOPRAK DİRENÇ (rezistivite) telefon programı 1.3.0; PI dedektör (ESP32 + Nano), iki kutulu, çok frekanslı VLF planları (ARSIV_110/111'de).
- Büyük arşiv: ARSIV_111.zip ("alfa 2", Downloads\Telegram Desktop).

## 07.12.2026 05:53 — "alfa 2" (torkk) kurulumu
- İstek: hepsini değil, sadece Proton programı + GPR programı + ORTAK HARİTA kurulsun, bilgisayar iyice incelensin.
- SADECE_3_PROGRAM_KUR.bat (Downloads\PROGRAMLAR_KURULUM_07-12-2026) çalıştırıldı: Proton Cekim 1.1.40, GPR VIZYON 3.48, ORTAK HARİTA 1.0 → OneDrive\Desktop, 3 simge.
- Kontrol: Python 3.14 + paketler TAMAM, iki program da hatasız derleniyor, Bluetooth seri COM5/COM6 var, sorunlu aygıt yok, disk 49 GB boş.
- Eksik: GPR USB sürücüsü CH340 kurulu değil (masaüstünde CH341SER klasörü var). RAM 3.8 GB, boş sadece 0.5 GB → çekimde Telegram/Edge kapalı olsun.
- 05:58 "Hepsini sil": eski "GPR VIZYON" + "PROTON CEKIM" klasörleri ve bozuk "GPR PORTU BOSALT" kısayolu Geri Dönüşüm Kutusu'na atıldı. Önce eski Proton kalibrasyon.json (tüp katsayıları) ve CEKIM_YERLERI_ARSIV.csv yeni Proton klasörüne taşındı.

## 07.12.2026 12:30 — GPR yenilikleri kontrol + Sürüm 93
- İstek: "GPR'ye eklediğin yeni şeyleri kontrol et, nasıl çalışıyor".
- PC GPR VIZYON 3.48 ("alfa 2"): gerçek 1_150ns…GPR_203657 SGY dosyalarıyla test edildi: açılıyor, ANALİZ ET, Radargram, Anomaliler, Kesitler, 3D, Tüm hatlar, Harita — hata yok; NET kutuları (5D "NET dilim", 3D "NET") açık. gpr_canli.py hatasız derleniyor. Canlı çekim cihazsız denenemedi.
- Telefon ÇUKUR DESENİ (S92) testi: Lidya örneği doğru (çukur + 114/104). HATA bulundu: tek düzgün izde yan hücre "aynı izde iki tepe" diye yazılıyordu (uydurma uyarı); demirin ters kutbu 2 hücre uzaktaysa "çift kutup" denmiyordu.
- Düzeltme = site Sürüm 93 (GR-4 CANLI ÇEKİM 61, GPR OTOMATİK 69), GitHub'a yüklendi. Testler: gürültü → hiçbir şey, tek iz → uyarı yok, demir → çift kutup, Lidya → çukur + iki tepe.
- PROTON BİRLEŞİK "alfa 2"de vardı ama simgesi yapılmamıştı; BIRLESIK_SIMGE_EKLE.bat hazırlandı (Downloads\PROGRAMLAR_KURULUM_07-12-2026).

## 07.12.2026 12:50 — "alfa 2" PROTON BİRLEŞİK açılmıyordu
- Belirti: PROTON_BIRLESIK.pyw'ye çift tıklayınca açılıp hemen kapanıyor; .html'e tıklayınca sadece Edge'de sayfa (köprüsüz, "COM3 bağlı değil").
- Sebep: bu bilgisayarda .pyw dosyaları Python'a bağlı değil (assoc .pyw yok). Program hatasız.
- Çözüm: masaüstü + Başlat'a "PROTON BIRLESIK" simgesi (pythonw ile, BIRLESIK_SIMGE_EKLE.bat). Denendi: B2.6.1 köprü açıldı, pencere geldi, Proton kapalıydı (COM6 semafor zaman aşımı = cihaz kapalı).
- Ek: PYW_DUZELT.bat (Downloads\PROGRAMLAR_KURULUM_07-12-2026) .pyw'leri kullanıcı düzeyinde pythonw'ye bağlar (henüz çalıştırılmadı).

## 07.12.2026 18:30 — PI DEDEKTÖR "RUBEZH TİPİ" (sürüm 1.9)
- İstek: PI dedektör basit olsun, Svarog Rubezh (Сварог Рубеж) / Golden Mask gibi; ekransız, az düğme, sıfırla butonu, toprak takibi, küçük çöp ayıklama, derine insin, her metale ötsün.
- Elinde: Arduino UNO, ESP32, ZK-1002 yükselteç, pertinaks 9x15, GX16 fişler, 12 V 5 Ah akü, 38 cm bobin, Cobra 5500 kutusu (paneli kullanılıyor, kartı değil), VC17B+ multimetre.
- Alındı (hepsi + yedek): LM2596, IRF9640, TC4426 (TC4429 bulunamadı; TC4427 yedek), NE5534, ICL7660, 2N2222, dirençler/kondansatörler, 1x1 m çerçeve bobin malzemesi.
- Tasarım datasheet'lerle kontrol edildi; güvenlik: D9 → GND 10 kΩ.
- Kod sürümleri: 1.5 kalın/ince ses, 1.6 parazit (50 Hz, otomatik eşik), 1.7 zemin değişince (toprak/beton/asfalt) kendini sıfırlar, 1.8 tuğla/seramik filtresi (BALANCE 2 sn öğret), 1.9 ALTIN "di-du" sesi (YUKARI 2 sn öğret) + tuğla payını çıkarır (tuğla/küp içindeki metale öter).
- Yapılamayan: demire ayrı ses (PI'de güvenilir değil → VLF cihazı).
- Sırada: parça fotoğrafları kontrol, bobin ohm ölçümü, LM2596 5 V, UNO'ya yükleme, ilk deneme. Sonra: ESP32 Bluetooth ile telefon ekranı (sinyal, hedef türü, akü, GPS/Çekim Haritası).
- Dosyalar: PI_DEDEKTOR/ klasörü (kod, 5 bağlantı resmi, Rusça listeler, 13 parça fotoğrafı ELIMDEKILER_FOTOGRAFLAR, Rubezh videosu REFERANS, YAPILACAKLAR_VE_TUM_ISTEKLER.txt). Aynısı PI_SOHBET_07122026.zip olarak sohbette.

## 07.12.2026 18:35 — BİLGİSAYAR AÇILINCA YAPILACAKLAR (açık iş)
- İstek: bütün arşivler GitHub'a ("hepsini, ne varsa, aradığımızda bulabileyim"). ARSIV_110 (eski PC, GPR CLAUDE YANGI INTERNETSIZ SIMGE), ARSIV_111 ("alfa 2", Downloads\Telegram Desktop) ve bilgisayarda bulunan diğer tüm ARSIV_*.zip. GitHub'da şu an hiç zip yok (taranıp kontrol edildi). 100 MB üstü parçalara bölünüp ARSIVLER/ klasörüne.
- PI_SOHBET_07122026.zip → yeni ARSIV_112.
- Parçalar takılınca PI_RUBEZH_NANO.ino 1.9 UNO'ya yüklenecek.
- Ayrıntı: PI_DEDEKTOR/BILGISAYAR_ACINCA_YAPILACAKLAR.txt

## 07.12.2026 19:05 — PI parçaları geldi, kontrol (kod 2.0)
- Fotoğrafla doğrulandı: TC4426 EPA (Microchip), TC4427 (yedek), IRF9640 x2 (Vishay), NE5534P (TI), ICL7660 CPA x2, KSP2222A (=2N2222), TMB12A12 12 V aktif buzzer, 1N4148, sigortalar + klipsler, TO-220 soğutucular, DIP-8 soketler, GX16'lar, 2 W dirençler, FNIRSI DSO152 osiloskop, mini-USB kablo, makaron.
- Kod 2.0: BUZZER_AKTIF = 1 (TMB12A12, +12 V'tan, SOUND potu seri, 1N4148 ters paralel). Resim 6 = direnç renk tablosu.
- Fotoğrafta görülmeyen: LM2596, kondansatörler (1000 µF, 10 µF, 100 nF), sigorta değeri (2 A?).

- 07.12.2026 19:26: bobin olculdu = ~0.4 ohm (GX16 uclarindan). Mavi bantli eklemde diyot olabilir, acilip bakilacak (paralel diyot olcumde gorunmez).
- 07.12.2026 19:31: bobin ek kutusunda 3 direnc (bobine paralel sonumleme) vardi; bizim devrede sokulecek, sonumleme kartta 470 ohm.
- 07.12.2026 20:29: bobin gercek direnci 2,7 ohm (onceki 0,4 = ek kutusunda kisa devre). Fis tarafi kablo OL (saglam).
- 07.12.2026 20:31: fisten tam olcum 2,8 ohm -> bobin+kablo saglam, Adim 1 tamam. Siradaki LM2596 5,0V.

## 13.12.2026 — site Sürüm 94–104 (özet, index.html notlarında ayrıntı)
- 94 Proton Tarama Asistanı · 95 GR-4 AR'da ▶ Çekimi başlat · 96 uydu haritası gri karo düzeltme · 97 GR-4 yarı-genişlik derinlik · 98 GR-4 veri bekçisi · 99 Euler N=3 derinlik + SVD arka plan · 100 bütün hedefler listesi · 101-102 metal ayrımı (sonra kaldırıldı, bobinde zaten var) · 103 bekçi bobini kesmez, demir susturmada zayıf sinyal öter · 104 yüzdeli tür tahmini + 10 hedef.

## 13.12.2026 13:15 — GR-4 DEDEKTÖR 60 (site Sürüm 105)
- İstek: GR-4 bobini büyük derin cisimleri (betonun içindeki büyük DEMİR boru) zor görüyor, ~1 m'de zar zor; bobini biraz kaldırınca hiç görmüyor; ayıramıyor. Derinlik tahmini istendi (cismin boyuna göre, dönen sinyalden). Kullanıcı 1,5–2 m bekliyor.
- Sebep (kodda): güç 250 altı ölçümler türe hiç katılmıyordu ("ZAYIF — yaklaştır"); eşik altı yavaş geniş sinyal hiç ötmüyordu; bobinde derinlik ölçümü yoktu.
- Yapılan: (1) derin/büyük kanal (0,6 sn yumuşatma, zemin 20 sn izleme, eşik 4σ) → "⬇ DERİN / BÜYÜK SİNYAL", kalın kesik ses; (2) 🧪 Derin ayrım öğret (boştaki güç/ferro çıkarılır, Δferro/Δgüç eğimi; cihaz ayıramıyorsa söyler, tür uydurmaz; localStorage gr4DerinAyrim); (3) 📏 Derinlik + boyut ölç (yerde · 20 cm · 40 cm; model A=K(a²+(d+h)²)^(-n/2); küçük n=6 / boru n=5 / büyük n=3; 3 noktalı çözüm güvenliyse tek değer); bobin çapı ayarı (varsayılan 30 cm — GR-4 bobininin gerçek çapı ölçülüp seçilmeli).
- Sanal test: eski eşiğin ~4 kat altı sinyal yakalandı; boş toprakta 25 sn yanlış alarm yok; 80 cm boru → "boru ise ≈ 85 cm"; ayıramayan cihaz senaryosunda tür söylemedi.
- Dürüst sınır: program bobinden gelmeyen sinyali yaratamaz; derin kanal ~%30-40 daha derin yakalar. 1,5–2 m için büyük çerçeve bobin (PI'nin 1x1 m bobini) ya da GPR.
- Kaynak: araclar/ayrim.js, hedef.js, kesif.js programdaki (58-59) hâliyle eşitlendi; yeni araclar/bobin_mat.js; dedektor_yap.py onu da ekler.
- Sahada denenecek: kalibrasyon → borunun üstünden geçiş (DERİN yazısı) → 🧪 boru + alüminyum ile öğret → 📏 ölç.

## 13.12.2026 13:35 — GR-4 DEDEKTÖR 61 (site Sürüm 106)
- Kullanıcı: kaldırma testi yerine NORMAL GEZDİRİRKEN derinlik görsün ("20, 60, 80 cm" yazsın, %100 olmasa da); sonra "ikisi de olsun".
- Yapılan: gezdirirken mavi "📏 ≈ X cm" + sinyal bitince sesli. Referans: (1) HEDEF ÖĞRET artık amp7 (bobine ~7 cm'deki güç) kaydeder, tanınan hedefte n=6 ile; (2) 📐 Derinlik ayarı (bilinen cisim + metreyle uzaklık, büyük n=5 / küçük n=6; localStorage gr4DerinAyar); (3) 📏 Kaldırarak ölç duruyor, ayar yoksa otomatik derinliği kurar.
- Sanal test: 50 cm'de ayar → 60 cm ≈ 60, 90 cm ≈ 90; 120 cm'de sinyal gürültü altında (gösterilmez).
- Sahada: o demir borunun üstünde metreyle ölçüp 📐 ayar, sonra gezdir. Bobin çapı ayarını gerçek çapa göre seç. Eski öğretilmiş hedefler derinlik için yeniden öğretilmeli.

## 13.12.2026 13:50 — GR-4 DEDEKTÖR 62 (site Sürüm 107)
- Kullanıcı: bobin sallayınca kendi kendine ötüp konuşuyor; konuşmalar gitsin AMA toprak ayarı tuttu/tutmadı, bobin bağlı, yanlış parça (sensör/bobin) uyarısı kalsın. Metalin üstünde dururken derinliği göstersin (ayıramasa da). Ayrım: sadece demir / soy metal, altın-gümüş demesin, demir kapatınca sadece soy metale ötsün. Toprak, tuğla, taş, demir, soy metali tanısın. "Gerçek algıladığını söylesin, kafadan uydurmasın."
- Yapılan: konuşma süzgeci (sadece durum/adım); sallama eşiği (− yön oynamasından sigR/sigS, hızlı unutma); durunca derinlik kalır + 6 sn tutma; duz "toprak ayarı bozuldu" kapalı; karar %70 uyuşma şartı, ekranda DEMİR / SOY METAL + yüzde; HEDEF ÖĞRET ilk 4 yer Demir/Soy metal/Tuğla/Taş, tanınan tuğla/taş "TUĞLA / TAŞ" ve demir susturmada susar; demir sus = sadece soy metal öter; güçlü olay sonrası kuyruk derin sayılmaz.
- Sanal test: 20 sn sallama → sessiz; 70 cm'de 25 sn durma → 65-70 cm sürekli; demir/soy/tuğla doğru, öğretilmemiş → "tanınmadı"; boş toprak sessiz; ayıramayan cihaz → tür söylenmez.
- Dürüst sınır: küçük çöp ile büyük metal sadece güçten ayrılamaz (boy bilinmez); tuğla/taş tanıma öğretilen örneklere göre.

## 13.12.2026 14:10 — ARSIV_112_TAM_13-12-2026.zip
- İstek: full zip (telefon + bilgisayar + bu sohbet + PI son yazışmaları). Yapıldı; eski PC masaüstüne kondu. PI son durum NOTLAR/PI_SON_DURUM_09122026.txt (ADIM 40), bu sohbet NOTLAR/SOHBET_13122026_GR4_DEDEKTOR.txt.

## 13.12.2026 14:25 — GR-4 DEDEKTÖR 63 (site Sürüm 108)
- Kullanıcı: hâlâ derinliği konuşuyor; derinlik konuşmasın, sadece rakamla göstersin, diğer konuşmalar kalsın.
- Sebep: eski bobin (bbKonus) ve sensör derinlik ölçümü kendi konus() çağrısıyla söylüyordu. Çözüm: global konus() içinde santim/metre/derinlik/yaklaşık geçen her söz düşürülür (kaldır/tut talimatları hariç).

## 13.12.2026 14:37 — GR-4 DEDEKTÖR 64 (site Sürüm 109)
- Kullanıcı (ekran görüntüsü): 3 düğmeyi (Derinlik ayarı, Kaldırarak ölç, Derin ayrım öğret) kaldır. Cihaz her şeyi 60-70 cm gösteriyor, 1,5 m'deki cisimde de — neden?
- Sebep: bobinden sadece güç gelir; aynı güç büyük-derin ve küçük-sığ cisimden gelir; cihaz zayıf sinyali eşikte kestiği için (ekranda "boşta güç 0 · derin eşik 12") algılanan her hedef eşik civarı güçte → hep aynı derinlik. Gerçek ölçüm değil.
- Yapılan: 3 düğme, derinlik rakamı, bobin çapı ayarı gizlendi; eski gr4DerinAyar silinir. Kalan: derin/büyük sinyal, DEMİR/SOY METAL, tuğla/taş tanıma, konuşma süzgeci.
- Gerçek derinlik için: GR-4 3D sensör çekimi (ızgara, yarı-genişlik + Euler) ya da GPR.

## 13.12.2026 15:20 — GR-4 DEDEKTÖR 65 (site Sürüm 110)
- Kullanıcı: 25-30 cm'deki kavanoz kapağını bobin çekiminde 55-70 cm gösteriyor. Eşiği 12 yerine 8-9 / 15-16 yapsak değişir mi? (Cevap: eşik derinliği değiştirmez; 8'e inmek ~%8 derinlik, daha çok boşa ötme; cihaz zayıf sinyali kendi kesiyor.)
- Sebep: bobinde derinlik güçten hesaplanıyordu (ana ekranda S64'te kaldırıldı; eski bobin bbDerinlik hâlâ vardı). bbDerinlik kapatıldı. gr4.html bobin verisi okumaz (çekim = 3D sensör).
- Elle eşik seçimi (8/12/16) teklif edildi, cevap bekleniyor.

## 13.12.2026 15:57 — GR-4 DEDEKTÖR 66 (site Sürüm 111)
- Kullanıcı: eşik seçimini ekle; biraz daha derine insin (güçlendir); demir / soy metal ayrımı iyi olsun, her tuğlaya ötmesin, parazitsiz çalışsın.
- Yapılan: Derin eşik (Oto/8/12/16/20, sallama payı kE 3/4/5/6), 3 ölçüm ortancası + 2 ardışık ölçüm şartı, derin kanal süzgeçli, öğretilen tuğla/taş her zaman sessiz.
- Dürüst sınır: cihaz zayıf sinyali kendi kesiyor (boşta güç 0); 8 eşiği ancak biraz daha derin (~%8). Daha fazla derinlik = daha büyük bobin.

## 13.12.2026 16:11 — GR-4 DEDEKTÖR 67 (site Sürüm 112)
- Kullanıcı: tuğlaya ötmüyorsa, yerin altındaki küpün içindeki altın/gümüş/bakır sikkelere öter mi?
- Bulunan risk: tanınan tuğla ID'si soy metale yakınsa içindeki sikke de susabilirdi; "küp" adı susturma listesindeydi. Düzeltme: mineral susturma sadece cihaz kararı SOY METAL değilse; "küp" listeden çıktı.

## 13.12.2026 16:36 — GR-4 DEDEKTÖR 68 (site Sürüm 113)
- Kullanıcı: Nokta Makro Legend folyo/kapakları kesiyor (ötmüyor), demiri gösteriyor — araştır, bizimkine yapılabilir mi?
- Araştırma: Legend eşzamanlı çok frekanslı VLF (4/10/15/20/40 kHz), Target ID + notch ayrım (park modunda 11'e kadar ID reddi demir+folyo), Iron Filter, FerroCheck, kapak reddi. GR-4 bobin tek ölçü (ferro/güç) verir → çok frekans/FerroCheck/kapak reddi yapılamaz; notch yapılabilir.
- Yapılan: HEDEF ÖĞRET her hedefe 🔊/🔇 (sus); bobinde tanınan 🔇 hedef ötmez. Not: altın folyoya yakın.

## 13.12.2026 16:50 — PI kod 2.1 KENARDA + Minelab araştırması
- Kullanıcı: bizim PI kaç Hz? (450 Hz, 100 µs darbe, 12-50 µs gecikme, 2 örnek, ALTIN sesi var). Altına öten Hz? (PIde frekans değil sönüm hızı). Kod 2.1i hazırla kenara koy; Minelabı araştır.
- Yapılan: PI_DEDEKTOR/3_KOD/KENARDA_2_1 (kısa+uzun darbe, 3 örnek, DEMİR ÖĞRET = AŞAĞI 2 sn, homurtu sesi, seri fo/sk/dr). PI_DEDEKTOR/MINELAB_ARASTIRMA_13122026.txt. UNOya YÜKLENMEDİ: önce kart + 2.0 testi.

## 13.12.2026 17:00 — Lorenz / Garrett / Whites araştırması
- Kullanıcı: Lorenz Z1/Z2 ve dünyanın en derin/ayrımı güçlü dedektörlerini araştır, işe yarayanı ekle.
- Eklendi: kod 2.1 BÜYÜK BOBİN MODU (A2-GND teli: 200/60 µs, 225 Hz). Notlar PI_DEDEKTOR/MINELAB_ARASTIRMA_13122026.txt (EK).

## 13.12.2026 17:02 — Demire hiç ötmesin
- Kullanıcı: en önemlisi at nalı, çivi, eski demir boşuna kazdırmasın; soy metali iyi ayırsın; demire hiç ötmemesi daha iyi.
- PI 2.1: DEMIR_SESSIZ=1 (öğretilen demire hiç ötmez). GR-4 için öneri: HEDEF ÖĞRETte "At nalı" + "Çivi" öğret ve 🔇 KES; Demir sesi kapalı.

## 14.12.2026 00:18 — GR-4 CANLI ÇEKİM 70 / DEDEKTÖR 69 (site Sürüm 114)
- Kullanıcı (ekran görüntüsü, GR-4 CANLI ÇEKİM 69): üstteki veri sayılarını resmin (ızgara haritası) üzerine tam yerine yerleştir.
- Yapılan: izgaraSayilari() — her ölçülen noktanın ham/16 değeri noktanın altına (beyaz, siyah kenarlı); hücre <27 px ise tam sayı, <13 px ise yazılmaz. gr4.html + dedektor.html ızgarası.

## 14.12.2026 00:21 — GR-4 CANLI ÇEKİM 71 (site Sürüm 115)
- Kullanıcı: bir tuşa basınca sayıların yerine derinlik çıksın: hangisi kaç metre/santimde.
- Yapılan: 📏 Derinliği göster / 🔢 Sayıları göster düğmesi; hedefBul ile bütün hedefler, her birine yarıGenDerin (+ modelDerin) → haritada "N) ≈X cm" etiketi ve liste. Dar izde "≤" (en çok). Deneme: 60 cm → 55 cm, 25 cm → ≤30 cm.

## 14.12.2026 00:25 — site Sürüm 116
- Kullanıcı: sayılara göre metal olan yere işaret koy; güncellemede 69 → 70 → 71 değiştiğini anlamam gerek.
- Yapılan: izgaraHedefIsaret (sarı ▲ + numara, hedefBul); surumGosterJs şeridi: "Sürüm eski → yeni" büyük, aradaki sürümlerin değişiklik listesi (sayfa içi DEG haritası), TAMAM düğmesi (gr4 + dedektor). KURAL: her yeni sürümde DEG haritasına satır ekle.

## 14.12.2026 00:35 — site Sürüm 117 (DÜZELTME + TAM DENETİM)
- Kullanıcı: "sürümler değişmiyor, işi yarım bıraktın"; "her şeyi baştan sonuna tek tek inceleyen bir denetim ekle".
- Hata: s116'da gr4.html ve dedektor.html değişti ama rozet numaraları (71 / 69) artırılmadı → telefonda numara değişmedi, "Sürüm eski → yeni" şeridi hiç çıkmadı. Ayrıca gpr/index/harita/gr4/dedektor'da "Program güncellendi: Sürüm N açık" yazısı eski sabit numaradaydı; sw.js "yeni sürüm indi" bildirimi sayfadaki ilk "Sürüm N" yazısını alıyordu (yanlış numara).
- Yapılan: GR-4 CANLI ÇEKİM 72, GR-4 DEDEKTÖR 70 (DEG şeridine satır), GPR OTOMATİK 73, ÇEKİM HARİTASI 53, menü 117. "güncellendi" yazıları rozetten okunuyor; sw.js rozetteki numarayı söylüyor.
- YENİ: araclar/tam_denetim.py — HER YÜKLEMEDEN ÖNCE ZORUNLU. 10 sayfanın hepsini tek tek: sürüm arttı mı, DEG satırı, menü değişiklik listesi + sw notu, sw dosya listesi, script sözdizimi (node), gerçek Chromium'da açılış + JS hatası, ekrandaki rozet, güncelleme şeridi gerçekten çıkıyor mu, eski sabit numara. Eski (s116) duruma karşı çalıştırıldı: 4 hatayı yakaladı.
- KURAL (her sohbette): klonladıktan sonra `cp araclar/surum_kontrol.py .git/hooks/pre-commit` ve pre-push'a `python3 araclar/tam_denetim.py origin/main` koy; denetim ❌ verirse YÜKLEME. Bir sayfanın içi değişirse o sayfanın numarası + DEG + index listesi + sw notu birlikte artar.

## 14.12.2026 01:00 — site Sürüm 118 (GR-4 ÇEKİM 73, DEDEKTÖR 71, GPR 74, HARİTA 54)
- Kullanıcı (ekran görüntüsü, eski 10×10 20 cm çekim): "Derinliği göster boş çıkıyor; haritayı iki parmakla yakınlaştırıp sayılara bakmak istiyorum; ESKİ çektiğim dosyalarda da çalışsın; başka şeye zarar verme." Ayrıca: "gr4 dersem gr4'ün her şeyini incele; arazide internet olmayacak."
- Derinlik: o çekimde hedefBul eşiği (3,5σ) aşılmıyordu (geniş eğimli zemin) → “hedef yok”. Yeni zayifIzBul: 5×5 ortancaya göre öne çıkan yüksek/düşük noktalar, kesik halka, “ZAYIF İZ, kesin değil”. O çekimde: hat 4/nokta 1 zayıf yüksek ≤20 cm (kenarda), hat 4/nokta 9 zayıf düşük ≈40 cm (model ≈80 cm).
- Yakınlaştırma (gr4 + dedektor ızgarası): izgaraKap kutusu, iki parmak 1–6×, tek parmak kaydır, çift dokun, ➕ ➖ ⤢ Sığdır; cizIzgara izZoom ile gerçekten yeniden çizer (DP sınırı 14M piksel), sayı yazısı büyür. Canlı/CSV/kayıt hepsi cizIzgara → hepsinde aynı.
- HATA bulundu ve düzeltildi (sw.js): fetch’te eski yanıt sayfaya verildikten sonra clone ediliyordu → karşılaştırma hep başarısız → değişmeyen sayfada “🆕 Yeni sürüm indi” + kendiliğinden yeniden açılma (açık dosya kayboluyordu). Artık kopya önce alınır; karşılaştırılamazsa haber verilmez. Ayrıca sayfa yüklenirken gelen gerçek haber kayboluyordu → __ysBekleyen kuyruğu + ysBekleyenJs (5 sayfa).
- Denendi: eski CSV aç → 100 nokta, sayılar, iki parmak (CDP touch) 4×, ➕➖ 1–6×, derinlik listesi; gerçek güncellemede sayfa 73 → 74 kendiliğinden açıldı; değişmeyen sayfada sahte haber yok.
- tam_denetim.py’ye eklendi: (10) İNTERNETSİZ açılış her sayfa, (11) sahte “yeni sürüm” yok, (12) GR-4 eski CSV (araclar/test/ESKI_CEKIM_20CM.csv) → derinlik + yakınlaştırma. Eski sw.js’e karşı çalıştırıldı: sahte haberi yakaladı.

## 14.12.2026 01:05 — site Sürüm 119 (GR-4 DEDEKTÖR 72)
- Kullanıcı (ekran görüntüsü HEDEF ÖĞRET 10 boş satır): "öğret sayılarını 20-30 yap, ama full aşağıya kadar değil, toparlansın, aşağıdan yukarı açılsın"; ayrıca "bu sohbetin her şeyini tek tek incele, denetim yap, hepsini bir zip yap".
- Yapılan: SLOT 10 → 30 (gr4Hedefler3 aynı anahtar, eski hedefler korunur). Kartta sadece dolu + 1 boş satır; “📋 Bütün hedefler (dolu/30) ▴” aşağıdan kayan sayfa (hedefSayfa), içinde 30 satır, ✕ Kapat; Öğret’e basınca sayfa kapanır. Checkbox data-sec ile iki listede senkron.
- Denendi: eski 10’luk kayıt (Altın yüzük, Demir çivi 🔇, 10. Bakır para) → kartta 4 satır, sayfada 30; seçim iki listede aynı; JS hatası yok.
- Zip: GR4_TAM_14-12-2026_S119.zip (OKU_ONCE.txt + SOHBET_14-12-2026_GR4.txt + DENETIM_SONUCU.txt + bütün site dosyaları + NOTLAR).

## 14.12.2026 01:10 — TAM ARŞİV
- Kullanıcı: "zip neden bu kadar küçük, eskileri (Proton, GPR, yazışmalar, PI dedektör) eklemedin mi?" (ilk zip sadece GR-4 içindi, PI videoları çıkarılmıştı).
- Yapılan: TUM_ARSIV_14-12-2026.zip (209 MB, GitHub deposunun 178 dosyasının TAMAMI, eksik 0 kontrol edildi) + TUM_ARSIV_14-12-2026_VIDEOSUZ.zip (44 MB, 6 PI videosu hariç her şey). İçinde 00_OKU_ONCE.txt (konuya göre hangi dosya önce okunur), bugünkü sohbet, denetim sonucu.
- Bilgisayardaki programlar (GPR VIZYON PC, Proton Cekim, BİRLEŞİK, ARSIV_108–111) GitHub’da yok → bilgisayar bağlanınca yüklenip arşive eklenecek.

## 14.12.2026 01:15 — site 20 dk eski sürümde kaldı
- Kullanıcı: "hâlâ 72 sürüm duruyor". Sebep: arka arkaya 4 yükleme, GitHub Pages her yenide öncekini iptal etti (depo 200 MB, her yayın ~3 dk). Son yayın 01:15 bitti → site GR-4 ÇEKİM 73.
- Önlem: .nojekyll (yayın daha hızlı), araclar/yayin_bekle.sh — yüklemeden sonra yayının bittiğini doğrula; işleri birleştirip tek yükleme yap; "yüklendi" demeden önce sitede sürümü gör.

## !!! KULLANICININ ASIL İSTEĞİ (14.12.2026 06:00, kızarak tekrar söyledi) — HER SOHBETTE İLK BUNU OKU !!!
- Yeni program = ORİJİNAL PROGRAMIN AYNISI: ekranı, düğmeleri, menüleri, yerleri (Tork GPR, Tepe Göz, G-Portal).
- Bizim programlarımızdaki HER ŞEY (kazanç, filtreler, harita, AR, 3D/5D, analiz, kayıtlar, GPS) onun İÇİNE eklenir.
- Orijinal uygulamalar telefonda olduğu gibi kalır; bizimki ayrı program.
- Orijinalin çekimleri bizimkinde açılır, bizimkinin çekimleri orijinalde açılır (Tork SGY, Tepe Göz .tpgz, G-Portal ?).
- "Orijinalden öğrenip bizim sayfaya ekle" YANLIŞ (s129 KÜRE+ ve s130 KÜRE+ 1.1 bu yanlışla yapıldı → yeniden yapılacak).
- YÜKLEMEDEN ÖNCE api.github.com'dan son commit'e bak: başka hesap/sohbet önceden yüklemiş olabilir (s130 iki kez yapıldı).

## s131 (14.12.2026) — RADAR+ Sürüm 4: ORİJİNAL TORK EKRANI — commit 9fc1c87
- Solda metre+ns cetveli, üstte metre + "Trace N/M", gri radar (x1,0 rozeti, paylaş + beklet yuvarlakları), sağda dikey dalga + 5 mavi TVG sürgüsü (Tork eğrisi),
  altta yuvarlak düğmeler: Kayıtlar · Başlat/Durdur · KAYIT · Reset · 150 (pencere) · Ayar/Filtre · Palet · Zemin; sağ altta Sinyal Genliği − / +.
- Sağa kaydırınca BİZİM: 🗺 Harita, 📱 AR, 🧊 3D/5D, 📊 ANALİZ → gpr.html aynı ekranın içinde (iframe) açılır, çekim SGY(+KML) olarak verilir; 📐 Hız ölç, Beklet, Durdur, ＋ － ⤢, ⌂.
- Sıradaki: KÜRE+ = Tepe Göz'ün aynısı (sol koyu menü, yıldızlı Dünya küresi, Küre/Sonar/3D Harita) + bizim Proton; .tpgz aç/kaydet.
  PORTAL+ = G-Portal'ın aynısı (xapk: Downloads\GPR_APKLAR) + bizim GR-4; G-Portal dosya biçimi.

## s134 (14.12.2026 ~07:30) — KÜRE+ 2.1
- Kullanıcı (06:58–07:09): 3 programın (Tork GPR Pro 4.1, Proton ELIC Küre, Tepe Göz) BİREBİR aynısı + içinde bizimkiler ("iki telefonu birleştirip tek telefon"); telefon + bilgisayar.
  Ek: tarama açısı seçilsin (45/60/90/elle/otomatik), aşınca sesli+yazılı "FAZLA GİTTİN, geri dön"; her ölçüme GPS; hedefe giderken haritada hedef + canlı konumum, "hedefe 12 m kuzeydoğu", yaklaşınca ses; AR, harita, KML; yeni filtreler (orijinalinkiler de dursun).
  "Limit bitmeden zip bırak, içinde yazışmalar dahil her şey olsun, yeni hesap sormadan devam etsin." "Arazide ne lazımsa sen ekle, sana güveniyorum."
- Yapılan (tepegoz_birlesik.html 2.1): TPGZ okuyucu/yazıcı (JS, pickle çalıştırılmaz; protokol 4, numpy._core, orijinal yapı). d1.tpgz açıldı (7862 ölçüm, 14 yer), geri yazılan .tpgz numpy ile açıldı.
  tpgz okurken readings_raw yoksa seed_dirs/seed_vals, o da yoksa field_values kullanılır. Gürültü = |değer| alt çeyreği (Tepe Göz değeri işlenmiş alan değeri).
  Kaydet → paylaş: .zip + .tpgz (+ zip içinde konum_hedefler.kml). CSV sonuna gps_lat;gps_lon;gps_acc. DB kaydına gps (ölçümlerin ortancası) + hedefler.
  Harita: kaydın noktaları kaydın yerinde (önceden hep şimdiki konumun etrafında çiziliyordu), sarı kare = duruş noktası, 🎯 Hedefe git / dokunarak seç, 🌍 KML.
  Menü: .tpgz olarak ver · Tarama açısı · Hedefe git · KML kaydet. Sol panel: TARAMA AÇISI, KONUM (Hedefe git · KML).
- DENENMEDİ: üretilen .tpgz'nin GERÇEK Tepe Göz uygulamasında açılması (kullanıcı denemeli). Tepe Göz telefon yükleyicisi vertex_values yoksa readings_raw'dan kurar (app_ui _load_tpgz).
- SIRADAKİ: yeni filtreler (KÜRE+), PORTAL+ (G-Portal xapk), RADAR+'a Tork Pro 4.1 filtreleri, bilgisayar (Windows) sürümleri.

## s135 (14.12.2026 ~07:50) — KÜRE+ 2.2: ARAZİ FİLTRELERİ
- Kullanıcı 07:25 "Devam" (s134 zip), 07:26 "Hani o programlar nerede, nereden kullanabilirim" → cevap: https://ali19810214.github.io/gpr/ (KÜRE+, RADAR+; "📲 Telefona yükle"); PORTAL+ ve bilgisayar sürümleri henüz yok.
- Yapılan (tepegoz_birlesik.html 2.2): hücre değerine her ekrandan ÖNCE uygulanan filtreler — hd(h) (eski hucreDeger(h.v) yerine, 8 yerde): Küre, 3D Küre, Sonar, Harita, 3D Harita, AR, nişangâh, seçim, Tepe Göz derinliği, Sonuç.
  Kıvılcım (3×3 ortanca) · Şerit (her eğim satırının ortancası çıkar) · Zemin Normal r=8° / Güçlü r=4° (komşu ortancası çıkar; komşu azsa 2r, 3r, yoksa genel ortanca) · Keskinleştir (+0,8×(v−5×5 ort.)) · Sadece tekrarlı (2+ geçiş) · Metal/Boşluk.
  ⛰ Arazi önerisi = kıvılcım+şerit+zemin. Hepsini kapat = orijinal. Ayar AY.filt (proton_ayar). Çekim sırasında saniyede bir yeniden hesap.
  Filtre açıkken tepeler() ham VERI'den "tekrarlı" ek yer katmaz ve kat'ı ham tk.ort ile büyütmez (filtre her yerde aynı olsun).
  Rapor (0_BILGI) ve sonuç satırına + durum satırına açık filtreler yazılır. Filtreden sonra eşiği geçen yer yoksa uyarı.
  Yerler: sol panel ANALİZ → "ARAZİ FİLTRELERİ" satırı, Menü → Arazi Filtreleri. Orijinal İnterpolasyon (Eşik/Güç/Yumuşat) değişmedi.
- Denendi: d1.tpgz (7862 ölçüm): filtre yok 14 yer; arazi önerisi → en güçlü 3,2 kat (geniş leke zemin çıktı), 0 yer + uyarı, Sonuç'ta 8 ORTA. Yapay test: geniş eğimli zemin/şerit/kıvılcım ≈0, 5° hedef kalır (≈370–560). JS hata yok (1280×720 ve 412×915). tam_denetim 0 hata.
- SIRADAKİ: PORTAL+ (G-Portal xapk) · RADAR+'a Tork Pro 4.1 filtreleri · bilgisayar (Windows) sürümleri · kullanıcı: KÜRE+ .tpgz'nin gerçek Tepe Göz'de açıldığını denesin.

## s136 (14.12.2026 ~08:10) — RADAR+ 6: Tork GPR Pro 4.1 (PC) filtreleri
- Kullanıcı 07:38: "uykum geldi, hepsini sen bitir, bilgisayara da indir; kalkınca test edip sonuçları söyleyeceğim; eksiksiz hatasız yap."
- tork_birlesik.html Sürüm 6: FILTRELER'e 8 yeni (15 orijinal aynen): dewowpro, butter (2. derece Butterworth BP ileri-geri, fc 0,02–0,22 örnek frek.), mute (doğrudan dalga tepesi + %4 sustur, kosinüs kenar),
  hilbertpro (FFT Hilbert zarfı), metalx (zarf − 2×ortanca), vsmooth (±2), hsmooth (5 iz ortalaması, komşu izler), migr (Kirchhoff difraksiyon toplama: t'=√(t0²+(2x/v)²), açıklık ≈ ±0,6 m (6–40 iz), üçgen ağırlık, hız = Zemin/Hız ölç).
  filtreUygula(ham,f,arka,j): j verilirse (çizimde) komşu izler kullanılır; tek iz (dalga paneli) için arka plan çıkarma yapılır. TEK_YON = hilbert/hilbertpro/metalx (tek yönlü renk).
- Denendi: kullanıcının y5 SGY'si (517 iz): 9 filtre NaN yok, JS hata yok (1280 ve 412 genişlik); Kirchhoff tam ekran ilk çizim ~0,75 sn (sonra önbellek).
- SIRADAKİ: PORTAL+ (G-Portal xapk) · bilgisayar (Windows) sürümleri.

## s137 (14.12.2026 ~08:45) — PORTAL+ 1 (gportal_birlesik.html): G-Portal'ın aynısı + içinde bizim GR-4
- Kullanıcı 07:48 "Devam" (s136 zip). Sıradaki iş (sormadan): PORTAL+.
- Kaynak: bilgisayar Downloads\GPR_APKLAR\GPortal_GR4_2.0.3.xapk (salt okunur izin). React Native + Hermes 96 (hermes-dec ile okundu), ekranlar ve Türkçe yazılar dil tablosundan; tarama sayfaları assets/webview/gr4/* (koyu, gri düğmeler). Satıcı kodu KOPYALANMADI, resimleri kullanılmadı: hepsi kendi kodumuz/çizimimiz.
- G-PORTAL BLE KOMUTLARI (kesin, uygulamanın COMMANDS tablosundan): 'M'(77)+mod. MODLAR: 0 DUR, 1 BİLGİ, 2 AYAR, 3 DOSYA OKU (cihazdaki taramalar), 4 MFS 3D zemin, 5 MFS pin pointer, 6 MFS canlı, 7 res oto, 8 res elle, 9 res kalibrasyon, 10 PI 3D, 11 PI gelişmiş (Dedektör), 12 PI pin pointer.
  Toprak dengesi: 'R'(82)+mod+'M'(77) MFS (5/6) ; 'R'+mod+'B'(66) PI (10/11/12) ; res temizle 'R',9,'C'(67). Bobin tipleri: 0 yok, 1 MFS, 2 PI küçük, 4 PI orta, 8 PI büyük.
  Paket: [mod][düğme 0/1][değer küçük-sonlu 2 bayt]; canlı/pin değeri 0–4095 (orta 2048); 3D'de c = ham>>4. Bilgi paketi [01 …] "ad|seri|üretim".
  (dedektor.html'de BB_ADAY 2,3,5,6,7,8 deneniyordu → doğrusu MFS pin 5, MFS canlı 6, PI 10/11/12. dedektor.html'e DOKUNULMADI, ileride kullanılabilir.)
- PORTAL+ ekranları: alt sekme Ana Sayfa · Tarama · Dosyalar · Menü (koyu/açık tema = orijinal renkler #101010/#fff, mavi #026afc, menü kartı geçişi #333→#222→#010101).
  Ana Sayfa: Hoş geldiniz, Bugünün İpucu, Cihazlar (ad, Bağlandı, Şarj %, seri, üretim), Cihaz Ekle; bir kez izin verilen GR-4'e açılışta kendisi bağlanmayı dener (getDevices + watchAdvertisements), koparsa 3 sn'de bir yeniden dener; sayfa kapanınca M0 + bağlantıyı bırakır.
  Tarama: 3D Tarama → Tarama Ayarları (Mod Manuel/Otomatik, Yön Sol/Sağ, Yol Zikzak/Paralel, Genişlik, Yükseklik + bizim: Aralık cm, otomatik hız, sesli sayma, zemin) → Başlat (M4) → döndürülen 3D yüzey (kendi çizicimiz), renk çubuğu (eşik), Sıfırla/Geri/Veri/Kaydet, ● NOKTA AL, ■ Bitir, cihaz düğmesi = nokta, sesli "sağa/sola dön", GPS; geri → "kaydetmek ister misiniz" (Kaydet / Kaydetmeden çık / İptal).
  Canlı Tarama (M6, Kalibrasyon = R,6,M; cihaz düğmesi = kalibrasyon), Pin Pointer (M5; Hassasiyet, Eşik, Kalibre Et = R,5,M), Dedektör/Gelişmiş Tarama (M11; Kalibrasyon = R,11,B; GND, Hassasiyet, Toprak Takibi, Ses), Rezistivite = orijinaldeki gibi "yalnız A2 GEO". Veri 2 sn gelmezse "Gerekli bobin bağlı değil".
  Dosyalar: IndexedDB "portal_arti"; Tüm Dosyalar/Favoriler, tür çipleri, küçük ısı resmi, ⋮ Paylaş (CSV G-Portal biçimi x,y,z,c — z = |c−ort|×25/(max−min), orijinal sırayla; CSV ince; GRD Surfer DSAA; KML), Yeniden Adlandır, Sil, Aç; ＋ Dosya = G-Portal CSV içe aktar.
  ＋ BİZİM: dosya gr4.html'e (dokunulmadı) kendi "CSV aç" girişinden verilir, sonra 📏 derinlik / 📊 analiz / 🧊 3D / 📱 AR / 🗺 harita düğmesine basılır. Her açılışta YENİ iframe (geri tuşu çerçevede gezmesin), kapanınca iframe silinir. Canlı bizim program açılırken PORTAL+ bağlantısı kesilir (cihaz tek programa bağlı).
- Denendi (sahte GR-4 ile, test_s137/t1.py): 6×5 manuel tarama 30/30, kaydet, CSV/GRD; ORİJİNAL G-Portal CSV içe aktar → geri yazılan CSV x,y,c,z BİREBİR aynı; gr4 içinde 30 nokta + derinlik haritası; canlı/pin/dedektör doğru mod komutları; açık tema; JS hata yok. tam_denetim 0 hata. Simge portal-192/512, portal.webmanifest, menü 137.
- DENENMEDİ: gerçek GR-4 ile (kullanıcı denesin): bağlanma, 3D tarama düğmesi, canlı/pin değerleri, PI dedektör değeri; PORTAL+ CSV'sinin gerçek G-Portal'da açılması.
- YAPILMADI (sırada): cihaz hafızasındaki taramaları eşitleme (M3 DOSYA OKU), Dedektör 3D Tarama (PI 3D, M10), giriş/bulut. Bilgisayar (Windows) sürümleri.

## s138 (14.12.2026 12:30) — RADAR+ 7: OYNAT
- Kullanıcı 12:24 (ekran görüntüsü RADAR+ 6, kayıt açık, USB bağlı değil): "Başlat'a basınca yukarıdaki ekrandakiler en baştan başlayıp yürüyüp oynaması gerek, burada hepsi duruyor."
- Yapılan (tork_birlesik.html 7): cihaz bağlı değilken açık kayıt/SGY'de ▶ Başlat = OYNAT (OY nesnesi): izler 40 iz/sn ile (üstteki iz/sn çipine dokununca 10/20/40/80/160/320) baştan eklenir, ekran ölçeği tüm çekime göre sabit, SOLDAN SAĞA dolar; dalga paneli ve "Trace k/toplam" yürür. Tekrar bas = Duraklat (yazı "Devam Et"), bir daha = devam, sonda tam çekim ekranda kalır. Komşu izli filtreler için son 40 iz önbellekten silinir. Kayıt açma / SGY açma / Reset / cihazla Başlat oynatmayı bitirir. Güncelleme bekçisi oynatırken sayfayı yenilemez.
- Düzeltmeler: dik ekranda RADAR+ rozeti çiplerin altında kalıyordu (çipler artık alt satıra kayar); sol cetvelde dar ekranda m/ns yazıları üst üste biniyordu (sığmazsa bir atlayarak yazar, uçlar kaymaz); Başlat düğmesinin "Devam" yazısı hiç görünmüyordu (yanlış span) → düzeldi; yatay ekranda USB çipi kesiliyordu.
- Denendi: kullanıcının y5 SGY'si (517 iz) 412×915 ve 1280×720: 2,5 sn'de 99/517, duraklat 108/517 sabit, 320 iz/sn ile 517/517 bitti, JS hata yok.

## s139 (14.12.2026 12:38) — RADAR+ 8: radardaki ▶ yuvarlağı OYNAT
- Kullanıcı 12:38 (ekran görüntüsü RADAR+ 7, kayıt açık, ekranda BEKLET): "Kırmızıyla işaretlediğim (radarın üstündeki yuvarlak ▶) ile oynaması gerek, seninki aşağıdaki Play ile oynuyor; baştan aşağı incele."
- KÖK SEBEP: #radarKutu pointerdown'da setPointerCapture yapıyordu → içindeki #radarDug düğmelerine (▶ tutYuv, Paylaş payYuv) click HİÇ ulaşmıyordu. Ayrıca tutYuv sadece Beklet'e bağlıydı (ekranı donduruyordu).
- Düzeltme (tork_birlesik.html 8): dugmede(e) → düğmeye dokunuşu radar yakalamaz. tutYuv: canlı çekimde (D.akis) Beklet/Devam; kayıt/SGY açıkken OYNAT/DURAKLAT (basBtn ile aynı). Simge: oynarken ⏸, dururken ▶. Alttaki Beklet de oynatırken duraklat/devam yapar (ekran donmaz).
- Denendi (y5 SGY 517 iz, 412×915 dokunmatik + 1280×720): radar ▶ → 79/517 oynuyor, ⏸ → 81'de sabit, ▶ devam, alt Beklet/Başlat, 320 iz/sn 517/517 bitti, bitince ▶ baştan, Reset; Paylaş yuvarlağı açılıyor; radara dokununca derinlik okuma eskisi gibi; canlı taklidinde ▶ = Beklet/Devam. JS hata yok. KÜRE+/PORTAL+'ta aynı hata yok (yakalama yalnız canvas'ta). tam_denetim 0 hata.

## PI 14.12.2026 16:40 — 10.12 sonrası kayıp kalan PI işi kaydedildi
- Kullanıcının zip'leri (v18, v21) 10.12 20:55'te bitiyor; sonraki çalışma (başka hesap) hiçbir zip'e konmamış. Ayrıntı ve videoların içeriği: PI_DEDEKTOR/DURUM_14122026/00_PI_EN_SON_DURUM_OKU.txt (+ kareler/).
- Durum: gate darbesi var, bobine 440 Hz ~13,7 V darbe gidiyor, ama osiloskopta geri tepme (Vmin) 0 V; tencere kapağı testinde tepki yok. Sıradaki: aynı noktada 20uS ile Vmin ölçümü (ADIM_GERI_TEPME_20uS.jpg).
- 14.12 17:00 DEVAM_PAKETI/ eklendi: 00_ILK_BUNU_OKU + PROJE_PI / GR4_PORTAL / GPR_RADAR / PROTON_KURE + KULLANICI_KURALLARI + PI_KUTU_PLANI. Yeni hesap 'devam pi/gr4/gpr/proton' derse oradan başla.

## s140 (14.12.2026 18:20) — KÜRE+ 2.3: akıcı ekran · Başlat her zaman görünür · Yazılım Kalibrasyonu + kalite
- Kullanıcı 17:56: KÜRE+ (XRecorder_01) ile orijinal Tepe Göz (XRecorder_03) yan yana: "seninki çok yavaş, bununki hızlı"; "çekimi nereden başlatacağım, başlama tuşu nerede". 18:00 (XRecorder_04/05): orijinal önce kalibrasyon istiyor; "kalibrasyon düzgün oldu mu olmadı mı onu da ekle".
- Ölçüm: orijinal ekran ~10–18 kez/sn değişiyor, KÜRE+ ~1–3. Sebep: ciz() sabit 300 ms (çekimde) / 500 ms kısıtı. Yeni: cizAra() = çizim süresi × 2,5 (en az 33 ms, en çok 250 ms), ekran başına ölçülür (CIZ_SURE). Telefon boyutu: ~20 kare/sn (4× yavaş CPU'da ~8).
- Başlat: dikte #basBtn gizli #tgYan içine taşınıyordu (basılamıyordu — eski sürümde test zaman aşımı), yatayda panelin altına taşıp ekran dışında kalıyordu. Yeni: dikte alt çubukta (Başlat · Kaydet · Sıfırla), yatayda sol panelin altına yapışık (sticky).
- Yazılım Kalibrasyonu (orijinal mag_pipeline: ≥100 örnek, elipsoid, "Uygulandı (N örnek)"): pMagKal paneli — 8 çiz metni, "Doğru tarama için sırtınızı kuzeye dönün!", XY/YZ/XZ saçılım, Örnek: N (100'de yeşil), BAŞLA / Durdur ve Hesapla. Eksen hizalı elipsoid (ortalanmış+ölçekli en küçük kareler) → KAL.mag_ofset (sapma) + KAL.mag_olcek (eksen ölçeği, acilar()'da uygulanır).
  BİZİM: kalite = kapsama (14 yönden ≥3 örnekli olanlar %), daire hatası (düzeltilmiş |m| % sapma), eksen oranı. İYİ: kapsama ≥70, hata ≤4, oran ≤1,5; ORTA: ≥40, ≤8, ≤1,8; KÖTÜ → uygulanmaz + ne yapılacağı yazılır. KAL.magkal kaydı.
  tgKalibre() artık sadece KAL.magkal (İYİ/ORTA) varsa → önceden VARSAYILAN_KAL.pusula_tablo yüzünden hep TAMAM görünüyordu. HUD: TAMAM / TAMAM (ORTA) / GEREKLİ.
  Kalibrasyonsuz Başlat → "Kalibrasyon Gerekli" (Kalibrasyon Yap / Kalibrasyonsuz başla). Deneme modunda sorulmaz. Merkez çok değişirse "Yön Kalibrasyonu (4 yön) yenile" notu.
- Denendi: sahte manyetometre (merkez −100/−175/610, eksen 420/380/470) → merkez birebir, İYİ; yarım küre → KÖTÜ (kapsama %50); gürültülü → ORTA/İYİ sınırında. 412×915 ve 915×412: panel, akış, HUD; JS hata yok. tam_denetim 0 hata.
- DENENMEDİ: gerçek Proton ile (8 çizme, sonra yön doğruluğu). Kullanıcı denesin; 4 yön tablosu eski merkezle yapılmıştı — yön kayarsa Yön Kalibrasyonu yenilensin.
- s141 (18:40) KÜRE+ 2.4 (önce s140b olarak sürüm artırılmadan yüklenmişti, denetim yakaladı, düzeltildi): Kullanıcı XRecorder_06 (KÜRE+ 2.2: Hareket Radarı/FSD ham veri 15 sayı, Termal ekranı "veri bekleniyor") + _07 (orijinal Tepe Göz: Termal'e basınca küre termalle boyanıyor, ~20–25 kare/sn).
  Bulgu: orijinal bt_transport.py bağlanınca _CMD_START = b"*start\r\n\0*", kapanırken _CMD_STOP = b"*stop\r\n\0*" gönderir (başka komut yok). KÜRE+ hiç yazmıyordu → eklendi (cihazaYaz, CMD_START/STOP, pagehide). Sahte portla denendi: *start → *stop gidiyor, 79 sayılı satırda termal + manyetik birlikte işleniyor.
  DENENMEDİ: gerçek Proton *start'tan sonra Termal (64 piksel) gönderiyor mu — kullanıcı Termal'e basıp denesin; Ham Veri'de satır uzunluğu 79 olmalı.

## s142 (14.12.2026 18:55) — KÜRE+ 2.5: HER ŞEY OTOMATİK
- Kullanıcı 18:17 (XRecorder_08: tarama.html "7 Hata" asistanı — sola/sağa çevir, E'de sabit, 5 m kuralı, kot farkı, zemin, yatay sıfırla, halka…; dakikalarca uğraştı), kızgın: "kalibrasyonların hepsi otomatik olmalı, yarım saat onunla mı uğraşacağım".
- Yapılan: başlıktaki kırmızı "🎯 7 Hata" düğmesi gizlendi; asistanKontrol() hep true (Başlat'ta soru yok); 2.3'teki "Kalibrasyon Gerekli" engeli ve çekimdeki kırmızı "KALİBRASYON GEREKLİ" bandı kaldırıldı.
  OTOMATİK KALİBRASYON (magKalOtoEkle): bağlıyken her satırdaki manyetometre (p[6..8]) %3 aralıkla birikir (en çok 1200); 4 sn'de bir magKalHesap; KÖTÜ değilse ve mevcut kalibrasyondan iyiyse (puan = kalite×1000 + kapsama − hata) uygular, "✓ Kalibrasyon kendiliğinden yapıldı" + bip. CEKIM sırasında uygulanmaz. HUD: "OTOMATİK %kapsama" (sarı) → "TAMAM (ORTA)" → "TAMAM".
- Denendi (sahte port, dönen manyetometre): 3 sn ORTA, 9 sn İYİ, merkez −100/−175/610 birebir; Başlat → soru/diyalog 0, çekim başladı. tam_denetim 0 hata.
- NOT: proton.html (PROTON TELEFON 3.3) ve tarama.html'e dokunulmadı — kullanıcı KÜRE+'ı kullansın.

## s143 (14.12.2026 18:50) — KÜRE+ 2.6: ORİJİNAL GİBİ SADE
- Kullanıcı 18:40 (XRecorder_09 + 2 .tpgz): "kendi kendine konuşuyor (yukarı, fazla gittin), cihaz düz dururken bile; orijinale benzemiyor; çok soru soruyor"; 18:43 (eski Kaydet ekranı fotoğrafı): "bakış yönü/iç-dış otomatik belli, kaydederken sadece isim; çekim bitince üstüne yazılar çıkıyor, kafa karışık".
- Yapılan: AY göçü sade26 → ses=0, taramaVideo=0, aci=0, rehber=0 (ayardan açılabilir). rehber()/aciKontrol() varsayılan kapalı. Başlat'ta "Önceki tarama silinsin mi?" ve durunca "kaydedeyim mi?" yok (sadece kısa bilgi). Kaydet paneli: sadece İsim + 💾 Kaydet (yön/ortam/konum otomatik, Ayrıntılar gizli, uzun açıklama silindi); kaydedince paylaşım ekranı açılmaz (paylaşma Aç listesinden). Küre ekranında A/B/C etiketleri çizilmez (AY.etiket), kayıt PNG'sinde var. 0_BILGI kalibrasyon satırı magkal'ı yazar.
- Kullanıcının .tpgz'leri (oku.py): orijinal yapı birebir (format_version 2, mode mag, 178 / 405 ölçüm).
- Denendi: konuşma 0, büyük yazı 0, diyalog 0, Kaydet ekranında sadece İsim. tam_denetim 0 hata.
- KULLANICI 18:47: "devam et hepsini bitir, zaman gitsin ama uğraştırmasın" → SIRADAKİ: KÜRE+ ekranını orijinal Tepe Göz'e göre baştan (yatay ekran, sol panel, üst pusula + Değer Tablosu + MAKS, SİNYAL ölçeği, alt sekmeler Küre/Sonar/3D Harita), orijinal videolarla yan yana karşılaştır.

## s144 (14.12.2026 19:05) — KÜRE+ 2.7: ORİJİNAL TEPE GÖZ EKRANI (baştan)
- Kullanıcı 18:44–18:47: "elinde her şey var, yapamıyorsun"; "devam et hepsini bitir, zaman gitsin ama uğraştırmasın". 18:49 bilgisayara bağlan (DESKTOP-PT9UQ38; GPR_APKLAR + Program Files\TepeGoz salt okunur izin). Tepegoz_base.apk açıldı: assets/private.tar → sky_ground.png (gökyüzü+çim panorama), tepegoz.png logo, theme renkleri (BG #090c12, PANEL #161a24, ACCENT #5fffcd, DANGER #f2706a, BLUE #2d73f0). Satıcı resimleri KOPYALANMADI (kendi çizimimiz).
- ASIL FARK bulundu: orijinal "Küre" = küreye İÇERİDEN bakan perspektif kamera (cihaz yönüne döner, ufuk yatışla eğilir); bizimki düz eşdikdörtgen ızgaraydı.
- Yapılan (pvKureJs): pvCiz — düşük çözünürlüklü ışın izleme (yaw/pitch/roll, FOV=GOR.yuk), 1° veri dokusu (kureResmi D.Vk/doluHesap + D.cov, çift doğrusal), JET renk, arka plan pvArka (kendi gökyüzü/bulut/çim gürültüsü, gece ayrı). Kamera: bağlı + GOR.oto → cihazı izler; değilse GOR.merkez/el (sürükle). Nişangah köşeli kare + halka + 1–4 tüp işareti; bilgi kutusu IMU/Gyro Mesafe (tgMesafe) · Lidar (p[11]/100, canlıyken) · Derinlik (tgDerin, eşiği geçince); SİNYAL ölçeği kanvasta; dokununca nokta seçimi perspektiften (noktaSec sarmalandı). Kayıt PNG'leri düz görünümle. Menü BİZİM → "▦ Düz Küre" eskiyi açar (AY.duzKure).
  Düzen (body.tg): panel %20,5, sıkı satırlar; sol panel orijinal sırası (Görüntüleme · Bağlantı · Cihaz · Bağlan · Otomatik · Tarama · Yeni/Aç/Kaydet · Analiz · Kalibrasyon · Kılavuz · Ayarlar · BİZİM: filtreler, açı, hedef, ekran düğmeleri); üstte Değer Tablosu (pTablo) · pusula hapı · ▲▼ MAKS; KAYIT RAPORU altında; alt sekme sadece Küre/Sonar/3D Harita; Lazeri hedefe getir / Çekimi oynat / nişan kutusu / #bar yatayda gizli; "Taramayı Durdur ve İşle"; durdu bilgisi durum satırında.
  Dik ekran: #dikUyari "Telefonu yan çevirin" + "Yatay tam ekran aç" (requestFullscreen + orientation.lock); kure.webmanifest orientation landscape.
- Denendi: 896×411 çizim 6 ms (~20 kare/sn), 4× yavaş CPU 32 ms (~6); dokunma seçimi; kaydet akışı; diyalog/konuşma 0; tam_denetim 0 hata.
- SIRADAKİ: kullanıcı aynı yeri ORİJİNAL ile çekip gönderecek → yan yana karşılaştır. Tablet modları (Manyetik / Termal / FSD Altın-Gümüş-Bronz-Boşluk / Hareket Radarı / Tüm Sensörler) telefonda da; tablette mod değişince telefon izlesin (Termal: satır uzunluğu 79; diğerleri için kullanıcının ham kayıtları gerekli).

## s145 (14.12.2026 19:15) — KÜRE+ 2.8
- Kullanıcı 18:58 (XRecorder_10 orijinal + _11 bizim 2.6, 3 ekran görüntüsü): bulanık, üstünde yazılar. 19:01: "çekim bitince şey çıkmıyor; yeni çekim için sıfır ekran çıkmıyor".
- Orijinal (XRecorder_10): çekim bitince sonuç tüm görüntüyü doldurur (interpolasyon); boş/yeni durumda uzayda Dünya ekranı.
- Yapılan: dunyaCiz kendi Dünya çizimimiz (fbm kıtalar, bulut, kutup, ışık) + yatayda da görünür (.bos); pvNoise yüklenmeden çağrılırsa bekler (yoksa script kırılıyordu — KAYIT_GPS hatası). İnterpolasyon açıkken pv tam dolgu (cov=null). yeni() sorusuz. "VERİ GELMİYOR" veri gelince kalkar (VERI_YOK).
- Denendi: başlangıç Dünya, tarama, durunca tam dolgu, Yeni → Dünya; sahte port 6 sn boşluk → uyarı → veri → "Bağlı · Proton"; kaydet akışı; tam_denetim 0 hata.
- BEKLENEN: kullanıcı aynı yeri ORİJİNAL ile çekip gönderecek. SIRADA: tablet modları (FSD/Hareket Radarı/Tüm Sensörler/Termal) telefonda + tabletteki mod değişimini izleme (ham kayıt gerek).

- s146 / KÜRE+ 2.9 (14.12.2026 19:30): kullanıcı orijinal Tepe Göz videoları (XRecorder 12/13) gönderdi: 'renkler, simetrik şekiller, anomaliler; sayılar hayali olmasın, cihaz ne yakaladıysa'. Yapıldı: tarama sırasında az yumuşatma (net hücre), kapsam eşiği 0.05; SİNYAL çubuğu her aktif tüp için kırmızı/mavi çubuk, etiketler gerçek min/maks (VERI ya da son 600 canlı), sıfır pembe, nişangah değeri beyaz. Bekleyen: cihazı nasıl oynattığı videosu, aynı yerde orijinal+bizim karşılaştırma.
- s147 / KÜRE+ 3.0 (14.12.2026 19:40): kullanıcı PC'deki C:\Program Files\TepeGoz (PyQt5+pyvista, _internal: visualization/elic_coloring, sonar_field, geo .pyd; demo/ 10 tpgz; Soil/ zemin resimleri+sesler; kalibrasyonvid/ eğitim videoları) incelenmesini istedi. Demo tpgz'lerden öğrenilen: power 3 (bazısı 6), softness 2, deg_per_px 2 (90x180 alan), vmin/vmax = verinin gerçek min/maks; bazı kayıtlarda readings_raw boş, seed_dirs (birim vektör)+seed_vals. Yapıldı: pvVeri gerçek değer (hd) + taban=medyan yeşil, +sapma kırmızı, −sapma mavi; İşle sonrası pvIDW (2° ızgara, güç AY.idwGuc||3, yumuşaklık 2°) tüm küre; SİNYAL ölçeği = PV.vmin/vmax; nişangah değeri pvHam. 10 demo açıldı (tdemo.py). Videoda (XRecorder_14 = bizim) sonuç soluk yeşildi → düzeldi. Eksik: orijinal Termal moddaki alt düğmeler (Jeofaz Termal, Canlı Termal, Kamera, Hareket(z)).
- s148 / KÜRE+ 3.1 (14.12.2026 19:45): video 16 (bizim 3.0) ve 17 (orijinal) karşılaştırıldı; yakın. Fark: orijinalde ölçümden uzak yerler yeşil → pvIDW'ye en yakın ölçüme uzaklıkla taban'a dönüş (exp(-d²/9°²), AY.idwSol). tg'de uyar() ekrana yazmaz, #durumSatir'a yazar. Orijinal SİNYAL bazen tek kalın çubuk (anlık değer) gösteriyor; bizde tüp başına ince çubuk kaldı.
- s149 / KÜRE+ 3.2 (14.12.2026 19:50): video 19/20: SİNYAL çubukları kutunun üstünden taşıyordu (ölçek PV hücre değerlerine göre küçülüyordu). Ölçek = max(ham VERI uçları, PV uçları, anlık değer), çubuk kis() ile kutu içinde. Kullanıcı 'yine çok eksik var' dedi; video 18 = bizim Termal ekranı (8x8 tam ekran, titrek).
- s150 / KÜRE+ 3.3 (14.12.2026 20:15): kullanıcı PC Tepe Göz fotoğrafları (3D Harita kase + Hedefler, Küre, Anomali Planı) ve videolar 32710-32715 (PC ekranları, Gelişmiş Ayarlar: Dil/Bağlantı/GPS/Info, Zemin Tipi, Gündüz/Gece, İç/Dış Mekan, Uzaklık Aktif, Durum, Optimizasyon; Yazılım Kalibrasyonu 3 dağılım grafiği; Eğitim videoları; İnterpolasyon sürgüleri) gönderdi. Yapıldı: script#tgEkranJs — tgSonarCiz (plan görünüm, #tgSonUi düğmeleri), tgH3Ciz (kase, halkalar, hedef derinlik çizgileri, Hedefler paneli, lejant); body.tgDis ile Sonar/3D'de #tgHud/#pusula/#maksKutu gizli. Sırada: İnterpolasyon sürgüleri (Eşik/Güç/Yumuşaklık), Gelişmiş Ayarlar paneli orijinal gibi, Termal alt düğmeleri.
- s151 / KÜRE+ 3.4 (14.12.2026 20:35): videolar 32724/32725 = PC Tepe Göz TERMAL modu: Canlı Kamera (8x8 + daire ızgara + renk çubuğu), Termal Hareket İzi (log mesafe ekseni, sarı lekeler, 'x m y cm IMU/GYRO YAKLAŞIYOR' kutusu), TERMAL KÜRE — ELIC modu (süpür → ısı haritası), sol panel Termal Pencereler (Canlı Kamera/Hareket İzi/Termal Küre). Yapıldı: script#tgTermalJs (#tgTerWin pencereler, termalGeldi sarmalı CEKIM'de VERI'ye termal ölçüm {termal:true} + hucreEkle), Termal düğmesi tg'de ekTer'e değil ekKure'ye gider, termal modda manyetik VERI eklenmez, SİNYAL tüp çubukları termalde gizli. Gerçek cihazla denenmedi (tter.py sahte termal).
- s152 / KÜRE+ 3.5 (14.12.2026 20:50): kullanıcı Proton Küre (PC) termal videoları 32727-29 gönderdi (16×4 daire ızgaralı nişangah, süpürünce geniş bant; Renk/Toprak/İnterpolasyon Eşik 0 Güçlendir 3.0 Yumuşat 2.00, Uzaklık Aktif, Sonar Pasif) ve '64 sensör, iyice incele, tembellik yapma' dedi. Tepe Göz APK thermal.pyc sabitleri (marshal ile okundu, çalıştırılmadı): THERMAL_ROWS 4, COLS 16, FLIP_H True, FOV 32°, TEMP_DIVISOR 10, CLAMP -25..55, PIXEL_BASELINE_ALPHA 0.02, BAD_PIXEL_DELTA 6, FRAME_EMA 0.45, MIN_DEV 3, JEOFAZ_POWER 6, CANLI_POWER 3, SOFTNESS 2, RBF_POWER 2.5, ELIC_SENSOR_OFFSET_MULT 5, piksel kayması: yatay |nx|>0.0625 → 0.312nx∓0.00975 değilse 0.156nx; dikey |ny|>0.25 → 0.06ny değilse 0.04ny; ×5. Yapıldı: TSUT/TSAT/TOFS, terOrnek, terHucre (64 piksel → hücre), merkez g[23,24,39,40], harEkle 16 sütun, Canlı Kamera 16×4, termal nişangah 16×4 daire. Sıra: piksel tabanı (EMA 0.02) + bozuk piksel (6°) + kare EMA 0.45 + jeofaz güç 6.
- s153 / KÜRE+ 3.6 (14.12.2026 20:45): video XRecorder_23 + foto: ☰ menü (bizimAcik) sol panelde kapanmıyordu (tg'de #perde gizli) → yapışık #tgMenuKapat + madde tıklayınca kapanır. Termal modda telefonda 'veri yok', Kayıt Raporu boş, Taramayı Başlat bir şey yapmıyor: Bağlı ama IMU satırı gelmiyor gibi → cekimBaslat termalde IS.son/IS.hazir beklemez (TER.son yeter), termal kare IMU 4 sn içinde ise yön alır, #tgTerWin z-index 7 (Dünya'nın üstü). AÇIK SORU: termal modda cihazdan hangi satırlar geliyor (TEŞHİS → Gelen satır türleri) — kullanıcıdan istendi.
- s154 / KÜRE+ 3.7 (14.12.2026 20:55): XRecorder_24 + 2 foto: gerçek cihazla termal tarama ÇALIŞTI ama Canlı Kamera dikey çizgili, değerler −16…+14 arası, tek pikselde 120–201 sıçrama; pusula 'veri yok', Kayıt Raporu boş (termal satırda IMU var ama 79 sayıdan az → IS.son güncellenmiyordu). Yapıldı: termalTemizle (clamp −25..55, komşu-6° bozuk piksel, kare EMA 0.45, piksel taban EMA 0.02 çıkarılır, ilk 25 kare öğrenme), termal IMU'dan ornekGeldi({manyetik:false, termalIMU:true}). PC'den Web Serial denendi: Claude içi tarayıcı requestPort 'user gesture' hatası verdi (kullanıcı telefondan tıkladı).
- s155 / KÜRE+ 3.8 (14.12.2026 21:05): PC'de orijinal Tepe Göz (computer use) Proton'a COM3 ile bağlandı, termal tarama izlendi: Canlı Termal Kamera 16 sütun × 2 satır daire, yeşil zemin, sadece sapan sütunlar kırmızı/mavi; SİNYAL sabit +10…−10, kırmızı çubuk; alt satır 'Termal: N kare · Min −6 Maks 6'; Termal Küre nişangahı 8 görünür sütun × 4 satır kırmızı nokta, bloklu renk; İşle sonrası tüm küre dolar, üstte 'Jeofaz Termal | Canlı Termal' sekmeleri, Hareket İzi lejantı soğuk↔sıcak. Yapıldı: termal değer = f − taban (sapma), küre/SİNYAL ±10, Canlı Kamera 16×2, tg'de #tgBant büyük uyarı kapalı. Program kapatıldı. Claude içi tarayıcıda Web Serial çalışmıyor (requestPort user gesture). Sırada: Jeofaz/Canlı Termal sekmeleri, Manyetik modu PC'de canlı izleme.
- AÇIK İŞ (14.12.2026 21:10): kullanıcı KÜRE+ çekimlerinin Proton ELIC Küre (PC) programında da açılmasını istedi. KÜRE+ zip'inde zaten proton_kure.dat ("X"\t"Y"\t"Z"\t"Data", 300 yarıçaplı küre noktaları) var ama Proton Küre'nin gerçek kayıt dosyasıyla karşılaştırılıp DOĞRULANMADI. Yapılacak: Proton Küre'de bir çekim kaydettir (Kaydet), dosyayı stage et, biçimini birebir eşle (uzantı, başlık, ayraç, eksen yönü, değer ölçeği), KÜRE+ hem yazsın hem açsın; Proton Küre'de açılıp açılmadığını PC'de (computer use) dene.
- 14.12.2026 21:12: kullanıcı Proton Küre kaydı 'denov_chapdan.elic_1_1.elic' (2128 bayt) gönderdi: entropi 7.9, zlib değil → ŞİFRELİ dosya. Şifre kırılmayacak/anahtar çıkarılmayacak (satıcı koruması). Yol: Proton Küre'nin 'Aç'ında şifresiz biçim (ör. .dat X Y Z Data / CSV / Surfer) kabul ediliyor mu PC'de bakılacak; varsa KÜRE+ o biçimi yazar.

## 14.12.2026 21:15 — "Devam proton": KÜRE+ kaydı → ORİJİNAL Proton ELIC Küre (PC)
- Kullanıcı: "Devam proton" (açık iş: KÜRE+ çekimleri Proton ELIC Küre PC programında açılsın).
- Bulgu (eski PC, C:\ProgramData\Proton ELIC Küre, sadece okundu): Küre 2.1.0.9 .NET; "Aç" filtresi SADECE "Proton ELIC | *.elic" (şifreli). Kaydet: .elic + "Voxler Grid | *.dat". Yani dosyayla açtırma YOK; *start komutu da yok (Küre sadece okuyor).
- Yol = sanal COM ile oynatma. PROTON_KUREYE_OYNAT.pyw 1.1 (eski PC Proton klasörü; 1.0 yedeği SURUMLER/PROTON_KUREYE_OYNAT_v1.0.pyw; kopya GitHub PC_PROGRAMLAR/):
  telefondaki KÜRE+ zip'ini (veri_tum_olcumler.csv, ham_1.. sütunları) doğrudan okur; Downloads + Downloads\Telegram Desktop + PROTON_CEKIMLER'deki KÜRE+ zip'lerini kendiliğinden listeler; DOSYA SEÇ (zip); termal satırlar (79 sayı) tam uzunluk; com0com yoksa "COM0COM KUR" (KURE_KURULUM.pyw); Küre bağlanınca (DSR) en çok 15 sn bekleyip başlar; TEKRARLA; S/Q tuşları; kapatınca os._exit (port tutmaz); ilk açılışta masaüstü + Başlat'a .lnk simgesi (sonra geçici .bat siler).
- Masaüstüne "KURE+ ORIJINAL KUREYE OYNAT.bat" konuldu (pythonw ile açar).
- Denendi (bulutta, sahte port): KÜRE+ biçimli zip 200 satır, 79/15 sayılı satırlar, Voxler .dat yazıldı. GERÇEK Küre ile DENENMEDİ; com0com eski PC'de kurulu mu bilinmiyor.
- KULLANICI DENEYECEK: masaüstü "KURE+ ORIJINAL KUREYE OYNAT" → (gerekirse COM0COM KUR, Evet) → Küre'de COM21 + BAŞLA → araçta KÜRE+ zip'i seç → OYNAT → Küre'de KAYDET = .elic.

## s156 (15.12.2026 ~01:40) — APK'lar decompile + orijinal formüller + ANALİZ STÜDYOSU+ (site Sürüm 156)
- Kullanıcı 13.12 isteği (bu sohbette "devam" + 3 APK): Tepegöz base.apk (Kivy + Python 3.14; private.tar içi .pyc marshal/dis ile okundu, ÇALIŞTIRILMADI; Cython .so'ların açıklama yazıları), Tork 098a752c-base.apk (jadx), G-Portal 2.0.3 xapk (assets/webview/gr4/scan-viewer/main.js).
- ÇIKAN FORMÜLLER:
  * Tepe Göz Değer Tablosu (theme.pyc): Manyetik "V-1 Serileri" Demir 0–28000, Bakır/Bronz 28000–29000, Gümüş 29000–31000, Altın 31000–37000, ölçek 40000. Termal "64 Px" Demir 0–30, Bakır/Bronz 300–450, Gümüş 450–550, Altın 550–900 (ölçek 900). Tablo orijinalde SADECE başvuru (ölçüme metal adı vermez).
  * Tepe Göz derinlik (elic_geo/scene3d_data): |v − zemin|·katsayı/(max−min), zemin = yazılı hücrelerin ORTALAMASI, tavan = katsayı × 2 (3D harita snapshot'ında 1). Katsayı varsayılan 3; 19 zemin tablosu. Eşik = (max−min)×0,05. IDW: d = √(kiriş² + yumuşatma²), ağırlık 1/d^güç (renk: güç/yumuşat ayardan; derinlik: 2/2). Hücre: ilk yazım, tekrar = (eski+yeni)/2, 0 atlanır.
  * Tork: 15 filtre ön ayarı (Ham, Genel, Temiz, BGR, Faz, Kenar, Metal, Yumuş, Hilbert, AGC, Akıllı Kazanç, Bant, Akıllı Hedef, Pro Analitik, Pro Yapı) adımları; otomatik kazanç = 0,58 / %90 genlik (0,8–2,5) ya da SGY başlığı TORK_DISPLAY_GAIN; TVG 5 nokta + e^(1,5t); piksel = 127 ± 128, kontrast germe en çok ×36; oto kontrast/parlaklık; zeminler cm/ns: Kum 15, Toprak 12, Beton 10, Islak 6, Hava 30, Kireçtaşı 12, Çamur 7, Kil 6, Granit 13, Buz 16; derinlik m = ns × cm/ns ÷ 200. SGY: 3200 ASCII + 400 (byte3=1, 3213=125, örnek aralığı ps, örnek sayısı, biçim 3 int16) + iz başlığı (seq, skaler −100, X = iz×125), değer ×32767/max.
  * G-Portal: 15 toprak (Nötr 25, Beton 2, Alüvyon 5, Kumlu 3, Killi 4, Az Mineral 4, Çok Mineral 1, Taşlık 5, Tatlı Su 10, Tuzlu Su 15, Karlı 8, Donmuş 6,5, Kömür 2,5, Granit 6, Tuz 7,5); derinlik = |parseInt(v) − floor(ort)|/(max−min)×katsayı; toprak seçilmeden sayı yok, her taramada sorulur; renk yoğunluğu 5 bant; yumuşatma çarpanı [0,20..199]; Interpolate ×3; yüzey z = −|e/60|.
- YAPILAN: KÜRE+ 3.9 (iki tablo, derinlik ortalama + tavan×2) · RADAR+ 9 (Tork 10 zemini, 🎬 Stüdyo) · PORTAL+ 2 (15 toprak, Genel Derinlik, kareye dokun derinlik, 🎬 Stüdyo) · yeni: tork_gibi.html, gportal_gibi.html, tepegoz_gibi.html, studyo.html (ANALİZ STÜDYOSU+).
- Kullanıcı 01:12 3 video gönderdi (32761: 6D/5D yeşil IsoSurface + Akış; 32762: "Analiz Stüdyosu" bronz küp 11×11, 3B yüzey, Vitrin, Anomali, 7D Sinema; 32764: PC TerraScan izometrik) — "birebir aynısı, cihazın kendi verisinden". O programlar ölçülmemiş şey de yazıyor ("temsili görsel", 11×11 GR-4'ten 2083 cm, "gizli yapı %83") → kuralımız gereği kopyalanmadı, yerine veriden hesaplanan yazıldı.
  studyo.html 1: 6D ISO Hacim, 3B Yüzey, 7D Derinlik Sineması, Yeraltı İzometrik, Özet. Kaynak: GR-4/G-Portal CSV (derinlik = G-Portal formülü, "tahmin") ya da Tork SGY (birkaç hat = 3B hacim; işlem dewow + arka plan + zarf).
- DENENDİ: sahte SGY (3 hat) ve araclar/test/ESKI_CEKIM_20CM.csv ile bütün sayfalar, JS hata yok; tork_gibi SGY yaz → geri aç aynı.
- SIRADA: studyo'yu kullanıcının gerçek çekimleriyle videolardaki ekranlarla yan yana karşılaştırıp düzelt (Vitrin, Anomali sekmesi, 9D Saha, Akış düğüm görünümü). Bilgisayar bağlı değildi → TELEFON_PROGRAMLARI güncellenmedi, yükleme tarayıcıdan bekliyor.

## s157 (15.12.2026 ~11:45) — uydu sayfaları (site Sürüm 157)
- DEVAM_15122026 zipindeki 3 yeni dosya yüklendi: uydu_ortak.js (ortak motor UY: Esri karoları, UY.Harita, Lab ΔE analiz, tür tahmini, paletler, Nominatim arama, kaydet/oku), orbitra_gibi.html (ORBİTRA'nın aynısı: alan çiz, analiz, 3D spektrum / uydu+renk, X-Ray kutuları, adaylar, kayıtlar), uydu_analiz_gibi.html (Satellite Map Analyzer'ın aynısı: koordinat GİT, ARA, pusula, uzun bas menüsü, yüzeysel tarama planı + GPS yönlendirme + CSV, 📥 Ölçüm koy, çevrimdışı harita).
- Dürüstlük: etiketler "renk tahmini", derinlik "uydu ölçemez", hazine frekans listesi ve kredi yok.
- index.html Sürüm 157 + menüye 2 link (gportal_birlesik önüne); sw.js s157 + DOSYALAR'a 3 dosya. Mevcut programlara dokunulmadı.

## s158 (15.12.2026 ~12:30) — 🛰 Uyduda planla + masaüstü simgeleri (site Sürüm 158)
- Kullanıcı 12:10: "bilgisayarda uydu programını bulamıyorum, simge yok" → masaüstüne ORBITRA GIBI.url ve UYDU ANALIZ GIBI.url (canlı siteyi açar; simgeler GPR CLAUDE YANGI INTERNETSIZ SIMGE\SIMGELER\*.ico; .url cp1251).
- Kullanıcı 12:10: "aynısını yap, altın bulur bulmaz beni ilgilendirmez, anlatma, hiçbir şeyi söküp bırakma" → ORBİTRA GİBİ 2 / UYDU ANALİZ GİBİ 2: benim eklediğim açıklama/uyarı yazıları kaldırıldı ("Bu analiz ne yapar?" kutusu, X-Ray altı not, "renk tahmini" etiketleri, analiz sonrası uyarı satırı, kılavuzdaki uyarılar). Aday kartındaki Derinlik satırı ve orijinaldeki frekans listesi/kredi ekranları için orijinalin ekranı gerekiyor (kullanıcıdan istendi).
- Uyduda planla: uydu_analiz_gibi ?lat=&lon=&ad= → oraya git + hedef. RADAR+ 10: kayıt satırında 🛰 Uydu (GPS'in ortası), Kayıtlar penceresinde 🛰 Uyduda planla (D.sonKonum). PORTAL+ 3: u3 araç satırında 🛰 Uydu, Dosyalar ⋮ menüsünde 🛰, Menü'de 🛰 Uyduda planla (f.konum / T3.konum). KÜRE+ 4.0: ☰ menüde 🛰 Uyduda planla (KAYIT_GPS ya da GPS). gpr.html / gr4.html / proton.html'e dokunulmadı.

## s197 (17.12.2026 ~08:10) — GR-4 DEDEKTÖR 76: 🥇 ALTIN MODU (site Sürüm 197)
- Kullanıcı 07:51: "kuyumcu arkadaşa gideceğim, GR-4'ün programına 14 / 16 / 18 / 22 ayar altınları öğreteceğim, onun dışında başka şeye ötmesin".
- altin.js (ayrı dosya, dedektor.html'e bağlı; window.__altin): ÖTSÜN + ÖTMESİN listesi, parça başına 10 geçiş, ID = 100·Δferro/Δgüç eğimi (boştaki değer çıkarılır), karar = altına uzaklık + iki listenin yoğunluk oranı (SIKI 0,9 / NORMAL 0,7), emin değilse susar, ayar ayrılamıyorsa "14 / 18 ayar?". localStorage gr4Altin, JSON yedek.
- HEDEF ÖĞRET'in payı ID'nin %30'uydu, "yalnız altın" için çok genişti; o bölüm değişmedi.
- Sınır: GR-4 bobini tek ölçü verir; folyo / alüminyum altınla çakışabilir. Tablo bunu gösterir. Gerçek cihaz ve gerçek altınla henüz denenmedi.

## s196 (17.12.2026 ~07:40) — ARAZİ TARAMA 11: duvar izi eşiği gerçek arazide 1,3'e indirildi

## s195 (17.12.2026 ~07:50) — ARAZİ TARAMA 10: duvar / oda izi + birleşik renk (site Sürüm 195)
- Kullanıcı 07:29: "başka sitelerden araştır, yeni tarama usulleri bul, bizim programlara ekle". 07:32: "bir defa deneyip olmadı deme, araştır". DERS: kaynak açılmazsa sebebini bul, başka kaynak dene.
- duvar.js (window.DUVAR): topla() yılları indirir, oturtur, aynıları atar; duvar() yönlü çizgi süzgeci (18 yön) yıllar ortalaması + parçalı dikdörtgen arama (Zingman ve ark., IEEE TGRS) + köşe; renk() yılların parlaklık / ExG / R−B değerleri PCA + yerel ayrılma (Munigua 2025, Remote Sensing 17/18/3224).
- Yapay deneme: 20×14 ve 12×8 m silik temel ±1,5 m doğru bulundu; boş arazide oda yok (ODA_ES 1,15).
- UYDU İZ 2.0: Sentinel "0 görüntü" sebebi 66°D'de iki UTM karesi (41SQD kenarda kalıyor); gün ancak okununca kapanır. Copernicus AWS CORS kapalı → Microsoft Planetary Computer (SAS token).

## s194 (17.12.2026 ~07:00) — sayfa içinde manyetik ölçüm + 1×1 m düzeltmeleri (site Sürüm 194)
- Kullanıcı 06:43 (ekran resmi, "Manyetik sensör okunamıyor"): "başka programa geçmeden kendisi çekim yapacak sandım, o zaman buna ne gerek var"; "1 metre 1 metre çekimlerde mantıksız şeyler veriyor".
- Pencere: 🧲 BU SAYFADA ÖLÇ = UCEK.ayarAnlat (chrome://flags/#enable-generic-sensor-extra-classes; link açılmaz, kopyala-yapıştır), 🛰 uydudan hemen tara = AT.uydudanTara. Chrome bayraksız Magnetometer vermez. Kullanıcının telefonunda henüz denenmedi.
- MAGPRO 19: otomatik kazanç 5,5 → 1:1 gerçek µT (önce 2,29 kat büyük yazıyordu; eski kayıtlar eski ölçekte); ızgara hücresi = 0,4 sn ortalaması; eşikte sıçrama yok; eksik hatta 0 yazılmaz; g.gur = sıfırlama gürültüsü, hedef ≥ max(0,5; 2,5·gur) µT; artı + eksi kutup tek METAL (h.es); 1 m'den küçük eksi = EKSİ-, oda değil; kenarda kesik izde derinlik yok (h.kenar, NaN).
- ARAZİ TARAMA 9: küçük alanda iz ≥ 4 gerçek piksel ve çevre oynamasının 3,5 katı (g.mpp, g.gur); yükseklik < 30 m, iki tarih < 8 m alanda okunmaz (kucukNe).
- Test (yapay): boş zemin 10×10, 300 tarama: sahte hedef eski %45, yeni %0; demir dipolü METAL-1 bulundu.

## s193 (17.12.2026 ~02:30) — BAŞLAT hep görünür (site Sürüm 193)
- Kullanıcı 02:05 (ekran resmi): "başlat tuşu nerede" — ARAZİ ÇEKİMİ sekmesinde düğme listenin en altındaydı, adı da ÇEKİMİ AÇ idi. DERS: her ekranda ana düğme ilk bakışta görünmeli; telefon resmine (412×700) bakmadan bitti deme.
- ARAZİ TARAMA 8: #bsl çubuğu (telefonda haritanın altında, bilgisayarda panelin üstünde) ▶ BAŞLAT · 10×10 m / DURAKLAT / Bitir; çekim sekmesinde üstteki TAM TARAMA sırası gizlenir; Chrome'da sensör yoksa "uydu fotoğrafından tara" düğmesi.
- basla.js: asıl düğme ekran dışındaysa altta aynısı (MAGPRO, GR-4, GPR OTOMATİK).

## s192 (17.12.2026 ~02:00) — bütün programlar denendi + ARAZİ TARAMA 7 (site Sürüm 192)
- Kullanıcı 01:03: "programlarımızı tek tek hepsini incele, eksiği tamamla, hatayı düzelt". 01:05: "haritalar çok sıkı, küçük kalıyor" (telefon ekranı); "gizli iz çok yavaş, harita açmıyor, nereyi yaptığını göstermiyor". 01:09: "tarama bitince gereksizleri sileyim, sil düğmesi koy".
- Deneme robotu (Playwright): 21 sayfa, 412 ve 1366 px, bütün düğme / kaydırıcı / seçim; gerçek SGY ve GR4 CSV ile. Bulunan: tepegoz_gibi zemin (IZ null), ortak.html dağılan yazı, 4D Proton AR düğmesi sekmeyi örtüyor, çift sürüm rozeti, RADAR+ penceresi kayıt açılınca kalıyor, harita resim hatası.
- GİZLİ İZ 2 (yilUst): yerTarih() arşiv tarihlerini zincirle bulur (190 soru → ~20), yilFoto() doğrudan N×N çizer, 5 indirme birden, UYDU İZ çerçevesi açılmaz; canlı katman yilOv, sonuç yilHarita / yilKart; yilSil + geri al. Kayıt GIZ ile haritada gizli tutulur.
- Telefon düzeni: üst çubuk 2 sıra (⋯ ile kalanı), panelBoy(az / orta / cok), yanT tutamağı, ⛶ tamH. kumeSil / silGeriAl / tarKayit.
- yeni.js: sayfada kendini yenileme yoksa "Yeni sürüm" düğmesi. "Orijinal programı aç" şeridi kaldırıldı (kullanıcı istemiyordu).
- Windows paketi PROTON 1.1.38 + GPR VIZYON 3.16: sözdizimi ve tanımsız ad yok, GPR_VIZYON.html 180 düğme hatasız. Cihazla (COM) denenmedi.

## s191 (17.12.2026 ~00:10) — ARAZİ TARAMA 6: GİZLİ İZ (site Sürüm 191)
- Kullanıcı isteği (kalıcı): koordinat attığında koordinatları tek tek yazma; YALNIZ işaretli resim at (yer numarası, boyu "10×5 m", sarı kare = nereyi ölçeceği) + kısa söz: nereyi çekmesi gerektiği.
- yilUst(): Bing + Esri + yerel arşiv tarihleri; aynı fotoğrafı (benzerlik > 0,85) ve oturmayanı (< 0,12) atar; 1 m / 7 m yerel fark, tarihlerin en az %78'inde aynı yönde çıkan yerler; rastlantı ölçüsü = fotoğraflar rastgele kaydırılınca kalan m². Çıktı yilResim() (PNG, Android.saveBase64). Açılış: arazi_tarama.html?yil=1 (&lat=&lon=).
- 2. tepe 38.869662, 66.575184: 1964'te de var, iki parçalı; en güçlü iz sağdaki küçük tepecikte. 1. tepe 38.849055, 66.584626. Bunlar yüzey izi; kullanıcı GPR / Proton dosyası gönderince doğrulanacak.

## s190 (16.12.2026 ~23:40) — ARAZİ TARAMA 5: Karşılaştır (site Sürüm 190)
- Kullanıcı 23:14: "iki haritayı sürükleyip yan yana dururken karşılaştır deyince otomatik karşılaştırsın"; evinin yerinde 1964'te ne vardı: CORONA 1964-10-08'de boş tarla.
- karsilastir(): ekran alanı (en çok 600 m), kenar haritalarıyla ±170 m kayma araması, sonra ortanca/MAD farkı; kayıt KARSILASTIRMA_*. Kayma arazi_kaydir içinde (m doğu, kuzey). Yapay testte (-14,9) m kayma, 4 bina, 1 alan, yol bulundu.
- 38.849055, 66.584626: yuvarlak yükselti (1964 CORONA'da da var). Uydudan oda / tünel kanıtı YOK. Kavanoz yeri 38.849871, 66.583390 (90 cm): uyduda iz yok.

## s189 (16.12.2026 ~23:05) — ARAZİ TARAMA 4: eski fotoğraflar, manuel, 1×1 m, mağara / tünel izi (site Sürüm 189)
- Kullanıcı 22:50: ev / test arazisi 38.849894, 66.583368 (buraya metal gömdü), "burada dene". 22:51: "yaklaştırınca fotoğraf kayboluyor; CORONA ve eski fotoğrafların hepsini ekle; yenilik araştır; yer altında mağara, kapalı tünel bulsun". 22:53: "1 metrekare yeri de tarasın, manuel kendim elle yapayım".
- FotoKat (eksik karo → alt yakınlık), netBul (Esri z19 yoksa Bing z19; evde Esri z17 = 0,93 m, Bing z19 = 0,23 m). 🕰 listesi UYDU İZ'in kaynakları (IZK.tpl / mx / liste). CORONA sunucusu 16.12 22:53'te çalışıyordu ve pikseli okunuyor (CORS açık). mozaik(n, A, z) her kaynaktan tarama resmi.
- pcTara: PCX.kip o / m (manuel: boşluk, ● NOKTA AL, haritada dokun / sürükle). Alan < 20 m: çevre = 14 m'lik kare ortancası. DEM düzlemi en az 60 m çevreden.
- boslukOku: yönlü çizgi süzgeci (18 yön), eşit aralıklı yuvarlak dizisi (kariz kuyuları, en az 5), kapalı çukur (doldurma farkı, 300 m çevre). Kayıtta g.izler. TAM TARAMA adımı "bos". Uydu yer altını GÖRMEZ; bunlar yüzey izleridir, doğrulama GPR ile.
- Test: yapay arazide 70 m çizgi, 9 kuyu (9 m ara), 1 m çukur bulundu; JS hata 0.

## s188 (16.12.2026 ~22:40) — ARAZİ TARAMA 3: bilgisayarda hat hat tarama + Surfer / Voxler paketi (site Sürüm 188)
- Kullanıcı 22:26: "ben bunu bilgisayar için yaptırdım, bilgisayarda tarama yapayım dedim öyle arazide" → 🖥 Bilgisayarda tara (başlangıç ayarı), telefonla manyetik ölçüm 📱 düğmesinde ayrı kaldı. 22:30: "uydu çekimlerini Voxler'de Surfer'de işleyeceğim, csv dat grd yap; içine hazır, işlenecek halini ekle".
- pcTara(): KAY = renk (çevresine göre ΔE, açık + / koyu −), tarih (IZK.fark, σ), bitki (ExG farkı %), dem (Terrarium, düzlem çıkarılmış, m). Değer her hücrenin gerçek piksellerinin ortalaması; görüntü önce iner, sonra hat hat okunur. En çok 200×200 nokta. Kayıt arazi_pcCek (20), g.pc = true, g.yer = birim / adlar, DEM'de g.dem. Manyetik değer ya da derinlik YAZILMAZ. Hedefler listeye kendi yöntemiyle girer (renk, bitki → RENK; tarih → KAZI; DEM → T/Ç), yöntem sayısı şişmez.
- svPaket(): zip (kendi yazarı): _HAM.grd, _ISLENMIS.grd (5×5 yumuşatma, 3 kat sık), .dat, VOXLER.dat (X Y Z rakım + her okuma bir sütun), TUMU.csv, IZLER.csv, ALAN.bln, RENK.clr, SURFER_AC.vbs, VOXLER_AC.vbs, OKU.txt; UTM WGS84 (pyproj ile karşılaştırıldı). VBS'ler gerçek Surfer / Voxler'de henüz denenmedi.
- MAGPRO GİBİ 16: g.yer olan kayıtlarda birim, ad ve rapor kendi türüne göre. UYDU İZ 1.7: IZK.fark(a, b, z).
- Test: yapay uydu + iki tarih + DEM: kazılan yer (+8, +6 m), yeşil leke (−9, −7 m) ve çukur (+30, +20 m) yerinde bulundu; PC + telefon ekranı JS hata 0.
- Bilgisayar bağlandı (desktop-pt9uq38). GitHub'a YÜKLENDİ 16.12.2026 ~22:50 (yerleşik tarayıcı): zip depoya kondu, sayfada raw.githubusercontent.com'dan alınıp JS ile açıldı (DecompressionStream), DataTransfer ile dosyalar yüklendi. Kullanıcı bir dosya bıraktırılacaksa yalnız zip yeter.

## s187 (16.12.2026 ~22:30) — ARAZİ TARAMA 2: MagPro gibi arazi çekimi + MAGPRO GİBİ 15 (site Sürüm 187)
- Kullanıcı (sesli, 22:11, s186 zip'ini gönderdi): "şunu devam et, MagPro programında olduğu gibi arazi çekim şeyleri var ya, bunları bunun içine ekle". 22:15-22:21: "bilgisayar açık, bağlan"; "limit bitmeden beni uyar, zip yapıp direkt gönder, yeni sohbette faydalanalım"; "başka sitelerden de araştır, yenilik varsa ekle"; "hızlı, eksiksiz".
- arazi_tarama.html: sağ panelde iki sekme (🛰 Uydu taraması / 🧲 Arazi çekimi), sol şeritte 🧲 ARAZİ ÇEKİM = magpro_gibi.html çerçevesi (F.mag). Kod bloğu "ARAZİ ÇEKİMİ (s187)".
  * CP planı (localStorage arazi_cekim): mod, orta lat/lon, aci (ileri yön, kuzeyden saat yönü), W, L, ad (cm), N, yol z/p/c, kip, sn, hz, kil, ses, hiz. cpYaz/cpOku = MAGPRO planı (?p= biçimi) ↔; magPlan() UCEK.planAl ile gönderir, magOku() MAGPRO'da değiştirileni geri alır.
  * Plan çizimi, ✥ köşe tutamağı, ▭ parmakla çiz, 📍 Benim yerim (başlangıç köşesi = GPS), ◎, ⏭ Sıradaki yer (listede ölçülmemiş ilk yer); yer kartında 🧲 Çekim ve "🧲 ölçüldü".
  * Kayıtlar ortak: magpro_arsiv (DEM olanlar hariç). IsiKat = çevrilmiş ızgarayı Leaflet üstüne çizen canvas. Çekim sürerken 0,7 sn'de bir canlı boyama. Haritaya dokun → hücre değeri.
  * Hedefler MAGPRO'nun islem + hedefBul'u ile (BULUCU, G/AN geri konur), arazi_cekHedef'te saklanır; YON.mag (MANY, 4 m). Aynı çekimin iki ayrı hedefi (>1 m) birleştirilmez. güç = sinyal/gürültüden.
  * Temizleme (başlangıçta KAPALI, yazıyla gösterilir): kıvılcım (komşusuz tek hücre), hat dengeleme (zero-mean traverse), zigzag kaydırma (destagger, ≥%20 iyileşirse), kayma (drift). Geoplot / MagMap'teki adımlar.
  * 🔊 yürüme temposu: adım başına kısa, hat sonunda uzun ses.
  * APK: MAGPRO_SENS en üst sayfaya gelir → çerçeveye aktarılır; indir() Android.saveFile kullanır. Uygulamada ⌂ Menü → ARAZİ TARAMA ile açılır. Telefon Chrome'unda intent://plan ile uygulamaya geçer. Bilgisayarda QR + CSV.
  * Dışa aktar: CSV/KML/GPX/JSON'da manyetik hedefler, KML'de çekim alanları, JSON'da çekim verisi.
- MAGPRO GİBİ 15: tam ekranda ⚖ Sıfırla, sıfırlamada "Zemin µT · gürültü ±µT", UCEK.tus (boşluk / Enter / ses tuşu = örnek al ya da sonraki hat, S Q T R).
- Test (Playwright, sahte karo + sahte sensör): 1600×900 ve 412×900 (Android köprüsü taklidi): 4 mod plan gidiş-dönüş, 10×10 grid → ODA-1 + METAL-1 doğru yerde, CSV kaydet-sil-aç, ölçekli saha canlı, KML, 3D, TAM TARAMA birleşmesi; JS hata 0. Gerçek telefonda denenmedi.
- GitHub'a YÜKLENMEDİ: GitHub hesabı bu sohbete bağlı değil, bilgisayar da bağlanmadı.
- KURAL (kullanıcı): her sohbette iş bitince devam zip'ini hemen gönder.

## s186 (16.12.2026 ~20:15) — ARAZİ TARAMA 1: yeni birleşik program arazi_tarama.html (site Sürüm 186) + UYDU İZ 1.6
- Kullanıcı (sesli, 20:13): "uydu resmi üzerinden çekim yapacak bir program, bilgisayar için" → 20:15: "ikisinden birleşik, hepsi içinde full, arazi tarama programı" (UYDU İZ + ORBİTRA/UYDU ANALİZ gibi programlar birleşik).
- arazi_tarama.html (rozet "Sürüm 1", simge arazi-192/512/180.png, arazi.webmanifest, index menüsünde ORBİTRA'nın üstünde). Bilgisayar düzeni: üst çubuk (koordinat/yer ara, 📍, Alan en×boy m, ⛶ Ekran, ▶ TAM TARAMA, ⏹ Dur, 💾 Arşive kaydet, 📁 klasör), sol şerit (🎯 Birleşik sonuç, UYDU İZ, ORBİTRA, UYDU ANALİZ, ◧ Yan yana, 🕘 Geçmiş, ⇩ Dışa aktar). Telefonda şerit alta iner.
- Programlar AYNI SİTEDEN iframe ile açılır (dokunulmadan, bütün özellikleri durur); yer ortak: bir programda gezilen yer ötekine taşınır (yerOku / yerTasi). Sonuç haritası Leaflet + Esri; sağ tık / uzun bas = alan merkezi, merkez sürüklenir.
- TAM TARAMA adımları (her biri seçilebilir, sonuç + mesaj adımın yanında): kazi (UYDU İZ 2, tarihleri kendisi seçer: bu yerdeki en yeni Esri tarihi B, aynı mevsimden en eski A; kapalıysa kullanıcının A/B'si), tek (UYDU İZ 3), orb (ORBİTRA analizEt, ALAN = seçilen ölçü), sen (UYDU İZ 4, en az 450 m görünür), tp ve su (uydu_arazi.js EK.arazi.tpYap/suYap, en az 1000 m görünür), dem (UYDU İZ 5). Noktalar alanın içinde (+ yöntemin çözünürlüğü kadar pay) tutulur.
- Birleştirme: hassas yöntemden başlar, nokta "Birleştir" mesafesi (2–30 m, başlangıç 8) ya da yöntemin çözünürlüğü (KAZI/LEKE/RENK 4 m, BİTKİ 15, T/Ç 15, SU 20, YÜKS 30) içindeyse aynı yer; sıra = yöntem sayısı, sonra güç (yöntem başına en yüksek puanların ortalaması). Uydurma yok: her yer yalnız programların kendi bulduğu noktalardan.
- Yer işlemleri: ↗, 🛰 UYDU İZ, 🌈 ORBİTRA, 🎯 Hedef (UYDU ANALİZ EK.hedefYap), ➕ GPR alanı (UYDU İZ noktalarına, GPR dikdörtgeni orada), 🗺 yol, ⧉, ✕ (sorar).
- Geçmiş: localStorage arazi_gecmis (25 tarama), aynı yerin 300 m yakınında önceki tarama varsa "🕘 Bu yerde daha önce N tarama var — Aç". Arşiv: showDirectoryPicker ile bir kez klasör (Belgeler\GPR OTOMATIK\ARSIV seçilmeli), IndexedDB'de durur; her tarama sonunda izin varsa kendiliğinden ARAZI_TARAMA_<tarih>_<enlem>_<boylam> klasörüne _yerler.csv, _ham.csv, .kml, .gpx, .json yazar; yoksa indirir.
- UYDU İZ 1.6: window.IZK köprüsü (git, sigdir, tarihBul, tarihSec, ayar, kazi/tek/sentinel/dem, sonuc, mesaj, nokEkle); kazı/dolgu öncesi renkEsitle (kanal kanal %5/%50/%95 yüzdelik eşitleme). Başlıkta "Sürüm 1.6" (denetim rozeti bulsun diye). leaflet.js/leaflet.css/geotiff.js depoya kondu (CDN yerine; internetsiz açılır).
- Test: sahte sunucular (Esri/Wayback karo, tilemap, Terrarium, STAC boş, DEM 404) ile 1600×900 ve 412×900: 7 adım (5 ✓, Sentinel/DEM sahte sunucuda veri yok → ⚠ yazısı), kazılan yer (7×5 m) ve yeşil leke bulundu, 🎯 hedef, ➕ GPR alanı, KML/JSON indir, geçmişten aç, yan yana; JS hata 0.
- GitHub'a YÜKLENMEDİ: Claude GitHub uygulamasının Ali19810214/gpr'ye yazma izni yok (add_repo push reddedildi), bilgisayar da bağlı değildi.

## s184 (16.12.2026 ~03:30) — UYDU İZ 1.0: yeni program uydu_iz.html (site Sürüm 184)
- Kullanıcı (03:11) bir drone + yapay zekâ mantar bulma videosu gösterdi: "uydudan açılıp kapatılmış, kazılmış, gömülmüş yerleri bulsak". 03:17: "Açılıp kapatılmış yerlerin farkına varacak bir uygulama yap".
- uydu_iz.html (tek dosya, Leaflet 1.9.4 + geotiff.js 2.1.3), sürüm göstergesi "UYDU İZ v1.0", simge uyduiz-192/512/180.png, uyduiz.webmanifest; index menüsünde UYDU ANALİZ'in altında; sw DOSYALAR'a eklendi.
- 1 Karşılaştır: Esri Wayback waybackconfig.json; "Bu yerdeki tarihleri bul" = wayback tilemap/{rel}/{z}/{y}/{x} (select / data[0]) ile yalnız değişen sürümler (olmazsa bütün liste); A/B seçimi; ⇆ kaydırmalı perde (paneB clip).
- 2 Kazı/Dolgu Bul: A ve B z17–19 mozaik (en çok 8×8 karo), parlaklık + ExG z-normalize, ±12 px kayma düzeltmesi (sıfırdan %7 iyi değilse 0), fark 2 px bulanık, 40 px yerel arka plan çıkarılır (mevsim/ışık), hassasiyet T (σ), bağlı bileşenler, alan m² süzgeci; sınıf: toprak açılmış (kırmızı) / bitki artmış (yeşil) / koyulaşmış (mavi); fark gücü %, şekil notu (uzun = yol/hendek/boru?, toplu/yuvarlak).
- 3 Tek Görüntü İz: tek tarihte ~15 m çevresinden farklı lekeler.
- 4 Sentinel Bitki: earth-search STAC sentinel-2-l2a (bulut <%8, seçili aylar), red/nir COG pencere okuma, UTM dönüşümü, 2022-01-25 sonrası -1000 düzeltmesi, ~5 m ızgarada NDVI yerel anomali z, birçok tarih ortalaması (|z|>1.3) → hep daha yeşil / hep daha sarı.
- 5 Höyük/Yükselti: Copernicus GLO-30 COG, yerel kabartma (8 px), ±1.5 m.
- 6 Noktalar: uzun bas / iz "Noktalara ekle", localStorage uyduiz_noks, GPR alanı dikdörtgeni (en × boy, hat aralığı → hat sayısı, sol-alt / sağ-üst köşe), KML/GPX/CSV, Google Maps yol tarifi.
- Test: node sözdizimi OK; yapay görüntüde leke bulma, bileşen, UTM (Taşkent 523412 / 4573331) doğru. Canlı uydu sunucularına bu oturumdan çıkılamadı → sahada telefonda denenecek. GitHub'a yükleme bekliyor (bilgisayar bağlı değildi).
- Sonra (03:35–04:05) eski HP bağlandı (yerleşik tarayıcı, Ali19810214 açık): s184 GitHub'a yüklendi (1bb1fa5 + 2acdfc3), SHA ile doğrulandı. Canlı deneme (38.935274, 66.844210): 199 Wayback sürümü, yerel 11 tarih, Sentinel STAC ve Esri/Wayback CORS çalışıyor.
- 1.1: köylerde z18/19 fotoğraf yok → tarama kendisi z17'ye iner (?blankTile=false, eksik karo >%10 ise z−1). 1.2: tarama sonrası harita o yakınlığa iner, iki tarih farklı mevsimse not (2014-02 kış ↔ bugün 339 iz çıktı). Git = z17.
- 1.3: kullanıcı "CORONA'nın 1960–1990 eski haritalarını da yükle" → kaynak listesi gruplu: Güncel (Esri), Bing (quadkey ecn.t0-3, g=14000), CORONA 1964–1971 (yalnız bu yeri kapsayan; CAST CORONA Atlas geoserve.cast.uark.edu/geoserver/gwc/service/wms LAYERS=corona:<id> EPSG:900913; Orta Asya'da 11 çekim, Qashqadaryo 1011-1039Fore 1964-10-08 ve 1043-1103Fore 1967-08-14; ham NITF linki cast-ftp1.cast.uark.edu/coronaftp/<id>d/<id>df/, ~800 MB), Landsat GLS 1975/1990/2000/2005/2010, Esri arşiv, Sentinel-2 EOX 2016–2024. CORONA sunucusu (geoserve) 16.12 04:00'te cevap vermiyordu → uyarı mesajı. FnLayer: karo yoksa 6 alt yakınlığa kadar büyütür. Zoom düğmeleri 56 px aşağı.
- 1.4: Esri arşiv z18/19 "veri yok" gri karoyu CORS'suz 200 ile veriyor → karolar crossOrigin ile istenir (CORONA hariç), gri karo hata sayılıp alt yakınlık çizilir. Kullanıcının köyü 38.849894, 66.583368: Esri z17'ye düşer, Bing z19 net (farklı tarih).
- Kullanıcı VetusMaps APK'sını (com.vetusmaps.vetusmaps 2.5.2) gönderdi: eski haritaları kendi ücretli sunucusunda (vetusmaps.net/index, PlayIntegrity) → alınmadı. Açık kaynaklar: Bing, Yandex sat (EPSG:3395, eklenmedi), OpenTopoMap, etomesto.com (hesap ister).

## s183 (16.12.2026 ~03:00) — ORBİTRA GİBİ 11 / UYDU ANALİZ GİBİ 12: uydu_arazi.js (site Sürüm 183)
- Kullanıcı: "yenilikler varsa araştır, ekle, iki programa da; bilgisayara bağlan, tek tek incele, hatasız eksiksiz". Ayrıca "GPR ne yaptın, düzelttin mi" → s181 anlatıldı.
- Araştırma: orijinal ORBİTRA / Satellite Map Analyzer'ın web'de sayfası bulunamadı (eski PC'de APK'ları da yok: GPR_APKLAR'da yalnız Tork, Tepegöz, G-Portal). Benzer uygulamalardan alınan fikirler: Arazi Tarama (su yolları, "kırıntı" birikinti noktaları, tepeler 3D), Define Rota 3D (DEM analiz + GPS/pusula ile hedefe), Detector Maps (iz kaydı, çevrimdışı), Earth Maps (GPS kamera + pusula).
- Canlı denetim (eski PC yerleşik tarayıcı, gerçek ağ, 38.935274, 66.844210): ORBİTRA analiz z18 20 aday, 6 sekme, gösterim/palet, ✚ Araçlar 12 paneli, 🌡 katmanlar (ısı, NDVI, NDRE, NDMI, NDWI, BSI, kil, demir, Landsat ×3, DEM, foto) yüklendi; JS hata 0. Bir kez "⚠ tarih listesi: Failed to fetch" görüldü (art arda istekte) → sahneListe 2 kez daha dener (1.5 s, 3 s).
- YENİ uydu_arazi.js (iki sayfa, uydu_spektral.js'den sonra; tazele listesine ve sw DOSYALAR'a eklendi), ✚ Araçlar'a EK.artiEk ile 4 düğme:
  * 💧 Su yolları: Terrarium z15 ızgara (≤360², hücre ≥ karo çözünürlüğü, ≤64 karo), 3×3 düzleştirme, öncelikli taşma çukur doldurma, D8, akış birikimi; kol başlangıcı havza kaydırıcısı (log, 500 m² – 5000 ha, varsayılan 2 ha); noktalar: eğim kırılması (5 hücre yukarı/aşağı eğim, aşağı < yukarı·(1−%kırılma), yukarı > %1.5) en çok 25, kol birleşimi (ikinci kol ≥ eşik ve ≥ %15 ana kol) en çok 15, 60 m bastırma; liste S1… ↗ 🎯, KML (kollar + noktalar), CSV.
  * ⛰ Tepe / çukur: yerel kabartma = 3×3 ort − çevre ortalaması (yarıçap 15–400 m), eşik 0.2–15 m, bağlı bölgeler (kenara değen atlanır, ≥2 hücre), en çok 60, T/Ç numaralı daire (eşdeğer çap), CSV/KML.
  * 🥾 İz kaydı: watchPosition (doğruluk ≤40 m, ≥2 m adım), durdurunca ad sorar, en çok 40 iz (localStorage arz_izler), göster/↗/GPX/KML/sil.
  * 📷 GPS kamera: input capture=environment, konum + pusula (deviceorientationabsolute / webkitCompassHeading), en çok 2400 px JPEG, alt bantta koordinat ±m, yön °, rakım, tarih + K oku; indir foto_YYYYMMDD_HHMMSS.jpg; 140 px küçük resim + konum listesi (en çok 60) → haritada 📷.
- Test: sahte Terrarium (V vadi + eğim kırılması + 4 m tepe + 3 m çukur + gürültü) → tepe +3.0 m çap 47 m, çukur −2.9 m bulundu; su yolları ağaç biçiminde; iz 8 nokta 167 m GPX; foto damgalı. İki sayfa 412 + 1400 px, bütün paneller, menüler, DEM katmanı: JS hata 0.

## s182 (16.12.2026 ~02:00) — ANALİZ STÜDYOSU+ 5 (site Sürüm 182)
- Kullanıcı (telefon ekran resmi, 7D Derinlik Sineması, 6 SGY y1…y6_150ns_konumsuz): "hani büyüyecekti, ortadaki hâlâ küçük kalıyor".
- Sebep: sinemaCiz kesit resmini g.setTransform ile çiziyordu → ciz()'deki ZM yakınlaştırma (translate/scale) siliniyordu; kutu/hedefler büyüyor, kesit ilk boyda kalıyordu. Düzeltme: g.transform (çarpar).
- Test: 6 sahte SGY, 412 px telefon, ＋ ×3 → eski kesit 432→429 px, yeni 432→824 px (ekranı doldurdu); JS hata 0.

## s181 (16.12.2026 ~02:30) — RADAR+ 12 + GPR VİZYON 3.52: radar akış yönü (site Sürüm 181)
- Kullanıcı: "GPR programı tersinden akıyordu". Orijinal Tork Gpr Pro 4.1 eski PC'de açılıp SGY yüklenerek bakıldı: iz 0 solda, 1 px/iz sabit ölçek, sağ taraf boş — veri soldan sağa yazılıyor.
- Bizde: RADAR+ canlıda w = iz sayısı (her yeni izde sıkıştırma), 50 izden azken sağa yaslı (ofs = w − N); GPR VİZYON canlıda "son 10 m" dolana kadar bütün hat ekrana sığdırılıyordu → görüntü geriye akıyor gibiydi.
- Düzeltme: tork_birlesik.html canliEkran(): canlıda w = A.gorunen, ofs 0. GPR_VIZYON.html clCiz: olc = ek/sp (ekran dolana kadar), pwD = pw·gor/olc, X ve esle.gor olc ile, metre cetveli 0…ek m sabit; clCiz2 (alt ekran) aynı (olcA/pwA, boş kısım arka plan rengi). "Hepsi (sığdır)" ve elle yakınlaştırma eskisi gibi.
- Test: Playwright, 400 iz → X(0)=50, X(399)=415 px (1306 px'lik 10 m ekranda), 1800 iz → son iz sağda; JS hata 0.

## s180 (16.12.2026 ~01:40) — MAGPRO GİBİ 14 + APK 6: QR ile telefona gönder (site Sürüm 180)
- Kullanıcı bilgisayarda koordinat girip ÇEKİME BAŞLA dedi (sensör yok); QR önerildi, "ekle".
- planYaz / planAl / planGel: ?p=mod_enlem_boylam_yön_ayarlar. QR = qrcode.js (qrcode-generator 1.4.4, MIT). Telefon Chrome'da intent://plan (scheme magpro) → APK 6: manifest intent-filter magpro://plan, singleTask, onNewIntent → UCEK.planAl. Kaynak: eski PC LOCALAPPDATA\ProtonAR_build\MagPro; derleme Downloads\MAGPRO_ANDROID\MAGPRO_DERLE.pyw.

## s179 (16.12.2026 ~01:15) — MAGPRO GİBİ 13: ⇅ iki yön çekim (site Sürüm 179)
- Kullanıcı: "telefon programında güney kuzey çekimi alacak" → "ikisi de olsun".
- gYol / sYol "c": hat başına gidiş + dönüş; hücre = ortalama (ciftKoy), kayıtta ciftBitir (ortanca fark g.fark, tek yönlü hücre düzeltilir). Grid + Ölçekli Saha; GPS çekimi zaten iki yöne yürünebilir, Logger zigzag.

## s178 (16.12.2026 ~01:10) — MAGPRO GİBİ 12: bakış yönü + haritada canlı 3D (site Sürüm 178)
- Kullanıcı: "çekim böyle başlasın, kuzey arkada kalsın; manuel de kendim yapayım: bazen kuzey arkada bazen güney arkada"; "başka yenilikler, 3D gibi".
- BAK (magpro_bakis): 180 başlangıç; 0/90/270/pus/elle. Harita -aci çevrilir (yürüyüş yönü yukarı), yazılar dik kalır (g._don). ▭ Alan çiz köşeyi bakışa göre seçer. 3D düğmesi: H.ekran + sutunlar (canlı, GPS çubukları, ANALİZ). 3D sekmesinde yön yazıları.

## s177 (16.12.2026 ~00:50) — MAGPRO GİBİ 11: BİLGİSAYAR sürümü (site Sürüm 177)
- Kullanıcı (MAGPRO.apk gönderdi): "bunu bilgisayar için ayarlayıp yap".
- ≥1000 px düzen: sekmeler üstte; ÇEKİM harita solda / ayarlar sağda; ANALİZ filtreler haritanın yanında; 3D tam yükseklik; DEM harita + 3D + kontrol yan yana. Küçük harita PC'de doğrudan oynar. CSV çoklu seçim + sürükle-bırak. three.module.min.js depoda (3D internetsiz; uydu_spektral de kullanır). PC'de sensör yok → ÇEKİME BAŞLA telefon CSV'si açmayı önerir.
- magpro.webmanifest, magpro-192/512.png. Eski PC (desktop-pt9uq38) masaüstü: MAGPRO kısayolu (Edge uygulama penceresi, --app) + MAGPRO klasörü (simge).

## s176 (15.12.2026 ~23:50) — uydu haritası elle çevrilir / yatırılır (site Sürüm 176)
- Kullanıcı (UYDU ANALİZ ekranı): haritayı elle yukarı-aşağı, yanlara çeviremiyorum. Kaydırma denendi, dört yöne çalışıyor; döndürme/yatırma hiç yoktu.
- uydu_ortak.js UY.Harita: H.don, H.egim (0–50°), H.cevir, H.duz, H.yerel (ekran → düz harita), H.kes (perde), H.ust (ekranda sabit çizimler), sarmalayıcı .uyCer. İki parmak: yakınlaştır + döndür (9° eşik), ikisi birlikte dikey = yatır; 🔄 / sağ tuş = tek parmak. UYDU ANALİZ 11, ORBİTRA 10, MAGPRO 10 (çekim, ANALİZ, DEM haritaları).

## s175 (15.12.2026 ~23:35) — MAGPRO GİBİ 9 (site Sürüm 175)
- Kullanıcı (Chrome ekran resimleri): DEM ayarları aşağıda, neyi değiştirdiğini göremiyor; ÇEKİM'de koordinat girecek yer yok; ANALİZ bomboş yeşil (0.0).
- DEM filtre + Z-Scale + hassasiyet + hibrit 3D ÖN KEŞİF kutusunda, #demUcY sticky (3D sekmesinde #ucY de). ÇEKİM'de #cKoor + tam ekranda aynı kutu: ondalık (nokta/virgül), DMS, Google Maps linki, yer adı → UCEK.burada.
- Yeşil boş harita sebebi: Chrome sensör vermiyor, 0 kaydediliyordu → artık çekim başlamaz; pencere: MAGPRO.apk indir / o yerin DEM analizi. APK (sürüm 5, kullanıcının gönderdiği) siteye MAGPRO.apk olarak kondu.

## s174 (15.12.2026 ~23:20) — MAGPRO GİBİ 8 + UYDU ANALİZ GİBİ 10 BİRLEŞİK (site Sürüm 174)
- Kullanıcı (UYDU_ANALIZ_GIBI.url gönderdi): "bununla birleştir", "biraz hızlandır".
- MAGPRO'da UYDU sekmesi (s_uy): uydu_analiz_gibi.html?magpro=1 iframe olarak (ilk dokunuşta yüklenir), bütün özellikleri durur. Köprü: iframe'de window.KOPRU (analizler, hedef, git); üstte window.UCEK (katman = manyetik sonuç uydu haritasına, burada = seçilen yere çekim alanı, indir = APK'da dosya kaydı). Uzun bas menüsünde 🧲 BURADA MANYETİK ÇEKİM; UYDU ANALİZ tek başına açıkken magpro_gibi.html?lat=&lon= açar. Uydu analizi resmi + izleri çekim ve ANALİZ haritalarında (🌍 düğmesi aç/kapat).

## s173 (15.12.2026 ~23:10) — MAGPRO GİBİ 7: çekim uydu haritasının üzerinde (site Sürüm 173)
- Kullanıcı (ÇEKİM ekran resimleri, yeşil ızgara): "uydu haritasını ekle de o haritanın üzerinden çekimi alsın".
- YENİ magpro_uydu.js: ÇEKİM'de yeşil ızgara yerine uydu haritası (▦ IZGARA ile eskisi); ÇEKİME BAŞLA tam ekran açar, kaydırmasız. G.konum = {lat, lon, aci}: GPS + pusula ile kendiliğinden, ya da ▭ Alan çiz / dokun / Yön. Dört mod. GPS çekiminde her örnek gerçek GPS noktasında. GPS yoksa konum yazılmaz, sonra dokunarak konur. ANALİZ'de uydu kutusu: ısı haritası, hedef kutuları, 🧭 Hedefe git, PNG. CSV'de KONUM satırı (gidiş-dönüş). Alan çevresindeki karolar z15–19 kendiliğinden saklanır.
- magpro_gibi.js: haritada dokunulan hücre sıradaki olur (C.sec), geri al yığını (C.geri), konum izni sonradan verilirse GPS yeniden bağlanır. uydu_ortak.js: ayar.zEn (yakınlık sınırı), bir sayfada birden çok harita.
- APK'yı yeniden kurmak gerekmez: APK siteyi açıyor.
- Bilinen: küçük ızgarada (6×6) güçlü hedef MAD eşiğini büyütüyor, tek hücrelik kalan hedef listeye girmiyor → "Hedef eşiği (σ)" düşürülünce çıkıyor.

## s172 (15.12.2026 ~22:00) — MAGPRO GİBİ 6 + MAGPRO APK (site Sürüm 172)
- Kullanıcı: telefonunda Chrome 158'de chrome://flags'ta 'Generic Sensor Extra Classes' YOK (sensor araması boş) → tarayıcıda manyetometre okunamıyor. Çözüm: MAGPRO APK (uz.xoliyor.magpro, sürüm 5): WebView, SensorManager TYPE_MAGNETIC_FIELD → evaluateJavascript MAGPRO_SENS(x,y,z) ~33 Hz; siteyi açar (internet yoksa assets kopyası); Android.saveFile/saveBase64 (SAF kaydet), Android.yazdir (PrintManager), konum izni (GPS logger/DEM). Derleme: eski PC LOCALAPPDATA\ProtonAR_build (jdk17, sdk 35, gradle 8.10.2, AGP 8.7.3 önbellekte, --offline) → ProtonAR_build\MagPro; masaüstünde MAGPRO_APK_DERLE.pyw (çıktı Downloads\MAGPRO_GIBI_5.apk, günlük Downloads\MAGPRO_derleme_SONUC.txt; Türkçe Windows'ta gradle 'BU?LD' yazar → 'SUCCESSFUL' ile bak). Computer use: Explorer/Terminal yalnız tıklama; IDLE açılmadı; masaüstü .pyw çift tıkla çalıştı.
- Kullanıcı (ANALİZ ekran resimleri): filtre kaydırıcılarını haritanın yanına getir ki değişimi göreyim. magpro_gibi.html: #filKutu ısı haritası kutusunun hemen altına; #isiKutu telefonda position:sticky (top:-10px), ≥1000 px normal; harita yüksekliği telefonda 0.36·ekran. magpro_gibi.js: eksen adımı tik(L, px) ≈ 45 px'te bir (0.5/1/2/5/10/20/25/50…), ondalık 0.5'te. Sürüm 6.

## s171 (15.12.2026 ~21:30) — ANALİZ STÜDYOSU+ 4 (site Sürüm 171)
- Kullanıcı (telefon ekran resmi, 5 Shahrisabz SGY): "hiçbir şey gözükmüyor" — uzun dosya adları başlığı büyütüp sahneyi ~350 px'e indiriyordu, üstüne düğmeler ve hedef listesi biniyordu.
- studyo.html (≤899 px): #ad tek satır üç nokta, body kayar, #sahne 62vh (en az 330 px), #ust2/#zmB küçük, #lst en çok %30. Test: 412 px, 5 SGY → sahne 484 px, hata 0.
- Kullanıcı: DEM'de derinlik yazsın, açıklama/uyarı ekleme ("seni ilgilendirmesin"). magpro_gibi.js MAGPRO GİBİ 4: hedefBul DEM'de de yarı-genişlik derinliği (sensör 0) → panel "~x m", harita pini, 3D etiket, ANALİZ listesi, DEM raporu; kılavuzdaki "DEM yer altını ölçmez" cümlesi kaldırıldı.
- Ayrıca kullanıcı MAGPRO GİBİ'yi uydu programı sandı: o telefonun kendi manyetik sensörüyle ölçen program; uydu kısmı DEM sekmesi.

## s170 (15.12.2026 ~21:20) — MAGPRO GİBİ 3 (site Sürüm 170)
- Canlı Geyikli denemesinde 4 "çöküntü" parselin dört köşesindeydi (tepe arazide plan düzeltmesi + kenarda tek yanlı ortalama → yalancı). demIslem: tepe noktası kenardan R hücre içindeki sonuçlar atılır.

## s169 (15.12.2026 ~21:10) — MAGPRO GİBİ 2 (site Sürüm 169)
- Canlı denemede (Kastamonu Geyikli 41.264584, 33.964372; 25 m parsel, rakım 1121–1132 m) DEM 3D ham rakımla dik yamaçta sivri kule gibi çıktı; mikro odak z19'da Esri "Map data not yet available".
- magpro_gibi.js: demUcYuk → demDuz (plan çıkarılmış) yerel kabartma, en büyük |sapma| = 0.12·Z/6.4 birim; 3D GPS seç "yerel kot", 3D mesafe Δh DUC.hk ile; mikro odak z18. Gerçek veride 4 çöküntü (0.15–0.33 m, 0.8–5.9 m).

## s168 (15.12.2026 ~21:00) — MAGPRO GİBİ 1 (site Sürüm 168)
- Kullanıcı: Facebook'ta gördüğü MagPro (Kastamonu ŞAH dedektör) PC resimleri + com.magpro.scanmap-154.xapk (MagPro Pro 3D 9.1-pro) gönderdi; "aynısını yap, hepsini yap", kodu çözmeye izin verdi.
- İnceleme: telefon uygulaması TYPE_MAGNETIC_FIELD |B|; Tare = 100 örnek ortalaması; uyarlamalı EMA (|Δ|>0.18 → 0.85 / 0.35); gösterim = (kazanç/2.4)·(EMA−taban), kazanç otomatik 5.5 ya da gain%·çarpan·0.7, ölü bölge, ±150 sınır; ses eşiği. Modlar: Grid, Sürekli Logger, Ölçekli Saha (25/50/100 cm, Hz, zigzag/paralel), GPS Logger. Arşiv: analiz, 3D izoyüzey, 4D, PDF, CSV; filtreler ham/medyan/düşey türev/analitik sinyal/kalıntı/tilt; paletler classic/jet/thermal/neon/terra. "AI rapor" derinliği genlikten uydurma formül (3.5/(√(max/3·0.8)+0.6)) — bizde KULLANILMADI, yerine yarı-genişlik yöntemi (sensör yüksekliği düşülür). PC DEM istasyonu APK'da yok; resimlerden kuruldu.
- YENİ magpro_gibi.html + magpro_gibi.js: Generic Sensor Magnetometer (Chrome Android: chrome://flags Generic Sensor Extra Classes), aynı EMA/kazanç; ÇEKİM 4 mod; ANALİZ (MagPro V4 gibi: bilgi kutusu, ısı haritası + veri değerleri, CANLI X/Y-KESİTİ, HAM SİNYAL, hedef kutuları ODA-n / METAL-n = medyan ± eşik·MAD bağlı bölge + mutlak alt sınır, 2D mesafe, yerel saha raporu, PDF yazdır, PNG, CSV, .grd); 3D three.js (yüzey, izoyüzey eşiği, 4D katman oynat); DEM istasyonu (UY.Harita, Nominatim, GİT/YAPIŞTIR/Konum, parsel çiz, 25m mikro odak, Terrarium z15 DEM ~3.6 m/piksel + Esri foto, plan düzeltme + yerel ortalama farkı, çöküntü tarayıcı ≥5 cm, Z-Scale, hassasiyet, hibrit, A-B kesit/mesafe, 3D GPS seç/3D mesafe, BU PARSELİ MAGPRO'DA AÇ → G.dem=true: ÇÖKÜNTÜ/KABARIKLIK, derinlik yok); ARŞİV (localStorage magpro_arsiv); AYARLAR; KILAVUZ.
- Test: mp.py / mp2.py (sahte Magnetometer, 6×6 grid → ODA-1 + METAL-1, ölçekli saha 4 hat, CSV, 3D three.js yerel, DEM sahte terrarium → düz alanda çöküntü yok), telefon 412 px + PC 1400 px, hata 0.

## s167 (15.12.2026 ~20:30) — ORBİTRA GİBİ 9 / UYDU ANALİZ GİBİ 9 (site Sürüm 167)
- Kullanıcı (Şamalıkam, Eğim (°) + Sıcak palet, Çevre yarıçapı 36 ekran resimleri): "filtrede yükselttiğim zaman içindeki şeyler küçük kalıyor, onlar da beraber yükselmiyor; oraya da bir kaydırıcı koy; kırmızıyı da kaydırsak".
- uydu_spektral.js: SP.kuc (0–100) 🔆 Küçükleri yükselt = gösterim dizisi d = sign(v)·|v|^p, p = 1 − 0.75·kuc/100 (sıra korunur, yeni tepe yok; yerel maks/RMS bölme denendi → çizgi çevresinde hale + gürültü şişmesi yaptığı için bırakıldı); SP.kir (−50…+50) 🔴 Kırmızı kaydır = palet gamma 2^(−kir/25); ↺ sıfırla. Yüzdelik germe, kontur d üzerinde; değer oku / .grd / XYZ gerçek değer (GOSTER.a). kuc>0 iken lejant "zayıf / güçlü".
- orbitra_gibi.html, uydu_analiz_gibi.html Sürüm 9; yeni sürüm tazelemesine uydu_spektral.js eklendi.
- Test: sentetik eğim (1 güçlü çizgi + 5 zayıf leke) 0/60/100 % → lekeler birlikte yükseldi, hale yok; Playwright iki sayfa panel açıldı, hata 0.

## s165 (15.12.2026 ~17:00) — ANALİZ STÜDYOSU+ 3 (site Sürüm 165)
- Kullanıcı (Voxler ekran resimleri: Network Manager — Gridder, Filter, Axes, Contours, VolRender, Isosurface, ObliqueImage; Filter listesi): stüdyoda renkler karışık, en güçlü kırmızı ayrı görünsün; Voxler gibi filtre seçince anında değişsin.
- studyo.html: renk(t, sg) PALSEC (sinif / rainbow / sicak / eski; localStorage studyoPal), rb artık renk(); isoCiz değere göre renk. Yeni sekme "🧩 Voxler · Ağ" (GOR = "vox", voxCiz): VX ayarları (localStorage studyoVX), vxFiltre() 3B: ort/kure/gauss/medyan/maks/min/aralik/std/cv/ortCikar/keskin/laplace/sobel/prewitt/hist/gamma/esikOrt/sifir (çekirdek 3/5/7, ayrık geçişler), 0-1 normalize, önbellek VFkey; çizim derinliğe göre sıralı: VolRender (alt sınır, opaklık), Isosurface (seviye, renk), ObliqueImage (X/Y dikey kesit, konum), Contours (derinlik + seviye sayısı, marching squares), eksen/kutu/hedefler; #vxPan (PC solda, telefonda altta, 🧩 Ağ düğmesi), #vxLej renk açıklaması.
- tork_birlesik.html RADAR+ 11: kullanıcı "Durdur tuşu Başlat ya da KAYIT yanında olmalı" → #durBtn düğmesi #yuvarlar içinde #basBtn'in hemen arkasına taşındı (sıra: dosya, 🔌 Bağlan · COM, ▶ Başlat, ⏹ Durdur, KAYIT, …); yeni #comBtn → baglan() (PC: navigator.serial COM port, telefon: WebUSB CH340), bağlıysa mesaj; #usbCip tıklanınca da bağlanır; .yuv small 10 px → 13 px açık renk (telefonda 11 px), #yuvarlar alt boşluk; DEG 11.
- Test: vx_test.py (19 filtre her biri < 1 sn, PC + telefon, hata 0).

## s164 (15.12.2026 ~16:20) — ORBİTRA 8 / UYDU ANALİZ 8 / ANALİZ STÜDYOSU+ 2 (site Sürüm 164)
- Kullanıcı: analiz alanını elle ayarlamak (kaç m × kaç m) ve analizi kendisi ayarlamak; "kendi analizlerimizi koyalım"; ısı/nem/toprak/Surfer/3D/4D hepsi; ANALİZ STÜDYOSU bilgisayarda da, telefonda yazılar büyük, liste çizimin üstüne binmesin, yakınlaştırma.
- orbitra_gibi.html: Analiz sekmesinde "Alan (metre) W × H" + hazır ölçüler + Yakınlık (Otomatik/17/18/19) + "📐 Ekranın ortasına bu ölçüde koy + analiz"; ALAN localStorage "orbAlan"; ortaAlan() ALAN.w/h kullanır; analizEt z = ALAN.z || otomatik.
- uydu_analiz_gibi.html: uzun bas menüsünde "📐 ÖZEL ALAN ANALİZİ (W × H m)" → ozelPen (genişlik, yükseklik, hazır ölçüler, tür: renk izi / su / gradyometre, hassasiyet, temizleme, yakınlık); analiz(ll, m|{w,h}, ad, tur, zSec); Analizleri yönet'te "📐 Ölçüsünü değiştir"; MENÜ'de "📐 Özel alan analizi".
- YENİ uydu_spektral.js (iki sayfada, uydu_ek.js'den sonra): Sentinel-2 / Landsat ImageServer exportImage F32 TIFF (geotiff.js) BandArithmetic; katmanlar isi (Band 10 °C), ndvi, ndre (B9-B5)/(B9+B5), ndmi (B8-B12), ndwi, bsi, kil (B12/B13), demir (B4/B2), Landsat ndvi/ndmi/kil, dem (terrarium), foto; sahne listesi /query (bulut ≤ %, mevsim), lockRaster; Surfer işlemleri (sapma, z, grad, laplace, eğim, yumuşak; kutuOrt integral görüntü), kontur (marching squares), değer oku (H.dokun sarılır), kesit grafiği, .grd DSAA / XYZ / PNG / KML; fark (2 tarih), kalıcı iz (≤6 tarih z ortalaması), birleşik anomali (|z| ortalaması, tepeBul → numaralı işaret + liste + 🎯 hedef); 3D/4D three.js 0.160 (kendi döndür/yakınlaştır/kaydır; yükseklik: arazi ya da katman; doku: fotoğraf / katman / karışım; 4D: eski yıllar EK.yilHazirla ya da katman tarihleri); CSV ölçüm (enlem,boylam,değer ya da x m,y m,değer) → IDW ızgara; ⇔ mavi perde; 🌡 düğmesi #ekB sütununda; ✚ Araçlar'a 🌡 🧊 📥 🧮 (EK.artiEk).
- uydu_ek.js: EK'ya panAc, bildir, indir, dosyaSec, YIL, ESRI, harPan, cekimPan, artiPan, PAN, GOV, yilHazirla açıldı; artiPan EK.artiEk düğmelerini gösterir.
- studyo.html Sürüm 2: ZM {s,x,y} bütün görünümlerde (iki parmak yakınlaştır+kaydır, tekerlek imlece göre, ＋ − ⟲ ✋ düğmeleri, sağ tık / ✋ ile kaydır, klavye + − 0 oklar 1-5 boşluk); YZ yazı çarpanı (telefon 1.45); telefonda hedef listesi 📋 Hedefler düğmesiyle açılır (altta), bilgisayarda (≥900 px) sağda sabit liste; studyo.webmanifest + studyo-180/192/512.png (araclar/studyo.svg).
- Test: alan_test.py (ORB 30×50 m, UA 40×25 → 80×25), sp_test.py (sahte ImageServer TIFF: ısı, işlemler, kontur, değer oku, fark, kalıcı iz, birleşik 12 tepe, .grd, dem, 3D açıldı; hata 0), st_test.py (telefon 412 px + PC 1400 px, yakınlaştırma, liste); tam_denetim 0 hata.

## s163 (15.12.2026 ~15:10) — ORBİTRA GİBİ 7 / UYDU ANALİZ GİBİ 7 (site Sürüm 163)
- Kullanıcı: filtrelere kaydırıcı, kaydırınca haritanın normal yeri görünsün. uydu_ek.js: FXP {on,x,alfa}, #ekFxP pembe perde (⇔ tutamak %22 yükseklikte, solda filtre adı, sağda "normal"), filtre seçilince perde kendiliğinden x=0.5 açılır; panelde "⇔ Perde" düğmesi ve Saydamlık kaydırıcısı. karolariCiz(g,K,ESRI,fx,FXP.alfa, FXP.on ? x*W : null); yıl + filtre (sayd/tam) da kesilir.
- Ayrı simge: orbitra.webmanifest (id/start_url ./orbitra_gibi.html, ad ORBİTRA, orbitra-192/512/180.png) ve uydu.webmanifest (UYDU ANALİZ, uydu-*.png); sayfalarda manifest/icon/apple-touch-icon/apple-mobile-web-app-title; sw DOSYALAR'a eklendi; index menüsünde kendi simgeleri. Simgeler PC SIMGELER\orbitra.ico / uydu_analiz.ico ile aynı resim.
- Test: perde_test.py iki sayfada sürükleme 0.5→0.669, hata 0.

## s162 (15.12.2026 ~14:55) — ORBİTRA GİBİ 6 / UYDU ANALİZ GİBİ 6 (site Sürüm 162)
- Canlı denemede (Qamashi 38.82, 66.46, z19) filtre değiştirince z19→z18→z17 zinciri her seferinde yeniden denendiği için harita birkaç saniye kararıyordu. karoAl: Esri ham karosu hata verince KC'ye {yok:true} yazılır; sonraki filtrede hemen alt yakınlık kullanılır.

## s161 (15.12.2026 ~14:40) — ORBİTRA GİBİ 5 / UYDU ANALİZ GİBİ 5 (site Sürüm 161)
- Kullanıcı: 🎨 Görüntü filtreleri (Mavi kanal) ekranı bembeyaz yapıyor. Sebep: FX.istatistik bütün "||" ham karoları kullanıyordu; ilk sırada 🏷 yer adı karoları (saydam = 0) vardı → lo = hi = 0 → her piksel 255. Düzeltme: istatistik yalnız ekranda görünen görüntü kaynağının (Esri ya da seçili yıl) ham karolarından, saydam piksel atlanır, aralık < 8 ise null (filtre ham 0–255 ile çalışır); filtre açıkken ham karolar gelince istatistik bir kez kurulur (FX.sonra).
- uydu_ek.js karoAl: Esri karosu ?blankTile=false; hata → bir alt yakınlık yüklenir, karolariCiz 6 alt yakınlığa kadar büyütüp çizer. Ham karo artık filtre açıkken de saklanır. EK.FX, EK.KC dışa açık (test için).
- Test: fx_test.py (z≥18 karo yok, yer adı karoları var): mav ort. 123, beyaz %3 (önce 255 / %100); ek_test iki sayfada hata 0.

## s160 (15.12.2026 ~14:00) — ORBİTRA GİBİ 4 / UYDU ANALİZ GİBİ 4 (site Sürüm 160)
- Telefonda analiz boş çıkıyordu: köylerde z19/z18'de Esri uydu fotoğrafı yok, gri "Map data not yet available" karosu geliyordu. uydu_ortak.js UY.alanResmi ve uydu_ek.js EK.alanResmi artık karoyu ?blankTile=false ile ister; tek karo eksikse bütün alan bir alt yakınlıktan alınır (en az 14 / 12).
- Analiz sekmesinde alan çizmeden "Yeniden analiz" hiçbir şey yapmıyordu → artık ekran ortasındaki 120×120 m analiz edilir; ▶ da öyle (✎ ile 1–2 köşe konmuşsa "En az 3 köşe gerekli"). Hata olursa ekrana uyarı çıkar.
- PC'de sayfa eski sürümde (Sürüm 2) kalıyordu (sw önce telefondaki kopyayı verir, uydu sayfalarında "yeniHazir" dinleyicisi yoktu) → iki uydu sayfasına dinleyici: yeni sürüm inince uydu_ortak.js + uydu_ek.js önbellekte tazelenir, sayfa kendisi yenilenir.
- Test: s160_test.py (z≥18 karo yok taklidi → z17'den analiz, 1 aday, hata 0); tam_denetim 0 hata.

## s159 (15.12.2026 ~13:30) — uydu_ek.js: iki uydu sayfasına 12 yenilik (site Sürüm 159)
- Kullanıcı 12:25-12:35: "yenilik ekle; 30 yıl geri eski haritalar kaydırıcıyla; hepsini ekle; ikisine de; ORBİTRA'ya koordinat girip arama / konum ekleme; ilçe-köy adları yazsın".
- Yeni ortak dosya uydu_ek.js (iki sayfa da en sonda yükler; sayfanın H haritasını kullanır; sayfa kodlarına yalnız <script> + sürüm eklendi):
  * 🕰 Eski yıllar: Landsat GLS ImageServer exportImage karo olarak (landsat2.arcgis.com LandsatGLS/MS, where dataset_id='GLS-1975/1990/2000/2005/2010', Natural Color / Color Infrared; çekim tarihi + uydu query ile: Taşkent 1975-07-31 Landsat-2, 1989-10-26 Landsat-5, 2000-09-14 Landsat-7…), Sentinel-2 cloudless EOX (2016=s2cloudless_3857, 2018-2024 s2cloudless-YYYY_3857, z≤16), Esri Wayback (waybackconfig.json, 199 sürüm 2014-02-20→; tile/{rel}/{z}/{y}/{x}); varsayılan Esri yıl başına 1; "bu yerde değişenleri bul" = merkez karonun baytları her sürümde karşılaştırılır. Perde / saydam / tam, ▶ oynat, analizler seçili yılda (UY.alanResmi sarmalandı).
  * 🏷 Esri World_Boundaries_and_Places + World_Transportation karoları; üstte Nominatim reverse (uz,tr,ru) yer adı.
  * 🔎 koordinat (ondalık, DMS, Google Maps linki, "41 18 40 69 14 26") / Nominatim arama; 📌 işaretler (ek_isaret; UA'da uaNokta'ya da yazılır); ORBİTRA 🔍 düğmesi bu pencereyi açar.
  * ⛰ Terrarium (s3 elevation-tiles-prod, z≤15): gölge, renkli, yerel kabartma (LRM), eğim, eş yükselti, rakım, 📏 profil.
  * 🖼 Eski harita: resim / GeoTIFF (geotiff.js jsdelivr, 4326/3857/UTM) / KMZ-KML GroundOverlay (kendi zip okuyucu); 3+ nokta afin (en küçük kareler); IndexedDB "uyduEk".harita.
  * 🎨 filtreler karo başına (kontrast, histogram, DStretch Lab×3.2, yeşillik, toprak, sahte renk, kanallar, keskin, kenar, ters).
  * ⌖ Hough çizgi + eğim yönlü Hough daire (ekrandaki alan ≤800 m, 480 px).
  * 📏 mesafe / alan / yön / profil / buradan git (H.dokun geçici).
  * 🌍 KML/GPX/GeoJSON dışa, KML/KMZ/GPX/GeoJSON içe (ek_ithal).
  * 📍 çekimler: IndexedDB gprCekimHaritasi.taramalar, radarArti.kayit, portal_arti.dosyalar, proton_telefon.kayit (indexedDB.databases() ile varsa açılır — yoksa YARATMAZ).
  * 🔊 speechSynthesis tr-TR; 🧭 tam ekran ok + bip + titreşim; 🧾 A4 PNG / PDF (kendi PDF yazıcı, JPEG).
- UA MENU'ye 3 kısayol (sondan önce; MENU[1]/[2] indeksleri korunur). Frekans menüsündeki benim açıklama yazım kaldırıldı ("orijinal ekranına göre eklenecek").
- 12:47 kullanıcı ORBİTRA analiz resmini gönderdi: "kaydırınca yer görünsün" → ⇔ ANALİZ PERDESİ (uydu_ek.js): sayfanın kendi H.ciz çizimleri perdenin solunda kırpılır, sağında çıplak uydu görüntüsü; iki sayfada. Örnek koordinat 38.935274, 66.844210 (kullanıcının verdiği) ile denendi.
- Yerel Playwright testi (araclar yok; /home/claude/t/ek_test.py, sahte karolar): iki sayfada bütün paneller, yıl kaydırıcısı (16 dönem), DEM rakım/profil, DStretch, çizgi/daire, ölçü, KML 26 / GPX, PDF, DMS arama, işaret, 3 noktayla oturtma, pusula — JS hata 0.

## s198 (17.12.2026 ~08:20) — GR-4 DEDEKTÖR 77: iki ayrı kutu (site Sürüm 198)
İstek: "ötmesin kutucuğunu ayrı, ötsün kutucuğunu ayrı yap".
- `altin.js`: ÖTSÜN yeşil kutu (#altOt), ÖTMESİN kırmızı kutu (#altSus); ötmesin satırlarına da aç/kapat eklendi (kapalı metal karara girmez).
- Eski koordinatların hepsi yeni usullerle yeniden tarandı (duvar, birleşik renk, gizli iz, 1964, yıllar). En dikkat çeken: 3B yeri (38.8569129, 66.5656870): 2018–2024'te aynı yerde duran duvar gibi izler, 9×5 m halka iz. 1. tepede 1,5 m koyu delik gibi nokta (38.849115, 66.584521 çevresi).
- Denenmedi: gerçek GR-4 ve gerçek altın.

## s199 (17.12.2026 ~08:45) — GR-4 DEDEKTÖR 78: altın öğretmeden arama (site Sürüm 199)
İstek: "yalnız ötmeyenleri öğretsem (demir, bakır, pirinç) sadece altına öter mi?" Cevap: öğretilmeyen her metale öter.
- `altin.js`: 🔔 KIRMIZILAR DIŞINDA HEPSİNE ÖT (#altDis, kararDis). Altınla aynı ölçüyü veren metal öğretilirse altına da susar. Gerçek cihazla denenmedi.
- Vanquish 540 (araştırma): USB/veri çıkışı yok, yalnız Bluetooth ses + 3,5 mm. Plan: ESP32 Bluetooth kulaklık (A2DP alıcı) → USB. Bobinin içinde kart ve tanıtma çipi var; kart bozuk orijinal bobinden alınmalı. Kullanıcı 10 tur telle osiloskop videosu atacak.

## s200 (17.12.2026 ~10:30) — ARAZİ TARAMA 12: 🧂 tuz / beyaz iz + 🏛 bilinen tarihi yerler (site Sürüm 200)
İstek: "uydudan tarama araçlarında bizim işimize yarayacak başka şeyler de bul".
- `tuz.js` (duvar.js'ten sonra; DUVAR.ic ile ortak işlevler). 🧂 Tuz izi: her tarihte 8 m çevresinden hem açık hem renksiz yer, en az 2 ayrı fotoğrafta aynı yerde (piksel başına ikinci en güçlü değer, eşik 2,2). Düşünce: Zar Tepe, Surxondaryo, Haziran 2024 (preprints.org 202605.0691): gömülü kerpiç duvar üstünde tuz; Aralık'ta görünmemiş. Her tarihte beyaz = gri (yol, çatı), TAM TARAMA'ya girmez.
- 🏛 Bilinen yerler: Overpass (OSM) historic / site_type / qanat / cave_entrance + tepa, qal'a, qo'rg'on adlı yerler; 10 / 25 / 50 km.
- Yapay deneme: 22×14 m beyaz duvar (8 fotoğrafın 3'ünde) 0,5 m şaşmayla bulundu; duvarsız 8 arazinin 6'sında yanlış iz yok, 2'sinde küçük leke. Telefon 412 + bilgisayar 1366 px, JS hata 0. GERÇEK uydu fotoğrafında ve gerçek Overpass'ta HENÜZ DENENMEDİ.
- Eklenmeyenler: ALOS PALSAR uzun dalga radar (25 m piksel, oda / mezar göremez); AlphaEarth (10 m piksel); spacefromspace KH-9 (ilk sayfada Özbekistan yok, öbür 21 sayfaya bakılmadı); nakarte Sovyet haritaları (tarayıcı denemesine izin verilmedi, çalıştığı doğrulanmadı).
- 09:50 kullanıcı (Birleşik renk ekran resmi): "haritanın üzerinden açmıyor, kaydırıcısı yok, alttaki yerin tam yeri görünmüyor"; "2×4, 4×6 ne demek?" → dvGoster(): Duvar izi / Birleşik renk / Tuz izi sonucu pencere yerine HARİTADA açılır (dvP bölmesi): ⇔ perde (#perD), renk kaydırıcısı (0–100), numara düğmeleri (dvSec), 📋 Resim + liste. Pencerede boyların anlamı ve resmin kaç metre olduğu yazılı. KURAL: her tarama sonucu haritanın üstünde, perdeyle gösterilmeli. Kullanıcı 09:52: yükleme için sorma, hemen yükle, resimlerini at.

## s201 (17.12.2026 ~10:10) — ARAZİ TARAMA 13: 🌡 ısı haritası düğmesi + tuz izi gerçek arazide ayarlandı (site Sürüm 201)
- s200 sitede gerçek yerde denendi: perde / kaydırıcı ve Birleşik renk çalıştı (38.853490, 66.562372). Tuz izi 15 yanlış yer verdi (çıplak toprak, patika, yol) → yalnız düz ve ince çizgi (≥7 m), alana göre yükselen eşik, en çok 8 yer. Overpass ilk denemede cevap vermedi → sunucu hata metni okunur, 3 deneme.
- Kullanıcı 09:58: "termal kamera gibi ısı haritası; metal gömülü yerde toprağın sıcaklığı değişir" → 🌡 düğmesi ORBİTRA'nın Landsat Band 10 katmanını açar (EK.spektral.yukleGoster("isi")). Sınır: ölçüm noktası ~100 m, gömülü metal / mezar görünmez.

## s202 (17.12.2026 ~10:15) — ARAZİ TARAMA 14: 🎨 renk merceği (site Sürüm 202)
- Kullanıcı Thermal Scanner 8.4.7 (com.zirodiv) gönderdi: "bizim uydu resimlerinde kaydırıp ısılarını görebilir miyiz". İnceleme: termal sensör / USB kamera desteği yok, shader yalnız parlaklık → palet + kaydırma; kendi uyarısı: ısı ölçmez, simülatör. Kodu alınmadı.
- mercek(): aynı düşünce kendi kodumuzla; SVG filtre (#mrF) uydu karolarında, #mrPad ↔ ton, ↕ ton aralığı, 3 palet, perde + saydamlık, eski tarihte de çalışır. Ekranda "sıcaklık değil" yazar; gerçek °C = 🌡 (Landsat).
- 10:05 kullanıcı: "zoom, gerçek zoom gibi; bulanık resimleri netleştirecek bir şey" → net.js (Richardson–Lucy + Lanczos-3, gürültü korumalı), ✨ Netleştir (kaydırıcı, perde), 🔎 Büyüteç (3 / 6 / 12×, koordinat, ölçek; z22'ye kadar fotoğraf arar). Ölçü: bulanıklaştırılmış gerçek fotoğraf, aslına benzerlik 0,954 → 0,972. Fotoğrafta olmayan ayrıntı uydurulmaz.
- sw.js: ?v= numaralı betik eski kopyadan verilmez (s201'de sayfa yeni, tuz.js eski kalmıştı). Yeni betik değişince sayfadaki ?v= artırılmalı.
- s201 sitede denendi: 🌡 ısı haritası çalıştı (23,6–28,3 °C), tuz izi 15 → 8 yer (yol elendi), 🏛 bilinen yerler Overpass'tan cevap ALAMADI (3 deneme), doğrulanmadı.
- s202 kullanıcının onayıyla 10:20'de yüklendi.

## s203 (17.12.2026 ~10:32) — ARAZİ TARAMA 15: 🏛 Bilinen yerler düzeltildi (site Sürüm 203)
- Sebep: Overpass sunucuları dolu ya da bozuktu (502, zaman aşımı, veritabanı hatası). İkinci kaynak eklendi: Wikidata (tuz.js vikiYer). İkisi birlikte sorulur, biri cevap verirse liste açılır, kaynak listenin altında yazar.
- Altın modu sohbetinden yüklendi. İki sohbet aynı depoya yazıyor: yüklemeden önce mutlaka origin/main son sürümünü al.

## s204 (17.12.2026 ~11:15) — ARAZİ TARAMA 16 + UYDU İZ 2.1: 🧹 Temizle, her katmanda perde (site Sürüm 204)
- Kullanıcı 11:01 (bilgisayar fotoğrafı): renkli çekim karesini kapatamıyor, baştan başlayamıyor, kaydırıcı yok; UYDU İZ'in yükselti renginde de yok.
- temizleHep() (#temB, kırmızı): bütün katmanlar, işaretler, yan yana, UYDU İZ ve ORBİTRA katmanı kapanır; kayıt SİLİNMEZ (GIZ), ↩ Geri al. #cbKart: çekim karesi için renk kaydırıcısı, ⇔ perde (isiP bölmesi), Haritadan kaldır, Tamamen sil.
- UYDU İZ 2.1: #kb çubuğu (renk, perde, Temizle), ovP bölmesi. Höyük listesinde 60.000 m²'den büyük ya da 25 m'den yüksek yer (dağ, sırt) çıkmaz.
- KURAL: haritaya renk / katman koyan her şeyin yanında kapat + kaydırıcı + perde olmalı.

## s206 (17.12.2026 ~13:30) — ARAZİ TARAMA 17 + UYDU İZ 2.2: 📅 Ölçüm günü, 📷 Gerçek çekim günü (site Sürüm 206, 205 atlandı)
- Kullanıcı 12:24: "iyice araştır, başka yenilik çıkar, sonra 206 yapıp hemen yükle".
- 📅 gun.js GUN.topla: 10 günlük GPR / Proton uygunluğu. Open-Meteo (yağış, 9–27 cm nem; yerin kendi son 1 yılına göre kuru / orta / ıslak), NOAA SWPC Kp (3 saatlik + 27 günlük), SoilGrids kil / kum (maps.isric.org WMS GetFeatureInfo; rest.isric.org çok yavaş), BGS WMM2025 (nT, Hz, sapma). Köy 38.8499, 66.5834: en kuru Tem–Eyl, Kas–Nis ıslak; kil %35,5; 52.482 nT ≈ 2235 Hz.
- 📷 GUN.cekim: Wayback tarihi YAYIN tarihidir; gerçek gün Esri künyesinden (metadataLayerUrl, katman 4–7, SRC_DATE). Örnek: 2023-06-13 sürümü 01.04.2021'de, 2026-11-18 sürümü 14.04.2025'te çekilmiş. O günün nemi ERA5'ten.
- UYDU İZ 2.2: tarama sürerken Temizle'ye basılırsa geç gelen sonuç çizilmez (temNo).
- EKLENMEDİ: ⭕ yuvarlak / tümsek (kurgan) bulucu. Çember + gölge süzgeci yazıldı; yapay arazide çalıştı, ama gerçek kurganda (Küçük Salbık, 53.902867, 90.763041, ~70 m) tümseği bulamadı, çevresine yanlış daireler koydu. Yeniden denenecekse önce bu yerde sınansın. spacefromspace KH-9: ilk sayfada Özbekistan yok.

## s207 (17.12.2026 ~14:00) — 🗺 SURFER OTO 1: yeni program surfer_oto.html + surfer.js (site Sürüm 207)
- Kullanıcı 13:09, iki video (33045, 33047): "Surfer'da tek tek işliyor; biz koordinatı girelim, böyle resimler hazır çıksın".
- Video 1: Google Earth'te 2278 nokta, GPS Visualizer ile yükseklik (SRTM 30–90 m, 0,1 m yuvarlı), Kriging 100×64, türev 90°, Laplace, Median Difference 9×7 × 90 geçiş, Range / Maximum / Lower Quartile 7×7, özel renkler. Değer 8,9e31'e çıkıyor.
- Video 2: Surfer 3DEPElevation, Türkiye'de yükseklik sütunu hep 0; projeksiyon koordinatının sayısı Z diye çizilmiş.
- KANIT: aynı adımlar boş, düz yokuşta da "oda / tünel" çizer; nokta yeri değişince odalar da yer değiştirir. Bu yöntemle yer gösterilmez.
- Program: 🛰 Koordinattan (bütün yılların gerçek fotoğrafı, iki yarı karşılaştırması + rastgele kaydırma), 📂 Kendi ölçümüm (CSV / DAT, Kriging), 🧪 Videodaki yöntem (boş yokuş denemesiyle yan yana). GRD (DSAA), DAT, PNG çıktısı.

## s208 (17.12.2026)
- SURFER OTO 2: "Videodaki yöntem" ikinci denemesinde yuvarlama basamağı da kayar, yazı sonuca göre değişir.

## s209 (17.12.2026)
- Kullanıcı: ODA kutuları hayali, çizgiler duvara oturmuyor. Haklı çıktı. Sebep: eski çizgi bütün yılların ortalamasından çıkıyordu, yılların fotoğrafları birbirine göre yer yer 1–4 m ve her köşede farklı kayık.
- Yeni dosya duvariz.js (DIZ): çizgi yalnız en net fotoğraftan (Bing z19, 23 cm); yönlü sırt süzgeci, eşik, inceltme, kol budama, noktaları duvar ortasına oturtma. Öbür yıllar parça parça oturtulup yalnız doğrular (parca).
- Ölçüm (38.861, 66.567): çizgi ile duvarın en açık yeri arası ortalama 18 cm, %90'ı 46 cm altında.
- Kapalı şekil: yalnız çizgilerin gerçekten çevirdiği yer. duvar.js içindeki dikdörtgen arama silindi.
- Şekle dokun: dokunulan noktadan kutupsal en iyi yol; gölün yanındaki yuvarlakta denendi. Otomatik yuvarlak arama yine güvenilmez çıktı, konmadı.
- topla(): her yıl artık parça parça oturtuluyor (tuz, birleşik renk, SURFER OTO da yararlanır). Enlem katsayısı 110540 yerine Mercator ile aynı.

## s210 (17.12.2026)
- Kullanıcı: "Videodaki yöntem her yerde aynı şeyi veriyor, 4 resim var ama listede 2 tane." 30 m'lik yükseklik verisiyle yapılan deneme kaldırıldı.
- SURFER OTO 4 "Videodaki görünüm": iki videonun süzgeç sırası (Median Difference 3-5-7-9, Lower Quartile, Maximum, Reverse renk, şeffaf zeminli üst üste katman) Bing z19 fotoğrafına uygulanır. 10 resim, hepsi listede ve "Haritada göster" düğmesinde. Boş arazide sahte renk çıkmasın diye taban 9 gri basamak.
- Videoların sesi yazıya çevrildi (whisper turbo).

## s211 (17.12.2026)
- SURFER OTO 5 "Videodaki görünüm": renkler 1. videonun renk penceresinden piksel piksel okundu (v1..v6). Zincir aynı: First Derivative 90, Laplacian, Median Difference 9x7, Gaussian, Laplacian, Range 7x7, Lower Quartile / Maximum 7x7.
- 90 geçiş denendi: fotoğrafa %1 parazit eklenince leke yerleri değişiyor (benzerlik 0,29-0,62), başka yılla 0. 3 geçişte parazitle 0,99-1,00, başka yılla 0,55-0,80. Onun için 3 geçiş.
- 2. video: 3-5-7-9 pencere, parça rengi izin büyüklüğüne göre; gri kontur, kırmızı-yeşil halka, koyu/açık zeminli kareler. 15 resim + 3B kule, ilk resim HEPSİ BİRLEŞİK.
- Şekle dokun: gercekMi() ile iç-dış farkı en az 11 gri basamak ya da sınır çizgisi 6 basamak değilse çizmez. Kullanıcı düz otta çıkan Ş2 12x8 m şeklini anlamamıştı.

## s212 (17.12.2026)
- Kullanıcı: "güzel üstüne oturuyor; Surfer'daki bütün filtreleri kullan, bu filtrede böyle, şu filtrede böyle çıksın."
- surfer_suzgec.js (SZG): Grid Filter ağacının tamamı (Low-pass, High-pass, Order 1/2, Shift, Gradient Directional, Embossing, Order ve Moment Statistics, Median Difference, Threshold Averaging, Compass) + Grid Calculus 11 işlem = 75 süzgeç. 3x3 sayılar yayımlanmış bilinen şablonlardır (Crane 1997); Surfer programında tek tek karşılaştırılmadı. Integrated Volume, Correlogram, Periodogram yer resmi vermediği için konmadı.
- SURFER OTO 6, "Surfer süzgeçleri" düğmesi: galeri, renk, ışık, ters, eş eğri, Rows/Cols/Passes/Açı, zincir (Üstüne ekle), 1. ve 2. videonun hazır zinciri.

## s213 (17.12.2026)
- SURFER OTO 7: boy listesine 200, 300, 400, 500 m ve "Elle yaz" (10-500 m) eklendi, son boy hatırlanır. Büyük alanda fotoğraf 1300, ızgara 400 noktaya kadar sıklaşır; çizgiler iki büyük yol olarak çizilir (5600 çizgi denendi). ARAZİ TARAMA sınırı 220 m, değişmedi.

## s214 (17.12.2026)
- Kullanıcı: bilgisayarımdaki Surfer'a gir, süzgeçlere bak; Median Difference 5x5 duruyor, 9x7 gibi değişik boylar da olsun; Order Statistics süzgeçleri ayrı ayrı seçilsin.
- Surfer'ın Grid Filter penceresi açıldı, bütün süzgeçler tek tek okundu, hiçbir dosya değişmedi. Düzeltilenler: Low-pass 1/2/3 (orta 2/4/12), High-pass 3 (orta 20), Horizontal/Vertical ve Roberts Row/Column yer değişti, Prewitt/Sobel/FreiChen işareti, Laplacian 4 ve Laplacian Difference eklendi; Surfer'da olmayan Laplacian 5x5, LoG 5x5, Diagonal çıkarıldı. Distance Weighting = 1-max(i/(a+1), j/(b+1)), Inverse Distance = 1/uzaklık (orta 2), Gaussian Low-pass = exp(-4(x²+y²)). Toplam 74.
- Compass sayılarını Surfer göstermiyor; onlar yayımlanmış şablon olarak kaldı. Threshold Averaging eşiği Surfer'da elle yazılır, burada kendisi seçer. General User-defined konmadı.
- Surfer'da Rows/Cols yalnız tek sayı olur (5 ten sonra 7). 6, 8, 10 yok.
- SURFER OTO 8: "Boy boy" bölümü (7 süzgeç x 6 boy), her (m×n) kartta kendi Rows/Cols ve "Boy boy göster".

## s215 (17.12.2026)
- Kullanıcı: Surfer'daki Gridding yöntemleri ve Grids menüsü de eklensin; süzgecin içindeki rakamları değiştirince nasıl olduğu görünsün.
- SURFER OTO 9: rakam tablosu (General User-defined, her 3x3 süzgeçten açılır), orta rakamın 8 hali; 12 gridding (Cokriging hariç, ikinci ölçüm ister), nokta aralığı Rows x Cols; Spline Smooth, Math, Residuals, Assign NoData, Isopach, Slice. Natural Neighbor ayrık Sibson, Triangulation oynatılmış kafeste dörtgen köşegeni seçerek. Surfer çıktısıyla sayı sayı karşılaştırılmadı.
- Mosaic, Extract, Convert, Project, Transform, Coordinate System dosya işidir, resim vermez; konmadı.
- SIRADAKİ İŞ (kullanıcı istedi, 17.12.2026): GPR çekimleri (GPR / GR-4 / Proton kayıtları) alındıktan sonra aynı SURFER OTO süzgeçleri, gridding yöntemleri ve rakam tablosu ile işlensin. "Cihazımın dosyası" bölümündeki ızgara G, suz() galerisine ham olarak verilecek; kayıtlardan tek dokunuşla açılacak.

## s216 (17.12.2026) — SURFER OTO 10, MAGPRO GİBİ 20 — siteye yüklendi 17.12.2026 ~18:05 (site Sürüm 216)
- Kullanıcı 8 video verdi (33057, 33059–33065): "iyice incele, programımıza yarayanı ekle". Görüntüler incelendi; SES DİNLENEMEDİ (konuşma çevirici bu ortamda indirilemedi). 33062 ve 33064'te ekranda İngilizce altyazı var, okundu.
- 33057 AKINCI (52 dk): nokta ızgarası → GPS Visualizer → Kriging → Median Difference 7×7, 90 / 27 / 1000 tekrar → FreiChen → Lower Quartile 7×7, kendi renkleri, KMZ ile Google Earth. → "Akıncı zinciri" (3 tekrar), 3 Akıncı rengi, .clr açma, KMZ.
- 33059 FERGANİ: UTM ↔ WGS84. → koordinat kutusu UTM kabul eder, UTM sütunlu dosya haritaya konur. Krüger serisi, pyproj ile fark 0,06 mm.
- 33061 / 33062 MAGPRO 3D uydu: parsel, 25 m mikro odak, A–B kesit, hassasiyet, pin, WhatsApp raporu. → hepsi eklendi. ALINMAYAN: uydu fotoğrafından "oda, derinlik, giriş yönü". Videoda aynı yerde hassasiyet ve alan değişince oda sayısı, yeri ve giriş yönü (DOĞU → BATI) değişiyor.
- 33063 / 33064 MAGPRO bilgi kartı, hedef mantığı, tuzaklar, AI rapor. → Hedef kartı (manyetikte derinlik = yarı genişlik, Breiner: 1,3·x½ – 2·x½), otomatik tuzak denetimi. Gemini anahtarı konmadı.
- 33065 OSMANLI BAYKUŞU: DAT → Surfer → renk → Google Earth. → Zayıfı gizle kaydırıcısı, KMZ.
- 33060: elde tutulan "GOLD DETECTOR", ekranı termal kamera görüntüsüne benziyor. Programa yarar bir şey yok.
- SIRADAKİ İŞ YAPILDI: SGY / DZT / DT1 / RD3 hatları → derinlik dilimi → 74 + süzgeç (gpr_oku.js = gpr.html'deki okuyucunun kopyası; gpr.html'e dokunulmadı). saha.js bütün yeni hesaplar.
- Deneme: yapay 8 hat GPR (cisim x 1,75 y 2,20, 0,9 m) → 1,53 / 2,22, 0,8–1,1 m dilimi. Yapay manyetik (1,2 m) → 0,8–1,2 m. Telefon boyu 412 px, JS hata 0. GERÇEK çekimle ve gerçek uydu resmiyle HENÜZ DENENMEDİ. MAGPRO'nun derinliği x½ alır (küçük cisimde yarıya yakın az gösterir); rapora not eklendi, hesap değişmedi.
- Önceden kalan denetim hatası: gr4.html (80) ve tork_birlesik.html (13) DEG satırı eksik.

### s216 ek (17.12.2026 ~18:00)
- Kullanıcı: "almadım deme, hepsini al; bunların hepsi uydu programı". kesif.js + 🏛 3D keşif modu: MagPro'nun bilgi paneli, 6 süzgeç adı, hassasiyet, Z, hibrit, oda kutuları, giriş (izin en çok uzadığı yan), 3D'den nokta seçme, CSV, MAGPRO arşivine gönderme; Baykuş'un altılı sayfası ve izleği. Derinlik fotoğraftan UYDURULMAZ: GPS'li manyetik ölçüm açılınca aynı yerdeki odaya yazılır (LS olcH). Her oda 4–5 değişik ayar / ikinci fotoğrafla yeniden aranır, "x/5 yerinde" yazar.
- KANIT (33061 ve 33062, MagPro'nun kendi videoları): aynı yer, merkezler 4 m arayla. 39.318343, 27.565159 (14,4×18,1 m): "~3.0 m, giriş KUZEY", aynı ekranda A–B kesiti "~5.6 m". 39.318357, 27.565118 (25×25 m): "~1.6 m, giriş BATI".
- 🤖 AI yorumu: Gemini (gemini-flash-latest), anahtarı kullanıcı kendi girer, cihazda durur. Gerçek anahtarla DENENMEDİ.
- Yapay deneme: 4×4 m oda, kuzeyde giriş → bulundu, KUZEY, 4/4. Odasız 4 arazide yanlış oda yok. Gerçek uydu resminde denenmedi.
- 33060 cihazı "GOLD DETECTOR FM 3D": ekran termal kamera görüntüsü gibi; GOLD / TURQUOISE yalnız yazı. Kullanıcı "biz de yapabilir miyiz" dedi → ESP32 + MLX90640 termal kamera önerildi, parça listesi resmi verildi. Altın bulmaz; sığ duvar / boşluk için gün batımı sonrası.
- 18:02 sitede gerçek yerde denendi (38.849871, 66.583390, bilgisayar tarayıcısı): 3D keşif, A–B kesit, rakım, rapor, KMZ, 25 m odak çalıştı, JS hata 0. ODA-1 "4/5 sağlam" çıktı ama fotoğrafta evin / çatının olduğu yer: "sağlam" izin yerinde durduğunu söyler, yer altında oda olduğunu değil. 90 cm'deki kavanoz uyduda görünmedi (beklenen). Kalan: gerçek SGY, gerçek AI anahtarı, telefonda deneme.

## s218 (17.12.2026) — MAGPRO GİBİ 21: kuzey / güney
- Kullanıcı (23:08, ANALİZ ekran resmi): "çekimi alırken güney kuzeyi yok bunların". Sebep: ANALİZ haritası parmakla ~101° çevrilmişti, ▲K düğmesi küçük görünümde gizli; ayrıca yön seçilmezse çekim kendiliğinden 180° (güney) kaydediliyordu.
- magpro_uydu.js: yonler() = KUZEY/DOĞU/GÜNEY/BATI harita kenarında (H.ust, harita dönünce kayar); yonSor() = çekim başında pusula ile seçili yön 30°+ farklıysa ya da yön hiç seçilmediyse sorar; ANALİZ haritasında BAŞLA oku, altında yön düğmeleri (#anYon), yeni kayıtta kuzey yukarı açılır.
- magpro_gibi.js: yonTam, yerTarif ("başlangıç köşesinden 0,3 m güneye, 0,9 m batıya"), ısı haritası ve canlı ızgarada yön yazısı, raporda yürüyüş yönü; "Morfolojik Uzanım" artık gerçek yöne göre (önceden hep X = doğu-batı sayıyordu). Haritada "~0.0 m" yazılmaz.
- Deneme: 360 px telefon boyu, yapay sensör, JS hata 0; METAL-1 koordinatı kullanıcının ekranındakiyle aynı. Gerçek telefon pusulasıyla DENENMEDİ. Pusula manyetik kuzeyi verir.
- Yükleme artık doğrudan git ile denendi (add_repo push).

## s221 (18.12.2026) — ANALİZ STÜDYOSU+ 6: her dosyayı açar
- Kullanıcı (17:51, studyo ekran resmi): "har qanday faylni ochadigan qil — csv, txt, grd", sonra "SGY unutibman".
- studyo.html: tekDosya() içeriğe bakarak tanır: Surfer GRD (DSAA / DSBB / DSRB), ESRI ASC, CSV/TXT/DAT/XYZ (ayırıcı ve virgüllü ondalık kendiliğinden), x,y,z,değer → noktaHacim (gerçek 3B; %10'dan çok tekrarlanan tek değer = boş dolgu, atılır), x,y,değer → ızgara (düzensizse ters uzaklık), düz matris, profil, resim (parlaklık, ölçüm değil diye yazar). SGY uzantısız da tanınır (dosya boyu iz boyuna tam bölünürse). Şifreli (.elic / entropi > 7.8) ve ZIP/xlsx için açıklama. Dosya seçicide uzantı sınırı kaldırıldı.
- Proton .dat (X,Y,Z,Data, 16386 nokta, r=300 yarım küre, 8065 nokta -3867.954 dolgu) incelendi: ölçüm yalnız −X tarafında bir parçada; .elic dosyası şifreli (2848 bayt, 16'nın katı, entropi 7.93), açılamaz → Proton programından CSV/TXT dışa aktarılmalı.
- Deneme (Chrome, 412 px): 16 dosya türü (GR-4 CSV, XYZ, düzensiz ;-virgüllü, DSAA, DSBB, DSRB, ASC, matris, profil, Proton DAT/CSV, PNG, SGY, .dat adlı SGY, 2 hat SGY, .elic, zip) — JS hata 0.

## s222 (18.12.2026) — KÜRE+ 4.2 Proton .dat açar, TEPE GÖZ GİBİ silindi
- Kullanıcı (18:36, TEPE GÖZ GİBİ ekranı): "shuni ham proton fayllarini ochadigan qil"; sonra KÜRE+ ekran resmiyle "bu ekan, uni o'chir … umuman o'chirivor muhim bo'lmasa".
- tepegoz_birlesik.html: xyzMi() / xyzAc() — X Y Z Data (başlıklı/başlıksız, ; tab , boşluk, virgüllü ondalık) → VERI (her kanal = değer − ortanca, gürültü = MAD). Boş dolgu (tek değer >%10) atılır; dolgu tam bir yarım kürede ise o eksen dikey (kullanıcının .dat'ında Z, -3867.954 dolgu), yoksa proton_kure.dat gibi Y dikey. .elic → uyarı. Deneme: kullanıcının dat'ı 8321 ölçüm; yapay Y-dikey küre → hedef 40°/−15°'de bulundu; JS hata 0.
- tepegoz_gibi.html silindi; menü bağlantısı ve sw.js listesi kaldırıldı.

## s223 (18.12.2026) — KÜRE+ 4.3: ayarlar görüntüyü değiştirir
- Kullanıcı (20:09–20:10): İnterpolasyon Sıfırla ve Eşik/Güç değişince hiçbir şey değişmiyor; Gelişmiş Ayarlar da işe yaramıyor.
- Sebep: Tepegöz görünümü pvVeri() renkleri en büyük/en küçük değere göre kendisi ölçekliyordu, AY.guc / esik() / AY.yum / AY.renk / AY.orijinal hiç kullanılmıyordu (sadece eski kureResmi ve hedef listesi kullanıyordu). Ayrıca "Kaymayı düzelt" ve "Yöne bağımsız" açık kayıtta yeniden işlemiyordu (duz sadece açılışta kayma açıksa hesaplanıyordu).
- Düzeltme: pvVeri: Güç → renk aralığı × guc/12 (12 = eski otomatik görünüm); Eşik → gürültünün eşik katından küçük fark yumuşakça yeşil; Yumuşat → IDW/bulanıklık ölçeği; Renk ölçeği "gürültüye göre" → uç = Güç × gürültü; PV.dolu = doluMu() ("Sadece taranan" çalışır). kureResmi'de de Güç ve Eşik uygulanır. Sıfırla önbelleği (KR_ON) siler + uyarı gösterir. yenidenIsle(): Kayma / Yöne bağımsız değişince hücreler yeniden kurulur; duz her zaman hesaplanır. Canlı-taramaya özel ayarlara "canlı taramada çalışır" notu.
- Deneme (Chrome): Eşik 15/Güç 30, Eşik 2/Güç 4, Sıfırla ve Sadece taranan görüntüyü değiştirdi; JS hata 0. Gece / arka plan yalnız boş yer olan görünümde (Sadece taranan) görünür.

## s224 (19.12.2026) — ARAZİ TARAMA 20: bilgisayarda taramada 🧲 manyetik
- Kullanıcı (13:28, ekran resmi: Arazi çekimi → Bilgisayarda tara, Hepsi, 115×227.7 m): "arazi çekimde manyetik olarak da tarasın demiştim, taramıyor".
- Sebep: KAY'da (renk, tarih, bitki, dem, bosluk) manyetik yoktu; Hepsi manyetiği hiç çalıştırmıyordu.
- Yapıldı: KAY.mag "🧲 Manyetik (ölçülmüş)" listenin başında, Hepsi'de de. pcMag(): çizilen alanın her hücresi, o yeri kapsayan GERÇEK manyetik çekimlerden (magpro_arsiv, telefon / 📥 CSV ile açılan; en yenisi) çift doğrusal okunur, kayıt ortancası çıkarılır (µT). Kayıt g.mag = true → hedefler MAGPRO bulucusuyla, derinlikle yazılır (hedefYenile(true)). Ölçüm yoksa değer UYDURULMAZ: magYokAc() penceresi — sebep, WMM2025 ile o yerin alanı / eğimi / sapması, dipol yönü, 📱 telefonla ölç (QR) ve 📥 CSV aç.
- wmm.js (WMM2025, internetsiz): pygeomag ile karşılaştırıldı (38.85/66.58 ve −40/−120: F, I, D birebir).
- Deneme (Chrome 1600×900, ağ kapalı): veri yokken pencere doğru; yapay 21×21 dipol çekimiyle METAL-1 aynı yerde (0,3 m), derinlik yazıldı; JS hata 0. Gerçek telefon çekimiyle denenmedi.

## s225 (19.12.2026) — MAGPRO GİBİ 24: Proton Bluetooth ile bilgisayarda manyetik çekim
- Kullanıcı (13:45, "Bilgisayarda manyetik sensör yok" ekranı): "benimle dalga mı geçiyorsun"; 13:49: "Proton Bluetooth ile bağlanır bilgisayara"; 13:51: "o zaman sen manyetik çekim yapıp resmini at".
- proton_bag.js: Web Serial 115200 (Bluetooth SPP = COM portu), *start / *stop (KÜRE+ ile aynı). Satır 15 / 12 / 79+ sayı. Kaynak seçimi: manyetometre p[6..8] (proton_kal mag_ofset / mag_olcek, yoksa Alfa varsayılanı; ilk 40 örneğin ortancası WMM F'ye eşitlenerek µT'ye çevrilir) ya da tüpler S10·S13·S15 ortalaması (ham). ornekGeldi()'ye gider → MAGPRO'nun bütün çekim modları çalışır. 2,5 sn veri gelmezse S.var = false (0 kaydedilmez).
- sensorYok penceresinde ilk düğme "ᛒ PROTON'A BAĞLAN"; ARAZİ TARAMA iframe allow'a "serial" eklendi.
- Deneme: sahte Proton satırlarıyla 52.5 µT, pencere ve düğmeler, JS hata 0. Gerçek Proton ve Bluetooth ile DENENMEDİ; çekim için cihazla arazide yürümek gerekir.

## s230 (19.12.2026) — UZAKTAN İZ 5
- Kullanıcı: "devam et, tek tek incele, kusursuz; YouTube/Facebook/Instagram her yerden araştır, yarayanı ekle". Sonra video verdi: youtu.be/FC3h3rDk1Gg (ATILGAN TEKNOLOJİ, "Türk SAR teknolojisi" tanıtımı; video açılamadı, yalnız başlığı okundu).
- Araştırma: arkeolojide uydu RGB ile ekin / toprak izi (Lasaponara & Masini; Munigua RGB indeksleri VARI/GLI/ExG; GLI en iyi), NASA decorrelation stretch (DStretch), düz kenar / dik köşe / daire = insan yapısı (Hierapolis, kurgan tespiti).
- uzaktan_bul.js (yeni): lekeAra (eski lekeBul, 6 m kenar payı), kenar (~40 cm/px Sobel), cizgiBul (Hough, kenar yönüne göre ±6° oy; 5–70 m; aynı yönde ≤2,5 m iki kenar birleşir = kalınlık; 70 m+ alınmaz), köşe (75–105°, uçta ±2 m), halkaBul (13 yarıçap 1,5–13 m, 8 dilimde aynı yön, |z|≥5; çizgi üstündeki daire atılır), yaySil (dairenin kenarındaki kısa çizgiler silinir), gorunum (dstretch / gli / kab).
- uzaktan_iz.html: katman kutuları (ISI/İZ/TEK/LEKE/ÇİZGİ/KÖŞE/HALKA), leke sayısı ve ısı saydamlığı kaydırıcısı, görünüm + saydamlık, ⇔ perde (izler solda / 2. harita sağda; sürüklenebilir çizgi), 2. harita: Esri, Bing, Esri arşiv yılları, Sentinel-1 S1GBM VV/VH (s1map.eodc.eu, TMS). Popup: yakın resim (360 px), yol tarifi, Google Earth. Son tarama localStorage uzak_son (S, say base64). Temizle / Geri al. ✥ Alanı taşı düğmesi (taramadan sonra kapalı; önceden işarete dokununca çerçeve kayıyordu). Koordinat: DMS, !3d!4d, ?q=. HATA DÜZELTMELERİ: genişlik değişince yazılmış koordinat siliniyordu; durum yazısında okuma adı bir kaydırılmıştı (renk okunurken "Google fotoğrafı" yazıyordu); birlestir'deki kullanılmayan RENK leke kodu kaldırıldı.
- Deneme: node yapay resim (oda 4 duvar + 4 köşe, disk, höyük bulundu); Chrome yapay Google karolarıyla 1400×900 ve 412×860: tarama, popup, görünümler, perde, katman, CSV/KML/PNG, temizle/geri, yenile → JS hata 0.

## s231 (19.12.2026) — UZAKTAN İZ 6: SOLUK lekeler + leke türü
- Kullanıcı (15:54, ekran resmi, kırmızı daire çimenli tarla): "siyah lekeler kalıyor, programda görmüyor; bitki mi taş mı mineral mi ayırsın".
- uzaktan_bul.js: solukAra (0,4 / 0,8 / 1,5 m kutu yumuşatma − 6 m+ çevre; her 16 m karenin MAD'ına bölünmüş z; en büyük |z|; tohum 3,6 büyüme 2,2; ≥0,5 m², ≤12 m; LEKE kutuları dışı; en çok 200). sinifla: leke içi / 2,5 m halka renk farkı (GLI, parlaklık, doygunluk, kırmızılık, mavilik, doku) → bitki, gölge, toprak, yanık, koyu, beyaz, kırmızı, taş, kuru, açık. LEKE'ler de türlendi.
- Yapay çimen dokusunda çok zayıf (dokuyla aynı güçte) lekeler gürültüden tam ayrılmıyor; sıralamada üstte çıkıyor. Kullanıcının tarlasının koordinatı bilinmiyor.

## s232 (19.12.2026) — KAYA 3D 1 (RockWorks gibi)
- Kullanıcı RockWorks 17 kurulumunu (rockworks17_installation.exe, RockWare imzalı Inno Setup), Astra Image 3.0 Pro / MapViewer 8 / Global Mapper 23 kısayollarını ve PowerPulse.exe'yi gönderdi: "en önemlisi RockWorks; içindeki işimize yarayanları al, bizimki gibi yap".
- innoextract ile açıldı; Tables/Menus.txt (14 915 satır, ~600 modül: SOLID, GRIDDING inverse_method, SOLID_RESOLUTION 50/50, CAVE_SOLID negate+smooth, EZVOLUME, LITHOMOD volumetrics, TREND_RESIDUALS, MODEL_SLICE, STRAT_FENCE…). Yardım CHM'leri yalnız dönüştürücü ve GIS Link.
- kaya3d.html (yeni): veri (4 sütun XYZV, 3 sütun XYV + dilim derinliği, DSAA, ESRI ASC; derece → metre; %10'dan çok tekrar eden değer = boş dolgu atılır), katı model (IDW üs / en çok nokta / arama yarıçapı / düşey-yatay oranı, en yakın, 1. derece trend kalıntısı, 3×3×3 yumuşatma, boşluk doldurma), eşik (ortanca ± 3·MAD), hedef / boşluk gövdeleri (6-komşu, m³, ton, üst-alt derinlik, orta), surface nets izosurface (kırmızı / mavi), voksel, plan / D–B / K–G / A–B kesit + eşik konturu, çit diyagramı, kazı kaydı tablosu → katman modeli + tür hacimleri, CSV / GRD / KML / PNG / proje JSON. three.module.min.js, kendi döndürme.
- Deneme (Chrome 1400×900, 412×900): örnek veride kutu (gerçek orta 4, 5,25, 1,3 m) → 4,0, 5,3, 1,38 m; tünel (y 7,5, z 2,2) → 7,5, 2,23 m. JS hata 0. Gerçek Proton dosyasıyla denenmedi.
- PowerPulse.exe: .NET "Power Pulse Signal Analyzer V5.0", COM 9600, komutlar O/M/P/H/S/X/R/B/Z, çerçeve 250/251, dedektör + manyetometre modu, Google haritası işaretleri; yalnız o cihazla çalışır.

## s233 (19.12.2026) — KAYA 3D 2: her dosya + çok GPR hattı; UZAKTAN İZ 7: Astra Image görünümleri
- Kullanıcı (16:27, ekran resmi): KAYA 3D'ye GPR dosyası eklenemiyor (accept listesinde .sgy yoktu, okuyucu yoktu); "10 da 100 de dosya atsan incelesin"; 16:29 "sgy, txt, csv hepsini açsın".
- kaya3d.html: accept kaldırıldı, sürükle-bırak; gpr_oku.js (GPRD.segyOku / dtYorumla / mesafeYorumla / gprEkleriTopla) ile SGY, DZT, DT1+HD, RD3+RAD, SEG-2, SU. GPR VİZYON metin başlığındaki GPRV JSON'dan hat no, hb (hat aralığı), v okunur; yoksa addaki y1_/hat1. hatIsle: dewow (6 ns), sıfır zamanı (|ortalama iz| tepe, ilk ¼), arka plan (n/5 kayan ortalama iz), kazanç (1+t/10)^1,5, zarf, dz katmanı. Derinlik başına ortanca/MAD denkleştirme. Model IDW'siz doğrudan ızgara (5 cm × hb × dz), boşluklar hat boyunca ara değer, yumuşatma ±10 cm / ±dz. Eşik ortanca + 4·MAD.
- Kullanıcının 8 hatlı GPS'li çekimi (21.11.2026, y1–y8, 150 ns, hb 0,4, v 0,1, 3,9–5,9 m): Python ve KAYA 3D ikisinde de hat 4 (~3,6 m, 0,53–0,83 m) ve hat 5 (~4,3 m, 0,58–1,13 m) en güçlü yakın iki hedef → kavanoz + kola kutusu (90 cm çukur, ~40 cm ara) ile uyumlu; hat başlangıç yönü bilinmiyor, GPS ±14 m.
- Astra Image 3.0 Pro (C:\Program Files (x86), salt okunur erişim, AstraImage3.chm açıldı): Maksimum Entropi / Lucy-Richardson / Van Cittert ters evrişim (Gauss / Üstel / Cauchy / Moffat PSF), dalgacık keskinleştirme, FFT süzgeç, homomorfik, uyarlamalı DW-MTM, unsharp, hizala-yığ, yüzey grafiği. UZAKTAN İZ'e lr / dalga / homo görünümleri eklendi.
- Global Mapper 23 bu bilgisayarda (Alfa) kurulu değil: kısayol eski bilgisayardan; C:\Program Files'ta GlobalMapper klasörü yok.

## s234 (19.12.2026) — KAYA 3D 3: canlı ayar
- Kullanıcı (16:41, ekran resmi; 8 hattı zikzak, hücre 0,55, düşey/yatay 3,2, trend ile MODELİ KUR yapmış): "ayarı 5 mm değiştirince ekran hemen değişsin, kaydırıcı gibi".
- Her sayı kutusunun yanına kaydırıcı (KAYAR tablosu); GPR ayarları → 250 ms sonra Hatları 3D'ye çevir, model ayarları → 450 ms sonra MODELİ KUR (GPR modelinde Yumuşat → GPR yeniden), eşikler → anında hacim + kesit. ESELLE: elle değişen eşik yeni hesapta korunur, yeni veri / örnek gelince sıfırlanır. Deneme: hb 0,4→0,5 model yenilendi (17→19 hedef), eşik kaydırıcı 17→30, zikzak, örnekte üs 3; JS hata 0.

## s235 (19.12.2026) — HEPSİ BİR ARADA 1 (hepsi.html)
- Kullanıcı (16:49, menü ekran resmi): "KAYA 3D, GPR OTOMATİK, RADAR+, ANALİZ STÜDYOSU, TORK GİBİ, 4D PRO, PROTON, GPR GR-4 hepsini birleştirip ayrı bir program yap; bunlar da yerinde dursun".
- hepsi.html: 8 program aynı kökenli iframe'lerde (ilk açılışta yüklenir, sonra hiç taşınmaz → durum kaybolmaz; iframe DOM'da taşınınca baştan yükleniyordu, ilk denemede KAYA 3D yan panelde boş geldi, düzeltildi). Sekmeler, ▥ yan yana (dar ekranda üst-alt), son sekme localStorage hepsi_aktif / hepsi_yan. Dosya tepsisi: ekle / sürükle-bırak (perde iframe'lerin olaylarını kapatır), seçili dosyalar açık ya da yandaki programa: iframe içindeki input[type=file]'lar puanlanır (accept uzantı +5, accept yok / */* +2, multiple +1, image/* ya da .json'a başka dosya −6, accept tutmaz −3; puan <0 gönderilmez), DataTransfer + change olayı; multiple değilse yalnız ilk dosya.
- Deneme (Chrome 1400×900 ve 412×860): 8 SGY → KAYA 3D (8 hat, model), TORK GİBİ / RADAR+ (ilki), ANALİZ STÜDYOSU+, GPR OTOMATİK, 4D PRO (8), PROTON "açmıyor"; TORK + KAYA yan yana, KAYA'nın modeli kaybolmadı; JS hata 0.

## s236 (19.12.2026) — KAYA 3D 4: donma
- Kullanıcı (16:59, ekran resmi): HEPSİ BİR ARADA içinde KAYA 3D "Bu sayfa yanıt vermiyor" (8 hat, hat boyu 8,19 m). Sebep: GPR noktaları (~67 000) MODELİ KUR / canlı ayarda IDW'ye gidiyordu; kova = R, her voksel binlerce nokta → 15 sn+; aynı kökenli iframe'ler aynı iş parçacığında olduğundan bütün pencere donuyor.
- Düzeltme: modelKur noktaları önce model ızgarasına ortalar (BS/BC), IDW yalnız dolu hücrelerden, arama en çok ±4 hücre. GPR modelindeyken model kaydırıcıları gYap'i çağırır (hX = hat boyu adımı, hZ = derinlik adımı, HAT_HZ). Deneme: gYap 0,2 sn, IDW 0,85 sn, hX kaydırma 0,6–0,9 sn; örnek veride kutu 1,38 m, tünel 2,23 m (değişmedi); JS hata 0.

## s237 (19.12.2026) — AKINCI GİBİ 1 (akinci_gibi.html)
- Kullanıcı 7 Akıncı videosu verdi (33480–33487, 33485; ~2 sa): "sesi yazıya çevir, oku, aynısını yap". SES ÇEVRİLEMEDİ (konuşma modeli bu ortamda inmiyor); her videodan 12 kare + ekrandaki altyazı okundu.
- Akıncı'nın yolu: Auto Clicker ile Google Earth'te çizim → GPS Visualizer / Elevation Galileo (DEM yüksekliği) → Dosya Düzenleyici V4 (4 mod) → Otomatik Surfer PRO DUAL Format 1-2-3 → KMZ → Map Galileo katman paneli. Kullanıcıya söylendi: renkler ~30 m DEM yüksekliğidir, altın göstermez.
- akinci_gibi.html: 9 çizim deseni, Terrarium z15 yükseklik, TXT/CSV/DAT/XLS/KML; Dosya Editörü (KML, TCX, GPX, GPS Visualizer, CSV/TXT/DAT, başlıksız = X boylam Y enlem, konumsuz metre ızgarası); Kriging/IDW, trend çıkarma, F1/F2/F3, 7 renk + .clr, katman paneli, lekeler (m×m, CSV), işaretçi, proje JSON, PNG/GRD/KMZ.
- Deneme (Chrome 412 / 1400 px, sahte karolar): 9 desen, 3 format, lekeler, KMZ, 8 dosya türü; konumsuz ızgarada konan hedef L1 çıktı. JS hata 0.

## s238 (19.12.2026) — KÜRE+ 4.4: canlı kamera (AR) çekim
- Kullanıcı (22:24, video: kamera duvara tutulmuş): "Proton'u bağlayayım, çektiğim yer kamerada direkt görünsün, kamera kapanmasın, kırmızı leke orada görünsün (cismin adını söylemesin)".
- Kullanıcıya söylendi: kamera toprağın altını kendisi görmez; renkleri Proton ölçer, kamera ekran olur.
- tepegoz_birlesik.html 4.4: AR'da ▶ Taramayı Başlat (ana düğmeyle eş); çekim sürerken her 1° küre hücresi kamerada yerinde boyanır (yeşil taranan, kırmızı +, mavi −; renk eşiği Harita/3D ile aynı), Proton'un baktığı yer sarı nişan (güçlüyse kırmızı/mavi + ≈m), ekran dışındaysa ◀ PROTON ▶ / ▲ ▼; SON_AN çekimde her 1 sn yenilenir (halkalar canlı). Kamera: hep açık (AY.kameraHep, sekme değişince kapanmaz, ekran kapanıp açılınca yeniden açılır), Renk aç/kapa (AY.arCanli).
- Deneme (Chromium 860×412, sahte kamera, deneme modu): 225 hücre boyandı, 2 hedef canlı halka (205°/171° doğru tarafta), nişan + kenar oku, sekme değişince kamera açık kaldı; JS hata 0. Gerçek Proton + telefonla denenmedi.

## s239–s240 (19.12.2026) — KÜRE+ 4.5 / 4.6
- 4.5: AR'da Taramayı Başlat tutmazsa sebep kameranın ortasında kırmızı yazı (arUyar; uyar() AR'dayken oraya da yazar).
- Kullanıcı (22:46, ekran resmi: mutfakta iç mekân çekim, 14 mavi halka üst üste, blok kareler): "neyi çektiğini anlamıyorum, düzelt".
- 4.6: hücreler 1/4 boyda çizilip blur → yumuşak leke; zayıf (0,6·eşik altı) boyanmaz; ekranda yalnız en güçlü 3 halka (Halka: hepsi düğmesi), halka küçük, ≈m yalnız <15 m; bilgi şeridi altında tek satır renk açıklaması. Deneme Chromium 860×412, JS hata 0.

- s241: KÜRE+ 4.7 — Halka düğmesi: en güçlü 3 / hepsi / gizli. Kullanıcı (22:48, 4.4 ekranı) tarama bitince kalan halkaları sordu: halkalar çekimin sonucu; mutfakta (buzdolabı, ocak, demir) hepsi mavi çıkıyor.
- s242: KÜRE+ 4.8 — Kullanıcı (22:52): "Proton manyetik ölçüyor; lazer gibi tuttuğum yerde güçlü anomali varsa göstersin (ev, arazi fark etmez); yukarıdaki yazılar/uyarılar ekranı kapatmasın". AR sade açılır (AY.arSade=1, 👁 düğmesi): yalnız kamera + renk + en güçlü 3 halka + nişan; şerit/açıklama/ufuk/uzaklık/alt düğmeler gizli. Nişan veri geldikçe (son 3 sn) taramasız da görünür, yanında canlı güç çubuğu (orta çizgi = eşik), eşik üstü GÜÇLÜ + / GÜÇLÜ −.
- s243: KÜRE+ 4.9 — Kullanıcı (22:54): "cihaz neyi ölçüyorsa onu göstersin, hayali şey uydurmasın (metre, derinlik, uzaklık)". AR halkalarından ve nişandan ≈m kaldırıldı (yük/tan(eğim) hesabıydı); nişan altında ölçülen değer + yön/eğim.
- s244: KÜRE+ 4.10 — Kullanıcı (22:59, ekran videosu XRecorder_20261219_01): telefonu Proton’un üstüne koyup çekti; nişan ortada değil, “PROTON ▶” kenara kaçıyor (iki pusula farklı). 📌 Telefon cihazda (AY.arUstte=1): AR_KAY = Proton yön/eğim − telefon yön/eğim, ilk 30 karede hızlı sonra yavaş öğrenilir; Proton verisi dirP ile çizilir. Deneme: 40° sapma → AR_KAY.y −40, nişan ortada. Taramayı Başlat düğmesi okunur renk.
- s245: KÜRE+ 4.11 — Kullanıcı (23:03, video 33559, telefon Proton üstünde): "kaydırınca görünüyor, düz tutunca görünmüyor". Sebep: kaymaGuncelle — son 20 sn düz ve sabit değer TABAN olur (sıfır). Nişan artık o yönün (±1°) taranmış küre hücresine bakar; taranmış değer canlıdan büyükse onu gösterir “(taranmış)”. Pusula hizası 4.10’da kendiliğinden.
- s246: KÜRE+ 4.12 — Kullanıcı (23:05, video XRecorder_02, mutfak): metal yerde kırmızı yok, her yer mavi, ölçülen −10 000…−20 000. AR: hücre ortancası (arTaban) çıkarılıyor; nişan da. AR’da Sıfırla + Kaydet. Söylendi: telefonun mıknatısı (hoparlör) cihazın üstünde değeri kaydırır → Sıfırla telefon cihazdayken; demir +/− ikisini de verir, altın/bakır/alüminyum manyetik iz vermez; toprak manyetik alanı durdurmaz.
- s247: KÜRE+ 4.13 — Kullanıcı (23:09): "başlatsam da durdursam da aynı şeyi gösteriyor". AR: nişan yalnız tarama sürerken ya da hiç veri yokken; durunca sonuç donuk. Alt ortada rozet: TARAMA SÜRÜYOR / TARAMA DURDU (SONUÇ) / TARAMA YOK.
- s248: KÜRE+ 4.14 — Kullanıcı (23:19, video VID_20261219_231802): taramada Küre’de renk var, Durdur ve İşle sonrası hepsi yeşil; AR’da da bir şey yok; “başka şeyi bozma”. Deneme: 4.3 (3e93942) ile 4.13 aynı davranıyor — AR değişiklikleri bozmamış. Sebep: İşle’de yönBağımsız (AY.yb) cihazı çevirme etkisini çıkarıyor + eşik 7 (iç). cekimDurdur artık SON_AN hesaplar (AR halkaları hemen) ve sonucu yazar.
- s248 ek: AR’da ekran dışındaki halkaların kenar okları da düzeldi (Pp ekran dışı nokta döndürüyordu).
- s249: KÜRE+ 4.15 — Kullanıcı (23:23, 2 video: bilgisayarda orijinal Tepe Göz aynı odada: işlemden sonra bütün görüntü renkli, kırmızı/sarı/mavi leke). Değişiklik: AY.esikBoya=0 (eşik altı da boyanır, renk ölçüme göre gerilir; 4.3’teki yeşil bırakma Ayarlar’da “Yeşil bırak”), AY.yb=0 göç (orj414) — orijinal yön etkisini silmez. AR rengi de yumuşak eşik. Deneme: ikinci hedef artık görünüyor; JS hata 0.
- s250: KÜRE+ 4.16 — Kullanıcı (23:42): "bilgisayara bağlan, orijinal Tepe Göz ve Proton ELIC Küre'yi incele, bizimkine bakma". Eski PC (desktop-pt9uq38) salt okunur bağlandı: C:\Program Files\TepeGoz (PyInstaller, Python 3.14; PYZ çıkarıldı, .pyc marshal+dis ile OKUNDU, çalıştırılmadı), _internal\demo\demo (1..10).tpgz (üreticinin örnek çekimleri), kalibrasyonvid\proton_elic_tarama_YENI_tam.mp4, visualization\elic_coloring.pyd (Cython: yalnız açıklama yazıları), C:\ProgramData\Proton ELIC Küre\ColorMaps\Visulazer.xml.
  ÇIKANLAR: palet VisulationBenzeri 7 durak (0 mavi,0.1 mavi,0.25 camgöbeği,0.5 (0,0.5,0),0.75 sarı,0.9 kırmızı,1 kırmızı; 8-bit kesme). zemin = yazılmış hücrelerin ortalaması (medyan değil); bipolar lambda (zeminin üstü→max, altı→min; formülün tam hali derlenmiş, açıklamadan çıkarıldı); |v|<eşik→0.5; yazılmamış hücre RGB×0.4. Hücre yazımı: 0 atlanır, ilk yazım, tekrar (eski+yeni)/2; yalnız ufkun altı (z>=0 yazılmaz, gökyüzü boyama kapalıysa). İnterpolasyon varsayılan Eşik 0, Güç 3.0 (slider 30), Yumuşat 2.00 (200). IDW d=√(r²+yumuşat²), 1/d^güç. Eşik üst sınırı veriden (0.35 × max|v−ort|).
  YAPILAN: PV (Tepe Göz görünümü) ve kureResmi orijinal modda VB_LUT; taban = ortalama; esk yalnız AY.esikBoya=1 iken. Demo 1/5/8 açıldı: kırmızı-sarı/yeşil/mavi orijinal gibi. Termal JET kaldı.
  AÇIK: hücre değeri hd() (sağlam seçim) — orijinal (eski+yeni)/2; ufkun üstü de yazılıyor. Kullanıcı onaylarsa sıradaki iş.
- s251: KÜRE+ 4.17 — Kullanıcı (23:55): "termali de doğrulasaydın, hepsine bir bakışta bak". Orijinal thermal_view: THERMAL_PALETTE ((0,0,0,.55),(.12,0,.1,.95),(.27,0,.85,1),(.5,0,.45,0),(.73,1,1,0),(.88,1,.35,0),(1,1,0,0)); _bipolar: d=v−zemin, ≥0 → .5+.5d/dhi, <0 → .5+.5d/dlo; dhi/dlo ≥ THERMAL_MIN_DEV 3,0; |d|<THERMAL_NOISE_BAND_C 2,2 → .5; ANALOG bant 0,35, min dev 0,6; anomali ≥3,5 °C, ≥2 piksel; piksel taban EMA 0,02; kötü piksel 6 °C; RBF güç 2,5 yumuşat 1,1; sıcaklık = ham/10.
  Uygulandı: TH_LUT + terOrjOlcek/terOrjT → termalCiz, twKamCiz, PV termal küre (taban ortalama, up/dn ≥3, keskin bant). Manyetik: hucreDeger orijinal (eski+yeni)/2 (AY.hucreOrj), hucreEkle egim ≥ 0 atlanır (AY.gokYaz=0; GOK_ATLA sayaç), AR rozeti uyarır. Ayarlar: Ufkun üstü, Termal renk. Denemeler: AR, Küre, demo 1/5/8, sahte termal kare — JS hata 0.

## s252 (20.12.2026 00:15) — SURFER OTO 11: Surfer 2025–2026 yenilikleri
- Kullanıcı (00:06): "SURFER OTO'yu geliştir dedim, hâlâ Surfer'ın kendi sitesinden araştırmadın". Kaynak: Golden Software basın bültenleri 10.03.2026 (Automatic Surface Creation, DWG, kontur/sondaj lejantı, 3D video, 3D etiket, yol boyunca resim; Beta: Comments, lejant, 3D Grid Filters, 3D Slice kaydet, çoklu kesme düzlemi) ve 16.09.2026 (Home Ribbon, Comments, lejant, 3D Grid Filters, Slice kaydet, 4 kesme düzlemi, Viewshed + verici seç; Beta: 3D Kriging, Fence, 2D video, North Arrow). Son sürüm 31.4 / Beta 33.0.
- Eklenen (SY modülü, ana blok içinde, window.SY): kuzeyOku (cerceve, WMM sapma, LS kuzeyOk), suzDugme (her figürde: puruz, delik, anomali (G − r=min/12 kutu ortalama), gurultu (3×3 medyan) → boya+cerceve yeni figür), notlar (MD2 "not", LS notlar, liste, CSV/KML), görüş alanı (MD2 "gor", 81×81 DEM terrarium z15 rakim, çizgi-görüş, yeşil/kırmızı overlay), A–B kesit CSV, 2B video (MediaRecorder, figürler 2,5 sn, mp4/webm). boya c.G/c.a, cerceve o.G/K/pal/a/ad.
- Deneme (Chromium 420 px, ESKI_CEKIM_20CM.csv, Z=c): 5 resim, 16 süzgeç düğmesi, Anomaliyi vurgula yeni resim doğru, not kaydı, JS hata 0. Görüş alanı burada denenemedi (yükseklik karoları bu ortamdan inmiyor). Eklenmeyen: DWG, 3D kriging/fence, kesme düzlemleri (KAYA 3D'ye uygun, sonraki iş).
- s253: SURFER OTO 12 — Kullanıcı (00:21, Surfer süzgeçleri modunda ekran fotoğrafı): "nerede onlar". Süzgeç düğmeleri yalnız sonuç resimlerinin altındaydı (süzgeç modunda küçük resim ızgarası, düğme yok). Araç çubuğuna 🎛 Izgara süzgeci: simdi() katmanına SUZ → KATS yeni katman. Deneme: coğrafi CSV, katman 3→4.
- 21.12.2026: KAYA 3D'de kesitler kıpırdamıyor / neresi oynuyor belli değil → KAYA 3D Sürüm 5

## s256 (22.12.2026) — SURFER OTO 13: ⚡ AUTO TERRA (auto_terra.js) — siteye yüklendi 12:10
- Kullanıcı 33873 videosunu verdi (AKINCI AUTO TERRA, 60 sn): "aynısı gibi yap, Sürfer Oto programımıza ekle, filtreleri değiştirdiğinde nasıl değişiyor iyice bak". 12:05: "her iş tamamlandığında GitHub'a da ekle" (KALICI KURAL).
- Videodan okunan: DEEP SCAN (alan 3000 m², grid 0.5, WGS84, YÖNTEM 3, zoom 15, mod 1); SURFER PRO DUAL (F1 Nokta 64 Açı 90 Geçiş 12 Eşik 500 Stat 49; F2 Medyan 3 Üst Çeyrek 3 Stat 53; F3 Eşik 1000 Medyan 5 Üst Çeyrek 5 Stat 64; ikinci takım Stat 61, 64, sonuncusu ekranda kesik → 64), 3×4 sayfa, renk listesi, KMZ 1–12, JeoLidar perdesi.
- Stat = Surfer SrfFilter numarası: 49 NE Emboss, 53 Upper Quartile, 61 Prewitt Compass, 64 Robinson 5. Nokta 64 = Kriging komşu sayısı (yorum).
- Renkler videodan piksel piksel; AK-3 videoda açılmıyor, bizim rengimiz.
- Süzgeçlerin iç sırası videoda görünmüyor; bizimki: ham − 7×7 yumuşak ×Geçiş (Mod 2'de önce First Derivative) → Threshold Averaging / Median / Upper Quartile → Stat → |değer| → kapama 5×5. Yükseklikte 5 cm'den küçük fark renklenmez.
- Deneme: yapay arazide hendek ve tümsek yerinde, düz arazide 12/12 boş. CANLI SİTEDE gerçek veriyle (38.849894, 66.583368, Alfa yerleşik tarayıcı): YÖNTEM 1, 2, 3 → 12'şer resim, JS hata 0.
- Alfa site klasörü eskiydi (17.12), 10 dosya yenilendi, 8 yeni dosya eklendi; arşiv: ARSIV\GPR_ARSIV_256_SurferOto13.zip.

## s258 (22.12.2026) — SURFER OTO 14: 🗺 alan görünümü (alan_goz.js) — siteye yüklendi 12:27
- Kullanıcı (12:21, 3 ekran resmi, "Koordinattan" sonucu 60 m): resimleri çekim alanının üstüne getiremiyorum, altına düğme ekle; 4 süzgeç (Pürüzsüzleştir, Delikleri doldur, Anomaliyi vurgula, Gürültüyü sil) kaydırıcı olsun, alttan yukarı çekince gelsin; görüntü büyüsün; renkler de orada olsun.
- Yapılan: her sonuç resminin altında tek düğme → tam ekran harita + alttan çekilen panel (geniş ekranda sağda). 9 kaydırıcı, bütün renk skalaları şerit olarak, ters renk, çizgiler aç/kapa, PNG, KMZ, sıfırla. Süzgeç her seferinde ham ızgaradan hesaplanır; renk aralığı ham aralıkta sabit. #har DOM'da taşınıp geri konur; açıkken dokunmak yeri değiştirmez; geri tuşu kapatır. Kapanınca "🎛 … (ayarladığım)" katmanı haritada kalır. Araç çubuğundaki Izgara süzgeci düğmesi de bunu açar (AUTO TERRA dahil).
- Delikleri doldur: NaN doldurma + morfolojik kapama. Cihaz dosyasında Z sütunu hep aynıysa değişen sütun (c) seçilir.
- Deneme: Chromium 412 / 1366 px yapay fotoğraf; CANLI SİTEDE 38.849894, 66.583368, 60 m: 8 fotoğraf, 6 katman, JS hata 0. Arşiv: ARSIV\GPR_ARSIV_258_SurferOto14.zip.

## s260 + s261 (22.12.2026) — SURFER OTO 15 ve 16: AUTO TERRA küçük alan, haritada kaydırıcı süzgeç
- Kullanıcı (14:10, Alfa'da Edge, 3 fotoğraf): 38.809201, 66.561953, ALAN 100 m² (10×10 m), YÖNTEM 1, zoom 12 → 6 resim düz renk; "küçük alanı niye taramıyor, renkler niye böyle". (14:13): "çıkan resimleri haritada gösterdi, böyle filtreleri de ekle oraya".
- Neden (canlı sitede ölçüldü): z12 ve z15 yükseklikte 6/6 resim boş; yerel fark 5 cm eşiğinin altında, yükseklik verisinin gerçek noktası ~30 m. Aynı yer YÖNTEM 2 ile izli. Farklı düz renkler "12 renk" kutusu işaretli olduğu içindi.
- s260: kenar < 40 m ise kendiliğinden fotoğraf + grid min(seçilen, kenar/80), en az 0.12 m. Boş resimde "İz yok". Kutu adı "Her resim ayrı renk".
- s261: KMZ 1–12, haritadaki 🎛 Süzgeç ve 🎛 Haritada süz → alan_goz.js tam ekranı o resimle açar. Her katman kendi rengini (pal) taşır; JeoLidar katmanı duz:1.
- Canlı deneme (aynı nokta, 100 m², YÖNTEM 1): 12/12 resimde iz, JS hata 0. İzlerin çoğu sol kenarda, fotoğraftaki gölge / duvar dibi sınırında. Arşiv: ARSIV\GPR_ARSIV_261_SurferOto16.zip.

## s262 (22.12.2026) — SURFER OTO 17: AUTO TERRA alanı en × boy
- Kullanıcı (14:44): "alanı manuel olarak da gireceğim gibi yaz, 10 20, 20 30, 30'a 30 ya da kendim yazayım, enlem boylam". Fotoğrafında alan değişince eski boydaki resim haritada kalıyordu.
- EN (doğu-batı) ve BOY (kuzey-güney) metre kutuları, 6 hazır düğme (10×10, 10×20, 20×20, 20×30, 30×30, 50×50), ⇄ değiştir. Sınır 3–500 m. ALAN m² yazılırsa kare yapar. Ayarlar: A.en, A.boy (at_ayar).
- AT.olcu(en, boy, [enlem, boylam]) tek giriş; "Odak" 25×25, "iki köşe" aracı artık dikdörtgen. Ölçü değişince eski sonuç haritadan silinir.
- Küçük alan kuralı √(en×boy) < 40 m. Yerleşim (n × nh) ve fotoğraf kırpması dikdörtgen.
- Deneme: Chromium 412 / 1366 px yapay yer; canlı site 38.809201, 66.561953: 10×20 ve 20×30, 12/12 resimde iz, JS hata 0. Telefonda denenmedi. Arşiv: ARSIV\GPR_ARSIV_262_SurferOto17.zip.

## s264 (22.12.2026) — SURFER OTO 18: JEOLİDAR alanı elle ayarlanır
- Kullanıcı (15:09, 2 fotoğraf): "JEOLİDAR büyük alanı tarıyor, ben kendim ayarlasam olur mu". Alan 10×10 iken JeoLidar hep 223.6 m çiziyordu.
- ANA sekmesinde ⛰ JEOLİDAR ALANI: Otomatik (eskisi gibi en az 223.6 m), Alanla aynı, 50×50, 100×100, 200×200, 500×500, elle en × boy 5–5000 m. Ayar A.jo ("" | "alan" | [en, boy]).
- Ölçü değişince harita o an yeniden çizilir. Renk aralığı en az 0.5 m (düz yer abartılmasın); fark metre olarak yazılır.
- Yükseklik verisinin gerçek noktası ~30 m: 50 m altında resim yumuşak geçiştir, küçük ayrıntı çıkmaz.
- Deneme: Chromium 412 / 1366 px; canlı site 38.809225, 66.561952, 6 ölçü (10×10 fark 0.85 m, 100×100 fark 4.25 m), JS hata 0. Telefonda denenmedi. Arşiv: ARSIV\GPR_ARSIV_264_SurferOto18.zip.

## s265 (22.12.2026) — GPR OTOMATİK 80 + GPR VİZYON 3.49: 🟥 CANLI ALAN (canliAlanJs) — siteye yüklendi 15:20
- Kullanıcı (13:29) 3 video verdi: 33886 = Proceq GS8000 (Screening Eagle), asıl istediği: canlı çekerken anında renkli görüntü. 33888 = HaritaPro V27 (uydu yükseklik verisi → Surfer; GPR değil). 33889 = KS Analysis/StoneAge → Voxler 4 (GPR değil).
- Videodan alınan: Area Scan ekranı — üstten renkli plan çekim sürerken dolar, X+Y hatları numaralı, derinlik+kalınlık, nokta ve boru çizgisi. Zaten vardı: hat bitince 5D dilimler, AR, uydu haritasında GPS izi.
- Hesap: arka plan = hattın ortancası; renk = derinliğin ortancasına oran, ekrana göre esnetilmez (kırmızı ≥ 4×). Hatlar arası doğrusal, Y ve X varsa büyük olan. Hat boyunca giden boru yalnız çapraz hatlarla görünür. Odometre yok: kayıtta yer ~tahmin, DURDUR'da kesin.
- Telefon: h.yon / h.sira (x1…, y1…). 5D ve AR yalnız Y hatlarını alır. 5D, AR ve anomali GPS hızı G.hiz() oldu (önce 0,10 sabit).
- PC 3.49: aynı modül, window.ALAN_HOST ile CL ve S.lines'a bağlı. k.yon, CL.xhat, CL.hbY; clKart, X hattı varsa ızgara kartı verir. Eski canlı görünümler yalnız Y hatlarını çizer. Eskisi SURUMLER klasöründe.
- Gerçek 21.12 çekimleriyle (t1–t14, a1–a4) denendi. Bulunan hata: yüzeyde sinyal doyunca ortanca sıfıra düşüyor, "Hepsi" yanlış kırmızı oluyordu. Düzeltme: izlerin yarısından çoğunun doyduğu ilk bölge "Hepsi"ye girmez (t çekiminde 49 cm), ölçek ortalamayla alttan sınırlı, sığ dilimde uyarı.
- Yapay deneme: 60, 90, 140 cm hedefler 57, 87, 137 cm; hedefsiz zeminde en yüksek 1,1×. Tork bağlıyken DENENMEDİ.
- YAPILMADI: Proceq'in AR kazı çukuru içinde sarı boru görünümü; RADAR+'a taşıma. Arşiv: ARSIV\GPR_ARSIV_265_CanliAlan.zip.

## s266 (22.12.2026) — SURFER OTO 19: ayarlar JEOLİDAR'ı değiştirir, perde 12 resimde
- Kullanıcı (15:53, telefon): "JEOLİDAR'da filtreleri değiştiriyorum, hiçbir şey değişmiyor". Neden: Yöntem, Zoom, Mod, Grid yalnız İŞLE'de okunuyordu; JeoLidar hep z15 yükseklikti. (15:54): "JEOLİDAR'daki kaydırıcıyı bizimkine de ekle, yana kaydırınca ızgarayı ve resimleri kapatsın".
- jeoVeri(): Yöntem 1 Kriging, 2 uydu fotoğrafı parlaklık farkı, 3 yükseklik; Zoom 10–15; Grid hücre boyu. Mod 1 yükseklik, Mod 2 eğim (%), 1+2 kabartmalı yükseklik + ikinci katman eğim.
- ayarDeg(): ayar değişince açık olan (JeoLidar ya da 12 resim) kendiliğinden yenilenir. JeoLidar açıkken değiştiyse resimler SURFER PRO DUAL sekmesine geçince yeniden işlenir. Format yalnız koordinatın yazılışıdır (WGS84 / UTM).
- Perde: 12 resimde, tam ekranda (⇔ Perde düğmesi) ve ızgara + alan çerçevesinde ("izgara" bölmesi). SOTO.ic.perde(aç, yer, üst sınır), perdeDur().
- 🎛 Süzgeç JeoLidar açıkken onu açar. Telefonda harita ayarların üstünde sabit kalır.
- Deneme: Chromium 412 / 1366 px; canlı site 38.769013, 65.793905: 8 ayar değişikliği, 20×30 m 12/12 resimde iz, JS hata 0. Gerçek telefonda denenmedi. Arşiv: ARSIV\GPR_ARSIV_266_SurferOto19.zip.

## s267–s269 (22.12.2026) — SURFER OTO 20–22, UYDU TEK 1–3
- Kullanıcı (18:04, fotoğraf): "MOD 2 ve TEK SURFER hiçbir şeye yaramıyor, YÖNTEM 1 ile 3 aynı şeyi veriyor, kendin bilgisayara bağlanıp çalıştır". Ölçüldü (canlı): 40 m altı alanda YÖNTEM 1 ve 3 gizlice fotoğrafa geçiyordu, 12 resim %100 aynı; resim 3 = resim 6 (Stat 64 iki kere); MOD düğmesi yalnız aşağıya resim ekliyordu.
- YÖNTEM 1 = fotoğraf + Kriging (büyük iz), 2 = fotoğraf, 3 = 40 m altında renk farkı (2Y−K−M), üstünde yükseklik, 4 = Yıllar (yilAl: ayrı tarihli fotoğraflar oturtulur, ortalama × tutarlılık). F6 Stat 30 (Difference of Gaussian). MOD düğmesi 1 → 2 → 1+2; iki Surfer başlıklı kutularda; aynı veri yeniden inmez (hz önbelleği).
- s267'deki hata: Yıllar resmi (70 − to)/2 m kaymıştı; s268'de Z.N/2 merkezine alındı (uyum 0,75–0,87).
- Kullanıcı (18:05): "yenilikleri araştır, uyduyla yapılan programların hepsini tek programda birleştir" → uydu_tek.html: 8 program tek pencerede, yer ortak; ▶ HEPSİNİ TARA 6 yöntem (Surfer fotoğraf / yıllar / renk, Uzaktan İz, Arazi Tarama, Akıncı yükseklik) sırayla; yarıçap max(en, boy)/12 (1,2–8 m) içinde birleşenler; yöntem başına en güçlü 3–20 yer (rastgele çakışma olmasın). Yükseklik 1600 m² altında sayılmaz.
- Kullanıcı (18:26): "sadece kuzey güney, doğu batı çiziliyor, istediğim yeri elle çizsem" → alan_ciz.js: köşelere dokun, ✓ Bitti, köşeyi çek düzelt; maske yalnız içini işler (V.mask), renk sınırları da yalnız içten hesaplanır; ızgara en uzun kenara paralel. En çok 400 m.
- Deneme: Chromium 412 / 1366 px; canlı site 38.769013, 65.793905: dört yöntem farklı, UYDU TEK 20×30 m 63 sn, elle 112 m² alanda dışarıda renk 0, JS hata 0. Gerçek telefonda denenmedi. Arşiv: ARSIV\GPR_ARSIV_269_UyduTek3.zip.

## s270 (22.12.2026) — SURFER OTO 23: ayarlar haritanın altında
- Kullanıcı (19:02, laptop fotoğrafı): "aşağıda çok boş yer kalıyor, ayarları bunun altına taşısan; kaydırıp haritayı kaybetmekten iyi".
- 901 px ve üstünde JEOLİDAR ALANI + YÖNTEM AYARLARI (#atAlt) haritanın altında, sağda ANA / ARAÇLAR / KATMANLAR; 1366×650 pencerede hepsi tek ekrana sığıyor. Telefonda sıra aynı (harita yukarıda sabit). Yöntem kutusu tam satır. JEOLİDAR açıkken YÖNTEM 3 adı "Yükseklik".
- Arşiv: ARSIV\GPR_ARSIV_270_SurferOto23.zip.

- 23.12.2026 (s272): TOPRAK DİRENÇ 1.5.2 siteye kondu (toprak_direnc.html + TOPRAK_DIRENC.apk). 1.4.0 temel alındı; SİNYAL üretici/okuyucu, hedef derinlik, 8 frekans tarama, ANALİZ (çekim şekli, süzgeç, 3D/5D/7D), iletken uyarısı, 2 GEZEN KAZIK, yeni simge. Gerçek toprakta denenmedi. Ayrıntı: NOTLAR/OTURUM_NOTU_2026-12-23_TOPRAK_DIRENC_1.5.2.txt

- 23.12.2026 (s273): TOPRAK DİRENÇ 1.5.3 — ARTI (+) kazık düzeni (kare dizi, iki yön). Ayrıntı: NOTLAR/OTURUM_NOTU_2026-12-23_TOPRAK_DIRENC_1.5.3.txt

## s274 (23.12.2026) — SURFER OTO 24: ⛰ 3D arazi (uc_arazi.js)
- Kullanıcı (20:57, laptop fotoğrafı, 41.578352, 69.656736): "resim ikili gözüküyor, üçlü olarak tam üstüne yatır, kenarlarına kadar yükseklik alçaklık olsun, her şey tam üzerine otursun".
- Harita düğmesi "⛰ 3D arazi" (#at3b) ve tam ekran süzgeç panelinde aynı düğme. Üç katman: Terrarium yüksekliği (metre) + fotoğraf (önce Bing, renkler de ondan hesaplanıyor) + haritadaki sonuç resminin kendisi (sonuc bölmesindeki imageOverlay; 0,5 sn'de bir bakılır, değişince 3D de değişir).
- Yükseklik ×1–×10 (×1 gerçek; açılışta arazinin farkına göre seçilir, ekranda yazar), Renk, Perde; Üstten / Eğik / Yandan; Yalnız alan / Çevre ×2 / ×4; eş yükselti; dokununca yükseklik + koordinat; 📷 PNG.
- Deneme: YAPAY arazide (Chromium 1366 ve 412 px) tepe, renk ve fotoğraf işareti aynı yerde; dokunulan tepe 1244,6 m (beklenen 1244,6), koordinat farkı 1 m'den az; JS hata 0. Gerçek telefonda denenmedi. Yükseklik verisi ~30 m: küçük çukur / tümsek 3D'de kabarmaz.
- s275: SURFER OTO 25 — WebGL yoksa Türkçe uyarı. Canlı sitede (bulut tarayıcı) 41.578352, 69.656736, 500×500 Kriging JeoLidar çıktı; o tarayıcıda WebGL olmadığı için gerçek arazinin 3D görüntüsü GÖRÜLMEDİ, kullanıcının bilgisayarında bakılacak. Arşiv: GPR_ARSIV_275_SurferOto25.zip.

## s276 (23.12.2026) — 3D arazi bütün uydu programlarında
- Kullanıcı (21:07): "bunu bitirdikten sonra uydu ile ilgili hep programları aynısını yap".
- uc_arazi.js ortak parça oldu: UCA.kur({har, alan, foto, ad, cevre}) Leaflet haritası için; UCA.kur({uy: H}) ORBİTRA / UYDU ANALİZ (UY.Harita) için. SURFER OTO kendiliğinden bağlanır (haritanın içinde), öbürlerinde tam ekran açılır; geri tuşu / Esc / ✕ 2D kapatır.
- Haritadan okunan: görünen fotoğraf (eski yıl seçiliyse o), bütün renkli sonuç resimleri, çizgi / çerçeve / daire, numara ve kalıcı yazılar (dik durur). 0,5 sn'de bir bakılır, haritada değişen 3D'de de değişir.
- UYDU İZ, ARAZİ TARAMA, AKINCI kapalı blokta çalıştığı için bağlantı bilgisi window.U3O ile verilir.
- Deneme: YAPAY arazi ve yapay sonuç katmanı, Chromium 1366 ve 412 px, 8 programda renk / çizgi / numara tepenin üstünde, JS hata 0. Gerçek arazide 3D görüntü daha görülmedi (bulut tarayıcısında WebGL yok).
- Arşiv: GPR_ARSIV_276_Uydu3D.zip.
- Kullanıcı (21:23, laptop fotoğrafı: 3D gerçek arazide, 41.578, 69.656 civarı, Çevre ×4, yükseklik ×9,5): "gerçekten güzel olmuş, netleştirici bir şey de yapsaydın". → ✨ Netlik (yalnız fotoğrafın açıklık farkını güçlendirir, renk ya da iz eklemez, varsayılan %45) + bakış durunca o yerin z19'a kadar ince fotoğrafı iner.
- Kullanıcı (21:25): "ek filtreler: odaları ayrı, açılıp kapatılmış yerleri ayrı göstersin". → uc_suzgec.js: 🏠 oda (DIZ.cizgi kapalı şekil + kanıt: çizgi çevresinden kaç gri basamak ayrı, rastgele kaydırılmışa göre kaç kat; 6,5 kat altı "zayıf", kesik çizgi), 🧱 duvar (7,5 kat üstü, düz), ⛏ açılıp kapatılmış (ilk tarihte yok, arada açık toprak, sonra kapalı; en az 4 tarih), 🔶 sonradan değişmiş. Süzgeç açılınca öbür renk %12'ye iner, kapanınca döner. Tarama 60/100/200/400 m; büyük alanda ekranın ortası ya da dokunulan yer.
- Deneme (YAPAY, 8 tarih, 7 ayrı doku): konan oda, 2020 çukuru ve 2022 değişikliği 0,5 m içinde bulundu; boş arazide güçlü oda 0, kazı 0, değişim 0. Araba, gölge, sürülmüş tarla gerçek yerde karışabilir; gerçek yerde sınanmadı. Tarih = Esri arşivinin yayın tarihi.

## s277 (23.12.2026) — süzgeçler gerçek yerde (41.578352, 69.656736) kullanıcının Chrome'unda ayarlandı
- s276 orada 200 m'de 16 "açılıp kapatılmış", 11+18 oda verdi; tek tek bakıldı: HEPSİ SAHTE (kaya / ağaç kenarı, evin yer değiştiren gölgesi, 1–2 m kayık fotoğraf). Gerçek iki ev ise bulunmamıştı.
- Oda: dolu() dolu dikdörtgen (dört kenar ayrı ayrı sınanır) + çizgiyle çevrili şekil (köşelilik ≥ 0,85). Tarih farkı: her tarih öbürlerinin 2 m çevresindeki en açık değeriyle karşılaştırılır. Tarih şeridi: gözle karar için.
- s278: gerçek yerdeki 16 iz tarih şeridinden gözle okundu: 2017'de görünüp kaybolan iki açık renk iz (5×3, 4×3 m) anlamlı; "değişmiş"lerin çoğu büyümüş ağaç → 🌳 ayrı. Kazı izi gücü 1,8 altı "zayıf". Kazı olup olmadığı yerinde doğrulanmadı.

## s279 (23.12.2026) — 📏 metre, tam metre ızgara, "İz yok" düzeltmesi
- Kullanıcı (22:22): "aralık metrelerini, yükseklik, genişlik hepsini ölçecek bir çubuk koy". metre.js: ucu çekilen çubuk (boy, en, boy ↕, yükseklik farkı, eğim, rakım, kaç hat, alan), ölçek çubuğu; SURFER OTO + 5 Leaflet uydu programı. 3D'de 📏 Ölç (düz + yer üstünden). Izgara: eskiden 500 m'de 8,93 m gibi buçuklu aralık çıkıyordu; şimdi tam metre, "Hat arası" seçilir, kenarda metre yazar.
- Kullanıcı (22:23): 500×500'de YÖNTEM 1'de bütün resimler "İz yok". Ölçüldü (canlı): Kriging nokta arası b/24 = 20,8 m, yerel fark 1,4 basamak, sınır 6. Düzeltme: nokta arası en çok 6 m, sınır ortalamaya göre √(3/s) iner.

## s280 (23.12.2026) — ▦ metre metre tarama + altlık fotoğraf düzeltmesi
- Kullanıcı (22:28, video 34045): "renkler tam üstüne oturmuyor, eski bina izlerini ayırt etmiyor"; (22:29) "1 metre 1 metre ölçeyim, 'iz yok' demesin, değişiklikleri göstersin".
- Kayma sebebi: renkler Bing'den hesaplanıyordu, haritada Esri (z17) görünüyordu. Artık altlık = hesaplanan fotoğraf (📷 Bing / Esri düğmesi).
- metre_tara.js: 0,5 / 1 / 2 m kare; kalıcı iz, çizgi izi, değişim; kareye dokununca sayılar + tarih şeridi. 41.5786, 69.6573 civarındaki "eski bina" fotoğraflarda düz sıralı teras + ağaç dizisi + küçük yapı gibi görünüyor (yerinde doğrulanmadı).

## s281 (23.12.2026) — ızgara aralığı haritadan
- Kullanıcı (22:37): "ızgara arasını değiştireyim, 1 m, 0,5, 0,2; küçük yerleri GR-4 sensörü gibi küçük ızgarayla tarayayım". (Fotoğrafta hâlâ eski sürüm açıktı.) → haritada − ▦ + düğmesi, elle yazma, hat × nokta sayısı. Uydu fotoğrafının ayrıntısı ~0,45 m; daha küçük kare yeni bilgi vermez, program bunu yazar.

## s282 (24.12.2026) — bütün programların denetimi
- Kullanıcı (23:27): "hepsine gir, tek tek dene, kasması/hatası olanı düzelt". 27 sayfa + bilgisayardaki GPR VİZYON, telefon ve bilgisayar boyunda, düğmelere otomatik basılarak; gerçek t1–t8 SGY, GR-4 CSV, Proton .dat ile.
- gpr.html: FFT tablolu, iki iz tek FFT, Stolt spektrumu saklı; 8 hat 29,7 → ~12 sn, en uzun donma 9,4 → 1,4 sn; rapor metni eskiyle aynı (yalnız "filtre … ms" değişir).
- tork_birlesik: listede olmayan pencere → NaN → boş canlı ekran. uc_arazi.ortaN / metre.yukI null. akinci leke ağırlığı 0 → NaN. magpro PAL NaN. proton/tepegoz oynarken veri silinmesi. studyo özet satır kırma.
- Denenmedi: gerçek Bluetooth/USB cihaz bağlantısı.

## s283 (24.12.2026) — 3D arazi: düz yer düz, elle düzeltme
- Kullanıcı (00:52, 38.849055 66.584626): "her yer tepelik oldu, sadece bir tepe var, diğerleri düz". Sebep: düz yerde Yükseklik kendiliğinden ×5'e çıkıyordu (400 m'de 10,2 m fark). Artık hep ×1 açılır.
- "Manuel de yap" → ✋ Elle düzelt (uc_arazi.js): düzle / yükselt / alçalt / yalnız bu tepe kalsın / hepsini düzle / geri / sıfırla. localStorage u3_elle, koordinatlı; ham veri değişmez, altta "elle düzeltildi" yazar. Yalnız 3D görünümü etkiler.
- 3D'de ızgara en çok ~25 aralık çizilir (0,25 m seçilince sarı örtü oluyordu).

## s284 (24.12.2026) — 3D arazi otomatik (Google Earth gibi)
- Kullanıcı (01:33): "Google Earth'ün 3D'sini izle, otomatik yapsın, beni uğraştırma". 38.849055 66.584626 Google Earth web'de bakıldı: yer düz, ortada tek tepe.
- Terrarium (SRTM) orada tam metre basamaklı, ±3 m oynuyor; Copernicus GLO-30 tepeyi çevresinden ~5–6 m yüksek gösteriyor. uc_arazi.demParca artık önce Copernicus (planetarycomputer SAS + geotiff.js), 14 sn'de gelmezse eski kaynak. Hücre merkezi tam derece kesri (PixelIsPoint).
- Ortancadan 1 m'den az sapma silinir, 2,5 m'den çok olan aynen kalır. Yüzey modelidir: sık ağaç/bina da "yüksek" çıkar (yazıldı).

## s285 (24.12.2026) — TOPRAK DİRENÇ 1.5.4
- ELDE 2 ÇUBUK düzeni. Ayrıntı: NOTLAR/OTURUM_NOTU_2026-12-24_TOPRAK_DIRENC_1.5.4.txt


## 24.12.2026 21:15 — PI: kayıp kısım toplandı, tam arşiv 'pi-arsiv' dalında
- Kullanıcı 11–12 Aralık'ın 20 videosunu ve elindeki 7 zipi attı. PI zipleri 10.12 20:55'te bitiyor; 11–12.12 yazışması elde yok.
- Hepsi 'pi-arsiv' dalına dosya dosya kondu (main'e birleştirme). En son durum ve sıradaki adım: PI_DEDEKTOR/DURUM_24122026/00_PI_EN_SON_DURUM_OKU.txt
- Sıradaki tek adım: 7660 pin5 −5 V ölçümü (PI_eksi5V_olcum.png). Malzeme kullanıcıdan uzakta, müsait olunca ölçecek.
- Kod 2.0'da bulundu: sinyal ~2,4 sn sabit kalırsa kendini sıfırlayıp susuyor (testte kapağı sabit tutma).
- Yeni istek: gönderici ayrı / alıcı ayrı sistem (5x5 m halka + elde alıcı), her metale tepki.

## 24.12.2026 23:55 — PI kod 2.0.1: hızlı geçiş sesi
- Aktif buzzer yeni hedefte bazen sessiz yarıdan başlıyordu; hızlı geçen zayıf hedefler duyulmuyordu. Düzeltildi.
- Gerçek kodla bilgisayar denemesi: orta sinyal 2 m/s %50 -> %100. UNO için derlendi, cihazda henüz denenmedi.
- Eski 2.0: 3_KOD/ESKI_2_0. 2.1'de aynı hata duruyor (not düşüldü). 20 cm sorunu bundan ayrı, kartta.

## s286 (27.12.2026) — KÜRE+ 4.19: çapraz kerteriz, hedef öğren, 30 sn şerit, otomatik işaret
- Kullanıcı "Long Lzr Demo 2.0.0" (ASSUVA, com.assuva.longlazer.demo) APK'sını attı. Demo: Bluetooth izni yok, ASVLONGLZR adlı cihaz bekler; Proton'a bağlanmaz. Dart kodu açılmadı (araç izin vermedi). Dört özellik kendi kodumuzla yazıldı: kerteriz.js.
- 🚩 İşaretle: son 1 sn'nin ortalama yönü + GPS. 📐 Kesişim: en küçük kareler, en az 15° açı, önde kesişmeli; ± = 400 deneme (yön 5°, GPS hatası), %68. Yalnız hesapla denendi: hedef (20,30) m, 3 duruş → tam yerinde, ±4 m.
- 🎓 Hedef öğren: 2,5 sn boş + 2 sn metal, tüp farkı; oynarsa/doyarsa kabul etmez. Çubuk örnek sinyale göre %; metal cinsi demek değildir.
- ⏱ Otomatik: taramada eşiğin üstünde >1 sn; en güçlü an; kerterizde kullanılmaz (listeden açılır). Kayıt zip'inde isaretler_kerteriz.csv.
- GERÇEK PROTON İLE DENENMEDİ (benzetim verisiyle denendi).

## s287 (27.12.2026) — KÜRE+ 4.20: iki çekim karşılaştırma, oynama denetimi, açılışta kendiliğinden güncelleme
- cift.js. 🔁 İki kayıt (ya da ekrandaki + kayıt): aynı işaretli, en çok 6° uzak yerler "ikisinde de çıkan"; 10° içindeki aynı işaretli tepeler tek yer. Resimde renk = iki çekimin küçük olanı. "Rastgele tutma" = yerler rastgele kaydırılınca kaçı yine tutuyor.
- ✋ Kaydet açıkken cihaz 3°'den çok oynarsa uyarır (veri tarama durunca donar, bozulmaz). Bitirirken hızlı indirilirse (gyro > SALLANMA, eğim > 10°, en çok 3 sn) son parça hesaba katılmaz, 0_BILGI.txt'ye yazılır, ham veride durur.
- 🆕 KÜRE+ açılışın ilk 40 sn'sinde, boştaysa yeni sürümü kendiliğinden açar (iş varken yenilemez). Kullanıcı isteği 27.12.2026: "açtığımda yüklensin"; önemli güncellemeler sorulmadan yüklensin.
- Telefon ve bilgisayar aynı siteyi açar. Windows'taki ayrı programlara (PROTON BİRLEŞİK / PRO / Çekim) bu özellikler EKLENMEDİ (bilgisayar bağlı değildi).
- ASSUVA videosu (34385.mp4) yazıya döküldü: "VLF Sender" 2,4 GHz veriyor diyorlar; bilgisayar en az 1,5 m uzak, kaydederken cihaz oynatılmaz.
- Benzetim verisiyle denendi, GERÇEK PROTON İLE DENENMEDİ.

## s288 (27.12.2026) — 📍 Konumum bütün uydu haritalarında
- İstek: UZAKTAN İZ'de "nerede olduğumu bulacak" düğme yoktu; "hepsine ekle".
- konum.js: KONUM(har, {git, mesgul, dugme, oto}). Basınca GPS, mavi nokta + hata dairesi; alan ve harita oraya gider. İlk okuma kabaysa 25 sn içinde iyileşince alan bir daha taşınır; haritaya dokununca alan yerinde kalır. Tarama sürerken alan taşınmaz. İzin önceden varsa nokta kendiliğinden çıkar, alan oynamaz. Ekran kapanınca GPS durur.
- UZAKTAN İZ 16, AKINCI 1.16 (yeni) · UYDU TEK 12, UYDU İZ 2.11, ARAZİ TARAMA 29, SURFER OTO 35 (eski GPS düğmesi de aynı işi yapar) · ORBİTRA 20 (◎ → 📍). UYDU ANALİZ'de ve çekim programlarında konum zaten vardı.
- Benzetim GPS ile denendi (izin var / izin kapalı / kaba → ince), telefonda gerçek GPS ile DENENMEDİ.

## s289 (27.12.2026) — 📍 Konumum MAGPRO, ÇEKİM HARİTASI, TOPRAK DİRENÇ
- Kullanıcı: "neden buraya koymadın" (MAGPRO ÇEKİM haritası). "Hepsine ekle" = konumu olan ama DÜĞMESİ görünmeyen haritalar da.
- MAGPRO 26: küçük haritada sağ altta 📍 (📍 yalnız tam ekranda vardı). ÇEKİM: "Bana getir" ile aynı, çekim sürerken ızgara oynamaz. GPS geç gelirse gelince kendisi yapar. --ust: uygulama tam ekran kaplayınca başlık durum çubuğunun altında kalmaz.
- ÇEKİM HARİTASI 56: ◎ → 📍. TOPRAK DİRENÇ 1.5.5: haritada 📍 (yalnız site; TOPRAK_DIRENC.apk 1.5.4 kaldı, içi gömülü).
- Zaten düğmesi olanlar: PROTON, KÜRE+ (📍 Konumum), GR-4 / GPR / DEDEKTÖR (◎ Takip), UYDU ANALİZ, ORBİTRA. ORTAK HARİTA yalnız dosya noktası çizer, GPS yok.
- Benzetim GPS ile denendi, telefonda gerçek GPS ile DENENMEDİ.

## s290 (27.12.2026) — MAGPRO 27: konum düğmesi, kasma, yanlış ölçü yazısı
- Kullanıcı (tam ekran ÇEKİM resmi): "burada da konumu yok, hem de kasıyor".
- 📍 yalnız simgeydi → sağ altta yazılı "📍 Konumum"; basınca harita GPS'i izler ("İzliyor"), parmakla kaydırınca bırakır, ızgara oynamaz.
- Kasma: harita saniyede 4 kez boştan yeniden boyanıyordu → değişiklik yoksa yalnız üst katman (H.ustYenile); ızgara çizgileri tek yol, sık hücrede seyrek; parmak oynarken kaba, durunca net (H._hiz); tam ekranda alttaki sinyal grafiği çizilmez. Bilgisayar denemesi (işlemci 4 kat yavaş): kaydırma 31 → 60 kare/sn. TELEFONDA ÖLÇÜLMEDİ.
- HATA: üst yazı (alan, HAT x / n) çekimin ızgarasından değil ayar kutularından okunuyordu; resimde 74×27 hücre 60 cm (44,4×16,2 m) çizili iken "30.0 × 74.0 m, HAT 1/30" yazıyordu. Kutuların neden farklı olduğu bilinmiyor (çekim başladıktan sonra değişmiş). Artık çekimden okunur, çekim sürerken kutular kilitli; Alan çiz / Kaydır açık kaldıysa çekim başlarken kapanır. Hücre kaydı ve konumu etkilenmiyordu (Izgara modu).

## s291 (27.12.2026) — MAGPRO 28 + MAGPRO 7 uygulaması: orijinalin 4 videosundaki her şey
- Kullanıcı 4 MagPro videosu attı (34402 AI asistan + yeni ekranlar, 34403 DEM mikro odak, 34404 AR, 34405 arazi / PC canlı): "hepsini yap, tam aynısı olsun".
- magpro_ek.js: 🏠 MENÜ (kartlar, hızlı ayar), CANLI ŞELALE (eşik, oto sıfır 1–3, tare, 30 m kayıt; metre = sabit hız ya da adım, kayıt sonunda gerçek uzunlukla ölçeklenir), KAYIT OKUYUCU (hatları birleştir → ızgara), ibre + yürüyüş çizimi, Z-FIX (AN.zig), 3D yan yüzler / DEĞERLER / DERİNLİK / TOP, 4D KESİT, ? asistan (telefonda, kural tabanlı; yapay zekâ servisi YOK), arşiv yedeği (JSON).
- 4D hacim uydurma değil: her derinlikteki nokta kaynağın yüzey örneğiyle ilinti (Patella olasılık tomografisi), "uyum %". Yapay kaynak: 0,6→0,78 · 1,0→1,00 · 1,5→1,67 · 2,2→2,33 m.
- Şelale gerçek µT'dir; radar kesiti gibi çizilmez (kullanıcıya söylendi, kabul etti).
- AR: MAGPRO 7 telefonda http://localhost:8770 açar (güvenli bağlam → WebXR), Chrome'da magpro_ar.html; ölçüm SSE /akis, kayıt POST /kayit → uygulamaya dönünce MAGPRO_DON arşive alır. WebView'de WebXR yok, o yüzden Chrome. Yön = AR'da ölçülen manyetik yatay bileşen + WMM sapması. Şeritten çıkınca / takip kaybolunca yazılmaz.
- PC YAYIN: 0.0.0.0:8771, 6 haneli kod, 20 yanlışta kapanır, yalnız izletir. magpro_pc.html.
- APK kaynağı android/magpro (derle.sh; Ubuntu paketleriyle, Gradle yok, targetSdk 33). Paket uz.xoliyor.magpro2: eski uygulamanın (uz.xoliyor.magpro) hata ayıklama anahtarı eski PC'de, üzerine kurulamadı → YANINA kurulur; arşiv 💾 YEDEKLE / 📥 YEDEKTEN AL ile taşınır. İmza anahtarı depoda YOK, kullanıcıya arşiv zip'inde verildi (ANAHTAR_GIZLI); yeni sürümde aynı anahtar şart.
- AR / yayın sayfaları siteden kendiliğinden yenilenir (Android.dosyaKoy).
- Deneme: Chromium'da sahte WebXR ve bilgisayarda çalışan gerçek Sunucu.java ile. GERÇEK TELEFONDA DENENMEDİ (APK açılışı, kamera, Wi-Fi yayını).

## s292 (28.12.2026) — MAGPRO 7 gerçek telefonda; MAGPRO 29
- S25 Ultra'ya kuruldu, açıldı; eski uygulamadan yedekle 10 çekim alındı. CANLI ŞELALE gerçek sensörle denendi (video 34440, pembe dambıl): dambıl yakınken −3,7…−5,3 µT, uzakta −1,4 µT, renk mavi/yeşil akıyor, hat kaydı bitiş penceresi açılıyor. AR ve PC YAYIN telefonda daha DENENMEDİ.
- HATA: çok yakın kaynakta "DERİNLİK: ~0.0–0.0 m" yazıyordu → "yüzeye yakın" (öbür ekranlarda zaten öyleydi); 3D etiketinde "yüzeyde".
- Şelalede metre = sabit hız varsayımı: oturarak denemede de metre akar, derinlik ancak yürüyerek çekilince anlamlıdır.

## s293 (28.12.2026) — yenilik araştırması: radar uydusu, mevsim ayrımı, hiperbolden çap
- İstek: "GPR, Proton, uydu taramasında ne yenilik varsa araştır, bul, ekle." Bilgisayar bağlı değildi; yalnız site güncellendi. PC'deki site klasörü ve GPR VİZYON'a EKLENMEDİ (bağlanınca yapılacak).
- uydu_spektral.js (ORBİTRA 21, UYDU ANALİZ 22): KAYNAK.s1 = Sentinel-1 RTC (Planetary Computer STAC + titiler, üyeliksiz). Yalnız EN ÇOK sahnesi olan tek yörünge kullanılır (bakış açısı karışmasın); 12 tarih doğrusal güçte ortalanır, sonra dB. Kalıcı iz radarda 12 tarih. Fark / 3D / Surfer işlemleri aynen çalışır.
- 🧭 Mevsim ayrımı: Heritage 2026, 9, 493 yöntemi (SR + NDMI, mevsim ortalaması + oynaması, Z-skor, K-means k=2/3, silüet). Makalede hangi grubun arkeolojik olduğu yer verisiyle seçildi; bizde grup no yalnız SEYREKLİK sırasıdır.
- RADAR+ 16 (tork_birlesik.html): kolIzle / silindirUydur / hiperbolCoz. Hız ve yarıçap aynı eğriden ayrılamaz → çap yalnız seçili zemin hızına göre, zemin hızı ±%5 aralığıyla yazılır; alt sınır < 2 cm ise "çap kesin değil".
  Yapay deneme (300 MHz, gürültülü): 1 m'de Ø30 → 29 cm (5–55); 0,8 m'de Ø50 → 49 cm (28–70); 3,5 m'de Ø60 → "kesin değil"; hız hatası noktada %0,2. GERÇEK TORK DOSYASIYLA DENENMEDİ.
- Eklenmeyenler: NISAR L bandı (ham veri NASA hesabı ister), AlphaEarth (Earth Engine hesabı), Proton Elic M5 / M6 yenilikleri (yeni sensör donanımı; bizim BRN-I KOP-4S'e yazılımla gelmez).
- Satıcı sayfalarına göre Tork GPR Pro'da "TORK PRO X" + "GROUND X 3D" yeni yazılımları var, güncelleme isteyene ücretsiz deniyor → kullanıcı satıcısından istesin.

## s294 (28.12.2026) — canlı deneme + küçük düzeltme
- Canlı sitede gerçek sunucularla denendi (Şahrisabz, 1667 × 1462 m): Radar VV 84 tarih, 12 tarih ortalaması indi; yollar koyu, binalar parlak, fotoğrafla çakışıyor. Mevsim ayrımı 24 görüntü indirdi.
- Panel kapalıyken Mevsim ayrımı bitince haber; sekme başlığındaki eski numara düzeldi (ORBİTRA 22, UYDU ANALİZ 23).

## s295 (28.12.2026) — NASA NISAR eklendi (ORBİTRA 23, UYDU ANALİZ 24)
- s293 notundaki "NISAR hesap ister" yalnız ham .h5 için doğru. GIBS katmanı NISAR_L2_Geocoded_Polarimetric_Covariance hesapsız ve günlük: R/B = eş kutup (HH/VV), G = çapraz (HV/VH), 0–255 görüntü parlaklığı (dB değil).
- Tarihler CMR granules.csv'den; liste ekim sonunda bitiyor ama GIBS'te aralık var → 12 günlük geçişle ileri tarihler denenir, boş olan atlanır.

## s296 (28.12.2026) — ana sayfa "Ne yapacaksın?", RADAR+ 17, GPR VİZYON 3.53
- Kullanıcı: "çok program olduğu için kafam karıştı". index.html üstünde 8 iş kartı (GPR çek, dosya analiz, uydu, Proton, GR-4, telefon manyetik, kazık, harita); eski liste aynen "Bütün programlar" içinde. YENİ PROGRAM EKLEMEK YERİNE var olanın içine ekle.
- GPR VİZYON'un iki kolu vardı: eski HP 3.50–3.52 (canlı akış düzeltmesi), Alfa 3.49 (Canlı alan). İkisi 3.53'te birleşti. KAYNAK ARTIK DEPODA: PC_PROGRAMLAR/GPR_VIZYON. Yeni sürüm hep oradan ilerlesin; Alfa: OneDrive\Desktop\GPR CLAUDE YANGI INTERNETSIZ SIMGE + Documents\GPR OTOMATIK\GPR_VIZYON. Eski HP'de hâlâ 3.52.
- 3.53: HB (kol izleme + silindir uydurma) Canlı çekim > Hiperbol ve Radargram > Hiperbol ölç'te. Canlıda 3.52'nin sabit ölçeği (olc / pwD).
- Gerçek 21.12 çekimi a1–a4 ile: eski kapı (hata 0,8 ns) gürültüye hiperbol uyduruyordu. Yeni kapı (≤ 0,35 ns, kolun %12'si, iki kol dengeli ve %70 dolu): rastgele 400 noktada 1 yanlış. Aynısı RADAR+ 17'de.

## s297 (28.12.2026) — KÜRE+ 4.21: orijinal 3D Harita, İnterpolasyon, orijinal kayıt açma (kure3d.js)
- Kullanıcı: "orijinal Proton küre çekimini açamıyor"; İnterpolasyon "hiçbir şey değişmiyor, ekranı kapatıyor, çok kasıyor"; 3D Harita orijinaldeki gibi değil. Videolar: 34450 (Tepe Göz Android eğitimi, 49 dk), 34385 (arazi testi, 31 dk), 34455 (Proton ELIC Küre canlı yayın, 68 dk).
- AÇMA: .elic seçilince uyarı alt satırda bir anda siliniyordu → açık pencere (orijinalde Aç → Kaydet → Voxler Grid .dat). .dat dosyası UTF-16 / başlıksız / virgüllü de açılır; adı .dat olan şifreli dosya tanınır; fareyle bırakma; 📁 klasör izleme (Chrome / Edge). .elic ŞİFRESİ KIRILMAZ.
- .dat EKSEN: dolgu değeri varsa ya da 16386 nokta ise dikey eksen Z (önceden yarım küre tam denk gelmezse Y sanılıyordu). Açılan kayıtta ufkun üstündeki ölçüm atılmaz (s.xyz). KULLANICININ GERÇEK .dat DOSYASIYLA DENENMEDİ (depoda yok), yapay dosyayla denendi.
- İNTERPOLASYON: Eşik esikBoya=0 yüzünden hiç uygulanmıyordu; Güç renk sınırını büyütüp renkleri solduruyordu. Artık orijinal: Eşik = cihaz değeri (|değer − zemin| < eşik → yeşil), Güç = IDW üssü (3.0), Yumuşat = IDW yumuşatma (2.00). AY.intEsik / idwGuc / idwYum. İnce dolgu Worker'da, önce kaba görüntü. Yeni taramada ve kayıt açınca sıfırlanır (videoda eğitmen de istiyor, 16:08). Eski AY.guc / AY.esik değerleri bir kez sıfırlandı (int421).
- Boşta (cihaz bağlı değil) ekran 0,7 sn'de bir çizilir; dokununca hemen.
- 3D HARİTA: hücre yeri = yön, IMU/Gyro uzaklığı, orijinal derinlik formülü; |n| ≥ 0,6 dolu kütle, "Veriyi İncele" açıkken 0,12–0,6 saydam. Uzaklığı 60 m'den çok olan (ufka yakın) hücreler çizilmez. Sığ hedefte derinlik ekseni büyütülür, cetvel gerçek değeri yazar. Hedef adı "Yüksek / Düşük Sinyal" kaldı ("Metal" denmez).
- Bilgisayar bağlı değildi: PC'deki PROTON BİRLEŞİK'e eklenmedi.

## s298 (28.12.2026) — KÜRE+ 4.22: gerçek orijinal .dat ile deneme
- Kullanıcının dosyası "1 (2).dat" (Küre'den Voxler Grid): 16386 nokta, 8065 dolgu (-3867.954, Z > 0), 8321 ölçüm Z ≤ 0 → dikey eksen Z DOĞRULANDI. Yön = atan2(Y, −X). En yüksek 357° / −6° (+6350), en düşük 31° / −15° (−5928).
- Aynı çekimin .elic'i (2848 bayt, 16'nın katı, entropi 7,93) şifreli; kırılmaz, "ne yapılır" penceresi çıkar.
- 3D dolu kütle sınırı |n| ≥ 0,72 (0,6 geniş alanı tek parça yapıyordu), ağ seyrek.

## s299 (28.12.2026) — KÜRE+ 4.23: orijinal Küre renk şeritleri
- Kullanıcı: "videodaki renk değişikliklerine bak". Video 34455, 17:08–18:50: eğitmen Renk Ayarları'ndan 5 şerit deniyor (varsayılan mavi-yeşil-kırmızı, gökkuşağı, çizgili, çok renkli, mavi-yeşil). Çok renkli şerit video karesinden ölçüldü. İnterpolasyon penceresinin üstünde; AY.palet; Küre ve Sonar'da geçerli, termalde değil, ölçüm değişmez.
- Video 34450 (Tepe Göz eğitimi) konuşmasından: eğitmen "Metal / Negatif" yerine "Yüksek / Düşük Sinyal" yazılmasını istiyor ("her yüksek sinyal metal değildir", 34:30); interpolasyon yeni taramada sıfırlansın (16:08, 39:23); bağlantı kesilene kadar cihaz oynatılmamalı (20:18, 22:51); yazılım kalibrasyonunda en az 750 örnek (11:50); sırt kuzeye, 1,5 m yükseklik, en yakın 5 m.

## s300 (28.12.2026) — KÜRE+ 4.24: renk / İnterpolasyon DÜZ KÜRE'de de
- Kullanıcı (HP, Düz Küre açık): "renkleri değiştirince hiçbir şey değişmiyor". HATA BENDE: 4.23 yalnız yuvarlak Küre'de denenmişti; düz görünüm kureResmi() içinde VB_LUT ile kendi boyuyordu. Artık kureResmi sonucu pvVeri dolgusu + seçili paletle boyanır (Düz Küre, 3D Küre, kayıt PNG, AR). DERS: her görünüm değişikliğini HEM yuvarlak HEM Düz Küre'de dene.

## s301 (28.12.2026) — KÜRE+ 4.25: .dat orijinalle birebir, yön düzeltmesi, göstergeler bakışa göre
- Kullanıcı iki bilgisayarı yan yana koydu + 34456 videosu: "onunki gibi olmuyor", "imleci oynattığımda soldaki rakamlar değişmeli", "üstteki Kuzeybatı da değişmiyor".
- HATA 1: .dat zaten Küre'nin IDW sonucu (16386 köşe, ~1,4°); biz ikinci kez IDW yapıp bulandırıyorduk. Artık köşe değeri olduğu gibi (koseDolgu, 0,5° doku, Worker). Zemin = dosyanın boş değeri (-3867.954), renk sınırı dosyanın gerçek en büyük / en küçüğü.
- HATA 2 (ÖNEMLİ): .dat yönü 180° tersti. Videoda aynı noktalar: sarı nokta orijinal pusulada 52 (S→E) = 128°, bizde 308°; 16 → 164°, bizde ~345°. Düzeltme: yon = atan2(Y, −X) + 180, yani −X = GÜNEY. s222'den (18.12.2026) beri KÜRE+ ile açılan .dat yönleri ve 23.12 "Tura aka arık" .dat analizinin yönleri (atan2(Y,−X)) 180° TERS okunmalı.
- Doğrulama: aynı noktada Hesaplanan Uzaklık orijinal 4 m 83 cm = bizde 4 m 83 cm.
- Göstergeler: canlı veri yoksa pusula, KAYIT RAPORU (yön, mesafe), SİNYAL çubuğu, Düz Küre cetveli + nişan bilgisi bakılan yöne göre.
- DERS: orijinalle aynı dosyayı YAN YANA koymadan "tamam" deme.

## s302 (29.12.2026) — KÜRE+ 4.26: orijinal ekranlarla tek tek karşılaştırma
- Kullanıcı: "video atıyorum, sen sonradan bakıyorsun, tembellik yapıyorsun". Video 34450'nin bütün ekranları bizimkilerle yan yana kondu.
- Eklendi: Sonar'da noktaya dokun → sarı uzaklık + Derinlik / IMU-Gyro / Sinyal kartı, ‹ › 15° çevirme, "60° tarama" yazısı, büyük yay; ±Maks o yöne döner. Toprak Ayarları resimli (dokular kendi çizimimiz), İnterpolasyon penceresinde ve Kaydet'ten sonra. Yön Kalibrasyonu X/Y/Z ±45° (AY.yonEk; acilar() sonucuna eklenir, yalnız canlı veride) — GERÇEK PROTON İLE DENENMEDİ. Eski 4 yönlü ayar içinde duruyor.
- HATA düzeltildi: üstteki Değer Tablosu düğmesi satırları doldurmadan boş açıyordu.
- Fark olarak KALDI: orijinalde KAYIT RAPORU kaydın doğru çekilip çekilmediğini yazar (5 m, sırt kuzeyde, pozisyon); bizde kayıt açıkken bakılan yön ve mesafe yazar (kullanıcı isteği).

## 29.12.2026 — PROTON BİRLEŞİK B2.7 (bilgisayar programı): KÜRE+ 4.26 içine kondu
- Kaynak artık depoda: PC_PROGRAMLAR/PROTON_BIRLESIK. Alfa'da C:\Users\torkp\Documents\PROTON BIRLESIK; eski sürüm orada SURUMLER\B2.6.3.
- Soldaki "KÜRE+ aç": yerel /kure/ sayfası + kopru_pc.js (programın COM bağlantısını kullanır, kayıtları PROTON_CEKIMLER'e yazar, Aç'ta bilgisayardaki çekimleri listeler). İnternet varsa KURE_PLUS klasörünü siteden kendisi yeniler (yeni sürüm sonraki açılışta).
- voxlerYukle düzeltildi: orijinal Küre .dat'ında dikey eksen Z, +180°, dolgu değeri atılır; dosya KÜRE+'da da açılır.
- Deneme: yalnız --sim ve gerçek .dat ile. GERÇEK PROTON İLE DENENMEDİ. HP (DESKTOP-PT9UQ38) henüz güncellenmedi. Siteden kendini yenileme sandbox'ta internet kapalı olduğu için denenemedi.

## s303 (29.12.2026) — GPR OTOMATİK 83, GPR VİZYON 3.54, PROTON TELEFON 3.6, KÜRE+ 4.27, PROTON BİRLEŞİK B2.8
- KALICI KURAL (kullanıcı, BÜTÜN programlar için: GPR, Proton, GR-4, uydu): "hayal şeysi vermesin, gerçek çekimde ne aldıysa onu göstersin, varsa var yoksa yok". Programlara yapay / örnek veri üreten düğme KONMAZ.
- Video 34458 = Proceq GS8000, Avenches Roma amfitiyatrosu (Free Path, RTK GPS). Alınan: ölçüm dilimi uydu fotoğrafının üstünde (canliAlanJs içinde cizU). Yer: 🎯 iki dokunma ya da telefon GPS + yön (±m yazar). Yer bilinmiyorsa çizilmez. Ölçek gerçek metre, köşeden çekiştirme yok. Serbest yürüyüş RTK ister, YAPILMADI.
- ▤ Yalnız ölçülen (varsayılan açık): her hattın iki yanında 20 cm (anten 40 cm); arası boş kalır.
- Sonuç yazısı: kırmızı eşiği + çekimin kendi oynaklığı (ortanca + 7 × sakin taraf sapması, en az 1,6×), en az iki komşu hat.
- HATA düzeltildi: işaretler dosya adına bağlıydı (y1…y7 her yerde aynı) → parmak izi (gpIz_, gpAlanIz_). Eski işaretler (gpAlanIs_) yeni sürümde görünmez.
- KALDIRILDI: proton.html + KÜRE+ Deneme Modu, GPR VİZYON Demo (sayfa + gpr_canli.py), PROTON BİRLEŞİK DEMO / --sim. Deneme gerekirse git geçmişindeki B2.7'den bakılır.
- Deneme: yapay GPR (yalnız sınama betiğinde): 20 boş alan × 6 derinlik = 120 / 120 YOK; hedef 1,40 / 3,00 m yerinde. GERÇEK TORK, GERÇEK UYDU KAROSU VE GERÇEK PROTON İLE DENENMEDİ. PC'lere konmadı (bilgisayar bağlı değildi).

## s304 (29.12.2026) — GPR OTOMATİK 84, GPR VİZYON 3.55: canlı alan GERÇEK çekimle sınandı
- Veri: Alfa ARSIV\2026-12-21 Tura aka (t1–t14, a1–a4). İkisi de PARALEL (betondaki çatlak t3–t7'de aynı mesafede; komşu hat ilintisi aynı yönde 0,17 / 0,38, ters 0,0).
- 83'ün hataları: hat sonu (9,4–10 m, bütün hatlar) "VAR · 2 yer" yazıyordu; 3 m'deki tandır sayılmıyordu; zigzag seçilince harita sessizce karışıyordu.
- uc(): 5 m+ hatta baştan / sondan 0,8 m boyanır ama sayılmaz. genisBul(): 4D PRO genisAra kuralı; tandır 9–12. hat 2,6–5,1 m, 1,68 kat bulundu. Derinliği 4,0 m tahmin etti (gerçek 3 m) → derinlik YAZILMAZ. Öbür geniş izler (1–4. hat 7,5–9,2 m; 11–12. hat 6,0–6,6 m; a çekimi 6,0–8,2 m) DOĞRULANMADI.
- desenBak(): komşu hatlar düz / ters ilinti; fark > 0,12 ve hatların %70'i.
- Yapay boş alan: 120 / 120 YOK. Canlı çekim Tork bağlıyken hâlâ DENENMEDİ. s303 uydu görünümü sitede gerçek Esri karosuyla açıldı.

## 29.12.2026 sabah — GPR VİZYON 3.56, PROTON BİRLEŞİK B2.9: HP ve Alfa kolları birleşti (site 304 aynı)
- HP'deki PROTON BİRLEŞİK (HP B2.7 / B2.8, 13–15.12) ile Alfa B2.7 / B2.8 ayrı kollardı. Ortak ata: HP SURUMLER\PROTON_BIRLESIK_4D_oncesi.html ve vB2.6.1.pyw. Üç yönlü birleştirildi; iki kolun eklediği satırların hepsi B2.9'da (yalnız sürüm satırları değişti).
  HP'den: *start / *stop, orijinal gibi termal (64 piksel), gri karo düzeltmesi, 4D düğmeleri. Alfa'dan: KÜRE+ içinde, orijinal .dat yönü, port bulma, yapay veri yok.
- GPR VİZYON: 28.12'deki 3.53 birleştirmesinde HP 3.50 SVD filtresi ve HP 3.49 gri karo düzeltmesi düşmüştü → 3.56'da geri.
- DERS: bilgisayara kurmadan önce oradaki dosyayı depodaki ata sürümle karşılaştır; aynı sürüm numarası aynı dosya demek değil.
- Deneme: sahte seri kapı (manyetik + 64 termal), KÜRE+ açılışı, gerçek 21.12 SGY ile SVD. GERÇEK PROTON İLE DENENMEDİ.

## s305 (29.12.2026) — MAGPRO 30, MAGPRO AR 2: isim yazıp kaydetme, soldan / sağdan başlama
- Kullanıcı (arazide): "nereye kayıt oluyor bulamıyorum, isim yazmam gerek, otomatikten kayboluyor". Sebep: AR çekimi sormadan otomatik adla kaydediliyordu; ARŞİV sekmesi 412 px telefonda sağda kesikti. Sekme ANALİZ'in yanına alındı.
- AR bitince yine hemen otomatik adla kaydedilir (kaybolmasın), 💾 İSİM YAZ, KAYDET kamerayı kapatıp ad + not + sil ekranını açar (klavye AR içinde değil düz sayfada). Aynı çekim tarih alanından tanınır, arşivde tek kalır. Sil = {sil: tarih}.
- AR'da 4 resimli desen: soldan / sağdan × zigzag / paralel. x her zaman soldan sağa; hat → sütun kol(h). CSV başlığına YURUYUS ve BASLANGIC eklendi; arşivde etiket olarak yazar.
- MAGPRO.apk DEĞİŞMEDİ (7): AR sayfasını uygulama açılınca siteden kendisi yeniler (internetle açıp ~10 sn beklemek yeter).
- Deneme: sahte WebXR ile üç desen, işaretli nokta doğru sütunda; sahte Android köprüsüyle ad, ad değiştirme, silme. GERÇEK TELEFONDA DENENMEDİ.
- Çekim: AR_Grid_20261229_1443 (karlı yamaç, direk yanında, 10 hat × 8 m, 50 cm, zigzag, sol alttan, sensör 148 cm). 4–5. hat arasında ~1 µT sıçrama; güvenilir hedef yok, kazı yapılmadı. AR_Grid_20261229_1436: 1 × 3 m, güvenilir hedef yok.

## s306 (29.12.2026) — MAGPRO 31, MAGPRO AR 3: 📍 YERİ VE RESİMLERİ
- Kullanıcı: "yarın, 2 gün, bir ay sonra incelerim; kaydettiği yerin konumunu ve resmini, 3D / 4D resimlerini direkt göstersin".
- magpro_yer.js (yeni): arşivdeki her kayıtta yeşil düğme. Uydudaki yeri (yakın / uzak; bir kez inince IndexedDB'de kalır), canlı uzaklık + yön, Google yol tarifi, fotoğraflar, 2D / 3D / 4D (ham ölçümden, süzgeçsiz; ölçülmeyen nokta "ölçülmedi" yazar), galeriden resim ekleme, konumu olmayan kayda oradayken konum yazma. Resimler: IndexedDB magpro_resim, anahtar çekimin tarihi; YEDEKLE bunları da alır.
- AR: WebXR camera-access ile fotoğraf (TARAMAYI BAŞLAT'ta kendiliğinden, sonuçta 📸, KAYDET'te yoksa kendiliğinden). İzin / destek yoksa kaydetme ekranında kamera ya da galeri. Her fotoğraf /kayit'e {foto, tarih, tur, t} olarak ayrı gider (< 1,4 MB).
- Konum: watchPosition ile çekim boyunca en iyi GPS; alındığı andaki AR yeri (gXY) yazılır, köşe oradan geri hesaplanır.
- MAGPRO.apk DEĞİŞMEDİ (7). Uygulamanın içindeki internetsiz kopya eski (28); internetsiz açılışta site önbelleği kullanılmazsa yeni ekran görünmez → bir sonraki APK derlemesinde magpro_yer.js listede.
- Deneme: sahte WebXR + sahte kamera dokusu + sahte GPS + sahte uydu karosu; 1443 çekiminin gerçek sayılarıyla 2D / 3D / 4D. GERÇEK TELEFONDA, GERÇEK KAMERA VE KAROYLA DENENMEDİ (kamera dokusunun dik geldiği varsayıldı).

## s307 (30.12.2026) — MAGPRO 32, MAGPRO AR 4, MAGPRO.apk 8
- Kullanıcı ("Дом тест", evde 1 × 1 m, 5 hat, paralel): 3D / 4D renkleri soluk; "çekim başlarken" resminde 5 şeritten 2'si; sıradaki hat döner dönmez başlıyor; internetsiz çalışsın. Video 34518 = orijinal MagPro AR tanıtımı.
- Renk: three.js renk dönüşümü paleti soldurup karartıyordu → ColorManagement kapalı, çıkış Linear. Renk 512 px doku olarak yüzeye serilir + eş değer çizgisi + cetvel. degerY: Catmull-Rom, dört komşunun en küçük / en büyüğüyle sınırlı (olmayan tepe üretmez). 3D ve 4D'de de enAzRenk: telefonda 1 µT altı oynama kırmızı / mavi olmaz. Ölçülmeyen hücre gri.
- 4D KATMAN: kaydırıcı 0'da (her yer karanlık) açılıyordu → 70; tabanda tam renkli harita. 4D KESİT: kesitler dolu, zemin yeşil.
- AR hedefBak: eskiden yalnız 0,35 m uzaklık. Şimdi 0,30 m + yürüyüş yönüne 45° içinde dönük + 0,5 sn. Kare sarı olur; dönülmediyse HATTI ATLA yerine ▶ BURADAN BAŞLA. Sık hatlarda şerit payı 0,2 m.
- kadraj(): bütün hatların iki ucu kadrajdayken ve telefon sabitken fotoğraf kendiliğinden (bas / ar); değilse "5 hattan 3 tanesi görünüyor". Yer ekranında 🟩 Yürünen bütün hatlar (resPlan).
- APK 8: dosyaKoy ana ekran dosyalarını da alır, internetsiz açılışta son inen kopya kullanılır.
- Deneme: sahte WebXR ile paralel + zigzag, eski / yeni aynı hareket. GERÇEK TELEFONDA DENENMEDİ.

## s308 (30.12.2026) — KÜRE+ 4.28, PROTON BİRLEŞİK B3.0: 3D Harita'da BÜTÜN hedefler metreli
- Kullanıcı (ekran fotoğrafı, B2.9): yalnız ±MAKS'ta metre çizgisi vardı; "kaç tane yakalarsa hepsi, kaç metre ileride, kaç metre derinde". Artık her hedef: cihaz → yüzey → derinlik çizgisi, numara (= liste numarası), "3 · 10.3 m ↓0.40 m". Harita sınırından uzak olan kenarda ▸ ile. Kayıt resmi de aynı çizim (2200 × 1400).
- HATALAR düzeltildi: hedef sayısı 14'te kesiliyordu (40 oldu); 3D ekranda SON_AN yalnız boşken hesaplanıyordu → yeni kayıtta ÖNCEKİ kaydın listesi kalıyordu, canlı taramada yeni yer eklenmiyordu; boş alanda ±MAKS + kütle + metre çiziliyordu (şimdi eşik + komşu desteği ister); güçlü lekenin yamacı ayrı hedef sayılıyordu (yamac / yamacMi: arada ≥ 1 kat ve %10 düşüş yoksa aynı yer).
- const SURUM 4.26'da kalmıştı, rozet 4.27 idi → bilgisayar kendini yenilemiyordu. surum_kontrol.py artık ikisini karşılaştırır.
- PROTON BİRLEŞİK B3.0 kendi 3D ekranı: 8 yerine 40 hedef, liste ekrana sığdığı kadar.
- Deneme: yapay .dat yalnız sınama betiğinde (programda yok): 19 hedef → 19, geniş iki leke → 2, boş → 0, canlı ekleme 1 / 2 / 4. GERÇEK PROTON VE GERÇEK KAYITLA DENENMEDİ. B3.0 bilgisayarlara KONMADI (bağlı değildi); KÜRE+ 4.28 internetle kendisi iner.

## s309 (30.12.2026) — GR-4 DEDEKTÖR 84: NET AYRIM
- Kullanıcı: "sahada demire renkli / soy metal verdi, yine soy metal verdi, nedeni ne?"; sonra "derinlik olmadıysa ayrımı net yapsaydın".
- Sebep (30.11 denemesi, video 25601): dambıl uzakta güç 114, ferro −12, oran −0,11 (kutuyla aynı); yakında +0,11…+0,15. Zayıf sinyalde cihaz demiri de eksi veriyor. G-Portal yalnız işarete baktığı için uzaktaki demire de demir dışı der.
- Kodda bulunan: (1) güç 250–799'da ortanca eksiyse kesin "SOY METAL" yazıyordu; eksiden artıya geç dönen demirde yanlış olur. (2) S64'te kaldırılan "Derin ayrım öğret"in telefonda kalan eski kaydı zayıf sinyale tür dedirtebiliyordu → siliniyor.
- Kural: karar en güçlü ölçümlerden (tepenin %75'i üstü). ✔ SOY METAL = tepe ≥ 600, ya da ≥ 500 ve oran artıya gitmiyor. 250–500 eksi = "SOY METAL OLABİLİR — YAKLAŞTIR", kesik ses, demir susturulmuşken de öter (küçük altın kaçmasın). AR ısı haritası aynı sınırı kullanır.
- 500 / 600 sınırları birkaç gerçek sayıdan seçildi, sahada DOĞRULANMADI. Yassı demir (kapak, sac) yakında da soy metal çıkabilir; bu değişiklik onu çözmez.
- Bobin derinliği: yazılımla artmaz (cihaz zayıf sinyali kendisi kesiyor). Kullanıcıya söylendi, kabul etti. Bobin PiD35 = 35 cm.
- Deneme: Chrome'da sahte bobin verisi (dambıl, kutu, geç dönen demir). GERÇEK CİHAZDA DENENMEDİ.

## GPR VİZYON 3.57 (30.12.2026)
- İstek: "ekranda hiçbir şey gözükmüyor, 4-5 tanesini bir kutuya koy, açınca açılsın; başlat durdur kalsın". Ayarlar 5 kutuya TAŞINDI (silinen yok), üstte KAYIT / İZLE / DUR + hat + metre. Çekerken 5D ve kesit kartı gizli, radar tam genişlik. Menü iki satır olunca görünüm çubuğu altında kalmıyor.
- Hata: canlı çekimde alt ekran cetveli üstün yarısıydı (10 m / 5 m), DURDUR'dan sonra alt ekran yeniden çizilmiyordu. Artık metre ve cetvel eşit.
- Deneme: Chrome'da 30.12 20:15 gerçek y1 izleri. GERÇEK CİHAZLA CANLI DENENMEDİ. Alfa'ya kuruldu, HP'ye kurulmadı.

## s310 (30.12.2026) — KÜRE+ 4.29, PROTON BİRLEŞİK B3.1
- Alfa ekran fotoğrafı (20:42): KÜRE+ 4.28 kendiliğinden inmiş, gerçek kayıtla açılıyor (17 hedef). Kullanıcı: "sadece metal" seçince yalnız en güçlü kalsın, öbür yazılar silinsin → Göster: En güçlü / Hepsi (tur değişince kendiliğinden; |n| ≥ 0,72 = kütlesi çizilen).
- HATA düzeltildi: derinlik süzülmüş değerlerin aralığıyla hesaplanıyordu; "sadece metal" eksileri 0 yapınca en güçlü hep ≈ toprak katsayısı (Hava 25 m) çıkıyordu. Artık hep süzülmemiş değer (sahne, tgDerin, hamHucre). Uzaklık ≥ 100 m (ufka bakış) "ufukta" yazar.
- PROTON BİRLEŞİK B3.1: program_guncelle() siteden kendini yeniler (B3.0'dan yerel sunucuyla denendi). İlk kurulum: araclar/kur_yap.py → PROTON_BIRLESIK_KUR.pyw (çift tık; Windows'ta DENENMEDİ, dosya kopyalama Linux'ta denendi).
- TOPRAK DİRENÇ'te sürüm numarası VARMIŞ (const VER); denetim aracı tanımıyordu, düzeltildi.
- Bu sohbet Alfa'ya bağlanamadı; B3.1 kurulumu kullanıcıda.
## GPR VİZYON 3.58 (30.12.2026)
- Canlı alan: ▶ İZLE (S) düğmesi (kaydetmez, durunca deneme ekranda kalır, hat sayılmaz), 📡 GPS yerim + mavi nokta, harita GPS yerinden açılır. Dilim bir kez "Hepsi"ye alındı.
- Kullanıcı: TEMİZ rozeti gereksiz → kalktı. "Kasıyor" → gizli kesit haritası çekerken çizilmez, cihaz dururken 1 sn'de bir, Canlı alan açıkken alttaki radar 1,5 sn'de bir çizilir. 6 kat yavaşlatılmış Chrome'da 12 sn'de takılma 2,6 sn → 1,4 sn.
- Deneme gerçek y1 izleriyle, sahte cihaz bağlantısıyla. GERÇEK CİHAZLA ve Alfa'da ÖLÇÜLMEDİ.

## GPR VİZYON 3.59 (30.12.2026)
- Kullanıcı: "çok kasıyor, kasıp kasıp yürüyor; konumun üzerinde hiçbir şey göstermiyor; cihaz kıpırdamazsa etkilenir mi?"
- KÖK SEBEP: alt ekran (75 ns) açıkken cihaz her 8 izde bir STOP / pencere / START alıyor. Canlı alanda çekilirken tek pencere (CL.tekPen). İz aralığı tek / çift düzende ayrı saklanır; tek düzen ilk kez 0,7 cm ile başlar → şeritle bir kez 📏 Metre ayarla gerekir.
- Canlı alan radarı artımlı çizilir, harita seyrek; alttaki ekran çizilmez. 6 kat yavaşlatılmış Chrome, 15 sn: takılma 2,6 sn → 0,4 sn, en uzunu 0,60 → 0,15 sn.
- Telefon GPS'i varsa alan başlangıçta oraya konur (yaklaşık), BEKLE / DURUYOR yazısı. Gerçek izler + sahte cihaz ile denendi, GERÇEK CİHAZLA DENENMEDİ.

## s311 (30.12.2026) — KÜRE+ 4.30: okunaklı 3D Harita; kurulum .cmd oldu
- Alfa ekranı (20:53): başlıkta hâlâ "PROTON BİRLEŞİK 2.7"; PROTON_BIRLESIK_KUR.pyw Not Defteri'nde açılmış (Alfa'da .pyw Python'a bağlı değil) → PROTON_BIRLESIK_KUR.cmd (araclar/kur_yap.py). Çalışan programın, simgelerin ve Belgeler'in gösterdiği HER kopyayı yeniler. Windows'ta DENENMEDİ.
- "Göster: En güçlü" düğmesi yanıltıcıydı → Kaç hedef görünsün? 1 / 3 / Hepsi; AY.h3Kac_* içinde saklanır, sadece metal / boşlukta ilk değer 1.
- 4'ten çok hedefte yazılar iki sütunda; cihazdan giden kesik çizgi yalnız ana / seçili hedefte. Kütle yalnız görünen hedeflerin 9° çevresinde.
## GPR VİZYON 3.60 (30.12.2026)
- Kullanıcı 0,9 m / ~3,2 m'deki güçlü yansımayı sordu (evde deneme, kaydedilmedi): fotoğrafta düz, tekrar eden bantlar; tepe yok. İşaretleyici yalnız hiperbol tepesi ve çınlama sütunu işaretler.
- Dokunulan yerin bilgisi büyük radarda gizliydi → görünür; "kaç kat güçlü" eklendi. Şekil tahmini (düz / tepe) sınandı, gerçek hatta rastgele "tepe" dedi, eklenen hiperbolü bulamadı → konmadı.

- 30.12.2026 21:34: PROTON BİRLEŞİK B3.1 Alfa’ya KURULDU ve açıldı (başlık B3.1). Eskisi SURUMLER\B2.8. Arşiv: ARSIV\GPR_ARSIV_311_PROTON_BIRLESIK_B3.1.zip. HP’ye daha konmadı. Alfa’da KÜRE+ 4.30 var. Çekim denenmedi.

- 30.12.2026 21:45: depoda olmayan bilgisayar dosyaları eklendi: GPR_VIZYON (GPR_BASLAT.bat, GPR_PORTU_BOSALT.bat, simgeler, 4D_NORMAL, y4d), GPR_OTOMATIK_PC (GPR_OTOMATIK.py), CLAUDE_KISAYOL_YAP. Alfa Documents\GPR OTOMATIK\GPR_VIZYON 3.49 → 3.60 (eskisi SURUMLER\2026-12-30_oncesi), site kopyası s311. Eski HP bağlı değildi: PROTON BİRLEŞİK B3.1 + GPR VİZYON 3.60 oraya KONACAK.

## s312 (30.12.2026) — PROTON BİRLEŞİK B3.2, KÜRE+ 4.31
- Kullanıcı (Alfa, gerçek Proton, evde halı üstünde İÇ çekim, 21:45): durdurunca kaydet penceresi çıkmıyor; görüntü çok bulanık, karışık; iç arka plan orijinale benzemiyor.
- Durdurunca isim penceresi kendisi açılır (OTO.kay açıksa eskisi gibi "oto" adıyla kaydeder). KÜRE+ basBtn aynı.
- Bulanıklık: küre resmi 3° (120 × 41) kareden büyütülüyordu → inceHarita(): ölçümlerden 1° ızgara, 3 kat ara değer. Hedef hesabı DEĞİŞMEDİ (3°). İnterpolasyon Aktif iken eski çizim. BOŞ REF çıkarılır. 17 → 58 ms (0,5 sn'de bir).
- Sağ üst "COM3 - PROTON" yazısı gerçek portu yazar (COM6).
- YAPILMADI: iç arka plan. Tepe Göz'de hazır oda resmi yok (_internal\Soil yalnız simge ve toprak); kod çiziyor → kullanıcıdan orijinalin İç Mekân ekran fotoğrafı istendi.
- Yapay taramayla denendi; GERÇEK ÇEKİMLE DENENMEDİ.

## s313 (30.12.2026) — PROTON BİRLEŞİK B3.3, KÜRE+ 4.32: orijinal Küre görünüşü
- Kullanıcı videoları (sesleri yazıya çevrildi): 34570, 34571 = orijinal Proton ELIC Küre; 34573 (1,8 sn, sessiz), 34575 = Tepe Göz. Anlattığı: iç çekimde "full yemyeşil", dışta yarısı gök; gece / gündüz; renk değişince zemin de değişir; tararken renkler nişanın etrafında birikir; durdurunca işler, bütün ekran boyanır; ayarlar tek ayrı pencerede olsun (bağlan, toprak, aç, kaydet…).
- Orijinalde görülen: sıfır = paletin ortası (iki yönlü); taramada 4 halkalı nişan; durdurunca lacivert "yükleniyor"; Eşik 0, Güçlendir 3,0, Yumuşat 2,00.
- Yapılan (kendi çizimimiz, dosya sonundaki "B3.3" bölümü): arkaOrj / ustOrj, renkK, tamBmp (küre üstünde ters mesafe, ~0,3 sn), OPAL 5 palet, #oPen ayar penceresi, "İşleniyor…", #oB2 başlat düğmesi (Dedektör, Sinyal). Eşik artık yalnız boyamayı etkiler (P.oEsik), hedef eşiği (P.esik) ayrı ve değişmedi.
- TAM BOYAMA ölçülmeyen yeri de boyar (orijinal gibi, kullanıcı istedi); hedefler yalnız ölçülen hücreden çıkar. "Aktif" kutusu kapatılınca yalnız ölçülen yer boyanır.
- 4D düğmeleri sol panelin altına alındı; Sinyal ekranında kutu grafiği kapatmıyor.
- Tepe Göz Alfa'da lisans penceresi açtı ("Demoyu İncele" arka plandan tıklanamadı); lisansa dokunulmadı.
- Yapay taramayla denendi. GERÇEK PROTON İLE DENENMEDİ.

## s314 (30.12.2026) — PROTON BİRLEŞİK B3.4, KÜRE+ 4.33: LİDAR
- Kullanıcı: "Lidar mesafesi çalışmıyor". Sebep bizdeydi: PROTON BİRLEŞİK'te "0 m 0 cm" sabit yazıydı; KÜRE+ hedef kutusu 11. sütunu okuyordu.
- Gerçek iki kayıt (30.12, 22:01 ve 22:05, Manyetik mod): 11. sütun hep 0. 12. sütun = mesafe (cm): cihaz dururken ±1, 6 → 116 keskin sıçrama (yakın cisim → uzak), aynı yöne dönünce aynı sayı (fark ortancası 4, rastgele 14). METREYLE KARŞILAŞTIRILMADI: birimin cm olduğu bir ölçümle doğrulanmalı.
- lidarAt(yön, eğim): en yakın gerçek ölçüm, 3° sınırı; yoksa "—".
- DÜZ TUT'ta ufkun üstü -3° sayılıp hep "28,6 m" yazılıyordu, kaldırıldı ("ufuk üstü"). 3D'de derinliği olmayan hedefe 0,5 m yazılıyordu, kaldırıldı.
- İki kayıtta program eğimi +15…+30° (yukarı) okudu, ivmeölçerin ham açısı 0…13°. Aradaki 17,4° kalibrasyon.json egim_ofset (19.11). Cihaz düz tutulduysa "Eğimi ayarla" yapılmalı.

## s315 (30.12.2026 22:50) — TEPEGÖZ BİRLEŞİK T1.0 (ayrı program), PROTON BİRLEŞİK B3.5, KÜRE+ 4.34
- KULLANICI KARARI: Küre ve Tepe Göz AYRI iki program olacak. Önce Tepe Göz bitsin, sonra Küre. ("ikisini karıştırmışsın")
- Kullanıcı: "tamam yaptım diyorsun, araziye gitsem rezil olurdum" → termal B3.3/B3.4'te gerçek akışla denenmeden "tamam" denmişti. Denenmeyen şey açık yazılacak.
- TEPEGÖZ: aynı köprü, `PROTON_BIRLESIK.pyw --tepegoz` (port 8771, tepegoz.ico, simge TEPEGOZ BIRLESIK); sayfa /kure/tepegoz_birlesik.html?tepegoz=1 + tepegoz_pc.js. İki program birbirine portu bıraktırır (digerini_birak).
- Videolar: 34576 (=34578) orijinal KÜRE termal: BAŞLA ↔ DURDUR aynı düğme; THERMAL SCAN ↔ CESIUM SCAN; 16×4 halka nişanla yürür; durdurunca lacivert işleniyor, sonra tam boyama. 34577 TEPE GÖZ termal: üç pencere (Canlı Kamera, Hareket İzi, Termal Küre), kapatılınca kalan büyür; Taramayı Başlat → Durdur ve İşle → Yeni Tarama; cihaz termaldeyken Manyetik seçilmez. 34580 (=34581, sessiz): Gelişmiş Ayarlar sayfası (Dil, Bağlantı, GPS, Info, Zemin Tipi, Gündüz/Gece/İç/Dış, Uzaklık, Durum, Optimizasyon, Basit Ayara Dön); işledikten sonra Hareket İzi soğuk ↔ sıcak. 34582: kaydederken zemin seçtirir, .tpgz / .npy / .csv. 34583, 34584: bizim B3.4'ün hataları.
- LİDAR KESİN: orijinalin dosyasında sonar_m = 12. sütun / 100 (metre).
- EĞİM KESİN: egim = -asin(ham_3/|a|) - 17,43. Kanıt: ivme·pusula sabit (hizalama aynı), pusula tablosu +z ekseninin arkaya baktığını gösteriyor; orijinal aynı duruşta 6,1–6,3 m (= 2/tan 17,7–18,1°); goz 1.csv dışarıda lidar ile 1/sin(eğim) ilişkisi 0,90. Eski -17,43 işareti tersti (cihaz yukarı sanılıyordu). Bilgisayarda düzeltildi (html, kopru_pc.js); eski kayıtların eğimi açılırken ham ivmeden yeniden hesaplanır. TELEFONDA KÜRE+ hâlâ 0 kullanır (AR etkilenmesin diye dokunulmadı).
- .tpgz okuma: kısıtlı pickle (pyvista_ndarray düz dizi sayılır). Orijinal termal kayıtlar bizde açıldı.
- Denenen: yapay 79 sayılık akış, kullanıcının 22:05 gerçek manyetik kaydı, orijinal goz 1 / termal 1. DENENMEYEN: canlı Proton; bizim .tpgz'nin orijinalde açılması. Cihazdan Veri Al: komut bilinmiyor, çalışmıyor.
- SIRADA: Küre ayrı program.

## s316 (30.12.2026 23:05) — PROTON BİRLEŞİK B3.6, KÜRE+ 4.35, TEPEGÖZ T1.1
- Kullanıcı: videonun sesi HER DEFASINDA, söylemeden yazıya çevrilecek.
- 34585: KÜRE+'ta Taramayı Başlat tepki vermiyor (ekran Manyetik, cihaz Termal; manyetik sıfırı bekliyordu) → ekran cihazın moduna uyar. BİRLEŞİK'te termalde KAYDET yanmıyor → satır başı 9 / 12 / 15 sayı olabilir, hepsi kaydedilir (t1…t64 sütunları), Aç geri getirir. Gerçek satır boyu artık günlüğe "SATIR n sayi" diye yazılıyor.
- 22:56: durdurunca KENDİLİĞİNDEN açılan kaydet penceresi KALDIRILDI (kullanıcı istedi, üç programda).
- 34586: "iki yuvarlak çıkıyor". Son çekimler 38°×9° ve 28°×5° (tek çizgi); orijinal goz 1 149°×20° zikzak. tamDeger: yumuşatma 0,8°, renk 9° dışında zemine döner.
- 22:55 gerçek canlı manyetik çekim B3.5 ile doğru: eğim -17°, 5,1 m, lidar 1,62–2,64 m.
- Uçtan uca deneme betiği: sahte seri port + gerçek köprü + tıklama (73 / 76 / 79 sayı, manyetik). GERÇEK CİHAZLA TERMAL KAYIT HENÜZ GÖRÜLMEDİ.

## s317 (30.12.2026 23:10) — KÜRE+ 4.36, PROTON BİRLEŞİK B3.7, TEPEGÖZ T1.2
- 34587 (KÜRE+ 4.34): "yeni çekim başlayınca kasıyor, 2–3 saniye sonra geliyor" → başlatmada sıfır alma bekleniyordu (sallanınca tekrar tekrar). Şimdi son ~2 sn'lik satırlarla (IS.halka / ISL.halka) anında alınır: 4,8 → 0,3 sn (4 kat yavaşlatılmış tarayıcıda).
- Durdurunca zemin sarı: boş yer ORTANCA ile dolduruluyor, renk ORTALAMAya göreydi → ikisi de ortalama.
- 34588 = 34586'nın aynısı.

## s318 (30.12.2026 23:12) — KÜRE+ 4.37, TEPEGÖZ T1.3
- 23:06 kullanıcının TEPEGÖZ ile ilk GERÇEK canlı çekimi (manyetik, 217 ölçüm, 42°×11°, lidar 0,49–2,33 m); .tpgz / .npy / .csv yazıldı. Termal canlı kayıt HENÜZ YOK.
- Kayıt klasöründeki 1_PROTON_KURE.png düz çizimdi (halkalar, "Gümüş / Bakır" etiketleri) → ekrandaki küre çizimi (pvCiz, 1920×1000).

## 30.12.2026 gece — KÜRE+ 4.38 / PROTON BİRLEŞİK B3.8 / TEPEGÖZ T1.4 (site 319)
- Gerçek cihaz günlüğü (23:11:56): termal satır 75 sayı = 12 başlık (12.si lidar cm) + 63 piksel. 32 piksel iki kez gelir, 64. eksik; eşi (32.) konur. Orijinal Küre'nin "Dizin, dizi sınırlarının dışındaydı" hatası büyük olasılıkla bundan (doğrulanmadı).
- Canlı kamera 16x2: aynı satırın iki kopyası (r ve r+2) ortalanır; önce 0 ile 1. satır karışıyordu.
- Tarama durunca küre cihazı izlemeye devam eder. Kaydetmeden yeni tarama, mod değişimi ve çıkış serbest.
- Sınandı: taklit cihazla (75 sayı) üç ekran. Gerçek cihazla termal henüz sınanmadı.

## 30.12.2026 23:30 — KÜRE+ 4.39 / PROTON BİRLEŞİK B3.9 / TEPEGÖZ T1.5 (site 320)
- Küre donması (video 34593): çizim, sayfanın bütün parçaları yüklenmeden başlıyordu ("PV is not defined"); tek hata çizim döngüsünü kalıcı durduruyordu. Yavaş işlemci taklidiyle 4.37'de birebir yakalandı. Artık döngü hataya dayanıklı, çizim yükleme bitince başlar.
- Kaydet yavaşlığı (video 34591): her kayıtta gerçek zamanlı çekilen 6_CEKIM_ANIMASYON.webm (en çok ~20 sn) kaldırıldı.
- İlk gerçek termal kayıt: cekim_20261230_2316_1 (176 kare, 9 sn, yön 181–214°). Denemeler bu kaydın ham satırlarıyla yapıldı.

## 30.12.2026 23:50 — PROTON BİRLEŞİK B3.10 (site 321), eski HP yenilendi
- Kullanıcı: "programdan çıkıyorum ama hâlâ bağlı gözüküyor, ancak bilgisayarı kapatınca öteki bilgisayara geçiyoruz". Alfa günlüğü: program her seferinde 1–2 sn'de kapanmış. En olası neden: Windows Bluetooth bağını tutuyor (doğrulanmadı).
- B3.10: çıkışta portun kapanması beklenir, sonra yalnız o cihazın Bluetooth bağı IOCTL_BTH_DISCONNECT_DEVICE ile kesilir (eşleşme silinmez). Günlükte "BLUETOOTH COMx koparildi". WINDOWS'TA GERÇEK CİHAZLA DENENMEDİ; ilk kullanımdan sonra günlüğe bak.
- HP klasörleri: OneDrive\Рабочий стол\PROTON CLAUDE YANGI PROTO YUAZILIM (B2.9 → B3.10), GPR CLAUDE YANGI INTERNETSIZ SIMGE (3.56 → 3.60). Proton portu HP'de COM3.

## 31.12.2026 01:30 — FOTO RENK 1 + 🌡 TERMAL (site 322)
- Kullanıcı "Photo Editor" 14.5 (com.iudesk.android.photo.editor) APK'sını gönderdi, 7 ekran resmiyle nasıl kullandığını gösterdi: uydu ekran resminde RGB/R/G/B eğri + histogram (dalga eğrisi), Eşik, Kenar, Kenar (Renk), Kabartma, Gri, Ters Çevir, Değiştir. İnceleme: süzgeç listesi, ayar adları ve aralıkları; kodu alınmadı, hepsi kendi kodumuz.
- foto_motor.js (49 süzgeç, Worker), foto_renk.js (panel + harita üstü resim, eğri düzenleyici, ★ hazır ayar, üst üste süzgeç, perde, 📷 metre çizgili kayıt), foto_renk.html (ayrı program: uydu + kendi fotoğrafın, sürükle / yapıştır). Alınmayanlar: çerçeve, yazı, emoji, bükme / aynalama (yer kaydırır), PDF / GIF / ZIP araçları.
- isi.js: 🌡 Termal, Landsat 8-9 Band 10 °C (landsat2.arcgis.com). Sıcaklık / çevresinden farkı (~500 m ortancası) / hep sıcak-soğuk (12 tarih, %80 aynı yönde). İşaret: tek tarihte en az 1°, ortalamada 0,6° ve 2×yayılım; yoksa "yok" yazar. Ölçüm karesi ~100 m: gömülü küçük cisim görünmez.
- Düğmeler uc_arazi.js içinden bütün uydu programlarına gelir; dosyalar ilk basışta iner.
- Sınandı: sahte karolar ve sahte termal veriyle 8 program + FOTO RENK, bilgisayar ve telefon boyu.
- s323: Esri Landsat sorgusu 120 kayıtta >50 sn sürüyordu → önce 8, sonra yıl yıl (60'ar, ~10 sn).

## 31.12.2026 02:15 — s324: LİDAR kabartma, termal yıl / mevsim, kendiliğinden oynama
- Kullanıcı (40.845076, 66.599758; Alfa): "kabartmaları güçlendirirsen LİDAR gibi olur", "termalde yılları / mevsimleri değiştirince hiçbir şey değişmiyor", "çoğu şey kendiliğinden oynuyor, açılıp kapanıyor".
- foto_motor "lidar": fotoğraf parlaklığının 3 ölçekli farkı → 4 yönden gölgelendirme. YÜKSEKLİK ÖLÇÜMÜ DEĞİL, açık-koyu farkından. Kabartma'ya Güç ×1–10.
- Termal: canlıda cevap 30 sn+ (Esri) ve her 1 km kaydırmada liste sıfırlanıyordu → 8 km içinde aynı liste, 3 gün localStorage (isi_tarih). Yıl seçimi, ◀ ▶, haritada tarih + ortalama °C, 🔒 aynı cetvel (-5…60 °C), beklerken resim soluklaşır.
- Kendiliğinden yenilenme: ARAZİ TARAMA / ORBİTRA / UYDU ANALİZ yeni sürüm inince 0,8 sn'de location.reload yapıyordu → yalnız sayfa yeni açıldıysa ve dokunulmadıysa; yoksa "Aç" düğmesi. İç içe açılınca ⌂ Menü gizli.
- Foto renk ekrandan %18 geniş alınır, küçük kaydırmada yeniden yapılmaz; yeni resim yüklenmeden eskisi kalkmaz.

## 31.12.2026 02:40 — Alfa yenilendi (site kopyası 324, PROTON BİRLEŞİK B3.10)
- Documents\GPR OTOMATIK\site: 304 → 324 (47 dosya). Documents\PROTON BIRLESIK: B3.9 → B3.10 (KÜRE+ 4.39 zaten aynıydı; kalibrasyon.json'a dokunulmadı). GPR VİZYON 3.60 (iki klasör), GPR_OTOMATIK.py, GR4_CANLI_CEKIM 85, GPR_OTOMATIK_TELEFON zaten depoyla aynıydı.
- Yedek: ARSIV\YEDEK_2026-12-31. Masaüstü: FOTO RENK.url. Tam arşiv: ARSIV\GPR_ARSIV_324_TAM.zip.
- Masaüstündeki "PROTON CLAUDE YANGI PROTO YUAZILIM" eski kopya (Proton Cekim / PROTON PRO simgeleri oradan açılır), dokunulmadı.
- Programlar Alfa'da çalıştırılarak denenmedi (uzaktan komut aracı yoktu).

## 31.12.2026 10:05 — s325: ARAZİ TARAMA'da Termal açılınca harita kayboluyordu
- Kullanıcı fotoğrafı (Alfa, 40.264270 66.992079): harita bomboş. Sebep: isi.js panelinin kimliği "is", ARAZİ TARAMA'nın harita kutusu da <div id="is">. Panelin biçimi harita kutusuna geçti (s322'den beri). Kimlikler isiP / fotoP oldu.
- Neden kaçtı: s322–s324 denemeleri JS hatasına ve panel sayılarına bakıyordu, haritanın görünür olup olmadığına bakmıyordu. Yeni sınama: araclar/test/gorunur.py (8 program + FOTO RENK, 3 ekran boyu, Termal ve Foto renk açıkken harita görünür mü).

## 31.12.2026 10:35 — s326: HEPSİ BİR ARADA 2
- Kullanıcı: "hepsini ayrı ayrı girmeme gerek var mı… yan yana hepsini görebilsem", sonra: "ayrı program yapma, var olanın içine hepsini koy, sadece onu açayım".
- hepsi.html yeniden: 1/2/4/6/9 pencere, her pencerede program seçimi (uydu, GPR, GR-4, Proton, MAGPRO, toprak direnç), hazır düzenler, tek koordinat, 🔗 Birlikte (SADE / U3O / H bağlayıcıları, 160 ms'de bir okunur). Program pencereleri küçültülerek çizilir (≥0,45). Dosya, bırakılan pencereye gider.
- foto_renk.html?sade=lidar|lidar2|kenar|renk|iz|esri|bing|isi|far|hep: yalnız harita. Termal en çok zoom 15, sarı kutu öteki pencerelerin gördüğü yer.
- ARAZİ TARAMA 35: açılışta yakınlaşma sürerken Git boşa gidiyordu (Leaflet _animatingZoom) → animate:false.
- Sınama: araclar/test/h1.py (sahte karolarla 6 pencere, kaydırma, teker, GPR düzeni, telefon). GPR ve Proton canlı bağlantısı HEPSİ içinden DENENMEDİ.
- PROTON ölçüm incelemesi (30.12 çekimleri, 4 dosya): LİDAR gerçek ve temiz (dururken ±1 cm, 0–3,2 m, ~20 satır/sn). TERMAL: komşu pikseller arasında ilişki yok (0,05–0,2), değerler ±5 birim (≈0,5°) gürültü; yalnız lidar 5–9 cm iken (el / cisim çok yakın) 4–5 komşu piksel +8° gördü. Yani yakındaki sıcak cismi görüyor, uzaktaki zeminde görüntü gürültü. SIRADA (istek 31.12 09:58): Proton lidarından gerçek yüzey şekli haritası, internetsiz.

## 31.12.2026 10:50 — s327
- Alfa'da Claude tarayıcısında (service worker yok) ORBİTRA ve UYDU ANALİZ "Map data not yet available" gösterdi (40.264270, 66.992079, z18). uydu_ortak.js: blankTile=false + üst karodan büyütme. Alfa'ya kuruldu, masaüstü simgesi: 00 HEPSI BIR ARADA.

## 31.12.2026 11:15 — s328: gerçek yükseklik kabartması
- Kullanıcı (UYDU TEK, 40.883683, 66.602513, 3 km ölçek): LİDAR süzgeci sürülmüş tarlayı oda / ev gibi gösteriyor; tepe yüksek görünsün; 5 m'de bulanık olmasın; kendin de araştır.
- foto_renk "yuk": Copernicus GLO-30 yüksekliğinden (UCA.dem) renk + ışık + eş yükselti çizgisi + ▲▼ metre. Tepe / çukur = 250 m çevresinden farkı. Fark 1,5 m'den azsa "Burası düz" yazar. "LİDAR kabartma" adı "Fotoğraf kabartması" oldu (yükseklik ölçmüyor).
- Fotoğraf kaynağı: önce en yakın çekim hangi kaynakta varsa (Bing z19, Esri çoğu yerde z17). Tek renk karo fotoğraf sayılmaz (Esri 40.88'de boş beyaz veriyor).
- Ölçüm: kullanıcının 4 noktasında Esri en çok z17, Bing en çok z19 (z20 yok), Esri arşivi de z17. Bing z19'un gerçek ayrıntısı z18 kadar: 5 m ölçekte daha net resim açık kaynakta YOK.
- ARAŞTIRMA: ICESat-2 (gerçek uydu lazeri) bölgeden geçiyor (CMR: ATL08_20181027…), ama OpenAltimetry tarayıcıya kapalı (CORS), SlideRule izin istiyor, gis.earthdata ATL08 servisi 404. NASA hesabıyla dosya indirilirse okunabilir. FathomDEM+ ticari. GEDTM30 (30 m, açık) denenmedi.

## 31.12.2026 12:00 — s329: KÜRE+ 4.40, 🛩 LİDAR HARİTA (lidar_harita.js)
- Kullanıcı: "Proton'da hem termal hem lidar var, öyle kullansak; internetsiz çalışsın" → "hemen başla".
- satirGeldi'ye takılır; her satırın 12. sayısı (cm) + acilar() yön / eğim → nokta. Sağlam düzlem (Tukey) çıkarılır, 5 cm kare ortancası; çukur / tümsek en az max(4 cm, 3σ), 12 ölçüm, 5 kare. Az yer (< 0,8 m² ya da aynı yönde < 8° eğim açıklığı) taranırsa SONUÇ YAZILMAZ. Isı: 15 cm kare ortancası, 4 standart hata ve 0,7° üstü; yoksa "Belirgin ısı farkı yok".
- Adım: ok düğmeleriyle durak eklenir (m), duraklar örtüşen yerden yükseklikte oturtulur. ⚖ Düz yerde ayarla: eğim payını (17,43°) düz zeminden bulur.
- Kayıt: lidar_… klasörü (PC) / zip (telefon): sonuç, üstten ve 3D resim, noktalar csv, ham satırlar. 📂 Aç eski ham_veri_cihazdan.txt ve veri_tum_olcumler.csv dosyalarını da açar.
- SINANDI: yapay yer (−14 cm çukur → −15, +8 cm tümsek → +9, 24 düz yerde 0 sahte hedef), 30.12 gerçek ham satırlarının canlı akışı, köprü programı (Linux'ta PROTON_BIRLESIK.pyw, iki kapı), kaydet / aç, telefon boyu. SINANMADI: gerçek Proton'la zikzak tarama; lidar cm biriminin metreyle karşılaştırması; eğim payının lidar için doğruluğu (ilk iş: düz halıda ⚖).
- 30.12 çekimlerinin üçü tek çizgi olduğu için alan çıkmıyor.

## 31.12.2026 12:40 — s330: alan seçme, ağaç silme, benzer yer, dipol
- Kullanıcı: "sadece ölçtüğüm yere ya da elle çizdiğim yere… 100×100, 50×50, 20×20, 10×10… termalini, kabartmasını"; "gerçek lidardaki ağaç silme".
- alan_sec.js (ALS): programın ölçtüğü kutu (o.alan / o.cok), 10–100 m kare, en × boy, elle (sürükle kutu, dokun köşe). Foto renk yalnız o kutunun fotoğrafını indirir; Termal renkleri alanın en düşük–en yükseğine göre açılır (en az 1° açıklık). HEPSİ pencerelerinde (SADE) kapalı.
- agac.js: Meta/WRI CHMv2 1,19 m (Source Cooperative tge-labs/meta-chm-v2, CORS açık; COG içinde maske katmanları var, NewSubfileType & 4 atlanır). Ağaç yeri çevresinin düz rengi olur, kenarı yeşil. Çıplak toprak: GEDTM30 (OpenGeoHub). 39.2455 66.896'da canlı: %15 ağaç silindi. Köyde Copernicus−GEDTM %5…%95: −3,4…+3,7 m; düz tarlada ±1 m.
- benzer.js: AlphaEarth 64 sayı (aef-mosaic, Zarr v3 sharding + zstd → fzstd.js). Eşikler gerçek veride: benzerlik ortanca 0,78, %99 0,95.
- dipol.js: GR-4 dikey gradyometre dipol modeli. Yapay demir (0,4–1,2 m, 30 cm aralık, rastgele yön): derinlik hatası %1–16 (yarı genişlik %24–47, 1/r³ %26–83), yer 1–4 cm; boş gürültüde 0/100. Sensör arası 0,3 m VARSAYIM. Derinliği bilinen gerçek demirle DENENMEDİ; eski gerçek çekimde (10×10, 20 cm) model uymadı, yazmaz.
- Landsat termal gerçek ölçüm karesi ~100 m: 10–50 m alanda tek ölçümdür.

## 31.12.2026 13:20 — s331: 4 APK incelendi, 🧭 ARAÇLAR (arac.js)
- base_6 = Photo Editor (s322'de FOTO RENK olarak yapılmıştı, dosya aynı). base_8 = Copernicus Browser'ın Chrome kısayolu (WebAPK, içinde yalnız adres). base_7 = Soar Atlas'ın Chrome kısayolu (soaratlas.com). base_9 = CalTopo 1.31.1 (gerçek uygulama; layers.properties ve sightline.jsp okundu).
- CalTopo'dan (kendi kodumuzla): Slope Angle / Gradient, Terrain Shading kuralı, Shaded Relief, Contours, Sunlight, Sun Exposure, Viewshed, Canopy, Elevation profile, "view from here" (ufuk, göz yükseklikleri, tel çizgi / fotoğraf, dokunulan yeri haritada göster). GOES Temperature Amerika'yı görür, Özbekistan'ı görmez → yerine NASA VIIRS günlük gündüz / gece sıcaklığı.
- Copernicus Browser'dan: tarih + bulut, True / Highlight / False color / NDVI / Urban / Moisture / SWIR / NDWI / NDSI, Custom composite, index, efekt sürgüleri, compare, timelapse, histogram, görüntü indirme. Scene classification yok (kaynak servis vermiyor). Sentinel-2 listesi son ~1 yıl (Esri servisi).
- Alınmayan: CalTopo'nun ABD katmanları (USFS, NAIP, parsel, çığ), hesap / paylaşım; Soar'ın üyelik isteyen harita arşivi.
- HATA BULUNDU: Esri Sentinel-2 değerlerinde +1000 taban var (Aydarkul suyunda B12 en az 0,1000). uydu_spektral.js NDVI / NDMI / BSI / kil / demir çıkarmadan hesaplıyordu → düzeltildi. uydu_iz zaten çıkarıyordu.
- SINANDI: yapay tepe (60 m, 300 m doğuda): eğim 17° (hesap 16,9), kesit 57 m çıkış, ufuk K 6,40° (hesap 6,39); canlı: Sentinel-2, Landsat, Sentinel-1, VIIRS, karşılaştırma, ufuk (39.2455 66.8959). SINANMADI: gerçek telefonda canlı kamera + pusula, video kaydı.

## 31.12.2026 13:55 — s332: 🗺 HARİTA KATMANLARI (arac_harita.js)
- Kullanıcı CalTopo'nun "Map Layers" ekranlarını attı (39.25310, 66.90032): Topo, Hybrid, Imagery, Roads, Scanned Topos, FSTopo, TF Outdoors, OSM, Sentinel Weekly; Shaded Relief Normal / Enhanced / Terrain; Contours, Slope Angle; MapBuilder Overlay, Recreation, Public Lands, Weather, Wind, Sun Exposure. "Hiçbiri eksik olmasın".
- Karşılıkları: MapBuilder Topo → OpenTopoMap; Hybrid → Bing + Esri yol / isim; Roads → CARTO; TF Outdoors → CyclOSM (Thunderforest anahtar ister); Scanned Topos → Sovyet 1:1 milyon (nakarte.me; daha ayrıntılı paftalar burada 404); Recreation → OSM patikalar; Public Lands → OSM korunan alan; Weather / Wind → Open-Meteo (model, istasyon değil). Eklenen: 🏺 OSM tarihi yerler, binalar, su.
- Karşılığı OLMAYAN: FSTopo (ABD orman idaresi), Avy Forecast (ABD çığ merkezleri), Parcel Data (ABD tapu), Shared Maps (CalTopo hesabı).
- Canlı denendi 39.2531 66.9: kabartma, Topo + rüzgâr + hava + dere + tarihi yer (5, içinde "Семь девиц"). Sahte veriyle: 3 program, GPX, resim oturtma.

## 31.12.2026 — s333: 🌈 TERMAL RENK (termal_renk.js, termal_kam.js)
- Kullanıcı "Thermal scanner" (com.zirodiv.android.ThermalScanner) videosu attı: kilitli renkler dahil hepsi eklensin, nereye tutarsa orayı göstersin, bütün programlarda çalışsın. Videoda ses yok.
- O uygulama kendi açılışında "INFRARED CAMERA SIMULATOR" yazar: görüntünün parlaklığını boyar, ısı ölçmez. Bizde ayrım adla durur: 🌈 Termal renk (fotoğraf) = parlaklık; 🌡 Termal °C = Landsat ölçümü (~100 m).
- Paletler: videoda görülenler ekrandan okundu (Thermal, Thermal 2, Mono, Two color, Five color, Heat map; Fire & Ice kısmen). Iron man, Rainbow, Predator, Neon videoda görünmedi; renkleri adına göre kuruldu.
- "Thermal scan" sürgüsü: renkler kayar, uçta başa döner (videoda beyaz düğmenin siyaha dönmesinden). "Auto"nun orijinaldeki işi videoda denenmedi; bizde Otomatik = %1–%99 aralığı açar.
- SINANDI (araclar/test/tr1.py): kullanıcının uydu karesi, 9 uydu programı, HEPSİ, sahte kamera, video, mp4 kaydı. SINANMADI: gerçek telefon kamerası ve feneri.

## 31.12.2026 — s334: 🌳 Ağacın altına bak (agac.js altGor)
- Kullanıcı: "ağaçları silmişsin de altında bir şey gözükmüyor". Doğru: s330'daki doldur() çevrenin rengiyle bulandırıyordu, gerçek görüntü değildi. KALDIRILDI, geri konmasın.
- Yeni: Esri Wayback'te bu yerde değişen en çok 14 sürüm → kayma düzeltme (NCC < 0,2 ise o çekim kullanılmaz) → yeşil olmayan açık yerin gerçek pikseli (sarı), yoksa fotoğraf olduğu gibi (yeşil). Çekim günü künyeden.
- 38.849055, 66.584626: künyesi okunan 4 çekim 25.08.2018, 13.05.2019, 19.04.2023, 14.04.2025 — hepsi yapraklı mevsim; 7 sürümün künyesi okunamadı.
- Test: araclar/test/ag1.py (yapay).
- s335: arşiv karosu 19'da 404 veriyordu → 18, 17…'ye düşer; uyum: tepe belirginliği de sayılır (r ≥ 0,15).

## 31.12.2026 — s336: 🗻 kabartma + harita katmanları, bütün uydu programlarında
- Kullanıcı CalTopo videosu attı (39.245473, 66.896091; Shaded Relief Terrain 29 / 100 / 61, Enhanced, Recreation Ski / Mountain Bike): "uydudan araştır demedim, programlara ekle"; "telefonda da bilgisayarda da".
- HATA BULUNDU: 🗺 Harita sekmesi yol isimleri (Overpass, 52 sn'ye kadar) inmeden hiçbir şey göstermiyordu. Şimdi kabartma hemen gelir (X.ara), çizimler sonra eklenir; yollar önce Esri karosundan. Overpass 3 sunucu, sırayla başlar.
- Kabartma orijinal gibi düz saydamlık (0–100). Normal, Güçlü, Arazi (gri, yumuşak), Renkli (eski "Arazi"). Panelde en üstte.
- Patikalar: yürüyüş / dağ bisikleti / kayak (Recreation karşılığı). Alan: 10 m … 5×5 km.
- harita.html (ÇEKİM HARİTASI 57): UYH bağlayıcısı ile Araçlar, Foto renk, Termal, çekimlerin altında. 3D arazi orada YOK.
- HEPSİ 9: 12 yeni pencere, "🗻 Kabartma + harita" düğmesi.
- SINANDI: araclar/test/k336.py (yapay veri; 10 program, 1366 ve 412 px, Overpass cevapsız: ilk görüntü ≤ 0,6 sn, 0 hata), HEPSİ 9 pencere. Bilgisayar bağlı değildi: Documents\GPR OTOMATIK\site GÜNCELLENMEDİ.
- Kullanıcı: koordinat atınca yeri nasıl bulduğunu SORMA.

## 31.12.2026 — s337: kullanıcı "terrain nerede" → kabartma düğmesi Arazi → Terrain; CARTO anahtar istiyor ("API key required") → Yollar = Esri World_Street_Map.

## 31.12.2026 — s338: Terrain çıkmıyordu
- Kullanıcı fotoğrafı (UYDU TEK 25, 38.849055, 66.584626, zum 17; Terrain %98 + Ağaçsız toprak + bütün katmanlar + Karma): ekranda hiçbir şey yok. Sebep: Ağaçsız toprak (s3.opengeohub.org, 90 sn'ye kadar) inmeden ve eğim / güneş hesabı bitmeden ilk resim konmuyordu.
- Şimdi: önce normal yükseklik, ağaçsız inince değişir; 12 sn'de gelmezse 5 dk normal yükseklik. Her katmandan sonra resim yenilenir. Düz yerde kabartma en çok ×6 büyür (sayı altta). Durum yazısı panelin altında sabit.

## 31.12.2026 — s339: Özbekistan katmanları + gözle görülmeyen yerler
- Kullanıcı: CalTopo'nun Amerika'ya özel katmanlarının (tapu, orman…) yerlisi ve eski mezarlık / açılıp kapatılmış yer arama. Yer: 🧭 Araçlar → 🗺 Harita; HEPSİ'de "🇺🇿 Parsel + orman" ve "🕵 Gizli yerler".
- yerli.js (katmanlar), mezar.js (mezar sırası dokusu), pmt.js (PMTiles okuyucu). Parsel = uydudan çıkarılmış tarla sınırı, tapu kaydı değil. Resmî kadastro: open.ngis.uz (yalnız geçiş düğmesi).
- Mezar dokusu gerçek fotoğrafla: 6 mezarlıktan 2'si bulundu, 6 boş yerde 0 işaret. Kapatılmış yer yapay denemede: boş ve hâlâ duran = 0; 1,8–2,7 m çukur bulundu. Her nokta kendi geçmişinin ortancasıyla karşılaştırılır.

## 31.12.2026 — s340: gizli yer araması gerçek yerde denendi, yanlışlar elendi
- s339 canlı deneme: 🕳 mezarlıkta (39.21508, 66.74965) 12 yer, hepsi aynı gün (15 Haz 2024) = ot/ışık farkı. Artık bir günde 3'ten çok yer çıkarsa o gün sayılmaz, en az 4 çekim günü gerekir.
- 🔎 39.246829, 66.897842 (bağ sıraları) ve 39.214367, 66.751384 (ev yanı bahçe) yanlıştı: yeşil benek (yo > .015), evden 32 m'ye kadar olan ve tek fotoğraftaki 600 m² altı lekeler elenir.

## 31.12.2026 — s341: bağ sırası iki fotoğraftan birinde yeşilse elenir (39.246946, 66.897880 yanlıştı); arşiv günü sorgusu tekrarı paralel.

## 31.12.2026 — s342: OpenFreeMap karolarında bölünen mezarlık/arazi alanı birleştirilir (39.21508, 66.74965 tek mezarlık, 3 sayılıyordu).

## 31.12.2026 — s343: çığ katmanında yükseklik karosu ek yeri düz çizgi yapıyordu (39.29, 66.93, zum 13); dikis() eler.

## 31.12.2026 — s344: Netleştir + ağaç altı hızlı
- Kullanıcı (HP, UYDU TEK 31, 38.849829, 66.583604, 400×400): "çok bulanık", "çok yavaş geliyor".
- Kaynak: burada en net fotoğraf Bing z19 (≈23 cm/piksel, gerçek ayrıntı daha kaba); Esri daha bulanık. Yapay zekâyla ayrıntı uydurulmadı: netles = Richardson–Lucy + TV, kendi pikselinde, sonra Lanczos. Foto renk'te varsayılan açık; iz arayan süzgeçler (g: "iz") ham fotoğrafta çalışır.
- Ağaç altı: arşiv z18'den başlar, eksik karede beklemez, 6 çekim birden, aynı resim bir kez, en çok 4 çekim, sonucu beklemeden fotoğraf gösterilir.
- s345: 16–23 sn'nin çoğu künye (SRC_DATE) sunucusunu beklemekti; tarih artık arkadan yazılır.

## 31.12.2026 — s346: Araçlar hızlandı + 🧱 eski köy
- Kullanıcı: UYDU TEK 31 çok yavaş açılıyor, donuyor; köyünde (38.862306, 66.569553) mezarlık ve eski yer var, program göstermiyor.
- Hız: her katman kendi tuvalinde saklanır (KAT), birlikte iner, tuval PNG'siz haritaya konur (svgOverlay), ağır hesap isci.js (Worker). 4× yavaş işlemci denemesi: kapat 982→68 ms, yine aç 1779→82 ms, mezarlık dokusunda en uzun donma 13 sn→0,3 sn (araclar/test/hiz.py).
- Esri burada zum 18–19'da "Map data not yet available" gri karosu veriyor; arama onu fotoğraf sanıyordu. Artık atlanır, bir alt zum kullanılır.
- 🧱 dvr: MEZAR.duvar(): 1–3 m enli, en az 10 m parlak çizgi, yönü çeşitli ve sık → eski duvar. Koyu çizgi oranı ≤ .5 (kaya, bahçe .6–1.2), bugünkü evler (VIDA bina) çıkarılır. 12 kontrol fotoğrafında 0, köyde 6 fotoğrafın 5'inde bulur.
- Yan yana kısa sıra (mezar sırası) araması denendi, güvenilir çıkmadı, konmadı. Köydeki mezarlığın yeri kullanıcıdan öğrenilecek.

## 31.12.2026 — s347: bildiği mezarlıklar
- Kullanıcı köyünde iki mezarlığı gösterdi: 38.86237, 66.56961 (çimin ortasında ~45 m çıplak açıklık, kenarında çukurlar) ve 38.86497, 66.56489 (14–18 m iki uzun tümsek, yanında taş halkalar). BM listesinde; kendi işaretleri ar_mezarlar.
- ◯ aciklik(): çimle çevrili çıplak yuvarlak ≥27 m, ev yanı sayılmaz. Uzun tümsek araması her fotoğrafta 10–20 yanlış verdi, konmadı.
- Kullanıcının fikri: şpargalka — bilinen mezarlıklar termal / renk / parmak izinde ölçülür (araclar/test/spar.html).

## 31.12.2026 — s348: 📒 şpargalka (kullanıcının fikri) → NOTLAR/SPARGALKA_MEZARLIK.md; yerli.js msp katmanı.

## 31.12.2026 — s349: NASA NISAR her uydu programında
- arac.js KAY.ni (niTarih = CMR listesi + 12 günlük denemeler, niResim = GIBS WMS, niAl = son 12 tarih ortalaması "ort"). 🧭 Araçlar → 🛰 Uydu → "NASA NISAR radar · 20 m".
- HEPSİ: f_nisar, f_nisara, f_nisarc, f_radar1 pencereleri + "🛰 NASA + radar" düğmesi. Deneme: araclar/test/ni349.py.
- Günlük sıcaklık geniş ekranda "çok uzaktan bakıyorsun" deyip boş kalıyordu (sınır 200 km) → günlük uyduda 1200 km.

## 31.12.2026 — s350: yan düğmeler
- Kullanıcı fotoğrafı (Alfa, UYDU TEK içinde ORBİTRA): sağ alttaki düğmeler ekran dışında, adları yok. Harita yüksekliği ~400 px kalıyor.
- uydu_ek.js: #ekB (sağ) + #ekL (sol) ızgara; #sagB/#solB/.uyDon içindekiler buraya taşınır, AD tablosundan ad yazılır, kon() sıra/boy hesaplar.
- uc_arazi.js: .kenS / .kenC — Leaflet kenar düğmeleri sığmazsa yan sıraya geçer (UYDU İZ'de #sheet, ARAZİ'de #tamH hesaba katılır).
- Denemeler: araclar/test/dug350.py, genel350.py, bas350.py.

## 31.12.2026 23:30 — s351–s352: 🛩 UYDU LİDAR (uydu_lidar.js)
- Kullanıcı: "Proton için de yaptın güzel, uydu için de bir tane yap demiştim". Dağınık parçalar (fotoğraf kabartması, ağaçsız yükseklik) tek düğmede toplandı: her uydu programında 🛩 Lidar, HEPSİ'de 🛩 UYDU LİDAR.
- İnce kabartma = arşivdeki ayrı çekimlerin (en çok 9) ayrıntı ORTANCASI; yükseklik ölçümü değildir. Yükseklik = GEDTM30 (30 m). Ağaç = CHMv2.
- HAM uydu lazeri araştırıldı: köy çevresinde CMR'de 55 ICESat-2 (ATL03 v007) + 31 GEDI geçişi var. OpenAltimetry API tarayıcıdan okunmuyor (CORS yok). SlideRule Kasım 2026'dan beri GitHub girişi istiyor. Dolanılmadı; kullanıcı girişle isterse eklenebilir.
- Deneme: araclar/test/ld351.py (10 program × 2 boy).

## 31.12.2026 23:55 — s353: 🔴 gerçek uydu lazeri (lazer.js)
- Kullanıcı: "Süpersin… hepsini yap, benden sormadan yap". ICESat-2 eklendi: 🛩 Lidar → 🔴 Gerçek uydu lazeri.
- SlideRule girişi bizim siteden YAPILAMIYOR (login.slideruleearth.io yalnız kendi sitelerine izin veriyor; CORS + redirect listesi). Dolanılmadı.
- Çalışan yol: OpenAltimetry açık API'si (giriş yok). CORS yok → bağlantı dosyayı indirir (Content-Disposition), 📂 ile açılır. 31.12'de canlı görüldü: ATL08 2025-12-14 iz 1385 → 200, ATL08_2025-12-14_t1385_….csv (dosyanın içi okunamadı).
- Sütun adları IceSat2R testinden (ATL08); ATL03 için esnek eşleme (lat/lon/height/confidence/beam).
- SINANDI yapay: 1,2 m tümsek → 1,19–1,26; 0,8 m çukur → 0,79–0,95; yamaçlı düz yerde en çok 0,31 m (araclar/test/lz353.py). SINANMADI: gerçek NASA dosyasıyla açma, gerçek ATL03 sütun adları. GEDI eklenmedi (açık servisi yok).

## 31.12.2026 — s354
- Lidar görünümü çok yakında (5 m ölçek) piksel arasından kıvrım uyduruyordu → en az 280 m hesaplanır (genis()).

## 31.12.2026 — s355
- tekrar(): çekimler arası sapma / ortanca oranıyla, çoğunda aynı yerde durmayan ayrıntı silinir.

## 31.12.2026 — s356
- s355 tekrar() GERİ ALINDI: yapay veride iyi, gerçek köyde izlerin kenarına basamak ekledi. Yerine mp < 0,35 iken en ince bant 0,3 ağırlık.

## 01.01.2027 — s357
- CHMv2 ağaç katmanı Esri fotoğrafından 9 m kayıktı (39.2455, 66.8961). AGAC.net: kayma (±18 m, koyuluk-boy uyumu) + kenar fotoğrafın pikselinden. Uyum < 0,22 ise dokunmaz. Lidar, foto_renk agacSil, arac aga kullanır.
- Tepe / çukur: çevre 60 m, cevre() ekran dışından da alır; esY çizgileri 2 kat tuval; uçlarda metre. Kaynak yine GEDTM30 30 m.

## 01.01.2027 — s358
- Işık yönü: arazi ve ince iz ayrı gölgelenir, kenar koyuluğu yönden bağımsız (kullanıcı videosu: ışık dönünce duvarlar siliniyordu).
- Lazer: ATL03 JSON biçimi gerçek veriyle görüldü (köy, 2026-01-10 iz 417: gt3l, gt2l; satır = [enlem, boylam, yükseklik]). Doğrudan okuma denenir (dogrudan), CORS yoksa indirme yolu kalır.
- GitHub robotu (Actions ile lazer_veri) kurulmadı: güvenlik ayarı durdurdu, kullanıcının açık izni gerekir.

## 01.01.2027 — s359
- Telefon (harita ≤ 640 px): sağ üst düğmeler .serS şeridi, kaydırılır (uc_arazi.js diz). Lidar: ikiKat (yakında / telefonda 2 kat), ağaç = yeşil tonlu gerçek fotoğraf, lid katmanı jpeg.
- NASA OpenAltimetry tarayıcıdan doğrudan OKUNMUYOR, canlı doğrulandı (CORS yok).

## 01.01.2027 — s360
- 🤖 lazer robotu (.github/workflows/lazer.yml, kullanıcı sohbette onayladı): push / haftalık / depo sahibinin "lazer enlem, boylam" başlıklı isteği → lazer_veri/<enlem>_<boylam>.json. Site HAM (raw.githubusercontent) üzerinden okur.
- lidar_sakla.js: bakılan yerler IndexedDB (son 30), internet yokken hesapla() saklı yeri açar.

## 01.01.2027 — s361
- Kullanıcı: yeşil ağaçlar lidarın üstünü kapatıyor, bulanık. Artık hafif yeşil + ince çerçeve, düğmeyle kapanır (P.agc). boy() ara değerli; küçük yerde kayma 800 m geniş yerden (net ky).
- Robotun ilk kullanıcı isteği (issue 1, 40.8449 66.5999) 3 dakikada başarıyla bitti.

## 01.01.2027 — s362
- altGor parçalarının ek yeri lidarda sahte basamak çiziyordu; ağırlıklı karışım + ek yerinde söndürme.

## 01.01.2027 — s363
- farkO: iki ölçek (60 / 150 m) + iki yan sınaması. Köydeki yuvarlak tepe (38.84905, 66.58486): 5 geçişte de düz zeminden ~6,5 m yüksek, güney dibi 0,5–0,7 m alçak; kuzey dibindeki mavi sahteydi.

## 01.01.2027 — s364
- tepe_olc.js: lidar ekrandaki tepeleri kendisi ölçer (yükseklik, boy × en); lazer geçmişse yükseklik lazerden. Yapay 6,5 m / 95 m → 6,6 m / 103 × 100 m; düz gürültü ve sırtta tepe çıkmaz.
- Kullanıcı: kapatılmış yeri nereden bulacağım → lidar paneline 🕳 kap ve 🧱 dvr düğmesi (Araçlar haritasını açar). Ağaç çerçevesi varsayılan kapalı.
- s365: lazer 2+ geçişte < 1,5 m görürse tepe listeden düşer (38.848895, 66.586116 yanlış tepeydi).

## 01.01.2027 — s366: 🧊 3D VISUALIZER
- Kullanıcı: "OKM'nin 3D Visualizer'ını bizim programlara ekle" (ayrı program değil). Özellikler üreticinin belgesi ve eski kılavuzdan çıkarıldı; ekran, simge ve kod kendimizin.
- visualizer.html (ekran) + viz_hesap.js (sayı) + viz_ekran.js (3D) + viz_ac.js (programlardaki düğme: ölçülen veriyi iframe'deki VIZ.ekle'ye verir). Programların kendi ekranına dokunulmadı.
- Derinlik: GPR = süre × toprağın hızı; GR-4 = DIPOL ya da iz genişliği ÷ 1,53 (gr4.html ile aynı), istenirse G-Portal formülü; Proton = KÜRE+ tgDerin (yalnız programdan açılınca). Toprak tipi manyetik izin fizik derinliğini değiştirmez, GPR'ı ve G-Portal formülünü değiştirir.
- SGY doğrudan açılınca: dewow, arka plan, göç (hiperbol toplama), zarf. Hedef: gürültünün 5 katı ve ortanın 2 katı; yan izler elenir.
- Yapılmadı: OKM cihazlarının kendi dosyası (.v3d / .okm) — örnek dosya yok.
- Deneme: node araclar/test/viz366.js, araclar/test/viz366.py (tarayıcı).

## 01.01.2027 — s367: VISUALIZER 2, gerçek dosyalarla (HP, DESKTOP-PT9UQ38)
- Supa yönü GR-4 (metal E6): ilk sürüm KAÇIRDI, köşedeki eğimi (C1) hedef saydı. duzlem() + zayiflar() eklendi: şimdi F3 −4 ve E6 +4 "zayıf" çıkıyor. Zayıf yalnız belirgin hedef yokken listelenir (gr4.html kuralı).
- 5x5 beton → D1 (123,81), 10x10 → E5 (134,75): KAYITLAR.txt ile aynı.
- GPR 09.11.2026 y1–y7 (TEST GPR  CEKIM/GPR TEST UCHUN), zigzag: hat 2–5'te y 5,95 / 5,65 / 5,55 / 5,30, d 0,65–0,70 m (hız 0,1): çizgisel iz. Kasım 7 hat kiralık işteki plastik boru olabilir (kazı ~1 m) — kullanıcı doğrulamadı.
- Proton 16386 noktalı küre: 2° ızgarada boş göz kalıyordu, ≥4 komşudan kapatılır.
- Tork: hat boyu iz sayısından geldiği için ortancası alınır.

## 01.01.2027 — s368: 🕳 kazılmış / kapatılmış yer
- Kullanıcı: "açılıp kapatılmış, kazılmış, gömülmüş yerleri arıyorum"; 40.26427, 66.99208'de eski arama "çekimler birbirine oturmadı" diyordu.
- Sebep: bütün çekimler tek (son) çekime oturtuluyordu, mevsim değişince uyum düşüyor. kazi_iz.js: en benzeyen çekimden zincirle bağlar (bagla), her günde pürüz ölçer (puruz), zaman çizgisinden ka / ye / es ayırır (hesap). Engebede çekimler yer yer 6–7 m oynar.
- Gerçek örnek: 40.26378, 66.99069 çevresi, 4–5 m çukur: 2014'te yok, 2017–2022 açık, 2024'te kapanmış. 7 yarık ve iki halka 2014'ten beri duruyor.
- "es" taş ve çalı da olabilir; kesin kazı denmez. Yapay arşivde (6 gerçek doku) yanlış "ka" çıkmadı.

## 01.01.2027 — s370
- kazi_iz.js: 2020 ve 2022 yayınları aynı çekimdi, o gün parlayan kayalar "kapatılmış" çıkıyordu (40.264, 66.988 çevresi 15+ sahte). Uyumu ≥ 0,62 olan iki yayın bir sayılır. ka / ye için içi gölgeli çukur şartı (gol ≥ 1).
- Gerçek çukur 40.26371, 66.99071 kalıyor; kazısız 6 yapay arşivde ka / ye yok; kaya, tarla, bozkıra eklenen 9 çukurdan 6'sı bulundu.

## 01.01.2027 — s371
- Kullanıcı: "arazi yüksekliği ve fotoğraf iniyor" çok yavaş. Ölçüldü (araclar/test/hiz371.html): geotiff.js GEDTM30 açılırken 2,54 MB fihrist indiriyordu (bulut tarayıcıda 3,5 sn), sonra veri. cog.js yalnız gereken kaydı ve kareyi okur, kareyi Cache "gpr-arazi" içinde saklar. Arşiv karoları "gpr-arsiv" içinde.
- Lidar: kabartma yüksekliği beklemez, saklı yer önce açılır, ağaç en çok 9 sn beklenir.
- yil.js: 📅 yıl yıl pencere. data-yil düğmeleri uc_arazi.js'de dinlenir.
- s372–s373: büyük resim, doğal renk (sapma atılır), yıl yıl düğmesi Araçlar panelinde durum yazısının üstünde (.yl), sonuç yoksa ekranın ortası.
- Canlı: 40.2642, 66.9916'da üç kazı 6 ayrı çekimde (14 Eyl 2010 – 27 May 2024) yan yana geldi.

## s374–s376 (01.01.2027) — 🕳 KAZILMIŞ YER: tek düğme
- İstek: "Ayrıyeten bir şeyler girip öyle böyle yapmam gerek olmaz; sen işaretleyip kırmızı mavi yazmışsın" → tek basışta işaretli harita + renkli numaralar + yakın resimler + altta yıllar (`yil.js` `K.YIL.rapor`).
- s375: çekim gününü veren sunucu takılınca arama bekliyordu → gün en çok 5 sn beklenir (`gunC`), sonradan gelen gün başlığa ve yazıya işlenir.
- s376 (`kazi_iz.js`): bitişik hendekler eşik yükseltilip ayrılır; önceki yıl aynı şekil varsa (`benzer` ≥ 0,60) yeni kazı sayılmaz (tarla sınırı, yol); geniş çukur "sonradan açılmış" değil "eski, duruyor" olur; konum en yeni çekime göredir.
- Gerçek 7 çekimle deneme (40.2643, 66.9921): 🔴 1 (40.26374, 66.99072) · 🟡 5 (büyük çukur, yuvarlak çukur, iki eski çukur, hendekler). Yapay 6 kazısız arşivde 🔴/🔵 yok; yapay 12 çukurdan 4'ü bulundu: küçük ve silik olan kaçabilir.
- s377 (`kazi_iz.js`): programın sitede gördüğü 6 gerçek çekim `araclar/test/cekim376.html` ile alındı, onun üzerinde ayarlandı. Yeni: sıra sıra çukur (`sira`), hendeklerin bütünü, geniş çukur; tarla sınırı "eski kazı" sayılmaz. Sonuç 🔴 4: 2010'da açık çukur sıraları (yaklaşık 40.26477, 66.99466 · 75 m ve 40.26519, 66.99434 · 52 m; 2017'de kapalı), 40.2637, 66.9907 ve 40.2632, 66.9949 (Ağu 2017 + Eyl 2018 aynı noktada koyu leke, 2023'te yok; çukur mu duran araç mı yerinde bakılmalı) · 🟡 6.

## s378 (01.01.2027)
- Robot: bütün geçişler bitmeden sonuç vermiyordu → her geçiş yazılır, 30 sn'de bir siteye gider (`bek` = kalan), takılan dosya sona kalır, 6'sı birden iner. Program isteği cihazda saklar (`ld_rob`), 15 sn'de bir sorar, robotun gerçek durumunu yazar. 40.26, 66.99 çevresindeki 8 kare önceden indirilir (`yerler.txt`).
- Yıl yıl artık ayrı ekran değil: `K.YIL.alt(har, la, lo)` haritanın altında; koordinat yazınca kendisi başlar (UYDU TEK, HEPSİ). "⛶ Büyük" eski tam ekran.
- `kazi_iz.js`: aynı çekimin kopyaları hizalamayı bozuyordu; sürülen tarlada benzeri olmayan çekim yerinde kalır; eski tek-gün yöntemi işaret koymaz. 40.237273, 66.996566: yanlış 1 (40.235742, 66.997587 tarla kenarı) gitti, iki gerçek çukur bulundu: 40.23732, 66.99660 ve 40.23767, 66.99641.
- s379: `cizgi` ölçüsü (13 m çevrede yön birliği ≥ 0,55) tarla kenarını ve yolu eler.

## s380 (01.01.2027) — 🖼 lazerden resim
- İstek: lazer yalnız kırmızı-mavi çubuk veriyor, çekim sonucu gibi resim olsun → `lazer_resim.js` (`K.LRES.ciz/goster`): 1,6 km'lik renkli harita + 3D (30 m'lik toprak yüksekliği, lazerin ölçtüğü farkla düzeltilir), altında en yakın 3 çizginin kesiti (yalnız ölçülen yerler dolu, arası boş; tümsek/çukur metresi ve koordinatı). Bulutlu parça (haritadan 7 m'den çok ayrılan) atılır. Lidar panelinde kendisi çizilir.

## s381 (01.01.2027) — lazer CSV
- Lazer resmi ekranında: 📄 CSV ölçümler (yalnız lazerin ölçtüğü noktalar: enlem, boylam, x, y, yükseklik, çevreden fark, tarih, ışın), 📄 CSV yüzey (x_m;y_m;deger, 8 m), Surfer GRD. 3D VISUALIZER okuyucusu ikisini de açtı.
- Lazer yer altını ölçmez; bu CSV'den çıkan "derinlik" yer altı derinliği değildir. STÜDYO'nun G-Portal formülü bu veriye uygulanmamalı.
- Gölge denemesi (40.2373, 66.9966'daki iki çukur, 23 Eyl 2018): koyu şerit K–G ort. 2,4–2,5 m, güneş ~45–48° → derinlik en çok ~2,5 m; öteki günler tutarsız (koyuluk yalnız gölge değil), kesin ölçü sayılmaz.

## s382 (01.01.2027) · resimler haritanın üstünde
- Kullanıcı: "39.276966 66.590235 … iyicene işle … lazerin geçtiği yollar resmini at ya da programda göster"; "liderin şeyleri gibi tam üstünden otursun, o resimler de bu ekranda otursun, başka ekran açmasın".
- yil.js: harita altı penceresinde yıl resmine dokununca `ykKoy` o yılın Wayback fotoğrafını haritaya tam yerine koyar (pane yilkat 360), sarı yazı ya da aynı resim kaldırır. `data-yil` düğmeleri de harita varsa aynı pencereyi açar (`alt(har, la, lo, liste)`). "Büyük" düğmesi kalktı.
- uydu_lidar.js: yeni katman `laz` (🔴 Lazer resmi, `LRES.kapla`), 🛤 Lazer yolları (`yolHar`; düz = ölçüm, kesik = ışın dönmemiş), `LIDAR.yollar(har, la, lo)` panel açılmadan çizer. Küçük resme dokununca tam ekran yerine haritaya oturur; indirme / CSV / GRD düğmeleri panelde.
- Sınama: araclar/test/ust382.py (39.215, 66.7505 gerçek lazer verisi).
- 39.276966, 66.590235 gözle bakılan yerler: 39.27825, 66.58774 tarlada çukur (2017 çekiminden beri, 2014'te yok, 2026'da duruyor); 39.27492, 66.59106 açık renk toprak atılmış çukur (2022'den beri); 39.27780, 66.58905 ve 39.27773, 66.58949 sürülmeden bırakılmış koyu izler (2014–2022 var, 2023'ten sonra sürülmüş).
- s383: lazer resmi 7 km genişliğe kadar ekranı kaplar; tarih yazıları ayrı katmanda. Canlı bakıldı: 39.276966, 66.590235 · en yakın lazer çizgisi 420 m doğuda (13.10.2024). Programın 1 (gölet köşesi), 3–4 (bina / yar), 10 (derin yar) işaretleri gözle bakınca kazı değil.

## s384 (01.01.2027) · tarama sonucu görünür
- Kullanıcı (39.279444, 66.593841; 400×400; Alfa değil HP): "işlem bitti ama neticesi yok, resimleri nereye gizledi". Sebep: "En az 4 yöntem" saklı seçimi 3 ortak yeri gizliyordu; yöntemlerin "6 yer" yazısına dokunulmuyordu; Arazi Tarama 5 dakikada kesilince biten okumalar da kayboluyordu.
- uydu_tek.html: `enGor` eşik sonuç varsa inmeden boş kalmaz, `TEK` tek yöntemi gösterir, `resimle` yerleri haritaya sığdırıp `UCA.yilAlt` ile yıl fotoğraflarını alta dizer. Sınama: araclar/test/sonuc384.py

## s385 (01.01.2027) · casus uydu fotoğrafları (CORONA)
- Kullanıcı: "Amerika'nın uydu casus fotoğraflarını da ekle, hepsine"; "Özbekistan'ın neresinde koordinat girdiysem orayı açacak olsun".
- Kaynak: CAST Corona Atlas (Univ. of Arkansas / USGS, CC BY-SA 4.0), WMS https://geoserve.cast.uark.edu/geoserver/corona/wms. Özbekistan'da geçişler: 1010-1055 (Eyl 1964), 1010-2071, 1011-1039 (Eki 1964), 1023-1055 (Ağu 1965), 1043-1103 (Ağu 1967), 1109-1024 (Mar 1970), 1110-1089 (May 1970), 1115-2137 (Eyl 1971). Şerit şerit, aralarında boşluk var: 39.279, 66.594 boşlukta (39,21–39,50 arası, boylam 66,6).
- casus.js `CASUS.bul`, casus/liste.json (dolu yer maskesi, 0,02°), robot: .github/workflows/casus.yml + araclar/casus/liste.py.
- Kalan yerler için yol: USGS EarthExplorer / M2M (hesap + belirteç gerekir, taranmamış kare 30 $, konum hatası 1–10 km, elle oturtma gerekir).
- s386: 1043-1103 (Ağu 1967) bant bant alındı, liste 8 geçiş. Canlı: 38.862306, 66.569553 Ekim 1964 fotoğrafı yerine oturdu (gölet ve köy bugünküyle aynı yerde, gözle kayma az).

## USGS casus arşivi (1 Ocak 2027, sürüm 386 değişmedi)
- Robotlar: `casus_usgs.yml` (liste → `casus/usgs.json`, 45.906 kare, 2.137 ücretsiz görünen), `casus_izin.yml` (indirme izni denemesi). Anahtar GitHub Secrets `M2M_TOKEN` içinde (e-posta + anahtar birlikte).
- Giriş çalışıyor, izin yalnız `user`; `download-options` 403. İndirme izni başvurusu 1 Ocak 2027'de gönderildi ("Request Created"), onay bekleniyor.
- Onaydan sonra: önce 39.279444, 66.593841 (21 kare, 1962–1970), sonra 40.8449, Taşkent, Termiz.

## s387 (01.01.2027) · casus uydu HEPSİ BİR ARADA'da
- Yeni sohbette devam. USGS indirme izni cevabı henüz yok (bağlı Gmail'de görünmedi; bağlı kutunun alisherdubai7 olup olmadığı belli değil).
- uydu_ek.js: Eski yıllar açıkken başka koordinata gidilince casus listesi eski yerde kalıyordu → `casusAl` + `H.oynadi` ile 0,5 sn sonra yenilenir; Landsat çekim tarihi de 0,02°'den uzağa gidince yenilenir. Casus yoksa "Bu yerde casus uydu fotoğrafı yok".
- HEPSİ 56: `f_casus` penceresi (foto_renk.html?sade=casus) ve hazır düzen "🕵 Casus 1964–71" (casus + yakın net). Yıl düğmeleri yere göre kendisi çıkar.
- ORBİTRA'daki casus kaynağı canlıda bakıldı (Şehrisebz, Ağu 1967), fotoğraf geliyor.
- Sınama: araclar/test/casus387.py
- s388: casus penceresi en çok 16. yakınlıkta açılır, sarı kutu yandaki pencerenin yeri (18. yakınlıkta fotoğraf yalnız bulanık kare görünüyordu).

## s389 (01.01.2027) · köy mezarlığı testi, bütün alan taranır (DAL: mezar-pencere, main'e alınmadı)
- Test (canlı site, bulut tarayıcı, UYDU TEK 73 → Araçlar → 1×1 km, köy 38.862306, 66.569553): 🔎 mezar sırası yok · ◯ açıklık 1: 38.862371, 66.569612 (1. mezarlığa 0,2 m; ama aciklik() bu yerden öğrenilmişti, bağımsız kanıt değil), 2: 38.860198, 66.572888, 3: 38.859492, 66.570173 (ne olduğu bilinmiyor) · 📒 çok benzeyen 0, az benzeyen 1 (köy evlerinde).
- 2. mezarlık (38.86497, 66.56489) köy koordinatından aranınca ortadaki 700 m kutunun dışındaydı. Ortalanınca da 📒 yok, 🔎 yok, ◯ yok; 🧱 en yakın bölge 38.864160, 66.565306 (~95 m, merkez). Fotoğrafta: çimde açık renkli taş halkalar (~20–25 m) ve uzun açık tümsekler.
- Düzeltme: yerli.js parca(): mzd / dvr seçilen alanı 2×2 parçaya böler (açıklık, duvar 700 m → 1,4 km; mezar dokusu 420 m → 840 m), kenarda 25–45 m bindirme, sonuçlar birleşir. 1×1 km'de iki nokta da aranan yerin içinde. Süre ~4 kat. Sınama: node parca_test (yalnız parça hesabı; canlı sitede denenmedi, dal yayında değil).
- Kalan: taş halka / uzun tümsek araması yok. Önceki uzun tümsek denemesi (s347) fotoğraf başına 10–20 yanlış vermişti.

