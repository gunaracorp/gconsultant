# Laporan Indeks UMI™ Nasional — Metodologi & Struktur Publikasi

> **Dokumen:** `docs/LAPORAN_UMI_NASIONAL.md` · **Task:** T45 (Roadmap #90)
> **Status:** 🔄 **Draf v1.0 — metodologi & struktur siap; edisi perdana menunggu agregasi data.**
> **Prinsip repo:** dokumen ini TIDAK memuat angka hasil — tidak ada data karangan. Angka hanya
> diisi setelah instrumen berjalan dan data tervalidasi (lihat §6 Gerbang Publikasi).

## 1. Tujuan & Posisi

Laporan Indeks UMI™ Nasional (LIN) adalah **publikasi tahunan** yang memetakan kematangan
sistem usaha Indonesia memakai instrumen UMI™ (12 pertanyaan berbobot, skala 0–3, skor 0–100,
8 band) yang sudah dipakai publik di [`/asesmen`](https://www.gconsultant.web.id/asesmen).

- **Bukan sensus nasional.** LIN adalah indeks berbasis **panel sukarela** (responden asesmen
  publik yang opt-in + panel klien aktif dengan konsentiran). Setiap publikasi menyertakan
  batasan metodologis ini secara eksplisit — melarang diri sendiri mengklaim "data nasional".
- **Operator indeks = GConsultant.** Disklaimer independensi ditulis di setiap edisi: operator
  juga penyedia layanan penyelesaian hasil asesmen; instrumen dan bobot tidak diubah untuk
  memanipulasi hasil (bobot = trade secret terkunci di `src/data/umea.ts` + guard fail-fast).
- **Mengapa GConsultan berhak:** instrumen UMI™ adalah kekayaan intelektual sendiri
  (Roadmap #87), digunakan publik sejak v3.0.0, dan menjalani self-assessment internal
  (Roadmap #89, `docs/UMI_INTERNAL_2026.md`) — operator mempraktikkan instrumennya sendiri.

## 2. Instrumen (terkunci — jangan diubah antar-edisi)

| Komponen | Spesifikasi | Sumber Kebenaran |
|---|---|---|
| 12 pertanyaan | q1–q12 (Direction, Governance, Operations, Technology, Customer, Revenue, Finance, Legal, Audit, People, Data, Continuity) | `src/data/umea.ts → UMEA_QUESTIONS` |
| Bobot | q1=3, q2=2, q3=3, q4=2, q5=2, q6=2, q7=3, q8=3, q9=2, q10=3, q11=2, q12=3 → denominator 90 | idem (trade secret, guard `UMEA_*_VALID`) |
| Skala jawaban | 0 = tidak ada · 1 = mulai · 2 = berjalan tak terdokumentasi · 3 = terdokumentasi & diaudit | `UMEA_SCALE` |
| Formula | `UMI = Σ(bobot×jawaban) / 90 × 100` (bulat) | `scoreUmea()` |
| 8 band | Rapuh 0–20 … Institusional 93–97 … Adaptif 98–100 | `UMI_BANDS` |
| Level & dokumen | UMEA-03…UMEA-21 · D-10…D-165 | `UMEA_LEVELS`, `UMEA_DOC_TIERS` |

**Kalibrasi antar-edisi:** jika instrumen berubah, edisi menyatakan "versi instrumen vX" dan
perbandingan antar-edisi hanya dilakukan pada subset soal yang tidak berubah.

## 3. Sumber Data & Etika (UU PDP No. 27/2022)

1. **Panel publik `/asesmen`:** anonim, tanpa akun, tanpa data pribadi — jawaban 12 soal +
   (opt-in eksplisit) provinsi & sektor. Penambahan flag opt-in + atribusi wilayah/sektor adalah
   satu-satunya perubahan produk yang diperlukan (ditandai sebagai prasyarat §6).
2. **Panel klien aktif:** agregat dari dokumen UMEA™ klien — hanya dengan klausul konsentiran
   dalam perjanjian kerja; identitas klien tidak pernah muncul tanpa izin tertulis.
3. **Anti-manipulasi:** rate-limit per sesi; uji outlier (jawaban seragam 3 pada semua soal dalam
   <60 detik ditandai dan ditinjau); tidak ada koreksi manual atas skor — hanya penanduan.
4. **Privasi:** tak ada PII (nama, telepon, email) yang masuk dataset laporan; provinsi & sektor
   hanya pada respons opt-in; retensi data mentah ≤ 24 bulan; publikasi hanya agregat (min. cell
   size — lihat §5).

## 4. Metodologi Agregasi

- **Unit analisis:** satu respons asesmen = satu usaha (deduplikasi via token sesi anonim;
  usaha yang mengulang asesmen memakai respons terbaru per tahun edisi).
- **Indeks:** rata-rata UMI (aritmetik) + distribusi 8 band + median per dimensi 12 (rasio 0–100%).
- **Pemotongan publikasi:** agregat nasional (tanpa batas), per provinsi & per sektor hanya
  dipublikasi bila **n ≥ 30** respons valid pada tahun edisi (cell kecil → digabung "lainnya").
- **Kovariat yang dilaporkan:** ukuran tim (UMEA-03…21), provinsi, sektor KBLI (4 kategori induk).
- **Batasan yang wajib ditulis di tiap edisi:** panel sukarela (bias self-selection), tanpa
  penimbangan populasi, tidak representatif untuk inferensi statistik nasional — LIN adalah
  *indikator tren instrumen-terstandar*, bukan survei probabilitas acak.

## 5. Struktur Edisi Tahunan (template bab)

| Bab | Isi |
|:---:|---|
| 0 | Ringkasan eksekutif 1 halaman (UMI nasional, distribusi band, 3 temuan utama) |
| 1 | Metodologi (versi instrumen, panel, batasan) |
| 2 | Profil panel (n, provinsi, sektor, ukuran usaha — tabel & peta 38 provinsi) |
| 3 | UMI nasional + distribusi 8 band |
| 4 | Kematangan per dimensi 12 (radar + tabel rasio) |
| 5 | Peta provinsi & sektor (n≥30) |
| 6 | Analisis ukuran usaha × band (UMEA level) |
| 7 | Studi kasus: **UMI™ GConsultant sendiri** (Roadmap #99 — bila T4 tuntas, UMI ≥ 93) |
| 8 | Rekomendasi kebijakan & tindakan per band |
| 9 | Lampiran: instrumen 12 soal ID/EN, kamus data, klausul privasi |

## 6. Gerbang Publikasi (checklist sebelum edisi perdana)

- [ ] Flag opt-in provinsi/sektor aktif di mesin asesmen (perubahan produk kecil, teruji E2E)
- [ ] Rekam jawab anonymized ke penyimpanan (SQLite eksisting → tabel `umi_responses`)
- [ ] n valid ≥ 200 respons dalam 12 bulan (ambang kredibilitas edisi perdana)
- [ ] Self-assessment internal diperbarui (Roadmap #89) dan ditaruh sebagai Bab 7
- [ ] Peer review metodologi oleh 3 Dewan + persetujuan pemilik (aturan repo)
- [ ] Halaman publik `/laporan-umi` + PDF edisi perdana + JSON-LD `Report`

## 7. Jadwal Produksi

| Kuartal | Aktivitas |
|:---:|---|
| Q1 | Deploy flag opt-in + tabel respons; mulai akumulasi |
| Q2–Q3 | Monitoring kualitas data; outlier review; update self-assessment |
| Q4 | Agregasi → draf edisi → peer review → publikasi (bila ambang n terpenuhi) |

---

*Rujukan silang: Roadmap 99 #90 (dokumen ini), #89 (`docs/UMI_INTERNAL_2026.md`), #99 (studi
kasus publik), #55/#95 (portal klien — sumber panel klien), `docs/WHITEPAPER_UMEA.md`
(fondasi akademik instrumen), worklog T45.*
