#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
patch-t46.py — Mutasi Roadmap 99 pasca T46 (bukti: probe produksi 21 Des 2026 + aksi pemilik GSC):
  #08 🔄→✅ (produksi live v4.1.0) · #11 🔄→✅ (/api/status ok) · #09 ⬜→✅ · #32 ⬜→✅ (pemilik submit sitemap)
  Totals: 64✅/13🔄/22⬜ → 68✅/11🔄/20⬜  (dicek scripts/roadmap_check.py)
Plus README (badge, tabel, arah), worklog T46, CHANGELOG.
"""
from pathlib import Path

R = Path("/home/z/my-project/gconsultant")

# ---------------- ROADMAP_99.md ----------------
p = R / "docs/ROADMAP_99.md"; s = p.read_text(encoding="utf-8")

s = s.replace("## Posisi Audit (11 Desember 2026 · diperbarui 21 Desember 2026 — T45)",
              "## Posisi Audit (11 Desember 2026 · diperbarui 21 Desember 2026 — T45/T46)")

s = s.replace("- **64 ✅ tuntas · 13 🔄 berjalan · 22 ⬜ menunggu** (dari 99) — sebelumnya 63/12/24 (audit 11 Desember 2026).",
              "- **68 ✅ tuntas · 11 🔄 berjalan · 20 ⬜ menunggu** (dari 99) — sebelumnya 63/12/24 (11 Des), 64/13/22 (T45).\n"
              "- **Pembaruan T46 (21 Des 2026)** — *empat langkah warisan tertutup dalam satu hari:* probe produksi membuktikan situs live **v4.1.0** "
              "(canonical www benar, robots.txt + Sitemap: benar, sitemap.xml 200 = **4.008 URL**, /api/status ok → #08 & #11 ✅) dan pemilik "
              "**memverifikasi properti GSC + submit sitemap.xml** (→ #09 & #32 ✅). SEO 4.008 URL kini benar-benar di mata Google.")

s = s.replace("| 08 | Redeploy build terbaru ke www.gconsultant.web.id | 🔄 | README Arah; T27 |",
              "| 08 | Redeploy build terbaru ke www.gconsultant.web.id | ✅ | T46 — probe 21 Des 2026: `GET /api/status` → `{version: 4.1.0, uptimeSince: 2026-12-21}` = produksi berjalan kode terbaru |")

s = s.replace("| 09 | Verifikasi + submit sitemap ke Google Search Console | ⬜ | T27 aksi deploy |",
              "| 09 | Verifikasi + submit sitemap ke Google Search Console | ✅ | T46 — aksi pemilik: properti GSC diverifikasi + sitemap.xml disubmit (21 Des 2026); sitemap live 4.008 URL |")

s = s.replace("| 11 | Live Telemetry badge menyala penuh di produksi | 🔄 | T28 (menunggu redeploy) |",
              "| 11 | Live Telemetry badge menyala penuh di produksi | ✅ | T46 — probe: `/api/status` 200 `{status: ok, service: gconsultant, version: 4.1.0}` → badge telemetry terhidup penuh |")

s = s.replace("| 32 | Search Console produksi (verifikasi + submit) | ⬜ | T27 aksi deploy |",
              "| 32 | Search Console produksi (verifikasi + submit) | ✅ | T46 — aksi pemilik: sitemap.xml disubmit di GSC (21 Des 2026); robots.txt live memuat `Sitemap: https://www.gconsultant.web.id/sitemap.xml`; lanjutan alami: pantau laporan Pages |")

s = s.replace("Peringatan warisan (masih relevan, dibawa dari README \"Arah Pengembangan\"): **#08 redeploy produksi** dan **#32 Search Console** adalah dua langkah 🔴 infrastruktur yang bergantung akses pemilik — selama belum tuntas, seluruh SEO 4.008 URL bekerja di sandbox, belum di mata Google (angka diperbarui T45).",
              "Rilisan T46: dua langkah 🔴 warisan itu **TERTUTUP** — produksi terbukti berjalan v4.1.0 (probe `GET /api/status`, 21 Des 2026) dan Search Console aktif (pemilik submit sitemap 4.008 URL). SEO kini bekerja di mata Google sungguhan; pekerjaan berikutnya hanya monitoring indexing yang berangsur alami.")

s = s.replace("""1. **#08** Redeploy build terbaru ke produksi — seluruh SEO bekerja di sandbox sampai ini tuntas (🔴 README).
2. **#32** Verifikasi + submit sitemap 1.680 URL ke Search Console — segera setelah #08.
3. **#40** Aktifkan DNS mailbox (MX/SPF/DKIM) via Vercel + cPanel — resep sudah disiapkan (T35).
4. **#53** Tetapkan harga master ISO 9001:2026 (kini placeholder 6 jt).
5. **#87** Pengajuan formal DJKI: kit sudah siap (`docs/hki/PERMOHONAN_MEREK_UMEA.md`) — clearance PDKI dulu, lalu ajukan.""",
"""1. **#40** Aktifkan DNS mailbox (MX/SPF/DKIM) via Vercel + cPanel — resep sudah disiapkan (T35).
2. **#53** Tetapkan harga master ISO 9001:2026 (kini placeholder 6 jt).
3. **#87** Pengajuan formal DJKI: kit sudah siap (`docs/hki/PERMOHONAN_MEREK_UMEA.md`) — clearance PDKI dulu, lalu ajukan.
4. **#10** Set env GA4/Clarity di Vercel (ada slotnya) lalu redeploy — menutup #10 dan menaikkan UMI internal q11 (rencana T5 `docs/UMI_INTERNAL_2026.md`).
5. **#62** Studi kasus & testimoni klien nyata (butuh izin/arkas pemilik — klaim tanpa bukti dilarang).""")
p.write_text(s, encoding="utf-8")
print("[OK] ROADMAP_99.md dimutasi T46 (#08/#11/#09/#32 → ✅; posisi 68/11/20)")

# ---------------- README.md ----------------
p = R / "README.md"; s = p.read_text(encoding="utf-8")
s = s.replace("[![Roadmap](https://img.shields.io/badge/roadmap_99-64%E2%9C%85_13%F0%9F%94%84_22%E2%AC%9C-16345f)](#arah)",
              "[![Roadmap](https://img.shields.io/badge/roadmap_99-68%E2%9C%85_11%F0%9F%94%84_20%E2%AC%9C-16345f)](#arah)")
s = s.replace("| **64 / 13 / 22** | Roadmap 99: tuntas / berjalan / menunggu (T45) | [`docs/ROADMAP_99.md`](docs/ROADMAP_99.md) |",
              "| **68 / 11 / 20** | Roadmap 99: tuntas / berjalan / menunggu (T46 — produksi live v4.1.0 + GSC aktif) | [`docs/ROADMAP_99.md`](docs/ROADMAP_99.md) |")
s = s.replace("| 🟡 **Berjalan** | Roadmap 99: Fase 9 *Skala Dunia & Warisan* — 64 ✅ / 13 🔄 / 22 ⬜ | [`docs/ROADMAP_99.md`](docs/ROADMAP_99.md) |",
              "| 🟢 **T46** | Produksi live v4.1.0 terverifikasi probe + GSC aktif (pemilik submit sitemap 4.008 URL) → #08/#09/#11/#32 ✅ | `worklog.md` T46 |\n"
              "| 🟡 **Berjalan** | Roadmap 99: Fase 9 *Skala Dunia & Warisan* — 68 ✅ / 11 🔄 / 20 ⬜ | [`docs/ROADMAP_99.md`](docs/ROADMAP_99.md) |")
s = s.replace("| 🟡 **Setelah deploy** | Submit sitemap ke Google Search Console + jalankan `indexnow-submit.sh` sekali | bagian [GEO](#geo) |",
              "| 🟢 **Selesai T46** | GSC: properti diverifikasi + sitemap 4.008 URL disubmit pemilik (21 Des) · produksi v4.1.0 live · `indexnow-submit.sh` sekali opsional | bagian [GEO](#geo) |")
p.write_text(s, encoding="utf-8")
print("[OK] README.md sinkron (badge 68/11/20 + baris T46)")

# ---------------- worklog.md (T46) ----------------
p = R / "worklog.md"; s = p.read_text(encoding="utf-8")
wl = """---
Task ID: 46 (roadmap-t46-gsc-produksi-live)
Agent: Z.ai — Master Polymath Council Mode
Task: Pemilik lapor "add sitemap.xml di GSC" → verifikasi produksi + tutup langkah warisan #08/#09/#11/#32.

Work Log:
- PROBE PRODUKSI (bukti, 21 Des 2026): www.gconsultant.web.id → 200 · canonical homepage `https://www.gconsultant.web.id` · meta robots `index, follow` ·
  robots.txt benar (Allow all, Disallow /api/, baris `Sitemap: …/sitemap.xml`) · sitemap.xml 200 = **4.008 <loc>** (807 KB) ·
  `GET /api/status` → `{status: ok, service: gconsultant, version: 4.1.0, uptimeSince: 2026-12-21}` (rilis GEO hari itu).
- ARTI: #08 redeploy faktual selesai (produksi = kode terbaru), #11 telemetry hidup, #09/#32 GSC selesai lewat aksi pemilik (verifikasi + submit sitemap).
- MUTASI: #08 🔄→✅ · #11 🔄→✅ · #09 ⬜→✅ · #32 ⬜→✅ → posisi **68 ✅ / 11 🔄 / 20 ⬜**; Peringatan warisan #08/#32 ditutup; Lima Langkah pemilik di-refresh (#40 #53 #87 #10 #62); README badge+tabel+arah sinkron.
- CATATAN PEMANTAUAN (bukan tugas baru): pastikan properti GSC host = www.gconsultant.web.id; tunggu status sitemap "Success"; laporan Pages "Discovered – currently not indexed" itu normal utk situs programatik besar; URL Inspection utk 3–5 URL kunci.

Stage Summary:
- Entri SEO paling penting sejak v3.12: mesin 4.008 URL resmi beroperasi di depan Google — Roadmap 99 kini 68 ✅ / 11 🔄 / 20 ⬜.
"""
s = s.replace("---\nTask ID: 45", wl + "---\nTask ID: 45", 1)
p.write_text(s, encoding="utf-8")
print("[OK] worklog.md Task 46")

# ---------------- CHANGELOG.md ----------------
p = R / "CHANGELOG.md"; s = p.read_text(encoding="utf-8")
add = """
### Roadmap T46 (2026-12-21, tanpa version bump)

- **#08 ✅ / #11 ✅**: produksi terbukti berjalan build terbaru — probe `GET /api/status` → v4.1.0 (uptime 2026-12-21), telemetry hidup penuh.
- **#09 ✅ / #32 ✅**: Google Search Console aktif — pemilik memverifikasi properti + submit sitemap.xml (4.008 URL, 807 KB, HTTP 200, dinyatakan `Sitemap:` di robots.txt).
- Posisi Roadmap 99: **68 ✅ / 11 🔄 / 20 ⬜** — dua langkah 🔴 warisan README (#08, #32) resmi tertutup.
"""
anchor = "\n### Changed\n"
s = s.replace(anchor, add + anchor, 1)
p.write_text(s, encoding="utf-8")
print("[OK] CHANGELOG.md")
