# Self-Assessment UMI™ Internal GConsultant — 2026

> **Dokumen:** `docs/UMI_INTERNAL_2026.md` · **Task:** T45 (Roadmap #89)
> **Tanggal asesmen:** 21 Desember 2026 · **Asesor:** Dewan (sesi agen Z.ai) + verifikasi bukti repo
> **Instrumen:** UMI™ 12 pertanyaan berbobot — mesin skor yang **sama persis** dengan situs
> (`src/data/umea.ts → scoreUmea`), direplikasi di `scripts/umi_internal.py`.

## 1. Prinsip Asesmen

1. **Skala jawaban 0–3** (identik `UMEA_SCALE`): 0 = tidak ada · 1 = mulai (belum jalan) ·
   2 = berjalan tetapi belum terdokumentasi · 3 = terdokumentasi, terukur, dan diaudit.
2. **Tanpa bukti, tidak naik skor.** Setiap jawaban merujuk bukti di repo/worklog — aturan
   mutasi roadmap diterapkan ke diri sendiri.
3. **Jujur itu murah, klaim itu mahal.** Skor boleh jelek; yang tidak boleh adalah menggelembungkan.
   GConsultant mengajari klien disiplin klaim (Roadmap #60) — maka asesmen internal memakai disiplin yang sama.
4. **Reproduksibel:** `python3 scripts/umi_internal.py` mencetak tabel skor yang sama; mengubah
   jawaban di skrip = skenario what-if, bukan mengubah bukti.

## 2. Jawaban & Bukti per Pertanyaan

| # | Dimensi (grup) | Bobot | Skor | Bukti / Alasan |
|:---:|---|:---:|:---:|---|
| q1 | Direction (DIRECTION) | 3 | **3** | Blueprint Strategis 2026–2029 22 hal. (`docs/blueprint/`) · Roadmap 99 9 fase (`docs/ROADMAP_99.md`) · Piagam 2125 (`umea.ts`) — visi, target, dan strategi **tertulis, terukur, diaudit tiap rilis** |
| q2 | Governance (DIRECTION) | 2 | **3** | Aturan mutasi roadmap ("status berubah hanya dengan bukti") · Dewan 46 pakar dengan disposisi per gerbang (T40) · preseden penolakan gantt fiktif (worklog L138) — aturan main keputusan tertulis dan dipaksa |
| q3 | Operations (VALUE) | 3 | **3** | Workflow Operasional 12 Tahap (SOP klien, 2 titik keputusan) · sertifikasi ISO 9001:2015 memaksa SOP terukur · estimasi waktu per layanan tampil publik — SOP inti terdokumentasi |
| q4 | Technology (VALUE) | 3 | **3** | 16+ rilis terdokumentasi (worklog T24–T44, sinkron 4 titik versi) · gate kualitas: `seo-audit.py` 101/101, `readme-validate.py`, `roadmap_check.py` · penanggung jawab teknis jelas (agent + owner) |
| q5 | Customer (MARKET) | 2 | **2** | 6 kanal email resmi (cs@, finance@, admin@…) + WA resmi + kanal lapor penipuan — sistem penerimaan **jalan**; namun SOP penanganan keluhan (SLA, eskalasi, log) **belum terdokumentasi** → belum 3 |
| q6 | Revenue (MARKET) | 2 | **1** | Funnel WhatsApp 0-form hidup (T24, E2E), routing email per departemen (T35) — jalur prospek **ada**; pengukuran prospek→closing (pipeline metrics, konversi, sumber lead) **belum dijalankan** → 1 |
| q7 | Finance (CONTROL) | 3 | **2** | Rekening resmi tunggal BCA a.n. Gugun Gunara + kanal finance@ (T35) — pemisahan dari uang pribadi pada praktik operasional; **buku besar & laporan rutin belum terdokumentasi di repo** → belum 3 |
| q8 | Legal (CONTROL) | 3 | **3** | AHU-038293.AH.01.30 Tahun 2024 · ISO 9001:2015 · domain & 6 email resmi verifikasi 2 jalur (T33, T35) · disiplin klaim sitewide (T32, T36) — legalitas inti lengkap dan ter-update |
| q9 | Audit (CONTROL) | 2 | **2** | Pemeriksaan silang **produk** hidup & terdokumentasi: berkas klien "diperiksa dua kali sebelum masuk instansi" (FAQ), audit 4 mesin (seo/readme/roadmap/verify) · pemeriksa silang **keuangan** (pencatat ≠ pemeriksa) belum terdokumentasi → 2 |
| q10 | People (PEOPLE) | 3 | **2** | RUNBOOK + WHITEPAPER + UMEA_METHODOLOGY (dokumentasi penggantian pengetahuan) · 46 dokumen Dewan sebagai cadangan pengetahuan — namun **backup per kritis-peran formal** (solo-founder dependency) belum ada → belum 3 |
| q11 | Data (INTELLIGENCE) | 2 | **2** | Keputusan roadmap berbasis audit & angka terverifikasi (101/101, 4.008 URL, 2.880 layanan) · namun **analitik pelanggan (GA4/Clarity) belum aktif di produksi** — Roadmap #10 ⬜ → belum 3 |
| q12 | Continuity (RESILIENCE) | 3 | **1** | Ketergantungan founder-agent masih tinggi: pengetahuan krusial ada di satu otak; RUNBOOK ada tapi **uji "pemilik hilang 30 hari" belum pernah dijalankan** → 1 (jujur, ini terlemah #2) |

## 3. Hasil Skor (dihitung kode — `scripts/umi_internal.py`)

```text
TOTAL = 68/90 → UMI 76 → band Scalable (76–85)
Terlemah 3 : Revenue 33% · Continuity 33% · Customer 67%
Terkuat 2  : Legal 100% · Technology 100%
```

**Interpretasi:** organisasi berada di band **Scalable** — mesin operasional dan legalitas sudah
institusional (Legal, Technology, Direction, Operations, Governance = 100%), tetapi **mesin
komersial dan ketahanan** (Revenue, Continuity) masih berjalan tanpa pengukuran dan tanpa uji
kemandirian. Pola klasik perusahaan layanan profesional pra-skala: produksinya kuat,
sistem penjualannya belum.

## 4. Rencana Tindakan Menuju Target #89 (UMI ≥ 86) dan #99 (UMI ≥ 93)

Ambang mentah: UMI 86 = **≥78/90** · UMI 93 = **≥84/90** (dari mesin skor).

| Tahap | Tindakan | Item Naik | UMI Hasil | Bukti Wajib Saat Tuntas |
|:---:|---|---|:---:|---|
| **T1** | Pasang pipeline terukur: log lead WA/email → status → closing, review bulanan | Revenue 1→3 | — | tabel pipeline + SOP pencatatan di `docs/` |
| **T2** | Uji continuity: jalankan simulasi "founder hilang 30 hari" + runbook tuntas | Continuity 1→3 | **87 (Tangguh)** → *#89 TUNTAS* | laporan simulasi + runbook final `docs/RUNBOOK.md` |
| **T3** | Dokumentasikan SOP keluhan pelanggan (SLA balas, eskalasi, log keluhan) | Customer 2→3 | **89** | `docs/SOP_KELUHAN.md` |
| **T4** | Dokumentasikan laporan keuangan rutin + pemisahan pencatat/pemeriksa | Finance 2→3, Audit 2→3 | **94 (Institusional)** → *#66/#99 aman* | template laporan bulanan + klausul cross-check |
| **T5** | Backup formal per peran kritis + aktifkan GA4/Clarity (Roadmap #10) | People 2→3, Data 2→3 | **100 (Adaptif)** | matriks backup peran + dasbor analitik |

**Ketergantungan antar-roadmap:** T5 membutuhkan **#10** (GA4/Clarity produksi, menunggu redeploy
#08) dan memperkuat **#96** (automasi internal). T1–T2 juga menjadi prasyarat kredibel untuk
**#90** (Laporan Indeks UMI™ Nasional — operator indeks harus mempraktikkan instrumennya sendiri)
dan **#99** (studi kasus publik UMI ≥ 93).

## 5. Status Roadmap Setelah Dokumen Ini

- **#89** ⬜ → **🔄**: self-assessment + rencana tindakan T1–T5 **selesai** (bukti: dokumen ini +
  `scripts/umi_internal.py` + worklog T45); penerapan penuh (UMI ≥ 86 terverifikasi ulang)
  menunggu T1–T2. Tidak boleh langsung ✅ — skor saat ini 76 < 86.
- Laporan tahun berikutnya direncanakan ulang setelah T1–T5 (target review: setelah redeploy #08).
