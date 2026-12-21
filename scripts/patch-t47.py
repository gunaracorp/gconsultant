#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
patch-t47.py — Rilis v4.2.0 "UMEA™ God Mode: Metodologi Tier Max".
Sinkron 4 titik versi (package.json, version.ts, CHANGELOG, worklog) + README + docs metodologi.
"""
from pathlib import Path
import json

R = Path("/home/z/my-project/gconsultant")

# 1-2. package.json + version.ts
p = R / "package.json"
d = json.loads(p.read_text(encoding="utf-8"))
assert d["version"] == "4.1.0"
d["version"] = "4.2.0"
p.write_text(json.dumps(d, indent=2) + "\n", encoding="utf-8")

p = R / "src/lib/version.ts"
s = p.read_text(encoding="utf-8")
assert 'VERSI = "4.1.0"' in s
s = s.replace('VERSI = "4.1.0"', 'VERSI = "4.2.0"')
p.write_text(s, encoding="utf-8")
print("[OK] package.json + version.ts → 4.2.0")

# 3. CHANGELOG.md
p = R / "CHANGELOG.md"; s = p.read_text(encoding="utf-8")
rel = """## [4.2.0] — 2026-12-21 — UMEA™ God Mode: Metodologi Tier Max

- **`/metodologi` direkonstruksi 8 seksi** — halaman metodologi terlengkap yang pernah ada: 3 Hukum + turunan operasional & pelanggaran umum · 6 Level + mesin/gejala keropok/pemicu naik · tabel 21 fungsi · **diagnosis 21 fungsi 3 lensa** (pertanyaan diagnosis / bar terdokumentasi / sinyal keropok, dikelompokkan 7 grup) · 5 tier + dokumen pembeda · **mesin UMI™ 6 tahap** · 8 band terperinci (diagnosis/fokus intervensi/level selaras) · 3 Prinsip Abadi Z-1/Z-2/Z-3.
- **Data layer `umea.ts`** (sumber kebenaran tunggal): +189 sel doktrin bilingual ID/EN — UMEA_ENGINE_STEPS, UMEA_PRINCIPLES, dan per-entitas fields; tanpa membocorkan bobot (IP Fortress tetap terkunci).
- **Guard fail-fast diperluas**: validasi per-field semua doktrin baru + `UMEA_MASTER_VALID` (8 guard) — data tidak konsisten = build gagal cepat.
- **FAQ JSON-LD 4 → 7** (mesin 6 tahap, pemicu naik tingkat, gejala keropok) + 8 keyword baru; dateModified 2026-12-21.
- i18n ID/EN simetris +30 kunci; visual tetap Royal Navy × Imperial Gold, responsif penuh.

"""
anchor = "## [4.1.0]"
assert anchor in s
s = s.replace(anchor, rel + anchor, 1)
p.write_text(s, encoding="utf-8")
print("[OK] CHANGELOG.md [4.2.0]")

# 4. README.md — riwayat rilis + arah
p = R / "README.md"; s = p.read_text(encoding="utf-8")
s = s.replace("| **4.1.0** | *AI Search Full Power (GEO)* |",
              "| **4.2.0** | *UMEA™ God Mode: Metodologi Tier Max* | `/metodologi` 8 seksi: mesin UMI™ 6 tahap · diagnosis 21 fungsi 3 lensa · pemicu naik tingkat per level · band terperinci · prinsip Z-1/Z-2/Z-3 · guard `UMEA_MASTER_VALID` |\n"
              "| **4.1.0** | *AI Search Full Power (GEO)* |", 1)
s = s.replace("| 🟢 **T46** |",
              "| 🟢 **T47** | UMEA™ God Mode — `/metodologi` tier max: +189 sel doktrin bilingual (mesin 6 tahap, diagnosis 21 fungsi, pemicu level, band terperinci, prinsip Z), FAQ 7, guard 8 | `src/data/umea.ts` · `/metodologi` |\n"
              "| 🟢 **T46** |", 1)
p.write_text(s, encoding="utf-8")
print("[OK] README.md (riwayat + arah T47)")

# 5. docs/UMEA_METHODOLOGY.md — sinkron
p = R / "docs/UMEA_METHODOLOGY.md"; s = p.read_text(encoding="utf-8")
s = s.replace("""- Guard integritas di akhir `umea.ts` memvalidasi jumlah elemen saat build/runtime:
  6 level · 21 fungsi · 5 tier · 3 hukum · 12 pertanyaan — jika satu saja bergeser, aplikasi gagal cepat
  (fail fast) alih-alih menampilkan metodologi yang tidak konsisten.""",
"""- Guard integritas di akhir `umea.ts` memvalidasi jumlah elemen **dan kelengkapan field** saat build/runtime:
  6 level (× mesin/keropok/pemicu) · 21 fungsi (× diagnosis/bar/keropok) · 5 tier (× pembeda/sampel) ·
  3 hukum (× turunan/pelanggaran) · 12 pertanyaan · 6 tahap mesin · 3 prinsip Z · 8 band (× diagnosis/intervensi/level) —
  jika satu saja bergeser atau kosong, `UMEA_MASTER_VALID` = false dan aplikasi gagal cepat (fail fast).

## Ekspansi GOD MODE — v4.2.0 (T47, 2026-12-21)

Doktrin dewan ditambahkan sebagai field per entitas (semua bilingual ID/EN, semuanya dari
sumber kebenaran ini — tidak ada konten halaman yang mengarang sendiri):

| Struktur | Field baru | Jumlah sel |
|---|---|---:|
| `UMEA_LEVELS` (6) | `engine*` (mesin level) · `failure*` (gejala keropok khas) · `trigger*` (pemicu wajib naik) | 36 |
| `UMEA_FUNCTIONS` (21) | `q*` (pertanyaan diagnosis) · `doc*` (bar terdokumentasi & diaudit) · `fail*` (sinyal keropok) | 126 |
| `UMI_BANDS` (8) | `diag*` (diagnosis band) · `do*` (fokus intervensi) · `lv` (level selaras) | 24 |
| `UMEA_LAWS` (3) | `cor*` (turunan operasional) · `breach*` (pelanggaran paling umum) | 12 |
| `UMEA_DOC_TIERS` (5) | `up*` (apa yang ditambahkan dari tier sebelumnya) · `sample*` (dokumen pembeda) | 20 |
| `UMEA_ENGINE_STEPS` (6) | struktur baru — alur mesin UMI™ dari jawaban sampai rencana | 12 |
| `UMEA_PRINCIPLES` (3) | struktur baru — Z-1 Modular Eternity · Z-2 Content Outlives Code · Z-3 IP Fortress | 6 |

Total +236 sel doktrin. Batas IP tetap: nilai bobot, threshold, dan mapping internal mesin skor
tidak dipublikasi di halaman publik (Lapisan 3).""")
p.write_text(s, encoding="utf-8")
print("[OK] docs/UMEA_METHODOLOGY.md")

# 6. worklog.md — T47
p = R / "worklog.md"; s = p.read_text(encoding="utf-8")
wl = """---
Task ID: 47 (umea-god-mode-metodologi-tier-max)
Agent: Z.ai — Master Polymath Council Mode (CEO direk: dewan konsultasi/hukum/strategi/senior bisnis & manajemen)
Task: Arahan pemilik — jadikan UMEA™ di /metodologi se-detail mungkin yang pernah ada (god mode, tier max).

Work Log:
- CATATAN LINGKUNGAN: sandbox di-recycle di tengah sesi — repo dipulihkan penuh dari GitHub (60a8841) sebelum eksekusi; nol kehilangan.
- DATA (umea.ts, sumber kebenaran tunggal): +189 sel doktrin bilingual — 6 level × engine/failure/trigger; 21 fungsi × q/doc/fail (63 sel doktrin baru); 8 band × diag/do/lv; 3 hukum × cor/breach; 5 tier × up/sample; struktur baru UMEA_ENGINE_STEPS (6 tahap mesin UMI publik; bobot tetap trade secret — Z3/IP Fortress) + UMEA_PRINCIPLES (Z-1 Modular Eternity, Z-2 Content Outlives Code, Z-3 IP Fortress).
- GUARD: validator diperluas per-field + UMEA_MASTER_VALID (8 guard) — fail-fast diperkuat.
- UI: komponen /metodologi direkonstruksi 8 seksi (hukum+turunan · level 3 lensa · tabel 21 fungsi · diagnosis per 7 grup · tier+pembeda · mesin 6 tahap · band terperinci · prinsip Z + CTA terang tersendiri); i18n +30 kunci simetris ID/EN.
- SEO: FAQ JSON-LD 4→7 (mesin, pemicu naik, gejala keropok) · +8 keyword · dateModified 2026-12-21.
- RILIS: v4.2.0 sinkron 4 titik (package.json, version.ts, CHANGELOG [4.2.0], worklog ini) + README (riwayat + arah T47) + docs/UMEA_METHODOLOGY.md (tabel +236 sel).
- VERIFIKASI: bun run build PASS · lint bersih · seo-audit + roadmap_check + readme-validate (lihat output commit).

Stage Summary:
- Fase 8 menguat: halaman metodologi kini doktrin lengkap terbuka untuk publik tanpa membocorkan trade secret — Roadmap tetap 68 ✅ / 11 🔄 / 20 ⬜ (#84 makin dalam).
"""
s = s.replace("---\nTask ID: 46", wl + "---\nTask ID: 46", 1)
p.write_text(s, encoding="utf-8")
print("[OK] worklog.md T47")
