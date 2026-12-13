#!/bin/bash
# YÜKLEMEDEN SONRA (s119+, 14.12.2026): GitHub Pages yayını bitene kadar bekle, telefona giden sitede sürüm gerçekten yeni mi bak.
# Sebep: 14.12.2026 arka arkaya 4 yükleme → GitHub her yeni yüklemede öncekini İPTAL etti, site 20 dk eski sürümde (72) kaldı.
# Kural: yüklemeler arasında beklemeden yeni yükleme yapma; işi bitirip TEK yükleme yap, sonra bunu çalıştır.
sha=$(git rev-parse --short HEAD)
for i in $(seq 1 40); do
  s=$(gh api "repos/Ali19810214/gpr/actions/runs?per_page=1" --jq '.workflow_runs[0]|.status+" "+(.conclusion//"")+" "+.head_sha[0:7]' 2>/dev/null)
  echo "$s"; case "$s" in "completed success $sha"*) echo "✅ site yayında ($sha)"; exit 0;; completed\ failure*|completed\ cancelled*" $sha") echo "❌ yayın olmadı"; exit 1;; esac; sleep 15; done
echo "⚠ süre doldu"; exit 1
