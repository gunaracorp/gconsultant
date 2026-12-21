# UMEA™ — Universal Minimum Enterprise Architecture

> **Dokumentasi metodologi milik GConsultant** — disarikan langsung dari single source of truth:
> `src/data/umea.ts`. Halaman publik: `/metodologi` · asesmen interaktif: `/asesmen`.
>
> © 2026 Gugun Gunara — Trade Secret & Copyright. Kerangka (level, fungsi, tier, hukum) didokumentasikan
> di sini untuk penggunaan internal dan produk; **bobot penilaian UMI™ dan mesin pemetaan skor tetap
> rahasia dagang (Lapisan 3 — IP Fortress)** dan hanya tersimpan di kode.

---

## 1. Filosofi

UMEA™ menjawab satu pertanyaan: **berapa jumlah orang minimum yang membuat sebuah usaha tidak lagi
bergantung pada satu individu?** Organisasi tidak runtuh karena kehilangan orang — ia runtuh karena
kehilangan fungsi kritis tanpa pengganti. Metodologi ini mengukur keutuhan fungsi, bukan jumlah jabatan,
lalu memetakannya ke tingkat kematangan organisasi dan kebutuhan dokumentasi.

Tiga prinsip yang menahannya di aplikasi:

- **Z1 — Modular Eternity**: dataset murni tanpa UI; dipakai `/metodologi`, `/asesmen`, dan JSON-LD.
- **Z2 — Content Outlives Code**: data bisa diganti tanpa merobohkan modul lain.
- **Piagam 2125**: metodologi yang diwariskan, bukan tren yang dijual.

## 2. Enam Tingkat Organisasi (People Architecture)

| ID | Orang | Kode | Nama ID | Tag | Tier Dokumen | Cocok Untuk |
|:---|:---:|---|---|---|:---:|---|
| UMEA-03 | 3 | Survival Cell | Sel Survival | Usaha bisa mulai | D-10 | UMKM, toko, usaha perorangan, startup tahap awal |
| UMEA-05 | 5 | Launch Cell | Sel Peluncuran | Usaha mulai profesional | D-21 | Usaha bertumbuh, tim 5 orang, klinik, agensi |
| UMEA-07 | 7 | Core Organization | Organisasi Inti | Kelengkapan fungsional | D-21 | Perusahaan menengah, manufaktur kecil, distributor |
| UMEA-10 | 10 | Operational Organization | Organisasi Operasional | Kelengkapan operasional | D-39 | Perusahaan multi-cabang, startup Series A, koperasi menengah |
| UMEA-15 | 15 | Scale Organization | Organisasi Skala | Siap scale-up | D-39 / D-75 | Perusahaan besar, grup usaha, franchise |
| UMEA-21 | 21 | Resilient Organization | Organisasi Tangguh | Ketahanan institusional | D-75 / D-165 | Holding, asosiasi, federasi, koperasi multipihak, ekosistem |

## 3. Dua Puluh Satu Fungsi Kritis (7 Grup Arsitektur)

| # | Grup | Fungsi Kritis |
|:---:|---|---|
| 1 | DIRECTION | Purpose & Vision |
| 2 | DIRECTION | Strategy |
| 3 | DIRECTION | Governance & Decision |
| 4 | VALUE | Product / Service |
| 5 | VALUE | Technology & Infrastructure |
| 6 | VALUE | Operations & Delivery |
| 7 | VALUE | Quality & Improvement |
| 8 | MARKET | Customer & Experience |
| 9 | MARKET | Marketing & Brand |
| 10 | MARKET | Sales & Revenue |
| 11 | MARKET | Partnership & Ecosystem |
| 12 | CONTROL | Finance |
| 13 | CONTROL | Risk |
| 14 | CONTROL | Legal & Compliance |
| 15 | CONTROL | Audit & Assurance |
| 16 | PEOPLE | Human Capital |
| 17 | PEOPLE | Leadership & Succession |
| 18 | INTELLIGENCE | Data & Analytics |
| 19 | INTELLIGENCE | Knowledge & Innovation |
| 20 | RESILIENCE | Security, Safety & Continuity |
| 21 | RESILIENCE | Reputation, Stakeholder & Legacy |

## 4. Lima Tier Dokumentasi

| Tier | Jumlah Dokumen | Nama | Untuk Siapa |
|:---:|:---:|---|---|
| D-10 | 10 | Minimum Launch Pack | UMKM & usaha baru |
| D-21 | 21 | Professional Foundation | Usaha bertumbuh & profesional |
| D-39 | 39 | International Scale | Perusahaan scale-up & investor-ready |
| D-75 | 75 | Enterprise Architecture | Perusahaan besar & grup usaha |
| D-165 | 165 | Institutional Architecture | Holding, asosiasi, federasi, koperasi besar |

## 5. Tiga Hukum Besar UMEA™

1. **Hukum Cakupan Fungsional** — Setiap fungsi kritis wajib memiliki penanggung jawab yang jelas.
   Orang boleh merangkap, fungsi tidak boleh yatim.
2. **Hukum Pemisahan Konflik Kritis** — Satu orang tidak boleh mengendalikan fungsi yang saling
   bertentangan tanpa kendali kompensasi: Sales ≠ approval pembayaran, Finance ≠ audit independen,
   Developer ≠ approval produksi tunggal.
3. **Hukum Kontinuitas** — Tidak ada fungsi kritis yang boleh bergantung permanen pada satu individu;
   wajib ada backup, dokumentasi, dan jalur penggantian.

## 6. UMI™ — Universal Maturity Index

Asesmen kematangan organisasi: **12 pertanyaan berbobot** (bobot 1–3) dengan skala jawaban 0–3
(`0 Tidak ada → 1 Mulai → 2 Berjalan → 3 Terdokumentasi`), dinormalisasi menjadi skor **0–100**
lalu dibaca pada **8 band**:

| Band | Rentang | Kode | Nama ID |
|:---:|:---:|---|---|
| 1 | 0–20 | Fragile | Rapuh |
| 2 | 21–40 | Survival | Bertahan |
| 3 | 41–60 | Functional | Fungsional |
| 4 | 61–75 | Professional | Profesional |
| 5 | 76–85 | Scalable | Scalable |
| 6 | 86–92 | Resilient | Tangguh |
| 7 | 93–97 | Institutional | Institusional |
| 8 | 98–100 | Adaptive | Adaptif / Frontier |

Hasil asesmen memetakan klien ke level UMEA™ dan tier dokumen yang direkomendasikan
(bobot per dimensi dan mesin pemetaan tidak dipublikasikan — lihat catatan IP di atas).

## 7. Piagam 2125

> Dilihat dari seratus tahun ke depan, GConsultant berdiri bukan sebagai penjual jasa, melainkan
> sebagai arsitek ketahanan organisasi Indonesia.
>
> Kami percaya usaha, asosiasi, koperasi, dan negara tidak runtuh karena kehilangan orang — mereka
> runtuh karena kehilangan fungsi kritis tanpa pengganti. Karena itu setiap karya kami diuji dengan
> satu pertanyaan: masihkah ini bernilai di tahun 2125?
>
> Kami mewariskan metodologi, bukan tren; arsitektur, bukan sekadar nasihat; dan keberanian moral
> untuk menolak jalan pintas yang mengkhianati amanah.
>
> Kepada pengguna tahun 2125: semoga sistem yang kami bangun hari ini membuat Anda lebih mudah
> membangun hari esok Anda.

## 8. Integrasi & Jaminan Integritas di Aplikasi

- `/metodologi` — peta metodologi untuk publik; `/asesmen` — mesin skor 12 soal → band UMI™.
- Dataset dipakai lintas modul (funnel konsultasi, JSON-LD) tanpa duplikasi (Z1/Z2).
- Guard integritas di akhir `umea.ts` memvalidasi jumlah elemen **dan kelengkapan field** saat build/runtime:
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
tidak dipublikasi di halaman publik (Lapisan 3).
