/*
  PI RUBEZH TIPI - basit PI dedektor (Arduino Nano)
  SURUM 2.2  (30.12.2026)  - Arduino UNO ve Nano ikisinde de calisir (pinler ayni)

  Senin elindekilerle: 12 V aku, 38 cm bobin, Cobra 5500 kutusu ve paneli.
  Cobra panelindeki dugmeler soyle kullanilir:
    ON/OFF anahtari ........ acma / kapama (elektrikle, koda girmez)
    BALANCE butonu ......... SIFIRLA  (D2)  -> o anki topragi "sifir" yapar
    SENSE dugmesi .......... HASSASIYET (A1)
    SOUND dugmesi .......... SES (elektrikle, buzzer ile seri)
    YUKARI / ASAGI butonlari HEDEF BOYUTU 1..5 (D5 / D6)
                             1 = her seye oter, 5 = sadece buyuk hedef
                             kac bip duyarsan o kademe. Kapatinca unutmaz.
    8 LED (GOLD..WATTER) ... sinyal gucu cubugu (maden turunu GOSTERMEZ)
    yesil SIGNAL LED ....... yanik = calisiyor, yanip soner = aku zayif

  Diger baglantilar:
    D9  -> TC4426 giris 2 ve 4 (bobin darbesi; HIGH = bobin acik)
    A0  <- alici kart cikisi (NE5534, 10k/10k ile 5 V'a kaydirilmis)
    D3  -> 1k -> 2N2222 -> buzzer
    A3  <- aku voltaji (100k / 22k bolucu)
    LED cubugu: D4 D7 D8 D10 D11 D12 D13 A4    SIGNAL LED: A5

  Seri port 115200: her 0.1 sn "PI;sinyal;gecikme;hassasiyet;aku;gecSinyal;YAVAS/HIZLI"

  DEGISIKLIKLER:
    2.2 - UZAGI GORME: (1) erken ve gec ornek birlikte kullanilir. (2) sabit esik 6 -> 2;
          esik gurultunun altina inemez. (3) tugla filtresi KAPALI gelir, sadece tugla
          ogretilince acilir. (4) sabit duran hedef 2,4 sn yerine 10 sn sonra susar.
          (5) KENDI KENDINI KONTROL: acilista yukseltici cevap vermiyorsa 5 uzun bip.
    2.0.1 - HIZLI GECIS SESI: bobin hedefin ustunden hizli gecince bip bazen
          sessiz yaridan basliyor, zayif hedefi hic duyurmuyordu. Artik her yeni
          hedefte ses HEMEN baslar. Olcum, esik ve filtreler 2.0 ile ayni.
    2.0 - Aldigin parcalara gore: buzzer TMB12A12 (12 V AKTIF) -> BUZZER_AKTIF = 1.
          Aktif buzzer'da sesler bip hiziyla ayrilir: ALTIN = hizli cift bip,
          INCE = orta, KALIN = yavas uzun bip. Transistor KSP2222A (2N2222 ile ayni).
    1.9 - ALTIN ARALIGI SESI: 3 ayri ses. INCE = hizli sonum (folyo, kucuk
          parca), ALTIN = orta sonum (cift tonlu "di-du" sesi), KALIN = yavas
          sonum (bakir, gumus, buyuk kutle). ALTIN OGRET: bir altin yuzugun
          ustunde gezdirirken YUKARI butonunu 2 sn basili tut -> 3 bip.
          TUGLA FILTRESI DEGISTI: artik tuglaya "susmuyor", tuglanin sinyalini
          hesaptan CIKARIYOR. Tuglanin / kupun icinde ya da altinda metal varsa
          geriye kalan sinyal metale aittir ve cihaz oter.
    1.8 - TUGLA / SERAMIK FILTRESI: pismis tugla, kiremit, cömlek parcasi ve
          "sicak tas"larin icindeki demir oksit sinyali metalden farkli soner.
          Cihaz erken/gec ornek oranina bakip bunlari susturur.
          TUGLA OGRET: bobini bir tuglanin ustunde gezdirirken BALANCE'a
          2 sn basili tut -> o tuglanin "izini" ogrenir, 3 bip (yukselen).
          Hedef yokken 2 sn basili tutarsan filtre kapanir, 1 uzun kalin bip.
          Kapatinca unutmaz. Tahta zaten hic otmez (metal degil).
    1.7 - ZEMIN DEGISINCE OTOMATIK AYAR: topraktan betona, betondan asfalta
          gecince sinyal bir basamak gibi kayar ve oyle kalir. Gercek hedef ise
          ustunden gecince yukselip duser. Cihaz bu farki taniyor: sinyal ~2.5 sn
          ayni seviyede durursa "zemin degisti" der, kendini sifirlar ve iki
          kisa "tik" calar. BALANCE'a basmana gerek kalmaz.
          Not: icinde demir hasir olan beton metal oldugu icin yine oter.
    1.6 - PARAZIT AZALTMA: (1) 18 darbe = tam 40 ms ortalama, elektrik
          sebekesinin 50 Hz ugultusunu kendiliginden siler. (2) Otomatik
          gurultu esigi: cihaz arka plandaki titremeyi olcer, esigi kendisi
          yukseltir; cizirti yapmaz, elle ayar gerekmez. (3) Ani tek sicrama
          (bobin carpmasi, kivilcim) ses vermez, 3 ardisik okuma gerekir.
          (4) Ses yumusatildi. Sifirlamayi sadece ise baslarken ya da toprak
          cok degisince yaparsin; yol boyunca kendisi takip eder.
    1.5 - KABA AYRIM: her darbede 2 ornek (erken ve gec). Sinyal yavas
          sonuyorsa (buyuk / iyi iletken: bakir, gumus, buyuk kutle) KALIN ses,
          hizli sonuyorsa (kucuk / ince: folyo, kucuk parca, ince altin) INCE ses.
          Maden turunu kesin SOYLEMEZ; demiri ayiramaz.
    1.4 - guvenlik: D9 ile GND arasina 10 kΩ (acilista ve program yuklerken
          bobin kapali kalir). Datasheet kontrolu yapildi, kod ayni.
    1.3 - surucu cip TC4426 (TC4429 bulunamadi). Kod ayni, sadece baglanti
          resmi 2 degisti: 2+4 giris, 3 GND, 6 +12 V, 7+5 cikis.
    1.2 - Arduino UNO ile kullanim (elindeki UNO), kod ayni, pin isimleri ayni.
    1.1 - 12 V aku, P-kanal IRF9640 + TC4429 + ICL7660 (alinacak liste),
          Cobra 5500 paneli: BALANCE=sifirla, SENSE, YUKARI/ASAGI=hedef boyutu
          (5 kademe, EEPROM'da saklanir), 8 LED sinyal cubugu, aktif/pasif
          buzzer secimi.
    1.0 - ilk surum (24 V, N-kanal) - artik kullanilmiyor.
*/
#include <EEPROM.h>

const char SURUM[] = "2.2";

// Buzzer tipi: 0 = pasif buzzer / hoparlor (ses incelir)
//              1 = aktif buzzer (12 V'ta kendi oter) -> bip hizlanir
const uint8_t BUZZER_AKTIF = 1;          // senin buzzer: TMB12A12 (12 V aktif)

const uint8_t PIN_SIFIRLA = 2, PIN_SES = 3, PIN_YUKARI = 5, PIN_ASAGI = 6;
const uint8_t PIN_SENSE = A1, PIN_AKU = A3, PIN_SIGNAL_LED = A5;
const uint8_t CUBUK[8] = {4, 7, 8, 10, 11, 12, 13, A4};
const uint8_t GECIKME[5] = {12, 18, 25, 35, 50};   // us, kademe 1..5

const uint16_t DARBE_US   = 100;
const uint16_t PERIYOT_US = 2222;                  // 450 Hz
const uint8_t  ORTALAMA   = 18;               // 18 x 2.222 ms = 40 ms = 2 tam 50 Hz dongu
const float AKU_CARPAN    = (5.0 / 1023.0) * (122.0 / 22.0);
const float AKU_ZAYIF_V   = 11.6;                  // 12 V kursun aku

float taban = 0, tabanGec = 0; bool tabanHazir = false;
bool yavas = false;                    // true = yavas sonum (kalin ses)
uint8_t sinif = 0;                     // 0 = ince, 1 = ALTIN araligi, 2 = kalin
float altinOran = -1;                  // -1 = ogretilmedi (varsayilan aralik)
uint8_t kademe = 3;
float hassasiyet = 1.0, akuV = 12.6;
uint8_t ardisik = 0;
float gurultu = 2.0;                   // arka plan titremesi (otomatik)
float oncekiFark = 0, yumusak = 0;
float sonFark = 0, sonFarkGec = 0, sonEsik = 10;
bool kisaBasis = false;
bool tuglaAcik = false; float tuglaOran = -1;    // -1 = ogretilmedi, hesapla
float platoRef = 0; uint8_t platoSay = 0;   // zemin degisimi takibi
const uint8_t PLATO_SURE = 250;             // 250 x 40 ms = 10 sn
unsigned long sonSeri = 0, sonPot = 0, sonLed = 0, sonBip = 0;
bool ledDurum = true, bipDurum = false;
bool sesAcik = false;                       // 2.0.1: false = siradaki ses yeni hedefin ilk sesi

const uint8_t GEC_EK = 40;            // ikinci (gec) ornek: +40 us sonra
uint16_t sonGec = 0;
static inline uint16_t darbeVeOrnek(uint8_t gecikme) {
  ADMUX = _BV(REFS0);                  // AVcc, A0
  noInterrupts();
  PORTB |= _BV(1);                     // D9 HIGH -> TC4426 -> IRF9640 acik
  delayMicroseconds(DARBE_US);
  PORTB &= ~_BV(1);                    // bobin kapandi
  delayMicroseconds(gecikme);
  ADCSRA |= _BV(ADSC);                 // 1. ornek (erken)
  while (ADCSRA & _BV(ADSC)) {}
  uint16_t erken = ADC;
  delayMicroseconds(GEC_EK - 14);      // donusum ~14 us surdu
  ADCSRA |= _BV(ADSC);                 // 2. ornek (gec)
  interrupts();
  while (ADCSRA & _BV(ADSC)) {}
  sonGec = ADC;
  return erken;
}

uint16_t yavasOku(uint8_t pin) {
  uint16_t t = 0;
  for (uint8_t i = 0; i < 4; i++) t += analogRead(pin);
  return t / 4;
}

void bipler(uint8_t n) {               // kademe bildirimi
  for (uint8_t i = 0; i < n; i++) {
    if (BUZZER_AKTIF) digitalWrite(PIN_SES, HIGH); else tone(PIN_SES, 1500);
    delay(90);
    if (BUZZER_AKTIF) digitalWrite(PIN_SES, LOW); else noTone(PIN_SES);
    delay(120);
  }
}

void sesCal(float s, unsigned long simdi) {
  if (s <= 0) {
    if (BUZZER_AKTIF) digitalWrite(PIN_SES, LOW); else noTone(PIN_SES);
    sesAcik = false; bipDurum = false;
    return;
  }
  if (!BUZZER_AKTIF) {
    long f;
    if (sinif == 1) {                  // ALTIN: iki tonlu "di-du" sesi
      f = ((simdi / 90) % 2) ? 650 : 980;
      f += (long)(s * 10.0);
    } else {
      f = (sinif == 2 ? 180 : 1100) + (long)(s * (sinif == 2 ? 15.0 : 30.0));
    }
    if (f > 2500) f = 2500;
    tone(PIN_SES, f);                  // kalin = yavas, ince = hizli, di-du = altin
  } else {                             // aktif buzzer: yavas sonum = uzun bip
    long ara = (sinif == 2 ? 450 : (sinif == 1 ? 120 : 250)) - (long)(s * 6.0); if (ara < 30) ara = 30;
    if (!sesAcik) {                    // yeni hedef: beklemeden ot
      sesAcik = true; bipDurum = true; sonBip = simdi; digitalWrite(PIN_SES, HIGH);
    } else if (simdi - sonBip > (unsigned long)ara) {
      sonBip = simdi; bipDurum = !bipDurum; digitalWrite(PIN_SES, bipDurum);
    }
  }
}

void cubuk(float s) {
  int n = (s <= 0) ? 0 : 1 + (int)(s / 4.0);
  if (n > 8) n = 8;
  for (uint8_t i = 0; i < 8; i++) digitalWrite(CUBUK[i], i < n);
}

uint8_t basildi(uint8_t pin) {          // 0 = yok, 1 = kisa, 2 = uzun (2 sn)
  if (digitalRead(pin) != LOW) return 0;
  delay(25);
  if (digitalRead(pin) != LOW) return 0;
  unsigned long b0 = millis();
  while (digitalRead(pin) == LOW) { if (millis() - b0 >= 2000) { while (digitalRead(pin) == LOW) {} return 2; } }
  return 1;
}

void setup() {
  pinMode(9, OUTPUT); digitalWrite(9, LOW);
  pinMode(PIN_SES, OUTPUT);
  pinMode(PIN_SIFIRLA, INPUT_PULLUP);
  pinMode(PIN_YUKARI, INPUT_PULLUP);
  pinMode(PIN_ASAGI, INPUT_PULLUP);
  pinMode(PIN_SIGNAL_LED, OUTPUT); digitalWrite(PIN_SIGNAL_LED, HIGH);
  for (uint8_t i = 0; i < 8; i++) pinMode(CUBUK[i], OUTPUT);
  Serial.begin(115200);
  Serial.print(F("PI RUBEZH TIPI surum ")); Serial.println(SURUM);
  uint8_t k = EEPROM.read(0);
  kademe = (k >= 1 && k <= 5) ? k : 3;
  // acilis: LED cubugu bir kez soldan saga yanar, sonra kademe kadar bip
  for (uint8_t i = 0; i < 8; i++) { digitalWrite(CUBUK[i], HIGH); delay(60); }
  for (uint8_t i = 0; i < 8; i++) digitalWrite(CUBUK[i], LOW);
  bipler(kademe);
  uint8_t ta = EEPROM.read(1);
  float to; EEPROM.get(2, to);
  if (to > 0.05 && to < 0.95) { tuglaOran = to; tuglaAcik = (ta == 1); }
  float ao; EEPROM.get(6, ao);
  if (ao > 0.05 && ao < 0.95) altinOran = ao;
  ADCSRA = (ADCSRA & ~0x07) | 0x04;    // hizli ADC (1 MHz)
  // KENDI KENDINI KONTROL: calisan yukselticide darbeden sonra cikis toparlanir
  // (20 us ile 100 us farkli okunur). Besleme eksikse cikis hep ayni yerde durur.
  delay(300);
  long k1 = 0, k2 = 0;
  for (uint8_t i = 0; i < 90; i++) { darbeVeOrnek(20); delayMicroseconds(1900); }
  for (uint8_t i = 0; i < 18; i++) {
    k1 += darbeVeOrnek(20);  delayMicroseconds(2000);
    k2 += darbeVeOrnek(100); delayMicroseconds(1900);
  }
  k1 /= 18; k2 /= 18;
  Serial.print(F("KONTROL;")); Serial.print(k1); Serial.print(';'); Serial.print(k2);
  if (labs(k2 - k1) < 8) {
    Serial.println(F(";YUKSELTICI CEVAP VERMIYOR"));
    for (uint8_t i = 0; i < 5; i++) {
      if (BUZZER_AKTIF) digitalWrite(PIN_SES, HIGH); else tone(PIN_SES, 300);
      delay(700);
      if (BUZZER_AKTIF) digitalWrite(PIN_SES, LOW); else noTone(PIN_SES);
      delay(300);
    }
  } else Serial.println(F(";TAMAM"));
}

void loop() {
  unsigned long simdi = millis();

  if (simdi - sonPot > 200) {
    sonPot = simdi;
    hassasiyet = 0.3 + yavasOku(PIN_SENSE) * (4.7 / 1023.0);
    akuV = yavasOku(PIN_AKU) * AKU_CARPAN;
    ADCSRA = (ADCSRA & ~0x07) | 0x04;
  }

  // hedef boyutu kademesi
  uint8_t yb = basildi(PIN_YUKARI);
  if (yb == 2) {                                     // ALTIN OGRET
    sesCal(0, simdi); cubuk(0);
    if (sonFark > sonEsik && sonFark > 2.0) {
      altinOran = sonFarkGec / sonFark; EEPROM.put(6, altinOran);
      for (uint8_t i = 0; i < 3; i++) { if (BUZZER_AKTIF) digitalWrite(PIN_SES, HIGH); else tone(PIN_SES, 650 + (i % 2) * 330); delay(150);
        if (BUZZER_AKTIF) digitalWrite(PIN_SES, LOW); else noTone(PIN_SES); delay(60); }
    } else bipler(1);
  } else if (yb == 1 && kademe < 5) { kademe++; EEPROM.update(0, kademe); bipler(kademe); tabanHazir = false; }
  if (basildi(PIN_ASAGI) == 1 && kademe > 1) { kademe--; EEPROM.update(0, kademe); bipler(kademe); tabanHazir = false; }

  uint32_t toplam = 0, toplamGec = 0;
  unsigned long t0 = micros();
  for (uint8_t i = 0; i < ORTALAMA; i++) {
    toplam += darbeVeOrnek(GECIKME[kademe - 1]);
    toplamGec += sonGec;
    while (micros() - t0 < (unsigned long)PERIYOT_US * (i + 1)) {}
  }
  float okuma = (float)toplam / ORTALAMA;
  float okumaGec = (float)toplamGec / ORTALAMA;

  if (tabanHazir && digitalRead(PIN_SIFIRLA) == LOW) {   // uzun basis?
    unsigned long b0 = millis();
    while (digitalRead(PIN_SIFIRLA) == LOW && millis() - b0 < 2000) {}
    if (millis() - b0 >= 2000) {
      sesCal(0, simdi); cubuk(0);
      if (sonFark > sonEsik && sonFark > 2.0) {         // tugla ustunde: ogren
        tuglaOran = sonFarkGec / sonFark; tuglaAcik = true;
        EEPROM.put(2, tuglaOran); EEPROM.update(1, 1);
        for (uint8_t i = 0; i < 3; i++) {
          if (BUZZER_AKTIF) digitalWrite(PIN_SES, HIGH); else tone(PIN_SES, 800 + i * 500);
          delay(120);
          if (BUZZER_AKTIF) digitalWrite(PIN_SES, LOW); else noTone(PIN_SES);
          delay(80);
        }
      } else {                                          // hedef yok: filtre kapat
        tuglaAcik = false; EEPROM.update(1, 0);
        if (BUZZER_AKTIF) digitalWrite(PIN_SES, HIGH); else tone(PIN_SES, 250);
        delay(600);
        if (BUZZER_AKTIF) digitalWrite(PIN_SES, LOW); else noTone(PIN_SES);
      }
      while (digitalRead(PIN_SIFIRLA) == LOW) {}
      return;
    }
    tabanHazir = false; kisaBasis = true;               // kisa basis: sifirla
  }
  if (!tabanHazir) {
    taban = okuma; tabanGec = okumaGec; tabanHazir = true; ardisik = 0;
    oncekiFark = 0; yumusak = 0; platoSay = 0;
    sesCal(0, simdi); cubuk(0);
    if (kisaBasis) { bipler(1); kisaBasis = false; }
    return;
  }

  // Bobin topraga bagli, kuyruk eksi yonde: metal = daha dusuk okuma
  float farkErken = taban - okuma;
  float farkGec = tabanGec - okumaGec;
  float fark = 0.5 * (farkErken + farkGec);          // 2.2: iki ornek birlikte
  // sonum orani: gec sinyal / erken sinyal. Buyukse metal yavas sonuyor.
  if (farkErken > 1.0) {
    float r = farkGec / farkErken;
    yavas = r > 0.45;
    if (altinOran > 0) sinif = (fabs(r - altinOran) < 0.10) ? 1 : (r > altinOran ? 2 : 0);
    else               sinif = (r < 0.22) ? 0 : (r < 0.52 ? 1 : 2);
  }
  // otomatik gurultu olcumu: hedef yokken okumadaki titremeyi takip et
  float deg = fabs(fark - oncekiFark); oncekiFark = fark;
  if (fark < 3.0 * gurultu + 6.0) gurultu += (deg - gurultu) * 0.02;
  if (gurultu < 0.15) gurultu = 0.15;
  float esik = (2.0 + 3.0 * gurultu) / hassasiyet;
  if (esik < 2.2 * gurultu) esik = 2.2 * gurultu;    // gurultunun altina inme
  float sinyal = fark - esik;

  if (sinyal > 0) { if (ardisik < 255) ardisik++; } else ardisik = 0;
  // ZEMIN DEGISIMI: sinyal esigin ustunde ama hic degismeden duruyorsa
  // bu bir hedef degil, yeni zemindir (beton, asfalt, islak toprak...).
  if (sinyal > 0) {
    float tol = 4.0 * gurultu + 0.15 * fabs(fark);
    if (platoSay == 0 || fabs(fark - platoRef) > tol) { platoRef = fark; platoSay = 1; }
    else if (++platoSay >= PLATO_SURE) {
      taban = okuma; tabanGec = okumaGec; ardisik = 0; oncekiFark = 0; yumusak = 0;
      platoSay = 0;
      sesCal(0, simdi); cubuk(0);
      for (uint8_t i = 0; i < 2; i++) {        // iki kisa tik = "zemini ayarladim"
        if (BUZZER_AKTIF) digitalWrite(PIN_SES, HIGH); else tone(PIN_SES, 2200);
        delay(25);
        if (BUZZER_AKTIF) digitalWrite(PIN_SES, LOW); else noTone(PIN_SES);
        delay(60);
      }
      return;
    }
  } else platoSay = 0;

  // TUGLA FILTRESI: tuglanin sinyalini hesaptan CIKAR (susturmak yerine).
  // Saf tugla: farkGec = ref * fark  -> kalan 0 -> ses yok.
  // Tugla + altin / metal: kalan sifir olmaz -> cihaz oter.
  sonFark = farkErken; sonFarkGec = farkGec; sonEsik = esik;
  bool tugla = false;
  if (tuglaAcik && farkErken > 2.0) {
    float t1 = GECIKME[kademe - 1] + 2.0, t2 = t1 + GEC_EK;
    float ref = (tuglaOran > 0) ? tuglaOran : (t1 / t2);   // ogretilmediyse 1/t modeli
    float kalan = fabs(farkGec - ref * farkErken) / (ref > 0.3 ? ref : 0.3);
    tugla = kalan < esik;                                 // sadece tugla var
    sinyal = kalan - esik;                                // metalin payi
  }
  float ham = (ardisik >= 3 && !tugla) ? sinyal : 0; // tek sicrama ve tugla otmesin
  yumusak += (ham - yumusak) * 0.5;                 // ses yumusak degissin
  float duyulan = (ham > 0) ? yumusak : 0;
  sesCal(duyulan, simdi);
  cubuk(duyulan);

  float k = (fark < esik) ? 0.01 : 0.0005;            // toprak takibi
  taban += (okuma - taban) * k;
  tabanGec += (okumaGec - tabanGec) * k;

  if (akuV < AKU_ZAYIF_V) {
    if (simdi - sonLed > 300) { sonLed = simdi; ledDurum = !ledDurum; digitalWrite(PIN_SIGNAL_LED, ledDurum); }
  } else digitalWrite(PIN_SIGNAL_LED, HIGH);

  if (simdi - sonSeri > 100) {
    sonSeri = simdi;
    Serial.print(F("PI;")); Serial.print(fark, 1);
    Serial.print(';'); Serial.print(GECIKME[kademe - 1]);
    Serial.print(';'); Serial.print(hassasiyet, 2);
    Serial.print(';'); Serial.print(akuV, 1);
    Serial.print(';'); Serial.print(farkGec, 1);
    Serial.print(';'); Serial.print(sinif == 1 ? F("ALTIN") : (sinif == 2 ? F("KALIN") : F("INCE")));
    Serial.print(';'); Serial.println(tugla ? F("TUGLA") : F("-"));
  }
}
