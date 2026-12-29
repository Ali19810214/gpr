#!/bin/bash
# MAGPRO uygulamasını derler (Ubuntu: apt install android-sdk-platform-23 aapt apksigner zipalign dalvik-exchange).
# Kullanım: ANAHTAR=/yol/magpro7.jks SIFRE=... bash android/magpro/derle.sh   → MAGPRO.apk (site kökü)
# İmza anahtarı depoya KONMAZ (depo herkese açık). Aynı anahtar olmadan yeni sürüm eskisinin üzerine kurulmaz.
set -e
cd "$(dirname "$0")"; KOK=../..; J=/usr/lib/android-sdk/platforms/android-23/android.jar; O=$(mktemp -d)
mkdir -p $O/sinif $O/assets $O/res
for f in magpro_gibi.html magpro_gibi.js magpro_uydu.js magpro_ek.js magpro_yer.js magpro_hesap.js magpro_ar.html magpro_ar.js magpro_pc.html magpro_pc.js uydu_ortak.js qrcode.js wmm.js proton_bag.js yeni.js basla.js three.module.min.js magpro-192.png magpro.webmanifest; do cp $KOK/$f $O/assets/; done
python3 - "$KOK/magpro-512.png" "$O/res" <<'P'
import sys, os
from PIL import Image
im = Image.open(sys.argv[1]).convert("RGBA")
for a, n in dict(mdpi=48, hdpi=72, xhdpi=96, xxhdpi=144, xxxhdpi=192).items():
    d = f"{sys.argv[2]}/mipmap-{a}"; os.makedirs(d, exist_ok=True); im.resize((n, n), Image.LANCZOS).save(d + "/ic_launcher.png")
P
javac -nowarn -encoding UTF-8 -source 8 -target 8 -bootclasspath $J -d $O/sinif src/uz/xoliyor/magpro2/*.java 2>&1 | grep -v "^Picked\|^warning\|^Note\|^[0-9]* warning" || true
dalvik-exchange --dex --min-sdk-version=26 --output=$O/classes.dex $O/sinif
aapt package -f -M AndroidManifest.xml -S $O/res -A $O/assets -I $J -F $O/a.apk
(cd $O && aapt add a.apk classes.dex > /dev/null)
zipalign -f 4 $O/a.apk $O/b.apk
apksigner sign --ks "$ANAHTAR" --ks-pass env:SIFRE --out $KOK/MAGPRO.apk $O/b.apk
rm -rf $O $KOK/MAGPRO.apk.idsig; ls -la $KOK/MAGPRO.apk
