// konten1.js — Bab 1-7 Blueprint Strategis GConsultant
const { h1, h2, body, bodyWithBreak, tableTitle, dataTable, figure } = require("./helpers");

const CH = "/home/z/my-project/scripts/docx-work";

const bab1 = [
  h1("1. Ringkasan Eksekutif"),
  body([
    { t: "Dokumen ini adalah peta jalan strategis untuk membawa GConsultant dari posisi saat ini — platform konsultan bisnis, legalitas, dan strategi terpadu asal Tasikmalaya — menuju kelas konsultan terbaik di dunia, atau setidaknya mendekati kelas tersebut dalam horizon 36 bulan. Seluruh analisis dibangun di atas dua sumber: audit langsung terhadap kode sumber aplikasi versi 3.12.1 (repositori gunaracorp/gconsultant) yang dipasang, dibangun, dan diuji di lingkungan terisolasi, serta data pasar yang terverifikasi dari sumber terbuka. Pendekatan yang dipakai adalah cara kerja konsultan kelas kakap: diagnosa jujur atas aset yang benar-benar ada, definisi kemenangan yang terukur, lalu serangkaian strategi yang dapat dieksekusi dengan sumber daya terbatas." },
  ]),
  body([
    { t: "Temuan utamanya: GConsultan tidak sedang membangun brosur digital, melainkan sudah diam-diam membangun " },
    { t: "infrastruktur standar", b: true },
    { t: ". Aset paling berharga adalah metodologi UMEA™ (Universal Minimum Enterprise Architecture) dengan 6 level organisasi, 21 fungsi kritis dalam 7 grup, 5 tier dokumentasi D-10 hingga D-165, 3 hukum besar, dan mesin skor UMI™ berbobot 12 dimensi — semuanya tersimpan sebagai satu sumber kebenaran di kode. Ditambah 552 layanan perizinan terstruktur, jangkauan 38 provinsi, 570 URL terindeks, dan prospek yang memakai pasar konsultan manajemen Indonesia senilai USD 4,63 miliar pada 2025 yang diproyeksikan mencapai USD 6,38 miliar pada 2031. Basis pelanggan yang paling realistis adalah 30,21 juta UMKM non-pertanian tercatat per 31 Desember 2025, di mana 99,7 persennya adalah usaha mikro yang berada di band kematangan paling bawah." },
  ]),
  body([
    { t: "Rekomendasi inti ada tiga. " },
    { t: "Pertama", b: true },
    { t: ", buka lapisan metodologi UMEA™ secara terkendali (open-core) agar menjadi standar industri yang dirujuk banyak pihak, sementara bobot penilaian dan mesin skor tetap rahasia dagang — cara yang sama seperti bagaimana standar akuntansi global bekerja. " },
    { t: "Kedua", b: true },
    { t: ", ubah pendapatan proyek sekali-jalan menjadi langganan berulang melalui Compliance-as-a-Service: siklus hidup izin (perpanjangan, perubahan data, kepatuhan) sudah dipetakan rapi di produk dan layak dijual sebagai monitoring bulanan. " },
    { t: "Ketiga", b: true },
    { t: ", hidupkan AI Copilot untuk diagnosis kebutuhan izin dari percakapan WhatsApp — SDK AI sudah tersimpan di dependensi aplikasi, tinggal diaktifkan. Ketiga langkah ini ditempuh dalam tiga fase 36 bulan yang KPI-nya didefinisikan di Bab 9, dengan rencana 90 hari pertama di Bab 12." },
  ]),
  bodyWithBreak("Dokumen ini ditulis untuk pimpinan GConsultant dan tim inti. Ia sengaja jujur menuliskan risiko termasuk risiko ketergantungan pada pendiri, klaim warisan praktik konsultansi yang masih perlu bukti publik, dan sekaligus menyediakan mitigasinya. Angka pasar bersumber terbuka dan dicantumkan referensinya di Lampiran B; angka internal dihitung langsung dari kode sumber dan endpoint /api/status sehingga dapat diverifikasi ulang kapan pun."),
];

const bab2 = [
  h1("2. Diagnosa Posisi: Aset Terukur GConsultant Hari Ini"),
  body("Sebelum menyusun strategi menuju nomor satu, semua klaim harus diletakkan di atas meja dan diuji. Diagnosa ini mengambil angka bukan dari materi pemasaran, melainkan dari kode sumber aplikasi yang di-clone, di-install, di-build produksi, dan dijalankan. Endpoint telemetri /api/status pada server produksi mengonfirmasi setiap angka secara langsung: 50 layanan unggulan, 502 layanan katalog, 6 level UMEA™, 21 fungsi kritis, dan 5 tier dokumen. Pendekatan ini memastikan strategi berdiri di atas fondasi yang nyata, bukan di atas angka harapan."),
  tableTitle("Aset terverifikasi GConsultant dari audit kode dan server produksi"),
  dataTable(
    ["Aset", "Nilai terukur", "Sumber verifikasi"],
    [
      ["Layanan aktif", "552 (50 unggulan + 502 katalog)", "/api/status dan src/data/katalog.ts"],
      ["Kelompok katalog", "4 kelompok, 38 sub-kelompok", "src/data/katalog-meta.ts"],
      ["Jangkauan wilayah", "38 provinsi Indonesia", "/provinsi dan src/data/provinces.ts"],
      ["Metodologi UMEA™", "6 level, 21 fungsi (7 grup), 5 tier dokumen, 3 hukum", "src/data/umea.ts"],
      ["Asesmen UMI™", "12 soal berbobot, 8 band skor 0-100", "src/data/umea.ts dan /asesmen"],
      ["URL terindeks sitemap", "570 URL (audit SEO 101/101)", "sitemap.xml dan scripts/seo-audit.py"],
      ["Funnel tanpa hambatan", "0 form wajib, langsung WhatsApp", "alur WA di README dan /kontak"],
      ["Siklus izin pasca-terbit", "Perpanjangan, perubahan data terpetakan", "diagram siklus hidup izin"],
      ["Struktur versi", "v3.12.1, changelog + worklog sinkron", "src/lib/version.ts"],
      ["Kepatuan mutu", "ISO 9001:2015, garansi tertulis", "brand.ts dan workflow 12 tahap"],
    ],
    [30, 40, 30]
  ),
  body("Audit teknis juga menemukan celah yang justru berharga sebagai ruang tumbuh. Skema database Prisma masih minimal (hanya model User dan Post) sehingga aplikasi belum menyimpan interaksi klien secara struktural. Paket next-auth terpasang tetapi belum aktif, dan enam kanal email resmi baru dipakai sebagai tampilan kontak. Artinya, platform hari ini berfungsi sangat baik sebagai mesin kepercayaan dan katalog, tetapi belum menjadi sistem operasi yang merekam perjalanan klien dari chat hingga izin terbit. Mengubah katalog menjadi sistem operasi inilah lompatan bernilai miliaran rupiah, karena setiap data transaksi yang terekam menambah keunggulan kompetitif yang tidak bisa disalin pesaing."),
  body("Dari sisi ekonomi produk, harga katalog yang terpasang sudah membentuk tangga nilai yang sehat. Nilai katalog keseluruhan bila dijumlahkan mencapai sekitar Rp2,98 miliar dengan rata-rata diskon 22,9 persen; detail per kelompok disajikan di Lampiran A. Median harga Rp3,38 juta berada di zona nyaman keputusan UMKM, sementara lapisan atas Lingkungan dan Tata Ruang (LH) mencapai Rp130,5 juta untuk layanan paling kompleks — bukti bahwa perusahaan mampu mengerjakan pekerjaan kelas enterprise, bukan hanya pendaftaran dasar. Produk IATA untuk biro perjalanan (paket GoLite Rp12 juta dari harga katalog Rp25 juta) menunjukkan kemampuan mengemas layanan vertikal yang sama persis dengan pola yang bisa direplikasi di vertikal lain."),
  bodyWithBreak("Satu catatan jujur soal reputasi: klaim warisan praktik konsultansi McKinsey sejak 2009 tertulis di profil brand dan halaman pendiri, namun belum ada bukti publik yang dapat diverifikasi secara independen. Untuk target nomor satu dunia, klaim semacam ini harus segera didukung studi kasus bernama, angka keberhasilan yang diaudit, atau publikasi metodologi — karena calon klien kelas atas akan melakukan uji tuntas persis seperti yang dilakukan dokumen ini."),
];

const bab3 = [
  h1("3. Lanskap Pasar dan Benchmark Kelas Dunia"),
  body("Pasar jasa konsultan manajemen Indonesia sedang berada di kurva pertumbuhan yang stabil namun belum terkonsentrasi penuh. Menurut Mordor Intelligence, ukuran pasar mencapai USD 4,63 miliar pada 2025, diproyeksikan USD 4,91 miliar pada 2026, dan USD 6,38 miliar pada 2031 dengan CAGR 5,38 persen. Laporan yang sama mencatat konsentrasi pasar tergolong sedang: empat firma akuntan besar (Big Four) dan tiga rumah strategi global menguasai sekitar sepertiga pendapatan, menyisakan dua pertiga pasar untuk pemain regional — jauh lebih terbuka dibandingkan pasar konsultan global yang sudah jenuh."),
  ...figure(`${CH}/chart1_pasar.png`, "Ukuran pasar konsultan manajemen Indonesia 2025-2031 (Mordor Intelligence, dikutip 10 Desember 2026)"),
  body("Dua kekuatan struktural membuat pasar ini menarik untuk pendekatan produk-berbasis-platform. Pertama, driver pertumbuhan yang dicatat Mordor Intelligence adalah pembangunan ibu kota negara IKN Nusantara dengan pipeline kemitraan pemerintah-swasta sekitar Rp130 triliun (USD 8,1 miliar), program pemerintahan digital, dan kewajiban kepatuhan ESG — semuanya menuntut kepatuhan perizinan baru, bukan sekadar nasihat strategi. Kedua, pembaruan KBLI 2025 yang difinalisasi BPS memaksa ribuan usaha meninjau kembali klasifikasi dan perizinannya; setiap pembaruan regulasi semacam ini adalah angin bagi pemilik katalog perizinan yang terstruktur dan mudah dicari."),
  body("Di sisi basis pelanggan, Kementerian UMKM mencatat 30,21 juta UMKM non-pertanian tercatat per 31 Desember 2025 (30.209.069 unit), tumbuh tipis dari 30,18 juta pada 2024. Komposisinya sangat miring ke bawah: sekitar 99,70 persen adalah usaha mikro, hanya 73.828 usaha kecil dan 15.313 usaha menengah. Estimasi populasi total yang beredar mencapai 64-65 juta unit bila usaha belum tercatat dihitung. Sektor terbesar adalah perdagangan besar-eceran (14,44 juta), akomodasi dan makan-minum (6,41 juta), serta industri pengolahan (4,17 juta) — tiga sektor yang semuanya membutuhkan izin edar, higiene, atau sertifikasi produk, tepat di kelompok katalog KP milik GConsultant."),
  tableTitle("Pemetaan model bisnis pemain kelas dunia dan celah yang tersisa"),
  dataTable(
    ["Pemain", "Model utama", "Kelemahan di pasar Indonesia"],
    [
      ["Big Four", "Audit + pajak + advisory, fee per jam partner", "Terlalu mahal untuk UMKM; tidak menyentuh perizinan teknis harian"],
      ["Rumah strategi global", "Proyek strategi fee jutaan dolar", "Tidak menjalankan eksekusi legalitas di lapangan"],
      ["Konsultan lokal filial", "Relasi dan fee proyek per kasus", "Tidak terstandar, kualitas bergantung orang, tanpa produk digital"],
      ["Agen dokumen murah", "Pengurusan cepat harga rendah", "Tanpa garansi tertulis, rawan penipuan, tidak naik kelas"],
      ["GConsultant (posisi target)", "Standar metodologi + platform + eksekusi bergaransi", "Belum punya skala nasional, merek masih lokal"],
    ],
    [22, 39, 39]
  ),
  bodyWithBreak("Celah yang tampak dari pemetaan di atas bersifat struktural: tidak ada pemain yang sekaligus memiliki metodologi berhak cipta, katalog layanan ratusan yang transparan harga, proses bergaransi tertulis, dan platform digital yang bisa diakses dari seluruh provinsi. Big Four tidak mau turun ke segmen Rp3 juta; agen dokumen murah tidak sanggup naik ke segmen Rp130 juta. Ruang di antara keduanya adalah wilayah kekosongan yang paling masuk akal untuk direbut oleh satu pemain yang menguasai eksekusi dan teknologi — dan posisi itulah yang diusulkan bagi GConsultant."),
];

const bab4 = [
  h1("4. Visi, Definisi Kemenangan, dan Metrik Utama"),
  body("Menargetkan menjadi nomor satu dunia tanpa definisi akan berujung pada slogan. Karena itu blueprint ini mendefinisikan kemenangan secara operasional dalam empat ranah yang masing-masing punya metrik terukur. Ranah pertama adalah pangsa ekonomi: menjadi platform perizinan dan kematangan organisasi dengan volume transaksi terbesar di ASEAN untuk segmen menengah-bawah hingga menengah-atas. Ranah kedua adalah otoritas metodologi: UMEA™ dan UMI™ dirujuk oleh pihak ketiga — universitas, asosiasi, media, dan pembeli kredit (bank) — sebagai standar penilaian kematangan organisasi. Ranah ketiga adalah keunggulan teknologi: satu-satunya platform di wilayah ini yang mampu mendiagnosis kebutuhan izin dan menyusun dokumen kematangan secara otomatis dengan pengawasan pakar manusia. Ranah keempat adalah reputasi: rasio keberhasilan yang diaudit, garansi yang benar-benar dicairkan ketika gagal, dan nol kasus penyalahgunaan nama."),
  body([
    { t: "Satu metrik utama (North Star) disepakati untuk menggiring seluruh tim: " },
    { t: "jumlah izin atau sertifikat terbit per bulan yang berhasil diserahkan ke klien", b: true },
    { t: ", dilapangkan dengan kesehatan UMI™ rata-rata klien aktif. Metrik ini sengaja dipilih karena ia tidak bisa dimanipulasi oleh aktivitas pemasaran kosong: terbit izin hanya bisa terjadi bila funnel jalan, eksekusi benar, dan klien puas. Kesehatan UMI™ rata-rata menjaga agar perusahaan tidak berhenti pada pengurusan dokumen, tetapi benar-benar menaikkan taraf usaha klien sebagaimana dijanjikan Piagam 2125 yang tertulis di aplikasi." },
  ]),
  body("Definisi ini juga menetapkan apa yang bukan prioritas. GConsultan tidak akan berebut proyek konsultansi fee tinggi kelas Fortune 500 dengan rumah strategi global, tidak akan berlomba di jasa audit keuangan yang dimonopoli Big Four, dan tidak akan menjual produk tanpa garansi demi pertumbuhan cepat. Disiplin atas larangan-larangan ini penting karena jalan menuju nomor satu di segmen kepatuhan dan kematangan organisasi justru memerlukan fokus: setiap sumber daya yang bocor ke arena yang salah memperlambat penguasaan arena yang benar."),
  bodyWithBreak("Dalam horizon sepuluh tahun, aspirasi akhirnya dirumuskan dengan analogi yang dapat dipahami investor dan klien sekaligus: menjadi gabungan Stripe Atlas untuk pendirian usaha di ASEAN (jalan termudah untuk usaha sah) dan rating agency kematangan organisasi sebagaimana Moody's untuk kredit — dengan kata lain, ketika seseorang di Indonesia atau ASEAN ingin memulai, mematangkan, atau memverifikasi sebuah usaha, titik masuk pertamanya adalah platform GConsultant. Bab berikutnya menguraikan enam gerbang yang harus dibangun untuk sampai ke sana."),
];

const bab5 = [
  h1("5. Arsitektur Enam Gerbang Ketat (Moat)"),
  body("Nomor satu tidak bisa dicapai dengan harga termurah atau iklan terbesar; ia dicapai dengan mengakumulasi keunggulan yang sulit disalin. Blueprint ini menetapkan enam gerbang (moat) yang dibangun bertahap dan saling mengunci. Keenamnya dirancang dari aset yang sudah ada, sehingga bukan impian baru melainkan penguatan atas apa yang sudah dimulai."),
  h2("5.1 Gerbang Data: Grafik Regulasi Terstruktur"),
  body("552 layanan yang sudah terstruktur dengan kode, sub-kategori, harga, dan deskripsi adalah awal dari grafik regulasi Indonesia: pemetaan antara jenis usaha (KBLI), lokasi (38 provinsi dengan kebijakan daerah berbeda), dokumen yang disyaratkan, dan instansi penerbitnya. Setiap proyek yang dikerjakan menambah kedalaman grafik ini — berapa lama proses nyata, apa penghambat umum, berapa biaya riil. Dalam beberapa tahun, grafik ini menjadi aset yang tidak bisa dibeli siapa pun karena harus dikumpulkan satu per satu dari lapangan. Nilai komersialnya berlapis: pertama sebagai mesin rekomendasi di aplikasi sendiri; kedua sebagai API Know Your Business (KYB) yang dijual ke bank, fintech, dan marketplace yang wajib memverifikasi legalitas mitra dan penjualnya."),
  h2("5.2 Gerbang Metodologi dan Hak Kekayaan Intelektual"),
  body("UMEA™ adalah satu-satunya metodologi kematangan organisasi berbahasa Indonesia yang menyasar semua ukuran usaha — dari sel survival tiga orang hingga arsitektur institusi 165 dokumen — dengan hukum-hukum yang bisa diuji (cakupan fungsional, pemisahan konflik kritis, kontinuitas). Lisensi tertulis di kode menyatakan bobot penilaian dan mesin pemetaan adalah rahasia dagang, dan strategi di Bab 6 memanfaatkan struktur ini: bagian yang terbuka disebar luas agar menjadi standar, bagian tertutup dinilai melalui sertifikasi dan asesmen resmi. Metodologi yang menjadi standar akan menggerakkan permintaan ke pemiliknya, persis seperti siklus yang terbukti pada standar keuangan dan mutu."),
  h2("5.3 Gerbang Teknologi dan Kecerdasan Artifisial"),
  body("Fondasi teknis sudah berkualitas produksi: Next.js 16 dengan output standalone, keamanan header berlapis, SEO programatik 570 URL, dan telemetri versi otomatis. Gerbang teknologi diperkuat dengan tiga langkah: pertama, mengaktifkan AI Copilot atas SDK kecerdasan artifisial yang sudah tersimpan di dependensi sehingga diagnosis kebutuhan izin bisa dijawab instan lalu diverifikasi pakar; kedua, memigrasi katalog dan interaksi ke basis data Prisma agar setiap kasus terekam dan bisa dianalisis; ketiga, membangun dashboard internal yang mengukur waktu per tahap workflow 12 tahap sehingga bottleneck terlihat sebelum klien mengeluh. Kombinasi ini menurunkan biaya per kasus sekaligus menaikkan konsistensi mutu — dua variabel penentu margin di bisnis jasa."),
  h2("5.4 Gerbang Media dan Publikasi"),
  body("Delapan artikel blog bilingual masih terlalu tipis untuk klaim otoritas. Gerbang media dibangun dengan ritme publikasi yang tetap: panduan perizinan per sektor yang diperbarui mengikuti regulasi (KBLI 2025 adalah kesempatan pertama), studi kasus bernama dengan izin klien, dan satu laporan tahunan besar berjudul Laporan Indeks UMI™ Nasional yang memetakan kematangan organisasi Indonesia per sektor dan provinsi. Laporan tahunan semacam ini menjadi alat PR yang diutip media dan pemerintah, menghasilkan backlink dan kepercayaan yang tidak bisa dibeli dengan iklan."),
  h2("5.5 Gerbang Jaringan: Mitra Provinsi Terstandar"),
  body("Jangkauan 38 provinsi hari ini masih klaim jangkauan layanan, bukan kehadiran operasional. Gerbang jaringan mengubahnya menjadi jaringan mitra yang dilatih dan disertifikasi dengan SOP workflow 12 tahap yang sudah ada — kualitas mitra dijaga melalui audit acak dan garansi yang tetap ditanggung pusat. Model ini menyerupai franchise metodologi: mitra mendapatkan sistem, katalog harga, dan aliran kas per kasus; pusat mendapatkan kehadiran nasional tanpa menanggung seluruh biaya kantor. Gerbang ini juga membuka jalur talenta: mitra terbaik direkrut masuk sebagai staf inti."),
  h2("5.6 Gerbang Kepercayaan dan Regulasi"),
  body("Bisnis perizinan hidup atau mati oleh kepercayaan. Aset yang sudah dimiliki — ISO 9001:2015, garansi tertulis di hari pertama, dua titik verifikasi dalam workflow, transparansi harga dan anti-penipuan di situs — harus dikemas menjadi program GConsultant Verified: setiap izin yang terbit dapat diverifikasi publik melalui halaman cek dengan nomor arsip digital. Dua langkah lebih jauh: publikasi rasio keberhasilan per layanan yang diaudit pihak ketiga, dan keanggotaan aktif di asosiasi konsultan resmi untuk ikut membentuk regulasi profesi, bukan hanya mengikutinya."),
  bodyWithBreak("Keenam gerbang ini saling mengunci: data memperkuat AI, AI mempercepat eksekusi, eksekusi menghasilkan studi kasus, studi kasus mengisi media, media menarik mitra, mitra memperluas data. Ketika lingkaran ini berputar dengan disiplin, pesaing baru menghadapi bukan satu produk, melainkan sistem yang sudah berjalan jauh di depan."),
];

const bab6 = [
  h1("6. Strategi Inti I: UMEA™ dari Rahasia Dagang Menjadi Standar Dunia"),
  body("Inilah ide paling berani dalam blueprint ini, sekaligus yang paling dapat dieksekusi. Kode sumber menunjukkan metodologi UMEA™ tersimpan utuh: enam level organisasi (dari Sel Survival UMEA-03 hingga Organisasi Tangguh UMEA-21), 21 fungsi kritis yang dikelompokkan dalam tujuh arsitektur (Arah, Nilai, Pasar, Kendali, Manusia, Intelijen, Ketahanan), lima tier dokumentasi (D-10 hingga D-165), tiga hukum besar, dan mesin skor UMI™ dengan bobot yang dinyatakan sebagai rahasia dagang. Saat ini metodologi hanya melayani aplikasi sendiri. Langkah strategisnya adalah membukanya sebagian — pola open-core yang terbukti di industri perangkat lunak dan standar global."),
  body("Mekanismenya tiga lapis. Lapis pertama, publikasikan kerangka terbuka: definisi 21 fungsi, enam level, dan lima tier dokumen dilisensikan gratis untuk keperluan edukasi dengan atribusi, termasuk buku pegangan ringkas. Lapis kedua, jaga rahasia yang bernilai komersial: bobot per dimensi, algoritma pemetaan skor ke level, dan versi mesin produksi tetap internal — asesmen resmi hanya bisa dilakukan melalui platform atau konsultan tersertifikasi. Lapis ketiga, bangun instrumen institusional: Laporan Indeks UMI™ Nasional setiap tahun dan sertifikasi UMEA™ Certified Professional untuk praktisi HR, konsultan, dan akademisi yang ingin menerapkan metodologi di organisasi mereka. Pola ini meniru keberhasilan standar terbuka dunia: kerangka disebar luas, pengukuran resmi tetap milik penciptanya."),
  body("Hasil akhirnya bila eksekusi konsisten: GConsultant berhenti berkompetisi sebagai salah satu konsultan dan mulai menjadi hakim kematangan organisasi — peringkat organisasi yang dipakai bank saat menilai kredit usaha, pembeli saat menilai vendor, investor saat menilai portofolio, bahkan pemerintah daerah saat menilai kesiapan mitra BUMD. Posisi hakim menghasilkan permintaan yang datang sendiri tanpa biaya akuisisi, dan setiap penilaian pihak ketiga memperkaya grafik data di gerbang pertama. Kegagalan yang harus diantisipasi adalah pembukaan yang terlalu cepat hingga bobot bocor, atau terlalu lambat hingga orang lain membuat standar serupa — karenanya jadwal publikasi kerangka terbuka ditempatkan di kuartal pertama peta jalan."),
  bodyWithBreak("Piagam 2125 yang tertulis di aplikasi — warisan untuk pengguna seratus tahun mendatang — memberi fondasi moral untuk langkah ini: metodologi yang diwariskan, bukan tren yang dijual. Menjadikan UMEA™ standar dunia berbahasa Indonesia adalah cara paling konkret untuk menghidupkan piagam tersebut, sekaligus cara paling cerdas untuk memenangkan pasar."),
];

const bab7 = [
  h1("7. Strategi Inti II: Tangga Produk dan Model Ekonomi Berulang"),
  body("Model ekonomi saat ini didominasi transaksi sekali-jalan: satu izin, satu fee. Blueprint ini menaikkan nilai umur pelanggan dengan menata produk menjadi tangga naik yang jelas — setiap band kematangan UMI™ memiliki produk pasangannya, dan klien yang sehat secara alami menaiki tangga. Grafik berikut memetakan tangga tersebut langsung di atas band UMI™ yang sudah didefinisikan di kode."),
  ...figure(`${CH}/chart2_umi.png`, "Tangga kematangan UMI™ dan pemetaan produk per band (band sesuai src/data/umea.ts; harga dari katalog v3.12.1)"),
  tableTitle("Tangga produk dengan harga indikatif dari katalog terpasang"),
  dataTable(
    ["Band UMI™", "Produk", "Harga indikatif", "Tipe pendapatan"],
    [
      ["Rapuh (0-20)", "Diagnostik UMI™ mandiri + paket panduan", "Gratis - Rp140 rb", "Akuisisi"],
      ["Bertahan (21-40)", "Minimum Launch Pack D-10, pendirian badan usaha", "Rp1,31 - 3,38 jt", "Transaksi"],
      ["Fungsional (41-60)", "Layanan katalog (izin teknis, SNI, BPOM)", "median Rp3,38 jt", "Transaksi"],
      ["Profesional (61-75)", "Paket unggulan, dokumen D-21, IATA GoLite", "Rp12 - 25 jt", "Transaksi + paket"],
      ["Scalable (76-85)", "Compliance-as-a-Service + D-39", "Rp2 - 15 jt/bulan", "Langganan"],
      ["Tangguh (86-92)", "Embedded consultant + D-75", "Retainer per kuartal", "Langganan"],
      ["Institusional+ (93-100)", "Arsitektur D-165, audit UMI™ institusi", "Nilai proyek besar", "Kontrak tahunan"],
    ],
    [20, 34, 23, 23]
  ),
  body("Kunci perubahan model ini adalah Compliance-as-a-Service (CaaS). Siklus hidup izin sudah dipetakan rapi di aplikasi — berlaku, perpanjangan, perubahan data NIB/KBLI — namun belum dijual sebagai langganan. Padahal kebutuhannya nyata: izin yang kedaluwarsa adalah risiko sanksi bagi klien dan alasan paling logis untuk membayar bulanan. Paket CaaS dasar memantau seluruh izin klien, mengingatkan tiga bulan sebelum jatuh tempo, dan menangani perpanjangan dengan harga tetap; paket lanjutan menambahkan pemantauan perubahan regulasi pada KBLI yang relevan dengan usaha klien. Karena kelompok katalog terbesar adalah Kesehatan dan Produk (150 layanan) yang izinnya wajib diperbarui berkala, CaaS menemukan pasar alami pada klien BPOM dan higiene sejak hari pertama."),
  body("Disiplin harga juga perlu ditata ulang dari data yang sudah ada. Rata-rata diskon katalog 22,9 persen saat ini diberikan seragam tanpa membedakan tujuan; blueprint ini menyarankan diskon difokuskan sebagai alat akuisisi di tangga bawah (diagnostik dan launch pack) sementara lapisan atas dijaga penuh karena dijual dengan garansi dan kedalaman pakar, bukan dengan harga. Nilai katalog total sekitar Rp2,98 miliar menunjukkan lantai pendapatan yang bisa dicapai bila seluruh katalog terjual sekali — angka yang realistis dikejar bertahap melalui funnel digital, bukan target tahun pertama."),
  bodyWithBreak("Terakhir, setiap kategori kelompok katalog punya peran ekonomi berbeda yang harus diakui dalam perencanaan: Badan Usaha (101 layanan, median termurah) adalah pintu masuk volume; Kesehatan dan Produk (150 layanan) adalah mesin CaaS berulang; Jasa Khusus dan Wisata (171 layanan) menyimpan niche bernilai seperti IATA; sementara Lingkungan dan Tata Ruang (80 layanan, termahal Rp130,5 juta) adalah pembuka segmen enterprise. Menjalankan keempatnya dengan tipe pendapatan yang tepat mengubah total pendapatan dari lonjakan-lonjakan proyek menjadi aliran yang stabil dan bisa diproyeksikan."),
];

module.exports = { bab1, bab2, bab3, bab4, bab5, bab6, bab7 };
