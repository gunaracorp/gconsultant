#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
patch-t45.py — Mutasi Roadmap 99 pasca T45 (aturan mutasi #1 & #2):
  #72 🔄→✅ (CI seo-audit.yml) · #89 ⬜→🔄 (UMI internal 76) · #90 ⬜→🔄 (draf LIN v1.0)
  Totals: 63✅/12🔄/24⬜ → 64✅/13🔄/22⬜  (dicek scripts/roadmap_check.py)
Plus sinkron README (badge, tabel angka, arah), worklog T45, CHANGELOG.
"""
from pathlib import Path

R = Path("/home/z/my-project/gconsultant")

# ---------------- ROADMAP_99.md ----------------
p = R / "docs/ROADMAP_99.md"; s = p.read_text(encoding="utf-8")

s = s.replace("## Posisi Audit (11 Desember 2026)",
              "## Posisi Audit (11 Desember 2026 · diperbarui 21 Desember 2026 — T45)")

s = s.replace("- **63 ✅ tuntas · 12 🔄 berjalan · 24 ⬜ menunggu** (dari 99).",
              "- **63 ✅ tuntas · 12 🔄 berjalan · 24 ⬜ menunggu** (dari 99).\n"
              "- **Pembaruan T45 (21 Des 2026): 64 ✅ · 13 🔄 · 22 ⬜** — #72 tuntas (CI `.github/workflows/seo-audit.yml`), "
              "#89 & #90 masuk 🔄 (self-assessment UMI internal 76 Scalable + draf Laporan Indeks UMI™ Nasional v1.0).")

s = s.replace("seluruh SEO 1.680 URL bekerja di sandbox, belum di mata Google.",
              "seluruh SEO 4.008 URL bekerja di sandbox, belum di mata Google (angka diperbarui T45).")

s = s.replace("| 72 | Audit SEO rutin otomatis (pipeline `seo-audit.py`) | 🔄 | T27 (skrip ada; belum dijadwalkan) |",
              "| 72 | Audit SEO rutin otomatis (pipeline `seo-audit.py`) | ✅ | T45 — CI `.github/workflows/seo-audit.yml`: build → server → audit → gate PERFECT 100% + 0 HIGH; trigger push + mingguan |")

s = s.replace("| 89 | Penerapan UMEA™ ke organisasi sendiri (UMI ≥ 86) | ⬜ | blueprint bab eksekusi |",
              "| 89 | Penerapan UMEA™ ke organisasi sendiri (UMI ≥ 86) | 🔄 | T45 — `docs/UMI_INTERNAL_2026.md`: UMI **76 Scalable** (jujur < 86) + rencana T1–T5 menuju 87→100 (`scripts/umi_internal.py`); tuntas saat T1–T2 terverifikasi |")

s = s.replace("| 90 | Laporan Indeks UMI™ Nasional (publikasi tahunan) | ⬜ | blueprint Strategi I |",
              "| 90 | Laporan Indeks UMI™ Nasional (publikasi tahunan) | 🔄 | T45 — draf `docs/LAPORAN_UMI_NASIONAL.md` v1.0 (metodologi + struktur edisi; tanpa data karangan); edisi perdana menunggu gerbang publikasi (n ≥ 200 + flag opt-in) |")

s = s.replace("""**Bisa langsung dikerjakan Dewan tanpa menunggu:**

1. **#90** Draf Laporan Indeks UMI™ Nasional (metodologi & struktur publikasi tahunan).
2. **#89** Self-assessment UMI™ internal GConsultant (12 soal → skor → rencana tindakan).
3. **#22** Bangun mesin grafik regulasi (katalog 502 × wilayah 514 dalam satu query).
4. **#73** Hidupkan AI Copilot konsultasi (SDK z-ai sudah di dependensi).
5. **#55** Portal klien MVP (status progres berkas per klien).""",
"""**Bisa langsung dikerjakan Dewan tanpa menunggu:** *(#89 & #90 sudah dieksekusi T45 — kini 🔄;
lanjutan masing-masing ada di dokumen rujukannya)*

1. **#22** Bangun mesin grafik regulasi (katalog 2.880 × wilayah 514 dalam satu query).
2. **#73** Hidupkan AI Copilot konsultasi (SDK z-ai sudah di dependensi).
3. **#55** Portal klien MVP (status progres berkas per klien) — juga sumber panel klien #90.
4. **#61** Kalender editorial blog (9 artikel ada; rutinitas belum) + flag opt-in asesmen untuk #90.
5. **#96** Automasi operasional internal — jalankan T1–T3 rencana `docs/UMI_INTERNAL_2026.md`.""")
p.write_text(s, encoding="utf-8")
print("[OK] ROADMAP_99.md dimutasi (#72✅ #89🔄 #90🔄 + posisi 64/13/22)")

# ---------------- README.md ----------------
p = R / "README.md"; s = p.read_text(encoding="utf-8")
s = s.replace("[![Roadmap](https://img.shields.io/badge/roadmap_99-63%E2%9C%85_12%F0%9F%94%84_24%E2%AC%9C-16345f)](#arah)",
              "[![Roadmap](https://img.shields.io/badge/roadmap_99-64%E2%9C%85_13%F0%9F%94%84_22%E2%AC%9C-16345f)](#arah)")
s = s.replace("| **63 / 12 / 24** | Roadmap 99: tuntas / berjalan / menunggu | [`docs/ROADMAP_99.md`](docs/ROADMAP_99.md) |",
              "| **64 / 13 / 22** | Roadmap 99: tuntas / berjalan / menunggu (T45) | [`docs/ROADMAP_99.md`](docs/ROADMAP_99.md) |")
s = s.replace("| 🟡 **Berjalan** | Roadmap 99: Fase 9 *Skala Dunia & Warisan* — 63 ✅ / 12 🔄 / 24 ⬜ | [`docs/ROADMAP_99.md`](docs/ROADMAP_99.md) |",
              "| 🟢 **T45** | Roadmap #72 ✅ (CI audit) + #89 🔄 (UMI internal 76 Scalable + rencana T1–T5) + #90 🔄 (draf Laporan UMI Nasional v1.0) | `docs/UMI_INTERNAL_2026.md` · `docs/LAPORAN_UMI_NASIONAL.md` |\n"
              "| 🟡 **Berjalan** | Roadmap 99: Fase 9 *Skala Dunia & Warisan* — 64 ✅ / 13 🔄 / 22 ⬜ | [`docs/ROADMAP_99.md`](docs/ROADMAP_99.md) |")
p.write_text(s, encoding="utf-8")
print("[OK] README.md sinkron (badge 64/13/22 + baris T45)")

# ---------------- worklog.md (T45) ----------------
p = R / "worklog.md"; s = p.read_text(encoding="utf-8")
wl = """---
Task ID: 45 (roadmap-fase-9-umi-nasional)
Agent: Z.ai — Master Polymath Council Mode
Task: Lanjutkan Fase 9 Roadmap 99 — #89 UMI internal, #90 Laporan Indeks UMI Nasional, #72 audit CI.

Work Log:
- ROADMAP: aktif Fase 9 — langkah pertama #89/#90 (per dokumen) + bonus #72 (skrip ada, belum dijadwalkan).
- #89: scripts/umi_internal.py (replikasi persis scoreUmea; jawaban berbukti per soal) → TOTAL 68/90 → UMI 76 Scalable; terlemah Revenue 33% & Continuity 33%; skenario T1–T5: 87 (Tangguh) → 89 → 94 (Institusional) → 100. docs/UMI_INTERNAL_2026.md — jujur: tidak klaim ≥86.
- #90: docs/LAPORAN_UMI_NASIONAL.md v1.0 draf — instrumen terkunci, panel sukarela + opt-in, anti-manipulasi, cell n≥30, gerbang publikasi n≥200, struktur 10 bab edisi tahunan, etika UU PDP; TANPA data karangan.
- #72: .github/workflows/seo-audit.yml — build → server standalone → seo-audit.py → gate PERFECT 100% + 0 HIGH → artefak; trigger push/mingguan/manual; mkdir path absolut .zscripts (kompabilitas runner).
- MUTASI: ROADMAP_99 #72→✅, #89→🔄, #90→🔄; posisi 64✅/13🔄/22⬜; Lima Langkah di-refresh (#22/#73/#55/#61/#96); README badge+tabel+arah sinkron.
- VERIFIKASI: roadmap_check.py + readme-validate.py wajib PASS (lihat output commit ini).

Stage Summary:
- Fase 9 berjalan nyata: 2 langkah baru 🔄 berbukti + 1 langkah ✅; tanpa versi bump (aturan mutasi #3 — dokumen + CI).
"""
s = s.replace("---\nTask ID: 44", wl + "---\nTask ID: 44", 1)
p.write_text(s, encoding="utf-8")
print("[OK] worklog.md Task 45")

# ---------------- CHANGELOG.md ----------------
p = R / "CHANGELOG.md"; s = p.read_text(encoding="utf-8")
add = """
### Roadmap Fase 9 (T45 — 2026-12-21, tanpa version bump)

- **Roadmap #72 ✅**: audit SEO otomatis dijadwalkan — `.github/workflows/seo-audit.yml` (build → server → audit 11 kriteria → gate PERFECT 100% + 0 HIGH; push + mingguan).
- **Roadmap #89 🔄**: self-assessment UMI™ internal — `docs/UMI_INTERNAL_2026.md` + `scripts/umi_internal.py` (UMI 76 Scalable; rencana T1–T5 menuju ≥86/≥93; jawaban berbukti, tanpa klaim).
- **Roadmap #90 🔄**: draf metodologi & struktur Laporan Indeks UMI™ Nasional — `docs/LAPORAN_UMI_NASIONAL.md` v1.0 (instrumen terkunci, panel sukarela, gerbang publikasi n≥200, tanpa data karangan).
- Posisi Roadmap 99: **64 ✅ / 13 🔄 / 22 ⬜**; README + badge disinkronkan.
"""
anchor = "\n### Changed\n"
assert anchor in s
s = s.replace(anchor, add + anchor, 1)
p.write_text(s, encoding="utf-8")
print("[OK] CHANGELOG.md")
