#!/bin/bash
# /tmp/v içindeki yerleri siteye yazar; değişen yoksa bir şey yapmaz
ls /tmp/v/*_*.json >/dev/null 2>&1 || exit 0
for i in 1 2 3 4 5; do
  git fetch -q origin main && git reset -q --hard origin/main && cp /tmp/v/*_*.json lazer_veri/ && node araclar/lazer/liste.mjs >/dev/null
  git add lazer_veri
  git diff --cached --quiet && exit 0
  git commit -qm "lazer: NASA verisi" && git push -q origin HEAD:main && { echo "siteye yazıldı $(date +%T)"; exit 0; }
  sleep 4
done
exit 1
