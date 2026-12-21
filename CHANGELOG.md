# Changelog — GConsultant

Semua perubahan penting dicatat di sini (format: Keep a Changelog, SemVer).

## [4.2.0] — 2026-12-21 — UMEA™ God Mode: Metodologi Tier Max

- **`/metodologi` direkonstruksi 8 seksi** — halaman metodologi terlengkap yang pernah ada: 3 Hukum + turunan operasional & pelanggaran umum · 6 Level + mesin/gejala keropok/pemicu naik · tabel 21 fungsi · **diagnosis 21 fungsi 3 lensa** (pertanyaan diagnosis / bar terdokumentasi / sinyal keropok, dikelompokkan 7 grup) · 5 tier + dokumen pembeda · **mesin UMI™ 6 tahap** · 8 band terperinci (diagnosis/fokus intervensi/level selaras) · 3 Prinsip Abadi Z-1/Z-2/Z-3.
- **Data layer `umea.ts`** (sumber kebenaran tunggal): +189 sel doktrin bilingual ID/EN — UMEA_ENGINE_STEPS, UMEA_PRINCIPLES, dan per-entitas fields; tanpa membocorkan bobot (IP Fortress tetap terkunci).
- **Guard fail-fast diperluas**: validasi per-field semua doktrin baru + `UMEA_MASTER_VALID` (8 guard) — data tidak konsisten = build gagal cepat.
- **FAQ JSON-LD 4 → 7** (mesin 6 tahap, pemicu naik tingkat, gejala keropok) + 8 keyword baru; dateModified 2026-12-21.
- i18n ID/EN simetris +30 kunci; visual tetap Royal Navy × Imperial Gold, responsif penuh.

## [4.1.0] — 2026-12-21 — AI Search Full Power: GEO (Generative Engine Optimization)

### Added
- **robots.txt allowlist AI eksplisit (v4.1.0)**: 12 crawler mesin pencari (Googlebot×3, Bingbot, DuckDuckBot, YandexBot, Slurp, Baiduspider, Naver Yeti, SeznamBot, Applebot) + 21 crawler mesin pencari & asisten AI (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-Web, anthropic-ai, PerplexityBot, Perplexity-User, Google-Extended, Applebot-Extended, Amazonbot, CCBot, Bytespider, meta-externalagent/fetcher, DuckAssistBot, YouBot, cohere-ai, MistralAI-User, ImagesiftBot, Diffbot, PetalBot) — semua diizinkan penuh ke seluruh konten.
- **llms.txt + llms-full.txt (standar llmstxt.org)**, digenerate `scripts/build-llms.py`: `public/llms.txt` — ringkasan resmi perusahaan + fakta + 25 kategori + 50 layanan unggulan + panduan kutip; `public/llms-full.txt` (±935 KB) — katalog mesin-ramah 2.880 layanan (50 unggulan + 495 katalog + 511 inti konten penuh + 1.824 varian wilayah) dengan URL kanonis, harga, lingkup, estimasi, dan batasan. Total disinkronkan dengan situs (2.880).
- **IndexNow**: kunci publik `/9c4f2b7ae6d1485fa0c3b8d17e2a64f9.txt` + `scripts/indexnow-submit.sh` — satu panggilan men-submit ±4.008 URL ke Bing, Yandex, Naver, Seznam & mitra IndexNow (jalankan setelah deploy).
- **Header `X-Robots-Tag`** global (`all, max-image-preview:large, max-snippet:-1, max-video-preview:-1`) di `next.config.ts` — snippet penuh & pratinjau gambar besar untuk semua mesin.

### Roadmap Fase 9 (T45 — 2026-12-21, tanpa version bump)

- **Roadmap #72 ✅**: audit SEO otomatis dijadwalkan — `.github/workflows/seo-audit.yml` (build → server → audit 11 kriteria → gate PERFECT 100% + 0 HIGH; push + mingguan).
- **Roadmap #89 🔄**: self-assessment UMI™ internal — `docs/UMI_INTERNAL_2026.md` + `scripts/umi_internal.py` (UMI 76 Scalable; rencana T1–T5 menuju ≥86/≥93; jawaban berbukti, tanpa klaim).
- **Roadmap #90 🔄**: draf metodologi & struktur Laporan Indeks UMI™ Nasional — `docs/LAPORAN_UMI_NASIONAL.md` v1.0 (instrumen terkunci, panel sukarela, gerbang publikasi n≥200, tanpa data karangan).
- Posisi Roadmap 99: **64 ✅ / 13 🔄 / 22 ⬜**; README + badge disinkronkan.

### Roadmap T46 (2026-12-21, tanpa version bump)

- **#08 ✅ / #11 ✅**: produksi terbukti berjalan build terbaru — probe `GET /api/status` → v4.1.0 (uptime 2026-12-21), telemetry hidup penuh.
- **#09 ✅ / #32 ✅**: Google Search Console aktif — pemilik memverifikasi properti + submit sitemap.xml (4.008 URL, 807 KB, HTTP 200, dinyatakan `Sitemap:` di robots.txt).
- Posisi Roadmap 99: **68 ✅ / 11 🔄 / 20 ⬜** — dua langkah 🔴 warisan README (#08, #32) resmi tertutup.

### Changed
- **README rebuild internasional (52,7 KB, 891 baris)**: banner + typing SVG animasi, 11 diagram Mermaid (tambah GEO flowchart), 44 heading, badge telemetri hidup, katalog collapsible 2.880, seksi AI/GEO baru, struktur proyek, kontribusi, snake animation + workflow
- **hreflang `x-default`** ditambahkan di seluruh tipe halaman (`pageMetadata` + `catalogMetadata` + `k2026Metadata`) — sinyal internasional lengkap untuk Google & mesin AI.
- Versi 4.0.0 → 4.1.0 (version.ts, package.json, CHANGELOG, worklog; /api/status otomatis).

## [4.0.0] — 2026-12-21 — Katalog 2.337 Layanan: 2.335 Halaman Baru (1 Produk 1 Halaman)

### Added
- **Katalog 2.337 Layanan (v4.0.0)** — instalasi penuh katalog resmi dari dokumen `GConsultant-IMPORT-WEB-2337.csv` + `GConsultant-KONTEN-HALAMAN-513.csv` (+ GATE-OPERASIONAL & Master KBLI sebagai rujukan): **511 layanan inti + 1.824 varian wilayah per provinsi = 2.335 halaman detail baru**, satu produk satu halaman, total situs kini **2.880 layanan aktif** (52 unggulan + 493 katalog + 2.335 katalog 2026).
- **Data ter-generate** (`scripts/build-katalog-2026.py`): `src/data/katalog-2026.ts` (inti + konten per halaman dari dokumen KONTEN-HALAMAN: SEO title, meta, ringkasan, tujuan, ruang lingkup, output, dokumen awal, biaya di luar jasa, estimasi waktu, disclaimer), `katalog-2026-wilayah.ts` (1824 varian, konten join induk + penyesuaian provinsi), `katalog-2026-meta.ts` (taksonomi 25 grup G26 → 4 kategori induk BU/KP/LH/SK, konten keluarga bilingual ID/EN + FAQ 5 butir per grup), `katalog-2026-lite.ts` (indeks pencarian klien 2.837 entri).
- **Renderer halaman baru** `src/components/catalog-2026-detail.tsx`: kartu harga (normal/diskon/hemat), ringkasan & tujuan, ruang lingkup bernomor, output, dokumen awal, estimasi waktu, biaya di luar jasa (kotak amber), disclaimer, FAQ accordion, tautan silang provinsi (inti → varian wilayah; wilayah → saudara provinsi), related se-grup G26, CTA WhatsApp berkode.
- **Routing & SEO**: `/layanan/[slug]` menangani tier baru (metadata dari dokumen; JSON-LD Service+Offer, Breadcrumb, FAQPage, HowTo); sitemap +2.335 URL → **4.008 URL**; badge README diperbarui; pencarian `/layanan` kini mencakup Katalog 2026 (filter kategori & chip sub G26).

### Changed
- **Pembersihan bentrok slug (10)**: 7 item katalog lama dengan slug identik & produk sama dihapus dari `katalog.ts` (URL-nya kini dilayani halaman Katalog 2026 — `pendaftaran-desain-industri`, `pendaftaran-paten-sederhana`, `pengalihan-hak-merek`, `perubahan-anggaran-dasar-pt`, `perubahan-data-sertifikat-halal`, `sertifikasi-haccp`, `sertifikasi-iso-37001-anti-penyuapan`); PP-0002 "Pendirian PT PMDN" memakai slug `pendirian-pt-pmdn` (slug dokumen dipakai halaman unggulan PT); PP-0003 (PT PMA) & PP-0005 (CV) inti tidak diduplikasi — produk sama sudah tersedia di halaman unggulan premium (varian wilayahnya tetap dibuat).
- **Copy jumlah layanan**: "500+"/"500 layanan" → "2.800+"/"2.880 layanan" di i18n (ID/EN), layout metadata, hero stat counter (500+ → 2.800+), dan halaman /layanan.
- Versi 3.12.1 → 4.0.0 (version.ts, package.json, CHANGELOG, worklog; /api/status otomatis).

## [3.12.1] — 2026-11-20 — IATA GoLite Paket Lengkap: Rp12 Jt (Katalog Rp25 Jt) + Label Promo Diseragamkan

### Changed
- **IATA GoLite → Paket Lengkap (angka pemilik 2026-11-20)**: katalog **Rp19.500.000 → Rp25.000.000**, promo **Rp9.750.000 → Rp12.000.000** — kini senada dengan kampanye sertifikasi travel (semua paket unggulan Rp12 jt). Satu sumber `src/data/iata.ts` diperbarui (priceCatalog, pricePromo, nameId "IATA GoLite — Paket Lengkap" / nameEn "Complete Package"); string harga hardcode di `services-iata.ts` ikut disinkronkan (desc ID/EN, FAQ harga ID/EN, deskripsi layanan umum "mulai Rp12.000.000"), plus baris tabel README.
- **Label promo IATA diseragamkan**: "Promo Konsultasi 2026" / "2026 Consultancy Promo" → **"Promo Khusus 2026" / "2026 Special Promo"** (`IATA_PROMO_LABEL` + seluruh string hardcode di GoStandard & GoGlobal — harga GoStandard Rp37,5/Rp18,75 jt dan GoGlobal Rp75/Rp37,5 jt TIDAK berubah).
- Regresi terjaga: verifikasi v3.12.0 (62 cek) tetap lolos; sweep 0 sisa harga/label lama.

## [3.12.0] — 2026-11-20 — Promo Khusus 2026: Rp12 Jt Sertifikasi Travel + Programmatic SEO 1.104 Halaman

### Changed
- **Harga ketiga paket sertifikasi travel (angka pemilik, "khusus tahun ini")**: BPW, PPIU Umrah, dan PIHK Haji Khusus kini **Rp12.000.000 per paket — diskon dari harga normal Rp25.000.000** (hemat Rp13 juta, 52%). Satu sumber harga baru `src/data/promo-travel.ts` (`PROMO_TRAVEL`); tersinkron ke katalog.ts + katalog-lite.ts (SK-PR-001/002/015: harga, diskon 0,52, descId), halaman hub `/sertifikasi-travel` (kartu paket + chip "KHUSUS 2026" + banner promo + tabel perbandingan + metadata + JSON-LD), pillar `/sertifikasi-travel/ppiu` (title, desc, FAQ, heading isi paket, tautan paket, JSON-LD Service & WebPage), dan i18n ID/EN (`certHubSub`, `certPpiuTitle`).

### Added
- **Sistem programmatic SEO lini ibadah (v3.12.0)** — **1.104 halaman baru + 1 direktori = 1.105 URL**:
  - Data wilayah `src/data/wilayah.ts` — **38 provinsi + 514 kabupaten/kota** (98 kota + 416 kabupaten), digenerate dari dataset IndoArea 19-04-2024 (github.com/hanifabd/wilayah-indonesia-area; BPS & Kemendagri) oleh `scripts/fetch-wilayah.py` dengan validasi keras (jumlah, slug unik, spot-check provinsi pemekaran Papua: Mimika→Papua Tengah, Jayawijaya→Papua Pegunungan, Merauke→Papua Selatan, Raja Ampat→Papua Barat Daya).
  - Halaman kota `/sertifikasi-travel/ppiu/[kota]` & `/sertifikasi-travel/pihk/[kota]` (514×2): H1 lokal, kartu harga promo, data penting (dasar hukum UU 13/2008 jo. Permenag 15/2012 untuk PPIU; UU 13/2008 untuk PIHK), ruang lingkup, alur 4 langkah, FAQ 4 ber-flavor kota, tautan silang (pillar, provinsi, layanan pasangan, direktori, 6 kota seprovinsi), JSON-LD Service+Offer · FAQPage · BreadcrumbList.
  - Halaman provinsi `.../provinsi/[provinsi]` (38×2): daftar seluruh kota seprovinsi, sampingan promo, FAQ 2, JSON-LD ItemList.
  - Direktori induk `/sertifikasi-travel/kota`: seluruh 1.104 tautan dikelompokkan per layanan → provinsi (details/summary), CollectionPage JSON-LD.
  - Internal linking baru: pillar `/ppiu` mendapat section "Layanan Izin PPIU per Kota & Provinsi" (38 tautan provinsi), hub travel menautkan direktori; sitemap +1.105 → **1.680 URL** (README badge 575 → 1.680).

## [3.11.0] — 2026-11-20 — Government Channels: 20 Kanal Resmi + Role Activation Master

### Added
- **Halaman `/kanal-pemerintah` — Direktori 20 Kanal Resmi Pemerintah** (respons atas permintaan pemilik menyaingi direktori kanal kompetitor): 20 instansi resmi dalam 5 kluster kerja (Fondasi Badan Usaha & Fiskal · Produk, Halal & Kesehatan · Ibadah, Pariwisata & Perdagangan · Industri, Tenaga Kerja & Digital · Lingkungan, Konstruksi & Hukum), kartu berkode KR-01…KR-20 dengan monogram, badan induk, domain resmi, fungsi (ID/EN), dan tautan langsung.
- **Verifikasi domain dua jalur sebelum publikasi** (curl HTTP + DNS + pencarian situs resmi): menemukan rebrand domain aktif — `bpom.go.id → pom.go.id`, `kemenkes.go.id → kemkes.go.id`, `kemenkumham.go.id → kemenham.go.id`, `kemenparekraf.go.id → kemenpar.go.id`; kandidat tak terverifikasi dibuang (lpjk.info hanya halaman challenge; digantikan Ditjen Bina Konstruksi PU yang terverifikasi). Metode dicatat di `scripts/verify-kanal.sh`.
- **Panggung Role Activation** (komponen `kanal-activation.tsx`): empat peran master — Master Polymath → Polytech → Sage Universal → The Ultimate Problem Solver — menyala berurutan (sequencer useInView + timer, cincin dashed berputar + sapuan conic-gradient gold, pil status STANDBY→AKTIF), disusul **46 Dewan Pakar** (7 grup fungsi UMEA™ menyala berjenjang) dan pita **7 Lapis Design Terbaik Dunia**.
- **Alur 4 langkah** (Diagnosis Medan → Arsitektur Proses → Eksekusi di Kanal → Verifikasi & Serah Terima) + disclaimer kemandirian (tanpa afiliasi; akun portal selalu atas nama klien) + **tabel ringkasan 20 kanal** + FAQ 6 butir (mencakup penjelasan rebrand domain) + JSON-LD CollectionPage ItemList (20 URL resmi) + FAQPage + Breadcrumb + WebPage.

### Changed
- Navbar: menu baru **"Kanal Pemerintah"** (wideOnly) + i18n ID/EN (~64 kunci baru); sitemap +1 URL pilar (575 total); README badge sitemap 574 → 575.
- Data baru `src/data/kanal-pemerintah.ts` — satu sumber untuk direktori, JSON-LD, dan tabel ringkasan; fungsi kanal dwibahasa.

## [3.10.0] — 2026-11-20 — Certification Suite: PPIU · PIHK · BPW · ISO 9001:2026 Full All-In

### Added
- **Paket Sertifikasi Travel Full All-In 2026 (master pricing pemilik)**: Izin Biro Perjalanan Wisata (BPW) **Rp14.900.000**, Izin Usaha PPIU (Umrah) **Rp19.500.000**, dan produk baru **Izin Usaha PPIHK (Haji Khusus) Rp24.900.000** (SK-PR-015) — satu harga all-in: badan usaha, dokumen, rekomendasi, hingga izin terbit. Halaman pilar [`/sertifikasi-travel`](perbandingan 3 paket, tabel masa berlaku, FAQ, JSON-LD) dan halaman SEO mendalam [`/sertifikasi-travel/ppiu`](1.000+ kata: dasar hukum UU 13/2008 & Permenag 15/2012, syarat, alur 6 tahap, ruang lingkup & batasan, FAQ 8 butir, JSON-LD Service + FAQPage + Breadcrumb).
- `src/data/katalog.ts` — PPIHK masuk kategori Pariwisata; `katalog-lite.ts` ikut sinkron (search hub /layanan).
- **Pendampingan Transisi ISO 9001:2026 (BU-MS-009, baru)** — koreksi fakta dari dugaan awal: ISO 9001:2026 **resmi terbit 16 September 2026** (ISO/TC 176/SC 2) dengan **masa transisi hingga 30 September 2029** (verifikasi: committee.iso.org, smithers.com, TÜV). Ruang lingkup: gap analysis perubahan edisi, pembaruan dokumentasi SMM, audit internal transisi, hingga siap audit edisi baru. Harga mengikuti price book ISO existing (Rp6.000.000 display) sebagai placeholder — menunggu master pricing pemilik. Desc `Sertifikasi ISO 9001` (BU-MS-001) diperbarui merujuk edisi 2026.

### Changed
- Harga & ruang lingkup BPW dan PPIU dinaikkan ke tingkat full all-in sesuai master pricing pemilik — harga display (`hargaDiskon`) Rp14,9 jt / Rp19,5 jt; harga normal Rp20 jt / Rp26 jt. PPIU Plus tidak berubah.
- Navbar: menu baru **"Sertifikasi Travel"** (wideOnly) + i18n ID/EN; sitemap +2 URL pilar (574 total); klaim jumlah layanan **550 → 552** (badge, meta, i18n ID+EN, README).
- Batasan klaim gaya IATA diterapkan pada halaman baru: konsultan independen, tanpa afiliasi Kemenag, tanpa jaminan persetujuan; biaya pihak ketiga (deposit bank, kepesertaan asosiasi, perjalanan dinas) selalu quotation terpisah.

## [3.9.0] — 2026-11-20 — Mail Suite: Six-Channel Command Center

### Added
- **Email Command Center — 6 kanal email resmi cPanel `@gconsultant.web.id`** (halo, info, cs, finance, admin, gunara) dengan routing per kebutuhan client: konsultasi & penawaran, informasi & kerja sama, layanan pelanggan & status order, pembayaran & konfirmasi, administrasi & dokumen, kantor pendiri. Grid 6 kartu ikon (mailto langsung) pada halaman kontak — i18n penuh ID/EN, satu sumber `MAIL_CHANNELS` di brand.ts.
- **JSON-LD Organization diperkaya**: `contactPoint` kini array 4 titik (customer service WhatsApp, sales halo@, customer support cs@, billing support finance@ — masing-masing `availableLanguage` + `areaServed: ID`) + field `email` Organization — menguatkan jawaban answer-engine untuk pertanyaan "email resmi GConsultant".
- **Anti-fraud berbasis email**: halaman rekening resmi mencantumkan `finance@gconsultant.web.id` sebagai kanal verifikasi tertulis pembayaran; Syarat & Ketentuan seksi 3 menambah klausa domain email resmi (hanya `@gconsultant.web.id` yang resmi).
- README: tabel 6 kanal email resmi pada seksi kontak.

### Changed
- `BRAND.email` halo@gunara.web.id → **halo@gconsultant.web.id** — footer, CTA banner, kartu kontak, dan JSON-LD mengikuti otomatis; metadata halaman kontak diperbarui; `BRAND.emails` + `BRAND.mailDomain` ditambahkan.

## [3.8.0] — 2026-11-20 — IATA Launch: GoLite · GoStandard · GoGlobal

### Added
- **Garis produk IATA 2026** (master pricing pemilik): 4 layanan unggulan baru di kategori Pariwisata — halaman pilar [`/layanan/konsultasi-akreditasi-iata`](penjelasan 3 model + pemilihan + ruang lingkup konsultansi) dan 3 halaman produk `/layanan/iata-golite`, `/layanan/iata-gostandard`, `/layanan/iata-goglobal`. Seluruhnya bilingual ID/EN dengan proses konsultansi, checklist dokumen awal, dan FAQ 5–6 butir per halaman.
- `src/data/iata.ts` — **sumber harga tunggal**: GoLite katalog Rp19.500.000 / promo Rp9.750.000; GoStandard Rp37.500.000 / Rp18.750.000; GoGlobal Rp75.000.000 / mulai Rp37.500.000; label "Promo Konsultasi 2026". `priceFrom` layanan direferensikan dari konstanta ini — harga tidak pernah bisa berbeda antar-halaman (aturan master pricing pemilik).
- Catatan kewenangan & batasan klaim pada setiap halaman IATA: konsultan independen, tanpa afiliasi resmi IATA, tanpa jaminan persetujuan, financial security "dinilai IATA sesuai profil", biaya resmi IATA (application fee, annual fee, financial security, audit, notaris, terjemahan) selalu terpisah dalam quotation.
- 3 referensi resmi IATA (iata.org accreditation, country requirements Indonesia, GoLite FAQ) untuk dasar verifikasi konten.

### Changed
- Jumlah layanan unggulan 46 → **50**; total layanan aktif 546 → **550**; URL sitemap 566 → **570** (badge, meta, i18n ID+EN, komentar data, README). Klaim "46 Dewan Pakar" tidak disentuh (semantik berbeda — jumlah dewan pakar, bukan layanan).
- README: bagian baru "🛫 Garis Produk IATA 2026" dengan tabel master pricing.

### Verified
- `validateAllSlugs()` — tanpa slug bentrok featured/katalog; seluruh UI dinamis (homepage ItemList, dropdown kontak, katalog, footer, sitemap) otomatis memuat 4 layanan baru.

## [3.7.0] — 2026-11-20 — Domain Ascension: gconsultant.web.id

### Changed
- **Migrasi domain utama ke `https://www.gconsultant.web.id`** atas konfirmasi pemilik (gunara.web.id & gconsultant.web.id adalah deployment yang sama; domain baru dipilih karena selaras dengan merek GConsultant). `BRAND.siteUrl` kini menunjuk domain baru — canonical, `og:url`, JSON-LD (`@id`, `url`, `isPartOf`), sitemap.xml, robots.txt, dan seluruh URL metadata 546+ halaman mengikuti otomatis via satu konstanta.
- Pilihan `www` disesuaikan dengan realitas Vercel: apex `gconsultant.web.id` melakukan 308 ke `www.gconsultant.web.id` (primary domain) — canonical langsung menunjuk URL final tanpa redirect-chain.
- Halaman legal (`/syarat-ketentuan`): ruang lingkup "Situs" diperbarui ke domain baru (ID + EN). Email kontak `halo@gunara.web.id` sengaja dipertahankan (mailbox aktif) hingga mailbox `@gconsultant.web.id` dibuat.

### Verified
- Kedua domain terverifikasi hidup dari sandbox: `gunara.web.id` 200, `gconsultant.web.id` 308→www 200, `/api/status` di www menjawab `service: gconsultant` (deployment sama).
- Zero-grep `gunara.web.id` di src/ aktif = hanya email kontak.

## [3.6.0] — 2026-11-13 — GConsultant Pure Identity: Pemisahan Merek PusatPerizinan

### Changed
- **Brand separation total atas arahan pemilik:** situs ini kini murni identitas **GConsultant** — seluruh referensi merek PusatPerizinan.com dihapus: kartu "Portal Grup" halaman kontak (kini menampilkan domain situs sendiri), footer, halaman rekening resmi, dan `sameAs` JSON-LD Organization (dihapus — tidak ada profil eksternal terverifikasi untuk dicantumkan).
- Positioning lama "Pusat Perizinan Terlengkap di Asia" diganti positioning GConsultant-native: **"Konsultan Bisnis, Legalitas & Strategi Terpadu"** / *Integrated Business, Licensing & Strategy Consulting* — berlaku di tagline brand (brand.ts), misi & visi (ID+EN), kicker halaman layanan, why-us, description metadata 546 halaman layanan, profil pendiri, dan header README.
- Klaim superlatif tanpa bukti turut dibersihkan sesuai disiplin klaim: "Terlengkap di Asia" → "Jangkauan Lintas Sektor" (EN: "Cross-Sector Reach"); judul blog "Panduan Terlengkap" → "Panduan & Wawasan".
- Keyword SEO "pusat perizinan terlengkap" → "konsultan perizinan" (layout global, seo.ts, halaman detail layanan) — intent pencarian nyata, tanpa merek pihak ketiga.
- Komentar provenance data katalog dineutralkan ("repositori internal gunaracorp"); README: baris tabel "Jaringan grup" & tautan footer grup dihapus, pie chart katalog dinetralkan.

### Removed
- `BRAND.groupSite` dari brand.ts dan seluruh pemakaiannya; key i18n `conGroupSite` (ID+EN).

### Verified
- Zero-grep "pusatperizinan|Pusat Perizinan|conGroupSite|Terlengkap di Asia|Most Complete in Asia" di src/ + README = 0 (sisa hanya di riwayat CHANGELOG/worklog — catatan historis, bukan promosi).
- Semua halaman kunci render 200 tanpa jejak merek lama di HTML.

## [3.5.0] — 2026-11-03 — Restu Ibu: Rebrand Biru × Gold (Royal Navy × Imperial Gold)

### Changed
- **Rebrand identitas menyeluruh atas masukan psikologi warna dari Ibu (pemilik):** hijau = keagamaan/daun layu → dikeluarkan dari brand usaha; palet baru **Royal Navy × Imperial Gold** — biru (langit, tinggi, laut → kepercayaan & ketinggian), gold (menang, jaya, kekayaan → kesuksesan klien), ivory (putih = bersih, suci, damai); kuning diserap keluarga gold.
- 17 token warna + 3 triplet rgba dipetakan ulang di `globals.css` (light + dark): `--deep` #0f241d→#0a1b3d, `--primary` #073b2e→#0d2e6b, `--gold` #c6a15b→#d4af37, `--gold-soft` #e5c97a→#eed88a, `--cream` #f6f1e4→#f7f5ee, `--clarity` #cfe3d4→#d6e4f7, ink/charcoal/muted/border/ring mengikuti — seluruh 101 halaman berubah otomatis via token semantik.
- Aset brand diregenerasi dari `src/app/icon.svg` baru: favicon.ico (16/24/32/48), apple-icon 180, icon-192/512, og-image.jpg 1200×630 (gradient Royal Navy + Imperial Gold), 4 logo SVG geometric-G kini Sovereign Navy × Imperial Gold.
- Meta `theme-color` (viewport layout) + manifest `background_color`/`theme_color` → #0a1b3d.
- 6 cover blog diremaphue hijau→Royal Navy (PIL+numpy, 50–96% piksel per cover); foto pendiri tidak disentuh.
- README v3.4.0 ikut disinkronkan warnanya: header/footer capsule-render (0a1b3d→16345f→d4af37), 3 classDef Mermaid + varian gelap, badge AHU/ISO/audit/rilis, QR WhatsApp.

### Removed
- Seluruh jejak hijau/emerald dari UI: badge "hemat" & diskon katalog kini Sky Blue, aksen kekuatan UMEA™ (trophy/shield/progress) kini Imperial Gold, gradient thumbnail blog kini navy. (Hijau #25d366 dipertahankan HANYA pada tombol WhatsApp — warna resmi platform, bukan warna brand.)

### Verified
- Zero-grep palet lama (0f241d/073b2e/c6a15b/emerald/…) di src + public + README = 0 hasil.
- `python3 scripts/readme-validate.py` → PASS (738 baris, 10 diagram Mermaid).

## [3.4.0] — 2026-11-01 — Hulu-Hilir Animated Documentation

### Added
- **Peta Besar "Dari Hulu ke Hilir"** — diagram induk Mermaid 5 lapis dengan subgraph + classDef warna brand: Instansi Penerbit → Knowledge Base → Mesin GConsultant → Perjalanan Klien → Hasil & Siklus Pertumbuhan (loop terbalik ke hulu), plus tabel peran-per-lapis.
- **Workflow Operasional 12 Tahap** (flowchart) — SOP layanan hulu-ke-hilir dengan 2 titik keputusan ISO 9001:2015.
- **Sequence diagram Alur WhatsApp** — interaksi Klien ↔ WhatsApp ↔ Tim ↔ Instansi (autonumber).
- **State diagram Siklus Hidup Izin** — Persiapan → Pengajuan (nested: Verifikasi/Perbaikan bergaransi) → Terbit → Berlaku → Perpanjangan/PerubahanData.
- **Pie chart komposisi katalog** (46 + 500 = 546) langsung dari `src/data`.
- **Pipeline teknis hulu-hilir** (flowchart): Repo → lint → build → audit 101/101 → deploy → headers → Googlebot → SERP → pengunjung → WhatsApp (loop klien baru).
- **Header & footer animasi** capsule-render (gradient brand 0f241d→0a4f38→d4af37, `animation=fadeIn`) + **typing SVG** 4 kalimat berputar.
- **Bagian "Arah Pengembangan"** — status mendesak/menyala/berjalan dengan rujukan worklog (deploy produksi, Search Console, telemetry).
- **Validator README permanen** `scripts/readme-validate.py` — 8 pemeriksaan (fence, 10 blok Mermaid bracket-balanced, 18 anchor internal, details/summary, https images, tautan relatif, placeholder, H1) — kini bagian dari verifikasi rilis.

### Changed
- Seluruh angka diverifikasi ulang langsung dari source code via `bun -e` import: 546=46+500, 11 kategori unggulan, 4 kelompok+38 sub-kelompok katalog, 38 provinsi, 3/6/21/5 UMEA™, 8 band UMI™, 6 artikel, 8 FAQ, 566 URL.
- README 535 → 738 baris; navigasi kilat diperluas 12 → 16 tautan (4 baris × 4).
- Bugfix: tautan kontak `halo@gunara.web.id` yang rusak sejak v3.3.1 kini diperbaiki.
- `DATABASE_URL` contoh developer diganti path relatif `file:./db/custom.db` (sebelumnya path absolut sandbox).

### Verified
- `python3 scripts/readme-validate.py` → PASS (738 baris; flowchart×5, mindmap×1, pie×1, sequence×1, state×1, timeline×1).

## [3.3.1] — 2026-10-24 — Living README

### Added
- **README generasi baru — *living documentation*** yang belum dimiliki konsultan mana pun di dunia:
  - **Live Telemetry**: badge yang membaca langsung `/api/status` produksi (versi/status/rilis) setiap kali README dimuat — menyala otomatis saat v3.3.0 dideploy.
  - **Pencari Izin dalam 30 Detik**: decision-tree Mermaid interaktif yang mengarahkan pembaca ke 5 kelompok layanan.
  - **Katalog 546 layanan interaktif**: 5 kelompok `<details>` collapsible berisi tabel layanan unggulan dengan tautan hidup ke halaman produksi + trik pencarian `?q=`.
  - **Peta otak UMEA™** (Mermaid mindmap) + tabel 6 level dengan nama resmi (Sel Survival → Organisasi Tangguh), paket dokumen D-10→D-165, dan 8 band UMI™ — semuanya divalidasi terhadap `src/data/umea.ts`.
  - **Timeline perjalanan klien 90 hari** (Mermaid timeline).
  - **Checklist kesiapan usaha 12 butir** — task list GitHub yang bisa dicentang pembaca sendiri.
  - **Dashboard kesehatan proyek**: 9 metrik + perintah verifikasi mandiri.
  - **QR WhatsApp bergaya brand** (deep green × gold) + 5 template pesan WhatsApp siap-klik per kebutuhan.
  - **Bagian Transparansi & Anti-Penipuan**: AHU, rekening resmi BCA, cara cek mandiri + peringatan penipuan.
  - Bilingual terstruktur (Cerita 30 Detik ID + The 30-Second Story EN), alert GitHub (`[!IMPORTANT]/[!TIP]/[!CAUTION]`), arsitektur & peta rute untuk developer.
- **Validator README otomatis**: keseimbangan code fence, 4 blok Mermaid (bracket-balanced), 18 anchor eksplisit — 0 tautan mati terverifikasi.

### Changed
- README lama (98 baris, data v2.0.0/outdated) diganti total; seluruh angka kini sinkron v3.3.x (546 layanan, 566 URL, 101/101 audit).

## [3.3.0] — 2026-10-24 — Google Search Optimization

### Added
- **robots.txt dinamis** (`src/app/robots.ts`): sumber kebenaran tunggal dari `BRAND.siteUrl` — referensi sitemap selalu sinkron dengan domain produksi; `public/robots.txt` statis yang outdated (berkomentar "46 halaman") dihapus. Aturan: `Allow: /`, `Disallow: /api/`, `Sitemap` + `Host` eksplisit.
- **Slot verifikasi Google Search Console**: set env `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` pada deploy → meta `google-site-verification` otomatis muncul di `<head>` tanpa edit kode.
- **Sitlinks Search Box hidup**: `WebSite` JSON-LD `SearchAction` kini mendarat ke `/layanan?q={search_term_string}`; komponen KatalogLengkap membaca parameter `q` (dan `cari`) saat mount, mengisi kotak pencarian instan 546 layanan, dan menggulir otomatis ke seksi katalog.
- **Audit engine SEO** (`scripts/seo-audit.py` v2): memindai robots.txt, sitemap.xml (validasi domain + jumlah URL), dan 100 halaman sampel terhadap 11 kriteria Google (title/description length, canonical, og:url, og:image reachable, h1 unik, JSON-LD parseable, OG/Twitter lengkap, hreflang, noindex). Terisolasi environment — sitemap produksi diarahkan ke BASE sandbox.

### Fixed
- **Clamp metadata ke batas tampilan Google**: `clampTitle` (≤52c unik + " | GConsultant" = ≤65c) dan `clampDesc` (≤158c, potong batas kata + elipsis) diterapkan pada mesin `pageMetadata`, `generateMetadata` blog & layanan (featured + katalog) — 10 judul >70c dan 50+ deskripsi >165c tidak akan terpotong Google lagi.
- **Judul hub dipendekkan**: Blog, Metodologi UMEA™, Asesmen UMI™ kini tampil utuh di SERP.
- `SearchAction` sebelumnya menunjuk `/?q=` yang tidak pernah ditangani halaman mana pun (integritas schema rusak) — diperbaiki total.

### Changed
- Layout metadata: `applicationName` ditambahkan.

### Verified (Bukti)
- Audit v2: 100 halaman sampel (14 statis + 6 blog + 80 layanan/katalog + landing `?q=`) — canonical 100% benar, 0 noindex, 0 JSON-LD rusak, og:image 200 semua.
- robots.txt dinamis dilayani Next.js; sitemap 566 URL semua domain `gunara.web.id`.

## [3.2.0] — 2026-10-24 — Full Catalog Integration

### Added
- **Integrasi penuh katalog PusatPerizinan (500 layanan)**: seluruh layanan dari gunaracorp/pusatperizinan (`layanan-500.json`) kini hidup di GConsultant sebagai halaman detail `/layanan/[slug]` — total 546 layanan aktif (46 unggulan + 500 katalog), sitemap 66 → 566 URL.
- **Harga transparan & diskon aktif**: setiap halaman katalog menampilkan harga resmi Rupiah, harga normal tercoret, badge diskon persen, dan estimasi hemat — aset diferensiasi yang selama ini hanya ada di pusatperizinan.com.
- **Taksonomi 4 kategori + 38 sub-kategori bilingual** (`katalog-meta.ts`): lingkup layanan, alur pengurusan, dokumen yang disiapkan, dan FAQ keluarga layanan — konsisten untuk seluruh anggota sub.
- **Seksi "Katalog Lengkap"** di hub `/layanan`: pencarian instan 546 layanan (nama/kode/slug), filter 4 kategori + chip sub-kategori, paginasi adaptif 24/halaman, kartu harga berdiskon.
- **Indeks klien ringan** (`katalog-lite.ts`): pencarian 500 item tanpa memuat deskripsi — bundle browser tetap ramping.
- **JSON-LD lengkap** untuk halaman katalog: Service + Offer (harga IDR diskon), BreadcrumbList, FAQPage, HowTo.
- **/api/status** kini melaporkan `catalogServices` (500) dan `servicesTotal` (546).

### Changed
- Metadata hub `/layanan`: "46 Jenis" → "546 Layanan"; klaim hero "500+ perizinan" kini terbukti oleh katalog nyata.
- Sitemap menambah 500 URL katalog (prioritas 0.8).

### Verified (Bukti)
- `validateAllSlugs()`: 0 error — 546 slug unik tanpa bentrokan lintas tier, 38 sub-meta & 4 kategori lengkap.
- Lint 0 error; 62 halaman katalog acak + sampel keempat kategori (BU/KP/LH/SK) semua HTTP 200; sitemap 566 URL.
- Agent-browser E2E: kartu harga/diskon/hemat ter-render; pencarian "halal" → 15 hasil; switch EN mengubah label keluarga layanan; mobile 375px tanpa scroll horizontal; dev.log tanpa error.

## [3.1.1] — 2026-10-24 — Preview Iframe Hardening

### Fixed
- **Preview sandbox "refused to connect" diberantas**: `X-Frame-Options: SAMEORIGIN` pada semua respons memblokir penyematan situs oleh UI chat via `<iframe>` lintas-origin — browser menampilkan error "refused to connect" padahal server merespons 200. Diganti kebijakan frame berlapis: header `Content-Security-Policy: frame-ancestors *` dikirim, `X-Frame-Options` tidak lagi dikirim pada mode preview.
- **Saklar produksi**: set env `FRAME_POLICY=sameorigin` saat deploy produksi sungguhan → CSP `frame-ancestors 'self'` + `X-Frame-Options: SAMEORIGIN` dikirim kembali (proteksi klikjacking terkunci), tanpa menyentuh kode.

### Changed
- Versi 3.1.0 → 3.1.1 (SemVer patch: perubahan header keamanan, tanpa perubahan UI/route).

### Verified (Bukti)
- `next.config.ts` dimuat ulang tanpa error sintaks (import uji via bun); kebijakan frame terverifikasi pada level konfigurasi; header lain (nosniff, Referrer-Policy, Permissions-Policy, HSTS) tidak berubah.

## [3.1.0] — 2026-10-24 — Lead UX Hardening

### Fixed
- **Form kontak `/kontak` — silent-fail diberantas**: validasi native HTML diganti validasi custom inline (`noValidate`) — pesan error di bawah setiap field (`role="alert"`, `aria-invalid`, `aria-describedby`), fokus otomatis ke field pertama yang salah, border merah real-time yang hilang saat dikoreksi.
- **Layanan pada form kini opsional** — friksi turun, konversi naik; pesan WhatsApp otomatis memakai "Konsultasi umum / General consultation" bila layanan belum dipilih. Label diberi tanda "(Opsional — boleh dipilih nanti)".
- **Konfirmasi pengiriman terlihat**: baris status `aria-live="polite"` di bawah tombol — "WhatsApp terbuka di tab baru — kami menanti pesan Anda!" (sebelumnya hanya teks tombol berubah 3,5 detik; kini 6 detik + status permanen).
- **Autocomplete & a11y**: `autoComplete="name"`/`"tel"` pada input, placeholder nomor telepon dinormalisasi.

### Changed
- Versi 3.0.0 → 3.1.0 (SemVer minor: perbaikan UX tanpa perubahan API/route).

### Verified (Bukti)
- Crawl penuh 66/66 URL sitemap → HTTP 200; lint 0 error; security headers 6/6; E2E agent-browser: alur submit form gagal-validasi menampilkan pesan inline, alur valid membuka wa.me dengan pesan terisi lengkap.

## [3.0.0] — 2026-10-23 — GCONSULTANT REBRAND — Polymathic Edition

### Changed (Rebrand Total — sesuai GConsultant Brand System v1.0)
- **Identitas baru "The Geometric G"**: logo perisai "Golden Seal" diganti mark G geometris kontinu (cincin konsentris + palang menuju inti) — tanpa perisai/mahkota/segel sesuai guideline. Inline SVG (brand-seal.tsx), logo.svg, logo-horizontal.svg, logo-stacked.svg (baru), logo-mono.svg.
- **Palet resmi token brand**: Sovereign Green #073B2E (primary), Deep Forest #0F241D (dark), Antique Gold #C6A15B (accent), Illuminated Gold #E5C97A, Legacy Cream #F6F1E4 (light), Ink #111815, Charcoal, Clarity Green — menggantikan palet Emerald Royal.
- **Tipografi resmi**: Cormorant Garamond (display serif, 500/600/700) + Inter (UI) menggantikan Playfair Display + Plus Jakarta Sans.
- **Hero beranda dibangun ulang sesuai preview resmi**: kicker POLYMATHIC STRATEGY & SYSTEMS ARCHITECTURE, headline serif "Kompleksitas memiliki struktur. Solusi memiliki jalur." / "Complexity has a structure. Solutions have a path.", CTA emas "Jelajahi Pendekatan Kami" → /metodologi, plus strip pendekatan DIAGNOSE / ARCHITECT / EXECUTE + band statistik (500+/38/15+/98%).
- **Brand name**: Gunara Consultant → GConsultant (wordmark GCONSULTANT); signature THE POLYMATHIC PROBLEM SOLVER; promise "Menyatukan ilmu. Menata kompleksitas. Mewujudkan solusi."
- **Domain resmi**: gunaraconsultant.com → gunara.web.id (metadataBase, canonical, hreflang, OG, sitemap 66 URL, robots, email halo@gunara.web.id, JSON-LD).
- favicon.ico di-rebuild byte-per-byte dari icon.svg baru (4 entri PNG 16/24/32/48, assembler murni); apple-icon.png, icon-192.png, icon-512.png diregenerasi.
- og-image.jpg 1200x630 komposisi baru (Deep Forest + Geometric G + wordmark + tagline + promise).
- hero kini CSS-only (hero-bg.png dihapus) — LCP lebih cepat, tanpa aset gambar hero.

### Fixed (Bug)
- **SVG gradient objectBoundingBox pada garis horizontal** (bbox tinggi-0) membuat palang G tidak dirender — palang kini memakai gradient userSpaceOnUse (brand-seal, icon.svg) / warna solid (OG image).

### Verified (Bukti)
- lint 0 error; favicon.ico 4 entri PNG-valid (round-trip parser); seluruh route 200; SSR memuat GCONSULTANT, THE POLYMATHIC PROBLEM SOLVER, gunara.web.id, DIAGNOSE/ARCHITECT/EXECUTE; nol referensi "Gunara Consultant"/domain lama di src.

## [2.0.0] — 2026-10-23 — GOD MODE TIER MAX — UMEA Edition

### Added (Baru)
- **Flagship UMEA™ Master Matrix**: halaman `/metodologi` — 3 Hukum Besar, 6 tingkat organisasi (UMEA-03 s.d. UMEA-21), 21 fungsi kritis (function-first), 5 tingkat dokumen (D-10 s.d. D-165), 8 band UMEA Maturity Index™ — semua bilingual ID/EN dengan padanan "bahasa profesional" dan "bahasa sehari-hari".
- **Mesin asesmen interaktif** `/asesmen`: wizard 12 pertanyaan berbobot → skor UMI 0–100 → band kematangan → tingkat UMEA → 3 titik terlemah + kekuatan → paket dokumen rekomendasi → CTA WhatsApp dengan pesan hasil terisi otomatis (event konversi `begin_checkout`, `view_item`, `generate_lead`).
- `src/data/umea.ts` — single source of truth metodologi (Z2: konten terpisah tampilan) + mesin skor + validator integritas data.
- **Halaman legal (S11)**: `/kebijakan-privasi` (UU PDP No. 27/2022, GDPR-ready) + `/syarat-ketentuan` (IP, kanal pembayaran resmi BCA, hukum Indonesia) — bilingual, JSON-LD WebPage + breadcrumb.
- **Halaman 404 kustom** `not-found.tsx` — Golden Seal + CTA beranda/layanan, noindex.
- **S1 Sistem versi**: `src/lib/version.ts` (sumber tunggal), badge versi di footer, `softwareVersion` di JSON-LD Organization, sinkron package.json + CHANGELOG.
- **S3 README kelas dunia** — bilingual ID/EN, badge, struktur internasional, PETA MODUL ABADI.
- **S12 Resiliensi**: endpoint `/api/status` (versi + kesehatan modul), `docs/RUNBOOK.md`.
- **S7 Analitik**: wiring GA4 + Microsoft Clarity via env (`NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_CLARITY_ID`) — no-op tanpa ID, menghormati Do-Not-Track.
- **S10 Aksesibilitas**: skip-link "Lompat ke konten utama" global + `main#main-content` di semua halaman baru.
- **PIAGAM 2125** di `/tentang-kami` — narasi brand abadi (FASE 3).
- Sitemap 62 → 66 URL (metodologi, asesmen, kebijakan-privasi, syarat-ketentuan) + 75 kunci i18n baru simetris.

### Security (Keamanan)
- **S6**: security headers global (X-Frame-Options SAMEORIGIN, nosniff, Referrer-Policy, Permissions-Policy, HSTS) + rate-limit 30 req/menit/IP pada `/api` + cache rules aset immutable.
