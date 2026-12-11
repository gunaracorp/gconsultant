# Whitepaper UMEA™ — Universal Minimum Enterprise Architecture (Draf v0.1)

> **Status:** Draf untuk review internal & persiapan publikasi (Roadmap 99 langkah **#88**, Gerbang 2 blueprint,
> worklog Task 41). Seluruh fakta diekstrak dari sumber kebenaran repo (`src/data/umea.ts`, `worklog.md`,
> commit `2ddff9a`/`8a5d1fe`) — tanpa data karangan. Publikasi akademik eksternal = langkah lanjutan
> (masih ⬜ di roadmap) setelah validasi pemilik.

---

## Abstrak

Organisasi kecil-menengah di Indonesia tumbuh dengan mengandalkan orang, bukan arsitektur: fungsi kritis
bergantung pada satu individu, dokumentasi tertinggal, dan penggantian satu orang dapat menghentikan roda
usaha. Kami mengusulkan **Universal Minimum Enterprise Architecture (UMEA™)** — kerangka kematangan
organisasi berjenjang yang mendefinisikan enam tingkat arsitektur orang (UMEA-03 hingga UMEA-21), dua puluh
satu fungsi kritis dalam tujuh grup, tiga hukum kontinuitas usaha, lima tier dokumentasi (D-10 hingga D-165),
serta instrumen pengukuran **Universal Maturity Index (UMI™)**: dua belas soal berbobot yang menghasilkan
skor 0–100 dalam delapan band. Bobot soal dijaga sebagai rahasia dagang untuk mencegah pengujian yang
mudah dimanipulasi, sementara struktur kerangka dipublikasikan penuh dan dijaga integritasnya oleh
guard *fail-fast* di aplikasi produksi. Penerapan internal pada platform konsultasi dengan 552 layanan,
1.680 URL SEO teraudit 101/101, dan cakupan wilayah 38 provinsi/514 kota-kabupaten menjadi studi kasus awal.

**Kata kunci:** kematangan organisasi; arsitektur organisasi; indeks kematangan; UMK; konsultasi bisnis.

## Abstract

Small and medium organizations grow people-dependent rather than architecture-dependent: critical functions
hinge on single individuals, documentation lags, and losing one person halts the business. We propose the
**Universal Minimum Enterprise Architecture (UMEA™)** — a six-level organizational architecture (UMEA-03 to
UMEA-21) with twenty-one critical functions across seven groups, three business-continuity laws, five
documentation tiers (D-10 to D-165), and the **Universal Maturity Index (UMI™)**: twelve weighted questions
producing a 0–100 score across eight bands. Question weights are kept as a trade secret to prevent gaming,
while the framework structure is fully published and integrity-guarded by fail-fast checks in the production
application. An internal deployment on a consulting platform (552 services, 1,680 audited SEO URLs at
101/101, coverage of 38 provinces/514 municipalities) serves as the initial case study.

**Keywords:** organizational maturity; enterprise architecture; maturity index; MSME; business consulting.

## 1. Latar Belakang

Tiga masalah mendorong lahirnya UMEA™. *Pertama*, organisasi kecil di Indonesia umumnya berbentuk
"organisasi orang": satu orang memegang banyak fungsi tanpa cadangan, sehingga risiko kegagalan terkonsentrasi
pada manusia, bukan sistem. *Kedua*, jasa konsultasi bisnis tidak memiliki kerangka kematangan yang baku —
rekomendasi sulit dibandingkan antar-periode dan antar-konsultan. *Ketiga*, alat asesmen yang ada mudah
dimanipulasi karena bobot penilaiannya terbuka. UMEA™ menjawab dengan memisahkan dua hal: **struktur kerangka
yang terbuka dan terdokumentasi** (untuk transparansi dan adopsi) dan **bobot penilaian yang tertutup**
(untuk integritas hasil).

## 2. Kerangka UMEA™

**Enam tingkat organisasi (People Architecture).** UMEA-03, UMEA-05, UMEA-07, UMEA-10, UMEA-15, dan
UMEA-21 — angka menunjukkan jumlah minimum orang agar arsitektur level tersebut berfungsi. UMEA-03 ("Sel
Survival") menuntut tiga mesin utama hidup: Arah & Tata Kelola, Operasi & Produk, serta Komersial & Kendali
Keuangan; fungsi pendukung dapat di-outsourcing dengan kendali eksternal yang jelas. Di ujung, UMEA-21
("Organisasi Tangguh") menyediakan arsitektur yang tetap hidup ketika satu peran hilang.

**Dua puluh satu fungsi kritis, tujuh grup.** Setiap fungsi diberi definisi, peran jabatan kini (CLO, CTO,
dan seterusnya), penamaan "bahasa awam", dan justifikasi. Tujuh grup mencakup arah, operasi, pembuatan mesin,
penjagaan uang, perlindungan hukum, pendengaran pelanggan, dan pencarian uang & mitra.

**Tiga hukum besar** (id: `UMEA_LAWS`, sumber kebenaran aplikasi): *Hukum Cakupan Fungsional*,
*Hukum Pemisahan Konflik Kritis*, dan *Hukum Kontinuitas* — tanpa ketiganya, pertumbuhan bertukar dengan
kerentanan. (Catatan histori: prinsip redundansi dijabarkan pada deskripsi level UMEA-15 sebagai "7 grup ×
3 lapis = 21 — Lead + Executor + Backup".)

**Lima tier dokumentasi.** D-10, D-21, D-39, D-75, hingga D-165: jumlah dokumen minimum per tingkat,
sehingga "siap dokumen" terukur, bukan perasaan.

**Piagam 2125.** Komitmen jangka panjang yang menjadi bintang navigasi arah institusi — satu abad di depan.

## 3. Instrumen UMI™ (Universal Maturity Index)

Dua belas soal berbobot → skor 0–100 → delapan band (dari "Bertahan" hingga "Institusional"). Desain
integritas: (1) bobot dirahasiakan (rahasia dagang, UU No. 30 Tahun 2000); (2) guard fail-fast di aplikasi
menolak data asesmen yang tidak konsisten dengan sumber kebenaran; (3) hasil selalu dipetakan ke tindakan
konkret per level UMEA™ — indeks tanpa tindakan dianggap cacat desain.

## 4. Studi Kasus Implementasi Internal (bukti terverifikasi repo)

| Bukti | Nilai | Rujukan |
|---|---|---|
| Katalog layanan terpadu | 552 layanan, taksonomi bilingual | worklog T36 (v3.10.0) |
| Permukaan SEO | 1.680 URL (termasuk 1.104 halaman programmatic) | worklog T38 (v3.12.0) |
| Audit kepatuhan SEO | 101/101 halaman, 0 temuan | worklog T27 (v3.3.0) |
| Cakupan wilayah | 38 provinsi / 514 kota-kabupaten (BPS + Kemendagri) | worklog T38 |
| Arsitektur satu-sumber harga | master pricing, sinkron lintas titik sentuh | worklog T34/T38/T39 |
| Integritas metodologi | guard fail-fast + dokumentasi publik `docs/UMEA_METHODOLOGY.md` | commit 2ddff9a |

Studi kasus ini menunjukkan kerangka yang mendefinisikan dirinya sendiri dengan instrumen yang sama —
penerapan UMI™ formal terhadap GConsultant (target band ≥ 86 "Tangguh") adalah langkah berikutnya di roadmap
(langkah #89) dan akan dilaporkan dalam revisi whitepaper.

## 5. Batasan dan Etika

1. UMI™ adalah **asesmen mandiri terstruktur**, bukan audit kepatuhan hukum atau jaminan hasil.
2. Bobot soal dirahasiakan demi integritas — konsekuensinya, replikasi independen penuh memerlukan kerja sama
   dengan pemilik metodologi.
3. UMEA™ belum merupakan standar internasional; klaim publik selalu memakai batasan klaim konservatif
   (prinsip repo sejak v3.8.0: tanpa afiliasi, tanpa jaminan).
4. Data studi kasus berasal dari artefak yang bisa diaudit publik (worklog, commit, halaman hidup) —
   bukan klaim yang tidak dapat diverifikasi.

## 6. Arah Riset (Gerbang 2 — belum dijadwalkan, tanpa tanggal karangan)

- Validasi psikometrik instrumen (reliabilitas antar-penilai, sensitivitas band).
- Studi lintas organisasi: korelasi skor UMI™ dengan indikator kelangsungan usaha.
- Revisi whitepaper berikutnya memasukkan hasil UMI™ internal (#89) dan data pengguna asesmen.
- Penyusunan manuskrip untuk jurnal/konferensi manajemen Indonesia.

## Referensi

1. `src/data/umea.ts` — sumber kebenaran kerangka (6 level, 21 fungsi, 3 hukum, 5 tier, 8 band, Piagam 2125).
2. `docs/UMEA_METHODOLOGY.md` — rumusan publik metodologi (commit 2ddff9a).
3. `worklog.md` Task 24–40 — jejak audit setiap angka yang dikutip.
4. UU No. 30 Tahun 2000 tentang Rahasia Dagang (dasar penjagaan bobot UMI™).
5. ISO 9001:2026 (terbit 16 September 2026, ISO/TC 176/SC 2; masa transisi s.d. 30 September 2029) —
   konteks standarisasi sistem manajemen yang diadopsi lini sertifikasi GConsultant (worklog T36).
6. `docs/hki/PERMOHONAN_MEREK_UMEA.md` — kit pendaftaran merek UMEA™ (worklog T41).
