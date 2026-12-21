# Roadmap 99 — Peta Induk GConsultant Menuju Standar Dunia

> **9 fase × 11 langkah = 99 langkah terdokumentasi.** Diresmikan 11 Desember 2026 (worklog Task 40)
> oleh 46 Dewan Pakar. Dokumen ini MENGGANTikan kebiasaan "Arah Pengembangan" yang dangkal:
> setiap langkah ✅ wajib menyebut bukti, setiap langkah ⬜ wajib menunjuk kebutuhan yang tercatat
> (blueprint / worklog / arahan pemilik) — **nol tanggal karangan**, selaras dengan prinsip repo:
> *"tanpa roadmap fiktif — gantt dengan tanggal karangan sengaja DITOLAK demi akurasi"* (worklog L138).

## Cara Membaca

| Tanda | Arti | Syarat |
|:---:|---|---|
| ✅ | Tuntas | Ada bukti terverifikasi: Task ID worklog, versi rilis, atau commit |
| 🔄 | Berjalan / parsial | Bukti ada sebagian; sisa pekerjaan disebut eksplisit |
| ⬜ | Menunggu / rencana | Kebutuhan tercatat di blueprint, worklog, atau arahan pemilik — belum ada bukti eksekusi |

Sumber bukti: `worklog.md` (Task 24–41) · `CHANGELOG.md` · commit git · `docs/blueprint/` · `src/data/umea.ts`.

## Posisi Audit (11 Desember 2026 · diperbarui 21 Desember 2026 — T45/T46)

- **68 ✅ tuntas · 11 🔄 berjalan · 20 ⬜ menunggu** (dari 99) — sebelumnya 63/12/24 (11 Des), 64/13/22 (T45).
- **Pembaruan T46 (21 Des 2026)** — *empat langkah warisan tertutup dalam satu hari:* probe produksi membuktikan situs live **v4.1.0** (canonical www benar, robots.txt + Sitemap: benar, sitemap.xml 200 = **4.008 URL**, /api/status ok → #08 & #11 ✅) dan pemilik **memverifikasi properti GSC + submit sitemap.xml** (→ #09 & #32 ✅). SEO 4.008 URL kini benar-benar di mata Google.
- **Pembaruan T45 (21 Des 2026)** — #72 tuntas (CI `.github/workflows/seo-audit.yml`), #89 & #90 masuk 🔄 (self-assessment UMI internal 76 Scalable + draf Laporan Indeks UMI™ Nasional v1.0).
- **FASE 8 TERTUTUP penuh** (Metodologi & Kekayaan Intelektual — 9 ✅ + 2 🔄: kit HKI `docs/hki/` dan draf
  whitepaper `docs/WHITEPAPER_UMEA.md` siap; ✅ formal menunggu bukti pengajuan DJKI dan publikasi).
- **Kita kini di FASE 9 (Skala Dunia & Warisan)** — langkah aktif pertama: **#89** UMI™ internal dan
  **#90** Laporan Indeks UMI™ Nasional (#97 arsip warisan berjalan alami lewat worklog).
- Peringatan warisan (masih relevan, dibawa dari README "Arah Pengembangan"): **#08 redeploy produksi** dan
  **#32 Search Console** adalah dua langkah 🔴 infrastruktur yang bergantung akses pemilik — selama belum tuntas,
  seluruh SEO 4.008 URL bekerja di sandbox, belum di mata Google (angka diperbarui T45).

## Fase 1 — Fondasi Platform & Integritas

| # | Langkah | Status | Bukti |
|:---:|---|:---:|---|
| 01 | Instalasi bersih + diagnosa 12 area E2E | ✅ | T24 · v3.1.0 |
| 02 | Kesehatan platform: 66/66 URL 200, lint 0, security header 6/6 | ✅ | T24 |
| 03 | Funnel WhatsApp 0-form + form kontak aksesibel (anti silent-fail) | ✅ | T24 |
| 04 | Header iframe adaptif (CSP frame-ancestors · FRAME_POLICY) | ✅ | T25 · v3.1.1 |
| 05 | Persistensi server dev (pola subshell-orphan) | ✅ | T25-b |
| 06 | Audit keamanan pra-publikasi (scan token, buang file internal) | ✅ | T29 |
| 07 | Sejarah git profesional (orphan branch + backup legacy) | ✅ | T29 |
| 08 | Redeploy build terbaru ke www.gconsultant.web.id | ✅ | T46 — probe 21 Des 2026: `GET /api/status` → `{version: 4.1.0, uptimeSince: 2026-12-21}` = produksi berjalan kode terbaru |
| 09 | Verifikasi + submit sitemap ke Google Search Console | ✅ | T46 — aksi pemilik: properti GSC diverifikasi + sitemap.xml disubmit (21 Des 2026); sitemap live 4.008 URL |
| 10 | Aktifkan GA4 + Clarity produksi (env GA/CLARITY) | ⬜ | T24 catatan deploy |
| 11 | Live Telemetry badge menyala penuh di produksi | ✅ | T46 — probe: `/api/status` 200 `{status: ok, service: gconsultant, version: 4.1.0}` → badge telemetry terhidup penuh |

## Fase 2 — Katalog & Infrastruktur Data

| # | Langkah | Status | Bukti |
|:---:|---|:---:|---|
| 12 | Integrasi katalog 500 layanan (4 kategori, 38 sub) | ✅ | T26 · v3.2.0 |
| 13 | Arsitektur dua-tier: layanan unggulan + katalog | ✅ | T26 |
| 14 | Data layer `katalog.ts` + `katalog-lite.ts` (validasi 0 error) | ✅ | T26 |
| 15 | Taksonomi & konten sub-kategori bilingual | ✅ | T26 |
| 16 | Halaman detail katalog: harga, diskon, hemat, CTA WA | ✅ | T26 |
| 17 | Pencarian instan + tab kategori + paginasi | ✅ | T26 |
| 18 | Routing union `resolveAnySlug` + JSON-LD per tier | ✅ | T26 |
| 19 | Katalog 500→502 (BPW/PPIU all-in, PPIHK baru) | ✅ | T36 · v3.10.0 |
| 20 | Dataset wilayah resmi 38 provinsi / 514 kota-kab | ✅ | T38 · v3.12.0 |
| 21 | Prinsip satu-sumber harga (master pricing) | ✅ | T34·T36·T38·T39 |
| 22 | Grafik regulasi data (layanan × wilayah siap query) | 🔄 | blueprint Gerbang 1 |

## Fase 3 — SEO Standar Google & Dokumentasi Hidup

| # | Langkah | Status | Bukti |
|:---:|---|:---:|---|
| 23 | SearchAction `/layanan?q=` fungsional | ✅ | T27 |
| 24 | `robots.ts` dinamis (satu sumber kebenaran) | ✅ | T27 |
| 25 | Clamp title ≤67 & deskripsi ≤158 sitewide | ✅ | T27 |
| 26 | Audit SEO 101/101 PERFECT, 0 issue | ✅ | T27 |
| 27 | Living README + Live Telemetry | ✅ | T28 · v3.3.1 |
| 28 | Diagram hulu-hilir + 3 SOP + animasi GitHub-native | ✅ | T30 · v3.4.0 |
| 29 | Validator README permanen sebagai gate rilis | ✅ | T30 |
| 30 | Programmatic SEO 1.104 halaman kota/provinsi | ✅ | T38 · v3.12.0 |
| 31 | Sitemap 1.680 URL valid | ✅ | T38 |
| 32 | Search Console produksi (verifikasi + submit) | ✅ | T46 — aksi pemilik: sitemap.xml disubmit di GSC (21 Des 2026); robots.txt live memuat `Sitemap: https://www.gconsultant.web.id/sitemap.xml`; lanjutan alami: pantau laporan Pages |
| 33 | Otoritas eksternal: backlink, direktori, media | ⬜ | blueprint Gerbang 4 |

## Fase 4 — Identitas, Domain & Kanal Resmi

| # | Langkah | Status | Bukti |
|:---:|---|:---:|---|
| 34 | Rebrand Royal Navy × Imperial Gold ("Restu Ibu") | ✅ | T31 · v3.5.0 |
| 35 | Purge palet hijau (zero-grep) + aset biner | ✅ | T31 |
| 36 | Pure identity: hapus seluruh jejak PusatPerizinan | ✅ | T32 · v3.6.0 |
| 37 | Domain brand-matched www.gconsultant.web.id | ✅ | T33 · v3.7.0 |
| 38 | Email Command Center 6 kanal departemen | ✅ | T35 · v3.9.0 |
| 39 | Anti-penipuan: rekening resmi + klausul email resmi | ✅ | T28·T35 |
| 40 | DNS mailbox (MX/SPF/DKIM) aktif | ⬜ | T35 (resep diserahkan pemilik) |
| 41 | Strategi keyword "konsultan perizinan" | ✅ | T32 |
| 42 | OG image, ikon, favicon konsisten brand | ✅ | T31 |
| 43 | i18n ID/EN simetris sitewide | ✅ | T24; dijaga tiap rilis |
| 44 | SEO/legal memakai domain email resmi | ✅ | T35 |

## Fase 5 — Produk, Paket & Harga

| # | Langkah | Status | Bukti |
|:---:|---|:---:|---|
| 45 | Garis produk IATA: pilar + GoLite/GoStandard/GoGlobal | ✅ | T34 · v3.8.0 |
| 46 | Master pricing `iata.ts` (satu sumber) | ✅ | T34 |
| 47 | IATA GoLite Paket Lengkap Rp25 jt → Rp12 jt | ✅ | T39 · v3.12.1 |
| 48 | Certification travel BPW/PPIU/PIHK full all-in | ✅ | T36 · v3.10.0 |
| 49 | Promo Khusus 2026 Rp12 jt tersinkron 9 titik | ✅ | T38 · v3.12.0 |
| 50 | Pilar /sertifikasi-travel + PPIU 1.000+ kata | ✅ | T36 |
| 51 | Produk baru PPIHK (Haji Khusus) | ✅ | T36 |
| 52 | BU-MS-009 Pendampingan Transisi ISO 9001:2026 | ✅ | T36 |
| 53 | Harga master ISO (menunggu angka pemilik) | 🔄 | T36 (placeholder 6 jt) |
| 54 | Tangga produk + Compliance-as-a-Service | ⬜ | blueprint Strategi II |
| 55 | Portal klien + invocese/pembayaran otomatis | ⬜ | usulan Dewan (T40) |

## Fase 6 — Otoritas Regulasi & Kepercayaan

| # | Langkah | Status | Bukti |
|:---:|---|:---:|---|
| 56 | Direktori 20 kanal resmi pemerintah (verifikasi 2 jalur) | ✅ | T37 · v3.11.0 |
| 57 | Panggung animasi 7 lapis + role activation | ✅ | T37 |
| 58 | Batasan klaim independen (IATA_AUTHORITY_NOTE) | ✅ | T34 |
| 59 | Dasar hukum primer terverifikasi (UU 13/2008 dkk.) | ✅ | T36 |
| 60 | Disiplin klaim sitewide (tanpa superlatif tak terverifikasi) | ✅ | T32·T36·T37 |
| 61 | Kalender editorial blog (6 artikel ada, rutinitas belum) | 🔄 | T28 |
| 62 | Studi kasus & testimoni klien nyata | ⬜ | blueprint (klaim butuh bukti) |
| 63 | Halaman tim/karier | ⬜ | usulan Dewan (T40) |
| 64 | Kemitraan asosiasi industri | ⬜ | usulan Dewan (T40) |
| 65 | Laporan kepatuhan/keamanan tahunan | ⬜ | usulan Dewan (T40) |
| 66 | Sertifikasi ISO 9001 internal GConsultant | 🔄 | T36 (status internal belum terdokumentasi) |

## Fase 7 — Mesin Pertumbuhan & Jangkauan

| # | Langkah | Status | Bukti |
|:---:|---|:---:|---|
| 67 | Programmatic SEO lini ibadah (1.104 URL) | ✅ | T38 |
| 68 | Direktori /sertifikasi-travel/kota + CollectionPage | ✅ | T38 |
| 69 | Cross-linking pilar ↔ provinsi ↔ kota | ✅ | T38 |
| 70 | Template WhatsApp siap-klik di seluruh CTA | ✅ | T26·T28 |
| 71 | Routing email per departemen (sales/cs/finance) | ✅ | T35 |
| 72 | Audit SEO rutin otomatis (pipeline `seo-audit.py`) | ✅ | T45/T45-b — CI `.github/workflows/seo-audit.yml`: build → server → audit → gate PERFECT 100% + 0 HIGH; push + mingguan; **run hijau pertama: 50891252494** (fix: path output repo-relative + SITE kanonis aktif) |
| 73 | AI Copilot konsultasi (SDK z-ai terpasang) | 🔄 | blueprint Strategi III |
| 74 | Replikasi cetak biru vertikal (pola IATA → vertikal lain) | 🔄 | blueprint Strategi III |
| 75 | Jaringan mitra 38 provinsi | ⬜ | blueprint Gerbang 5 |
| 76 | Kampanye akuisisi berbayar | ⬜ | usulan Dewan (T40) |
| 77 | Program referral/afiliasi | ⬜ | usulan Dewan (T40) |

## Fase 8 — Metodologi & Kekayaan Intelektual

| # | Langkah | Status | Bukti |
|:---:|---|:---:|---|
| 78 | UMEA™ 6 level + guard integritas fail-fast | ✅ | umea.ts; T30 |
| 79 | 21 fungsi kritis / 7 grup arsitektur | ✅ | umea.ts |
| 80 | 3 hukum besar UMEA™ | ✅ | umea.ts |
| 81 | 5 tier dokumen D-10→D-165 | ✅ | umea.ts |
| 82 | UMI™ 12 soal berbobot → 8 band 0–100 | ✅ | umea.ts; T24 |
| 83 | Piagam 2125 | ✅ | umea.ts |
| 84 | Halaman publik /metodologi + JSON-LD | ✅ | T30 |
| 85 | `docs/UMEA_METHODOLOGY.md` (dari sumber kebenaran) | ✅ | 2ddff9a |
| 86 | Blueprint Strategis 2026–2029 (22 halaman) | ✅ | 2ddff9a |
| 87 | Pendaftaran HKI/merek UMEA™ formal | 🔄 | kit `docs/hki/PERMOHONAN_MEREK_UMEA.md` (T41) — pengajuan menunggu pemilik |
| 88 | Whitepaper UMEA™ (publikasi akademik) | 🔄 | draf `docs/WHITEPAPER_UMEA.md` v0.1 (T41) — publikasi menunggu review |

## Fase 9 — Skala Dunia & Warisan

| # | Langkah | Status | Bukti |
|:---:|---|:---:|---|
| 89 | Penerapan UMEA™ ke organisasi sendiri (UMI ≥ 86) | 🔄 | T45 — `docs/UMI_INTERNAL_2026.md`: UMI **76 Scalable** (jujur < 86) + rencana T1–T5 menuju 87→100 (`scripts/umi_internal.py`); tuntas saat T1–T2 terverifikasi |
| 90 | Laporan Indeks UMI™ Nasional (publikasi tahunan) | 🔄 | T45 — draf `docs/LAPORAN_UMI_NASIONAL.md` v1.0 (metodologi + struktur edisi; tanpa data karangan); edisi perdana menunggu gerbang publikasi (n ≥ 200 + flag opt-in) |
| 91 | Sertifikasi profesional UMEA™ (open-core) | ⬜ | blueprint Strategi I |
| 92 | CaaS skala penuh (pendapatan berulang utama) | ⬜ | blueprint Strategi II |
| 93 | Akademi pelatihan UMEA™ | ⬜ | usulan Dewan (T40) |
| 94 | Mesin pemantau perubahan regulasi (data hidup) | ⬜ | blueprint Gerbang 1 |
| 95 | Dashboard klien transparansi progres | ⬜ | usulan Dewan (T40) |
| 96 | Automasi operasional internal | ⬜ | usulan Dewan (T40) |
| 97 | Arsip & succession warisan 2125 | 🔄 | worklog 16 rilis + docs/ |
| 98 | Pengakuan eksternal (penghargaan/ranking dunia) | ⬜ | blueprint ranah reputasi |
| 99 | UMI™ GConsultant ≥ 93 sebagai studi kasus publik | ⬜ | blueprint |

## Lima Langkah Berikutnya

**Bergantung akses pemilik (urutan mendesak):**

1. **#40** Aktifkan DNS mailbox (MX/SPF/DKIM) via Vercel + cPanel — resep sudah disiapkan (T35).
2. **#53** Tetapkan harga master ISO 9001:2026 (kini placeholder 6 jt).
3. **#87** Pengajuan formal DJKI: kit sudah siap (`docs/hki/PERMOHONAN_MEREK_UMEA.md`) — clearance PDKI dulu, lalu ajukan.
4. **#10** Set env GA4/Clarity di Vercel (ada slotnya) lalu redeploy — menutup #10 dan menaikkan UMI internal q11 (rencana T5 `docs/UMI_INTERNAL_2026.md`).
5. **#62** Studi kasus & testimoni klien nyata (butuh izin/arkas pemilik — klaim tanpa bukti dilarang).

**Bisa langsung dikerjakan Dewan tanpa menunggu:** *(#89 & #90 sudah dieksekusi T45 — kini 🔄;
lanjutan masing-masing ada di dokumen rujukannya)*

1. **#22** Bangun mesin grafik regulasi (katalog 2.880 × wilayah 514 dalam satu query).
2. **#73** Hidupkan AI Copilot konsultasi (SDK z-ai sudah di dependensi).
3. **#55** Portal klien MVP (status progres berkas per klien) — juga sumber panel klien #90.
4. **#61** Kalender editorial blog (9 artikel ada; rutinitas belum) + flag opt-in asesmen untuk #90.
5. **#96** Automasi operasional internal — jalankan T1–T3 rencana `docs/UMI_INTERNAL_2026.md`.

## Aturan Mutasi Roadmap

1. Ubah status hanya dengan **bukti baru** (Task ID worklog / commit / rilis) — tanpa bukti, status tidak boleh berpindah.
2. Setiap sesi kerja baru = entri worklog baru (Task ID berikutnya) + pembaruan tabel di sini dalam commit yang sama.
3. Rilis fitur tetap memacu versi 4 titik (package.json, version.ts, CHANGELOG, worklog); pembaruan dokumen murni
   tidak memuncak versi (preseden commit `2ddff9a`).
4. Jalankan `python3 scripts/roadmap_check.py` sebelum commit — memastikan total penanda = 99 dan angka ringkasan konsisten.
