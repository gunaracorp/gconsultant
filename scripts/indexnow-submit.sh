#!/usr/bin/env bash
# indexnow-submit.sh — GConsultant v4.1.0 (GEO Full Power)
#
# Submit seluruh URL sitemap ke protokol IndexNow (https://www.indexnow.org):
# satu panggilan = Bing, Yandex, Naver, Seznam, Yep, dan mitra IndexNow lain.
# Prasyarat: situs LIVE di www.gconsultant.web.id dan file kunci
# /9c4f2b7ae6d1485fa0c3b8d17e2a64f9.txt sudah bisa diakses publik.
#
# Pakai:  bash scripts/indexnow-submit.sh [--limit N]
# Contoh: bash scripts/indexnow-submit.sh            # semua ~4.008 URL
#         bash scripts/indexnow-submit.sh --limit 500  # batch pertama saja

set -euo pipefail

KEY="9c4f2b7ae6d1485fa0c3b8d17e2a64f9"
HOST="www.gconsultant.web.id"
SITEMAP="https://${HOST}/sitemap.xml"
ENDPOINT="https://api.indexnow.org/indexnow"
LIMIT=10000000
TMP=$(mktemp)

if [[ "${1:-}" == "--limit" ]]; then
  LIMIT="${2:?--limit butuh angka}"
fi

echo "== IndexNow GConsultant =="
echo "Host   : ${HOST}"
echo "Kunci  : ${KEY}"
echo "Batas  : ${LIMIT} URL per run"

# 1) Ambil semua URL kanonis dari sitemap
curl -sS "${SITEMAP}" | grep -o "<loc>[^<]*</loc>" | sed -e 's/<loc>//' -e 's/<\/loc>//' > "${TMP}"
TOTAL=$(wc -l < "${TMP}")
echo "URL di sitemap: ${TOTAL}"

# 2) Potong sesuai batas, pecah per 10.000 URL (batas API IndexNow)
head -n "${LIMIT}" "${TMP}" | split -l 10000 - "${TMP}.chunk-"

i=0
for c in "${TMP}".chunk-*; do
  i=$((i + 1))
  N=$(wc -l < "${c}")
  JSON=$(mktemp)
  {
    printf '{"host":"%s","key":"%s","keyLocation":"https://%s/%s.txt","urlList":[' \
      "${HOST}" "${KEY}" "${HOST}" "${KEY}"
    paste -sd, <(sed -e 's/^/"/' -e 's/$/"/' "${c}")
    printf ']}'
  } > "${JSON}"
  HTTP=$(curl -sS -o /dev/null -w "%{http_code}" -X POST "${ENDPOINT}" \
    -H "Content-Type: application/json; charset=utf-8" --data-binary @"${JSON}")
  echo "Batch ${i}: ${N} URL → HTTP ${HTTP} (200/202 = sukses, 400 = format, 403 = kunci salah)"
  rm -f "${JSON}"
done

rm -f "${TMP}" "${TMP}".chunk-*
echo "== Selesai. Ulangi setiap kali deploy besar (cache ping IndexNow 24 jam per kunci). =="
