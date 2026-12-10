// konten2.js — Bab 8-12 + Lampiran Blueprint Strategis GConsultant
const { h1, h2, body, bodyWithBreak, tableTitle, dataTable, figure } = require("./helpers");

const CH = "/home/z/my-project/scripts/docx-work";

const bab8 = [
  h1("8. Strategi Inti III: Mesin Pertumbuhan Digital, AI, dan Jaringan"),
  h2("8.1 Mesin Pencarian: Dari 570 URL Menjadi Mesin Permintaan"),
  body("Aset pemasaran paling undervalued hari ini adalah arsitektur SEO programatik: 570 URL terindeks mencakup halaman katalog per layanan, halaman provinsi, jalur sertifikasi travel per kota (PIHK dan PPIU), dan blog bilingual. Fondasi teknisnya benar — metadata, JSON-LD, sitemap, dan audit 11 kriteria yang wajib sempurna 101/101. Yang belum ada adalah mesin konversi di belakangnya: setiap halaman harus mengarahkan pengunjung ke satu tindakan tunggal, yakni percakapan WhatsApp tanpa formulir yang sudah menjadi identitas merek. Dengan menambahkan blok FAQ per halaman yang menjawab pertanyaan pencarian nyata, dan mengukur konversi per halaman melalui basis data yang diaktifkan (lihat Bab 5.3), biaya akuisisi klien bisa turun drastis tanpa satu rupiah iklan pun."),
  h2("8.2 AI Copilot: Menyalakan SDK yang Sudah Tersimpan"),
  body("Dependensi z-ai-web-dev-sdk sudah tertanam di aplikasi namun belum menghasilkan apa pun; mengaktifkannya adalah proyek AI dengan biaya teknis paling rendah dan dampak komersial paling tinggi. Desainnya sederhana dan aman: copilot menerima percakapan WhatsApp atau chat web, mendiagnosis kebutuhan izin dari deskripsi usaha pelanggan (jenis usaha, lokasi, skala), lalu merekomendasikan layanan dari 552 katalog beserta estimasi biaya dan waktu. Output copilot selalu ditandai sebagai draf yang wajib diverifikasi pakar sebelum dikirim ke klien — model human-in-the-loop yang menjaga mutu sambil memampukan satu pakar melayani puluhan percakapan paralel. Fase kedua menambah penyusunan draf dokumen tier D-10 secara otomatis dari jawaban asesmen, dan fase ketiga memakai riwayat kasus untuk memprediksi durasi dan risiko penolakan per instansi."),
  h2("8.3 Funnel WhatsApp Tanpa Hambatan dan Program Wilayah"),
  body("Identitas nol formulir adalah keunggulan perilaku yang patut dijaga: calon klien menyebut kebutuhan dalam satu pesan dan langsung dijawab manusia. Mesin pertumbuhan membuat percakapan ini terukur tanpa menghilangkan kehangatannya — label percakapan per layanan, tautan pembayaran resmi per kanal finance, dan arsip digital otomatis di akhir workflow. Untuk wilayah, halaman 38 provinsi dinaikkan dari daftar statis menjadi halaman program: kebutuhan perizinan khas tiap provinsi (pariwisata, tambang, perikanan, agro), insentif daerah yang relevan, dan nama mitra tersertifikasi setempat. Dengan begitu jangkauan 38 provinsi berubah dari klaim menjadi kanal penjualan nyata yang masing-masing menyerap permintaan lokal."),
  h2("8.4 Vertikal IATA: Cetak Biru Vertikal yang Bisa Direplikasi"),
  body("Garis produk IATA 2026 (GoLite Rp12 juta dari katalog Rp25 juta, dengan halaman khusus PIHK/PPIU per kota dan provinsi) adalah bukti bahwa tim mampu mengemas vertikal sempit menjadi produk lengkap dengan halaman pemasaran sendiri. Blueprint ini menetapkan pola yang sama direplikasi ke tiga vertikal bernilai tinggi berikutnya: klinik dan fasilitas kesehatan (18 layanan terkumpul sudah ada), pangan dan minuman (22 layanan higiene plus BPOM 24 layanan), serta ekspor-impor (16 layanan termasuk logistik internasional). Setiap vertikal mendapatkan paket bernama, halaman khusus, kasus sukses, dan target penjualan yang dipegang satu pemilik — pola go-to-market yang sama dengan IATA."),
  bodyWithBreak("Ketiga mesin ini bekerja pada frekuensi berbeda: SEO menghasilkan permintaan pasif setiap hari, copilot mempercepat percakapan aktif setiap jam, dan jaringan provinsi memungkinkan pendapatan dari wilayah yang tidak bisa dijangkau kantor pusat. Ketiganya diukur dalam dashboard yang sama sehingga pimpinan melihat setiap minggu mana mesin yang butuh bahan bakar."),
];

const bab9 = [
  h1("9. Peta Jalan 36 Bulan dan KPI Per Fase"),
  body("Peta jalan dibagi tiga fase dengan logika akumulasi gerbang: Fase 1 membangun fondasi standar dan data (gerbang data, metodologi terbuka, CaaS uji coba), Fase 2 menskalakan nasional dengan AI dan jaringan mitra, Fase 3 menginstitusionalkan lewat sertifikasi, API berbayar, dan ekspansi ASEAN. Jadwal ini sengaja menempatkan publikasi kerangka UMEA™ terbuka di bulan-bulan pertama karena efek pengumpulan adopsi membutuhkan waktu paling lama; keterlambatannya menunda seluruh rantai."),
  ...figure(`${CH}/chart3_roadmap.png`, "Peta jalan 36 bulan dengan pencapaian utama tiap fase"),
  tableTitle("KPI utama per fase (nilai target adalah ambisi kerja, bukan proyeksi pasar)"),
  dataTable(
    ["Fase", "Fokus", "KPI keluaran", "KPI kesehatan"],
    [
      ["Fase 1 (Bln 0-12)", "Fondasi & standarisasi", "Kerangka UMEA™ terbuka dipublikasikan; CaaS MVP dijual; 1.000 skor UMI™ terkumpul; basis data interaksi aktif", "Waktu per tahap workflow turun 20%; NPS klien terukur"],
      ["Fase 2 (Bln 12-24)", "Skala nasional & AI", "AI Copilot rilis umum; 25 mitra provinsi tersertifikasi; Laporan UMI™ Nasional #1; 100 klien CaaS aktif", "Pendapatan berulang ≥25% total; rasio kasus per pakar naik 2x"],
      ["Fase 3 (Bln 24-36)", "ASEAN & institusi", "Sertifikasi UMEA™ Professional diluncurkan; API KYB berbayar; kantor/entitas ASEAN pertama; 3 studi kasus enterprise bernama", "Uji tuntas merek lolos; rasio keberhasilan diaudit pihak ketiga"],
    ],
    [18, 22, 34, 26]
  ),
  body("Dua penjaga disiplin melekat pada KPI di atas. Pertama, setiap KPI keluaran harus memiliki pemilik tunggal dan diperiksa bulanan dalam rapat yang sama dengan data workflow — tidak ada metrik yang dilaporkan di luar sistem. Kedua, KPI kesehatan sengaja diletakkan setara dengan KPI keluaran: pertumbuhan yang dibayar dengan turunnya mutu atau kepercayaan dianggap kegagalan, bukan keberhasilan. Pendekatan ini melindungi aset termahal yang dimiliki — reputasi garansi yang belum pernah dilanggar."),
  bodyWithBreak("Angka-angka di tabel adalah target kerja internal yang harus dikalikan ulang dengan kapasitas tim nyata saat Fase 1 dimulai; yang tidak boleh dinegosiasikan adalah urutannya. Membangun skala sebelum fondasi data, atau ekspansi sebelum mutu terjaga, adalah pola kegagalan yang paling umum di industri jasa profesional dan harus dihindari dengan sengaja."),
];

const bab10 = [
  h1("10. Organisasi: Memakan Masakan Sendiri (Eat Your Own Cooking)"),
  body("Ujian paling jujur bagi metodologi UMEA™ adalah menerapkannya pada GConsultant sendiri. Jika 21 fungsi kritis dan Hukum Kontinuitas benar, maka organisasi ini sendiri harus berada di band Tangguh (UMI™ 86-92) sebelum mengajak klien ke sana. Kondisi hari ini menunjukkan pola yang umum pada usaha lahir dari satu pendiri kuat: visi, relasi instansi, dan pengetahuan kasus masih terpusat pada figur pendiri. Diagnosa kode pun menunjukkan jejak yang sama — satu akun bank atas nama pribadi di konfigurasi, satu alamat email pendiri sebagai kanal tertinggi. Ini bukan kesalahan; ini posisi awal. Namun untuk target nomor satu, struktur UMEA-21 (tujuh grup fungsi kali tiga lapis: Lead, Eksekutor, Cadangan) harus terwujud dalam 24 bulan, terutama pada fungsi Kendali: keuangan dipisah dari audit, penjualan dipisah dari persetujuan pembayaran, sesuai Hukum Pemisahan Konflik Kritis yang sudah ditulis sendiri di metodologi."),
  body("Konsep dewan pakar lintas bidang yang menjadi semangat perusahaan — pendekatan polymath yang menyatukan ilmu — perlu diinstitusionalisasikan agar tidak bergantung pada ingatan perorangan. Bentuk konkret yang disarankan: Dewan Pakar (guild) dengan keanggotaan berbasis kontribusi kasus dan publikasi, yang bertemu bulanan untuk menguji keputusan arah metodologi; setiap anggota memiliki fungsi kelas dunia di bidangnya plus kemampuan lintas bidang minimal satu — kriteria polymath yang bisa dievaluasi lewat kasus nyata. Dewan inilah yang memegang pemeriksaan mutu di dua titik keputusan workflow, dan menghasilkan dosen-dosen internal untuk akademi mitra di Fase 2."),
  body("Sistem keberlanjutan kepemimpinan ditutup dengan tiga instrumen: dokumentasi pengambilan keputusan (worklog dan changelog sudah menjadi kebiasaan baik yang harus dipertahankan dan ditingkatkan menjadi SOP formal), program suksesi per fungsi kritis dengan kandidat cadangan terdokumentasi, dan uji stres tahunan berupa simulasi ketiadaan pemimpin utama selama 30 hari — persis pertanyaan q12 pada asesmen UMI™ sendiri. Organisasi yang lolos uji ini layak menyebut dirinya arsitek ketahanan organisasi sebagaimana Piagam 2125 menuntut."),
  bodyWithBreak("Rekrutmen Fase 1-2 memprioritaskan tiga peran berdasarkan diagnosa: Kepala Teknologi yang mengangkat platform menjadi sistem operasi (mengaktifkan basis data, auth, dan copilot), Kepala Kendali Mutu dan Kepatuhan internal ISO 9001:2015, serta Kepala Komunitas dan Mitra yang membangun jaringan provinsi. Ketiganya melengkapi kekuatan yang sudah ada pada komersial dan eksekusi legalitas."),
];

const bab11 = [
  h1("11. Risiko Utama dan Mitigasi"),
  body("Strategi tanpa daftar risiko adalah propaganda. Enam risiko terbesar diidentifikasi beserta mitigasinya; tiga pertama bersifat struktural dan harus ditangani mulai Fase 1."),
  tableTitle("Register risiko strategis dan mitigasi yang disarankan"),
  dataTable(
    ["Risiko", "Dampak bila terjadi", "Mitigasi"],
    [
      ["Ketergantungan pada pendiri (key-person)", "Kasus besar berhenti; kepercayaan mitra runtuh", "Terapkan Hukum Kontinuitas pada diri sendiri; suksesi terdokumentasi; uji stres 30 hari"],
      ["Perubahan regulasi cepat (KBLI 2025 dan lanjutan)", "Katalog usang; error massal; klien dirugikan", "Pemilik proses per kelompok katalog; tinjauan kuartalan; versi katalog terkontrol seperti versi aplikasi"],
      ["Klaim warisan praktik tanpa bukti publik", "Uji tuntas investor/klien kelas atas gagal", "Studi kasus bernama, rasio keberhasilan diaudit, atau sitasi publik yang dapat diverifikasi"],
      ["Skalabilitas mutu saat volume naik", "Garansi dicairkan massal; reputasi rusak", "Copilot human-in-the-loop; dua titik verifikasi ISO; audit acak mitra"],
      ["Bocornya bobot rahasia UMI™", "Nilai asesmen dan sertifikasi jatuh", "Kontrol akses kode; pemisahan repo mesin skor; penalti kontraktual mitra"],
      ["Ketergantungan satu kanal WhatsApp", "Perubahan kebijakan platform memutus funnel", "Kanal kedua (chat web) dengan pengalaman sama; basis data kontak milik sendiri"],
    ],
    [26, 30, 44]
  ),
  bodyWithBreak("Risiko juga membuka peluang bila dibaca balik: pembaruan KBLI 2025 yang ditakuti pesaing justru menjadi momen bagi pemilik katalog terstruktur untuk menang pencarian dan kepercayaan. Disiplin mitigasi di atas bukan biaya, melainkan premi asuransi untuk posisi nomor satu yang berdiri lama."),
];

const bab12 = [
  h1("12. Rencana 90 Hari Pertama"),
  body("Momentum ditentukan oleh keputusan 90 hari pertama. Rencana berikut dirancang agar setiap pekan menghasilkan artefak yang bisa dilihat, bukan rapat tanpa jejak. Pemilik ditetapkan berdasarkan peran nyata yang ada; nama diserahkan kepada pimpinan saat penetapan."),
  tableTitle("Aksi 90 hari pertama dengan keluaran terukur"),
  dataTable(
    ["Pekan", "Aksi", "Keluaran terukur"],
    [
      ["1-2", "Rapat pengesahan blueprint; tetapkan North Star dan pemilik KPI", "Dokumen keputusan 1 halaman; dashboard KPI kosong siap"],
      ["3-4", "Aktifkan basis data Prisma dan pencatatan kasus di workflow", "Setiap kasus baru terekam; laporan mingguan otomatis"],
      ["5-8", "Susun dan publikasikan kerangka UMEA™ terbuka (buku pegangan + lisensi atribusi)", "1 buku pegangan 20-30 halaman; halaman standar di situs"],
      ["5-8", "Rancang CaaS MVP dari siklus hidup izin yang sudah dipetakan", "1 halaman produk + harga; 5 klien pilot dari basis klien lama"],
      ["9-12", "Bangun prototipe AI Copilot diagnosis izin (human-in-the-loop)", "Copilot menjawab 20 skenario uji dengan benar sebelum rilis terbatas"],
      ["9-12", "Siapkan studi kasus bernama pertama dan audit keberhasilan", "1 studi kasus dengan angka dan izin klien yang dapat dirujuk"],
      ["13", "Uji coba 10 mitra provinsi pertama dengan SOP workflow 12 tahap", "10 perjanjian mitra + jadwal pelatihan"],
    ],
    [12, 44, 44]
  ),
  bodyWithBreak("Pada hari ke-90, organisasi seharusnya memiliki empat hal yang sebelumnya tidak ada: kasus yang terukur, standar yang terbuka, produk berulang yang terjual, dan bukti publik pertama. Empat hal itu adalah bahan bakar Fase 1 selanjutnya dan ujian paling dini apakah blueprint ini berjalan sesuai desain atau perlu dikalikan."),
];

const lampiranA = [
  h1("Lampiran A: Statistik Katalog Layanan dari Kode Sumber"),
  body("Tabel berikut dihitung langsung dari src/data/katalog.ts (502 layanan katalog) melalui skrip analisis, bukan dari materi pemasaran. Angka harga adalah harga setelah diskon terpasang. Total nilai katalog Rp2,98 miliar; rata-rata diskon 22,9 persen; 46 layanan unggulan terpisah dari katalog ini."),
  tableTitle("Distribusi 502 layanan katalog per kelompok (harga setelah diskon, Rp)"),
  dataTable(
    ["Kelompok", "Jumlah", "Median", "Termurah", "Termahal"],
    [
      ["BU — Badan Usaha & Legalitas Inti", "101", "1,31 jt", "140 rb", "12,75 jt"],
      ["KP — Kesehatan & Produk", "150", "3,38 jt", "520 rb", "24,22 jt"],
      ["LH — Lingkungan & Tata Ruang", "80", "6,80 jt", "1,12 jt", "130,50 jt"],
      ["SK — Jasa Khusus, Pendidikan & Wisata", "171", "3,38 jt", "660 rb", "29,75 jt"],
      ["Total katalog", "502", "3,38 jt", "140 rb", "130,50 jt"],
    ],
    [40, 15, 15, 15, 15]
  ),
  body("Dua belas sub-kategori terbesar (masing-masing 16-24 layanan) adalah BPOM dan izin edar produk, pangan-minuman-higiene, konstruksi-bangunan, perubahan-restrukturisasi badan usaha, fasilitas pelayanan kesehatan, perdagangan-distribusi, pendirian badan usaha, legalitas dasar, hak kekayaan intelektual, SNI dan sertifikasi produk, ekspor-impor-logistik internasional, serta transportasi-logistik. Konsentrasi ini menegaskan pilihan vertikal prioritas di Bab 8.4: kesehatan, pangan, dan ekspor-impor sudah menjadi kelompok terbesar sehingga paket vertikalnya tinggal dikemas."),
  bodyWithBreak("Catatan metodologi: penghitungan dilakukan dengan penguraian pola teks terhadap struktur data TypeScript yang konsisten; seluruh slug unik dan harga berada dalam rentang wajar yang dikonfirmasi oleh endpoint /api/status pada total jumlah layanan. Angka rincian dapat direproduksi ulang dengan skrip yang disimpan bersama dokumen ini."),
];

const lampiranB = [
  h1("Lampiran B: Sumber dan Referensi"),
  body("Seluruh sumber eksternal dikunjungi langsung pada 10 Desember 2026; data internal berasal dari repositori dan server produksi yang dijalankan sendiri di lingkungan terisolasi. Angka pasar bersifat estimasi pihak ketiga dan diulang di teks sebagai estimasi, bukan kepastian."),
  tableTitle("Daftar sumber yang dikutip dalam dokumen"),
  dataTable(
    ["Sumber", "Isi yang dipakai", "URL"],
    [
      ["Mordor Intelligence", "Ukuran pasar konsultan manajemen Indonesia 2025-2031, CAGR, konsentrasi pemain", "mordorintelligence.com/industry-reports/indonesia-management-consulting-services-market"],
      ["Kadin Indonesia (data Kementerian UMKM)", "30,21 juta UMKM non-pertanian tercatat per 31 Des 2025; komposisi mikro 99,7%; sektor terbesar", "kadin.id/data-dan-statistik/umkm-indonesia"],
      ["Repositori gunaracorp/gconsultant", "Seluruh data internal: UMEA™, katalog, workflow, brand", "github.com/gunaracorp/gconsultant"],
      ["Server produksi lokal /api/status", "Verifikasi langsung jumlah layanan dan modul", "localhost:3000/api/status (v3.12.1)"],
    ],
    [26, 40, 34]
  ),
  bodyWithBreak("Estimasi yang beredar namun tidak dapat diverifikasi penuh — populasi UMKM total 64-65 juta unit termasuk yang belum tercatat — selalu dituliskan sebagai estimasi di teks. Target KPI internal pada Bab 9 adalah ambisi kerja yang disepakati pimpinan, bukan proyeksi pasar, dan harus dikalikan ulang dengan kapasitas nyata saat eksekusi."),
];

module.exports = { bab8, bab9, bab10, bab11, bab12, lampiranA, lampiranB };
