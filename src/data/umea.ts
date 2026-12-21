/**
 * ============================================================
 * UMEA™ — Universal Minimum Enterprise Architecture
 * Master Dataset (Single Source of Truth)
 * ------------------------------------------------------------
 * Hukum Minimum Usaha™ — metodologi milik GConsultant.
 * Prinsip Z2 (Content Outlives Code): data murni, tanpa UI.
 * Prinsip Z1 (Modular Eternity): dipakai /metodologi, /asesmen,
 * JSON-LD, dan funnel konsultasi — bisa diganti tanpa merobohkan
 * modul lain.
 *
 * © 2026 Gugun Gunara — Trade Secret & Copyright.
 * Weighting, threshold, dan mapping engine TIDAK dipublikasi
 * penuh di luar aplikasi (Lapisan 3 — IP Fortress).
 * ============================================================
 */

/* ---------- TIPE DASAR ---------- */

export interface UmeaLevel {
  id: string; // "UMEA-03"
  people: number;
  code: string; // "Survival Cell"
  nameId: string;
  nameEn: string;
  tagId: string;
  tagEn: string;
  profId: string; // bahasa profesional (ID)
  profEn: string; // bahasa profesional (EN)
  awamId: string; // bahasa awam / analogi (ID)
  awamEn: string; // bahasa awam / analogi (EN)
  docTier: string; // "D-10"
  bestForId: string;
  bestForEn: string;
  engineId: string; // mesin level — apa yang membuat level ini bekerja
  engineEn: string;
  failureId: string; // gejala keropok khas bila level ini ditopang setengah hati
  failureEn: string;
  triggerId: string; // pemicu wajib naik ke level berikutnya
  triggerEn: string;
}

export interface UmeaFunction {
  no: number;
  group: "DIRECTION" | "VALUE" | "MARKET" | "CONTROL" | "PEOPLE" | "INTELLIGENCE" | "RESILIENCE";
  fn: string;
  roleToday: string;
  awam: string;
  whyId: string;
  qId: string; // pertanyaan diagnosis khas fungsi ini
  qEn: string;
  docId: string; // bar "terdokumentasi & diaudit" (skala 3) untuk fungsi ini
  docEn: string;
  failId: string; // sinyal keropok — tanda fungsi ini yatim
  failEn: string;
}

export interface UmeaDocTier {
  id: string; // "D-10"
  docs: number;
  nameId: string;
  nameEn: string;
  descId: string;
  descEn: string;
  forWhomId: string;
  forWhomEn: string;
  upId: string; // apa yang DITAMBAH dari tier sebelumnya
  upEn: string;
  sampleId: string; // contoh dokumen pembeda tier ini
  sampleEn: string;
}

export interface UmeaLaw {
  no: number;
  titleId: string;
  titleEn: string;
  lawId: string;
  lawEn: string;
  awamId: string;
  corId: string; // turunan operasional — wujud ceklis audit
  corEn: string;
  breachId: string; // pelanggaran paling umum
  breachEn: string;
}

/* ---------- 6 TINGKAT ORGANISASI (PEOPLE ARCHITECTURE) ---------- */

export const UMEA_LEVELS: UmeaLevel[] = [
  {
    id: "UMEA-03",
    people: 3,
    code: "Survival Cell",
    nameId: "Sel Survival",
    nameEn: "Survival Cell",
    tagId: "Usaha bisa mulai",
    tagEn: "The business can start",
    profId:
      "Tiga orang adalah jumlah minimum yang memungkinkan tiga mesin utama hidup: Arah & Tata Kelola, Operasi & Produk, serta Komersial & Kendali Keuangan. Fungsi hukum, teknologi, dan pemasaran dapat di-outsourcing dengan kendali eksternal yang jelas.",
    profEn:
      "Three people are the minimum to keep three core engines alive: Direction & Governance, Operations & Product, and Commercial & Financial Control. Legal, technology, and marketing can be outsourced under clear external controls.",
    awamId:
      "Seperti gerobak makanan: satu orang menentukan mau jual apa dan ke mana, satu orang memasak dan melayani, satu orang mencari pembeli sekaligus menjaga uang. Kalau cuma satu orang dan ia sakit, gerobak berhenti. Tiga orang, gerobak tetap jalan.",
    awamEn:
      "Like a food cart: one decides what and where to sell, one cooks and serves, one finds buyers and guards the money. With one person, the cart stops when they fall sick. With three, the cart keeps moving.",
    docTier: "D-10",
    bestForId: "UMKM, toko, usaha perorangan, startup tahap awal",
    bestForEn: "MSMEs, shops, solo businesses, early startups",
    engineId:
      "Satu meja, tiga topi: arah, operasi, uang. Keputusan harian diambil langsung — cepat, murah, tanpa rapat. Kekuatan level ini adalah kecepatan; bahayanya ketergantungan total pada orang yang sama.",
    engineEn:
      "One table, three hats: direction, operations, money. Daily decisions are made directly — fast, cheap, meeting-free. The strength of this level is speed; its danger is total dependence on the same person.",
    failureId:
      "Gejala keropok khas: pendiri sakit dua hari dan order berhenti; kas usaha dan uang pribadi bercampur dalam satu dompet; janji ke pelanggan hanya diingat, tidak dicatat.",
    failureEn:
      "Typical decay: the founder is sick for two days and orders stop; business cash and personal money share one wallet; promises to customers live only in memory.",
    triggerId:
      "Saat antrian pesanan melebihi kapasitas satu hari dan pemilik tak lagi bisa membalas setiap pelanggan sendiri — naik ke UMEA-05. Menunda berarti kehilangan pelanggan karena kelelahan, bukan karena produk.",
    triggerEn:
      "When the order queue exceeds one day's capacity and the owner can no longer answer every customer personally — move up to UMEA-05. Waiting loses customers to exhaustion, not to product.",
  },
  {
    id: "UMEA-05",
    people: 5,
    code: "Launch Cell",
    nameId: "Sel Peluncuran",
    nameEn: "Launch Cell",
    tagId: "Usaha mulai profesional",
    tagEn: "The business turns professional",
    profId:
      "Lima fungsi mulai terpisah: Direction, Operations, Product & Technology, Finance & Control, Commercial & Customer. Legal masih memakai external counsel, tetapi setiap fungsi sudah memiliki pemilik tunggal yang jelas.",
    profEn:
      "Five functions begin to separate: Direction, Operations, Product & Technology, Finance & Control, Commercial & Customer. Legal may still use external counsel, but every function now has a single accountable owner.",
    awamId:
      "Kapten + kepala mesin + tukang bangun + bendahara + penjual. Kapal mulai punya struktur — bukan lagi semua orang melakukan semua hal secara acak.",
    awamEn:
      "Captain + chief engineer + builder + treasurer + salesperson. The ship now has a structure — no longer everyone doing everything at random.",
    docTier: "D-21",
    bestForId: "usaha bertumbuh, tim 5 orang, klinik, agensi",
    bestForEn: "growing businesses, 5-person teams, clinics, agencies",
    engineId:
      "Lima pemilik fungsi tunggal. Mesin level ini adalah kejelasan: setiap pekerjaan punya nama pemilik, dan satu rapat mingguan singkat menggantikan semua percakapan acak.",
    engineEn:
      "Five single-function owners. This level's engine is clarity: every task has a named owner, and one short weekly meeting replaces scattered conversations.",
    failureId:
      "Gejala khas: keputusan tetap semua lapor ke pendiri; SOP hanya di kepala; kualitas pekerjaan naik-turun mengikuti suasana hati; dua orang mengerjakan hal yang sama tanpa saling tahu.",
    failureEn:
      "Typical symptoms: decisions still all report to the founder; SOPs live only in heads; quality swings with mood; two people unknowingly redo the same work.",
    triggerId:
      "Saat ada pekerjaan jatuh tanpa pemilik jelas dua kali dalam sebulan, atau rekrutmen keenam tak lagi tertampung lima peran — pecah ke UMEA-07 dengan matriks tujuh fungsi.",
    triggerEn:
      "When work falls without a clear owner twice in a month, or a sixth hire no longer fits five roles — break into UMEA-07 with the seven-function matrix.",
  },
  {
    id: "UMEA-07",
    people: 7,
    code: "Core Organization",
    nameId: "Organisasi Inti",
    nameEn: "Core Organization",
    tagId: "Kelengkapan fungsional",
    tagEn: "Functional completeness",
    profId:
      "Tujuh fungsi kritis wajib hidup: Direction, Operations, Technology, Finance, Legal & Compliance, Customer & Product, Revenue & Partnership. Prinsip Seven Critical Functions: satu orang boleh memegang lebih dari satu fungsi, tetapi satu fungsi tidak boleh tanpa pemilik.",
    profEn:
      "Seven critical functions must be alive: Direction, Operations, Technology, Finance, Legal & Compliance, Customer & Product, Revenue & Partnership. Seven Critical Functions Principle: one person may hold multiple functions, but no function may be left ownerless.",
    awamId:
      "Tujuh peran wajib ada: penentu arah, penggerak harian, pembuat mesin, penjaga uang, pelindung hukum, pendengar pelanggan, pencari uang & mitra. Hilang satu, roda berhenti.",
    awamEn:
      "Seven roles must exist: the direction-setter, the daily mover, the machine builder, the money guard, the legal shield, the customer listener, the money-and-partners finder. Lose one, the wheel stops.",
    docTier: "D-21",
    bestForId: "perusahaan menengah, manufaktur kecil, distributor",
    bestForEn: "mid-size companies, small manufacturers, distributors",
    engineId:
      "Matriks tujuh fungsi kritis sebagai konstitusi: satu orang boleh merangkap, tapi tidak ada fungsi tanpa nama. Rapat mingguan berjalan lewat fungsi, bukan lewat kepribadian.",
    engineEn:
      "The seven-critical-function matrix as constitution: one person may double up, but no function is nameless. Weekly meetings run through functions, not personalities.",
    failureId:
      "Gejala khas: fungsi yatim — legal dan keuangan \"diurus siapa yang sempat\"; Sales memutus diskon sendiri; audit tak pernah jalan karena pencatat memeriksa dirinya sendiri.",
    failureEn:
      "Typical symptoms: orphaned functions — legal and finance \"handled by whoever has time\"; Sales approves its own discounts; audits never run because the bookkeeper checks themselves.",
    triggerId:
      "Saat cabang kedua, produk kedua, atau tim lintas kota muncul — koordinasi akustik (tanya langsung) tak lagi sanggup; pindah ke UMEA-10 dengan pemisahan komando dan eksekusi.",
    triggerEn:
      "When a second branch, second product, or cross-city team appears — corridor coordination can no longer cope; move to UMEA-10 with command and execution separated.",
  },
  {
    id: "UMEA-10",
    people: 10,
    code: "Operational Organization",
    nameId: "Organisasi Operasional",
    nameEn: "Operational Organization",
    tagId: "Kelengkapan operasional",
    tagEn: "Operational completeness",
    profId:
      "Formula emas pertama: 7 pemilik fungsi + 3 eksekutor (Full-Stack Developer, Finance & Admin Executive, Community & Field Coordinator). Kepemimpinan dan pelaksanaan terpisah sehingga harian tidak lagi bergantung pada C-suite.",
    profEn:
      "The first golden formula: 7 functional owners + 3 executors (Full-Stack Developer, Finance & Admin Executive, Community & Field Coordinator). Leadership and execution separate so daily work no longer depends on the C-suite.",
    awamId:
      "Tujuh komandan ditambah tiga prajurit andalan: tukang bangunan digital, juru catat harian, dan mata-telinga lapangan. Pimpinan memutuskan, pekerjaan harian tetap berjalan walau pimpinan rapat sepanjang hari.",
    awamEn:
      "Seven commanders plus three reliable soldiers: the digital builder, the daily bookkeeper, the eyes and ears in the field. Leaders decide; daily work keeps flowing even when leaders are in meetings all day.",
    docTier: "D-39",
    bestForId: "perusahaan multi-cabang, startup Series A, koperasi menengah",
    bestForEn: "multi-branch companies, Series A startups, mid cooperatives",
    engineId:
      "Formula emas: 7 pemilik fungsi (komando) + 3 eksekutor (pelaksana). Mesin level ini adalah ritme harian — pimpinan memutuskan sekali, eksekutor menggerakkan setiap hari tanpa menunggu.",
    engineEn:
      "Golden formula: 7 function owners (command) + 3 executors (delivery). This level's engine is daily rhythm — leaders decide once; executors move every day without waiting.",
    failureId:
      "Gejala khas: C-suite tersedot ke operasional harian (pimpinan ikut membalas email pelanggan), strategi berhenti di papan tulis, keputusan mendesak menumpuk menunggu satu orang.",
    failureEn:
      "Typical symptoms: C-suite sucked into daily operations (leaders answering customer emails), strategy stalls on whiteboards, urgent decisions pile up behind one person.",
    triggerId:
      "Saat waktu pemilik fungsi terisi pekerjaan eksekusi lebih dari separuh — organisasi butuh kedalaman, bukan tambahan rapat: naik ke UMEA-15 dengan Lead + Executor + spesialis.",
    triggerEn:
      "When function owners spend over half their time executing — the organization needs depth, not more meetings: move to UMEA-15 with Lead + Executor + specialists.",
  },
  {
    id: "UMEA-15",
    people: 15,
    code: "Scale Organization",
    nameId: "Organisasi Skala",
    nameEn: "Scale Organization",
    tagId: "Siap scale-up",
    tagEn: "Ready to scale",
    profId:
      "Spesialisasi + kedalaman (depth): setiap fungsi mulai memiliki Lead + Executor + spesialis pendukung (QA, marketing, customer support, analis). Organisasi mampu menerima kompleksitas multi-produk, multi-cabang, dan investor.",
    profEn:
      "Specialization + depth: each function gains Lead + Executor + supporting specialists (QA, marketing, customer support, analysts). The organization can absorb multi-product, multi-branch, and investor complexity.",
    awamId:
      "Bukan lagi satu orang satu peran — tiap divisi punya tim kecil. Kalau satu orang resign, ada yang bisa mengambil alih tanpa panik. Kapal kini punya cadangan di setiap posisi penting.",
    awamEn:
      "No longer one person per role — each division has a small team. If one resigns, someone takes over without panic. The ship now has backup at every critical post.",
    docTier: "D-39 / D-75",
    bestForId: "perusahaan besar, grup usaha, franchise",
    bestForEn: "large companies, business groups, franchises",
    engineId:
      "Spesialisasi dengan kedalaman: tiap fungsi punya Lead (arah), Executor (harian), dan spesialis pendukung (QA, pemasaran, dukungan pelanggan, analis). Mesin level ini adalah kualitas keputusan per divisi.",
    engineEn:
      "Specialization with depth: each function has a Lead (direction), Executor (daily), and supporting specialists (QA, marketing, customer support, analysts). This level's engine is division-level decision quality.",
    failureId:
      "Gejala khas: teknisi terbaik dipromosikan jadi manajer tanpa pelatihan kepemimpinan; informasi antar divisi bocor lewat pesan pribadi; anggaran dijaga per divisi tanpa pandangan grup.",
    failureEn:
      "Typical symptoms: top technicians promoted into management without leadership training; information leaks across divisions via private chats; budgets guarded per division without a group view.",
    triggerId:
      "Saat kompleksitas multi-produk, multi-cabang, atau investor masuk — tata kelola grup, konsolidasi, dan kontrol lintas entitas menuntut arsitektur D-75: naik ke UMEA-21.",
    triggerEn:
      "When multi-product, multi-branch, or investor complexity arrives — group governance, consolidation, and cross-entity controls demand the D-75 architecture: move to UMEA-21.",
  },
  {
    id: "UMEA-21",
    people: 21,
    code: "Resilient Organization",
    nameId: "Organisasi Tangguh",
    nameEn: "Resilient Organization",
    tagId: "Ketahanan institusional",
    tagEn: "Institutional resilience",
    profId:
      "Hukum Redundansi: setiap fungsi kritis memiliki Lead + Executor + Backup/Analyst — 7 grup fungsi × 3 lapis = 21. Tidak ada fungsi kritis yang bergantung permanen pada satu manusia. Inilah standar resilient enterprise.",
    profEn:
      "The Redundancy Law: every critical function has Lead + Executor + Backup/Analyst — 7 function groups × 3 layers = 21. No critical function permanently depends on one individual. This is the resilient enterprise standard.",
    awamId:
      "Setiap posisi penting punya tiga lapis: komandan, pelaksana, dan pengganti siaga. Orang mana pun bisa cuti, sakit, atau pindah — sistem TIDAK ikut mati. Inilah organisasi yang bisa hidup lebih lama dari pendirinya.",
    awamEn:
      "Every critical post has three layers: commander, executor, and standby backup. Anyone can take leave, fall sick, or leave — the system does NOT die with them. This is an organization that can outlive its founder.",
    docTier: "D-75 / D-165",
    bestForId: "holding, asosiasi, federasi, koperasi multipihak, ekosistem",
    bestForEn: "holdings, associations, federations, multiparty cooperatives, ecosystems",
    engineId:
      "Hukum Redundansi sebagai mesin: 7 grup × 3 lapis (Lead + Executor + Backup/Analyst) = 21 posisi terisi. Setiap fungsi kritis bisa cuti tanpa menghentikan usaha — diuji lewat simulasi, bukan cuma diagram.",
    engineEn:
      "The Redundancy Law as engine: 7 groups × 3 layers (Lead + Executor + Backup/Analyst) = 21 filled posts. Every critical function can take leave without stopping the business — proven by simulation, not diagrams.",
    failureId:
      "Gejala khas: backup hanya di atas kertas (belum pernah dicoba); dokumentasi tertinggal satu versi di belakang sistem; regenerasi kepemimpinan tak disiapkan sampai mendadak.",
    failureEn:
      "Typical symptoms: backups exist only on paper (never rehearsed); documentation lags one version behind the system; leadership succession unprepared until it becomes sudden.",
    triggerId:
      "Tidak ada level di atas 21 — tantangan berganti arah: menginstitusikan regenerasi, mempublikasikan warisan (Piagam 2125), dan menjaga sistem tetap belajar lebih cepat dari pasar.",
    triggerEn:
      "There is no level above 21 — the challenge turns inward: institutionalize succession, publish the legacy (the 2125 Charter), and keep the system learning faster than the market.",
  },
];

/* ---------- 21 FUNGSI KRITIS (FUNCTION-FIRST, BUKAN TITLE-FIRST) ---------- */

export const UMEA_FUNCTIONS: UmeaFunction[] = [
  { no: 1, group: "DIRECTION", fn: "Purpose & Vision", roleToday: "CEO / Founder", awam: "Penentu arah", whyId: "Tanpa arah, semua tenaga terbuang ke mana-mana.", qId: "Kalau direksi baru membaca arsip hari ini, apakah arah usaha bisa dipahami tanpa bertanya ke pendiri?", qEn: "If a new board member read today's archive, could they grasp the business direction without asking the founder?", docId: "Tercetak: visi, target 3 tahun, dan strategi inti dalam satu dokumen yang direview setidaknya setahun sekali.", docEn: "Written: vision, 3-year targets, and core strategy in one document reviewed at least yearly.", failId: "Semua orang punya versi arah masing-masing; prioritas berubah tiap kali ada rapat baru.", failEn: "Everyone carries their own version of the direction; priorities shift with every new meeting." },
  { no: 2, group: "DIRECTION", fn: "Strategy", roleToday: "Chief Strategy", awam: "Pembuat peta jalan", whyId: "Arah tanpa strategi hanya impian; strategi mengubah arah menjadi langkah.", qId: "Apakah ada peta jalan tertulis yang menghubungkan target tahun ini dengan keputusan sumber daya (orang, uang, waktu)?", qEn: "Is there a written roadmap linking this year's targets to resource decisions (people, money, time)?", docId: "Rencana tahunan dengan pemilik per inisiatif dan titik review per kuartal.", docEn: "An annual plan with an owner per initiative and quarterly checkpoints.", failId: "Strategi hanya slide; tak ada yang bisa menyebut inisiatif mana yang sengaja dihentikan tahun ini.", failEn: "Strategy is slides only; nobody can name which initiatives were deliberately stopped this year." },
  { no: 3, group: "DIRECTION", fn: "Governance & Decision", roleToday: "Board / Dewan", awam: "Wasit keputusan", whyId: "Keputusan tanpa aturan main memicu konflik dan penyalahgunaan wewenang.", qId: "Untuk tiga keputusan terbesar tahun lalu — jelas siapa yang memutuskan, dan dengan aturan main apa?", qEn: "For last year's three biggest decisions — is it clear who decided, and under which ground rules?", docId: "Matriks wewenang: batas nilai pembayaran, keputusan pinjaman, dan perekrutan tertulis.", docEn: "An authority matrix: payment limits, borrowing, and hiring decisions in writing.", failId: "Semua keputusan besar menunggu satu orang; konflik wewenang diselesaikan oleh suara paling keras.", failEn: "Every big decision waits for one person; authority conflicts are settled by who speaks loudest." },
  { no: 4, group: "VALUE", fn: "Product / Service", roleToday: "CPO / Head of Product", awam: "Pembuat barang/jasa", whyId: "Inilah yang dibayar pelanggan; tanpa produk, tidak ada usaha.", qId: "Apakah definisi \"selesai dan layak dijual\" untuk setiap produk/jasa tertulis dan disepakati?", qEn: "Is the definition of \"done and sellable\" for each product/service written and agreed?", docId: "Katalog dengan spesifikasi, batasan, dan standar serah terima per produk.", docEn: "A catalog with specs, limits, and handover standards per product.", failId: "Lingkup pekerjaan berubah di tengah jalan karena permintaan lisan; serah terima selalu diperdebatkan.", failEn: "Scope shifts mid-delivery due to verbal requests; every handover becomes a debate." },
  { no: 5, group: "VALUE", fn: "Technology & Infrastructure", roleToday: "CTO", awam: "Pembuat mesin", whyId: "Era modern: tanpa alat & sistem, nilai sulit dihasilkan cepat.", qId: "Bila sistem inti mati hari ini, ada yang tahu cara memulihkannya — dan di mana data cadangannya?", qEn: "If the core system died today, would anyone know how to restore it — and where the backups are?", docId: "Inventaris aset teknologi, akun & akses terdokumentasi, jadwal cadangan data yang benar-benar diuji.", docEn: "A technology asset inventory, documented accounts & access, and a backup schedule actually tested.", failId: "Satu orang memegang semua kata sandi; data penting tersimpan di telepon pribadi.", failEn: "One person holds every password; critical data lives on a personal phone." },
  { no: 6, group: "VALUE", fn: "Operations & Delivery", roleToday: "COO", awam: "Penggerak harian", whyId: "Visi hanya mimpi bila tidak ada yang mengkoordinir pekerjaan sehari-hari.", qId: "Apakah pekerjaan harian tetap berjalan bila pemilik operasi tidak hadir satu minggu?", qEn: "Would daily work run if the operations owner were away for a week?", docId: "SOP per proses inti + peta alur pekerjaan dari pesanan sampai serah terima.", docEn: "SOPs per core process + a workflow map from order to handover.", failId: "Jadwal dan prioritas berubah tiap pagi lewat pesan singkat; pekerjaan hilang di antara tugas.", failEn: "Schedules and priorities shift every morning via chat; tasks fall through the cracks." },
  { no: 7, group: "VALUE", fn: "Quality & Improvement", roleToday: "QA / Quality Lead", awam: "Pemeriksa mutu", whyId: "Produksi tanpa kontrol mutu mengikis kepercayaan pelanggan perlahan.", qId: "Apakah ada titik pemeriksaan yang berhak menolak hasil kerja sebelum sampai ke pelanggan?", qEn: "Is there a checkpoint with the authority to reject work before it reaches the customer?", docId: "Standar mutu tertulis + log koreksi yang direview untuk mencegah kesalahan berulang.", docEn: "Written quality standards + a correction log reviewed to stop repeat mistakes.", failId: "Kualitas dijaga dengan kebiasaan \"dicek dulu kalau sempat\"; keluhan pelanggan adalah satu-satunya alarm mutu.", failEn: "Quality relies on a \"check it if there's time\" habit; customer complaints are the only quality alarm." },
  { no: 8, group: "MARKET", fn: "Customer & Experience", roleToday: "CX Lead", awam: "Pendengar pelanggan", whyId: "Produk yang tak didengar keluhannya akan ditinggalkan diam-diam.", qId: "Apakah ada satu tempat untuk menerima keluhan, mencatatnya, dan menindaklanjutinya sampai tuntas?", qEn: "Is there one place to receive complaints, record them, and follow through to closure?", docId: "Kanal keluhan resmi + log penanganan + review pola keluhan bulanan.", docEn: "An official complaint channel + a handling log + a monthly review of complaint patterns.", failId: "Keluhan hanya lewat pesan pribadi; tidak ada yang tahu keluhan mana yang sudah selesai.", failEn: "Complaints arrive only via private chats; nobody knows which are closed." },
  { no: 9, group: "MARKET", fn: "Marketing & Brand", roleToday: "CMO", awam: "Penyampai pesan", whyId: "Barang bagus yang tak terdengar sama saja dengan barang tak ada.", qId: "Apakah identitas (nama, janji, nada bicara) dan pesan kunci usaha tercetak di satu panduan?", qEn: "Are identity (name, promise, voice) and key messages captured in one guide?", docId: "Panduan merek + kalender konten + ukuran sederhana: dari mana calon pelanggan datang.", docEn: "A brand guide + a content calendar + a simple measure: where prospects come from.", failId: "Tiap orang menulis nama dan janji usaha dengan versi berbeda; publikasi hanya kalau sempat.", failEn: "Everyone writes the brand's name and promise differently; publishing happens only when someone has time." },
  { no: 10, group: "MARKET", fn: "Sales & Revenue", roleToday: "CRO / Sales Lead", awam: "Pencari uang", whyId: "Tanpa penjualan, kas terkuras dan usaha kelaparan perlahan.", qId: "Apakah alur dari calon pembeli sampai jadi pelanggan tercatat — dan angka penjualan bisa dibuka kapan saja?", qEn: "Is the path from prospect to customer recorded — and can sales numbers be opened any time?", docId: "Pipeline sederhana (prospek → penawaran → closing) + laporan penjualan rutin.", docEn: "A simple pipeline (prospect → quote → closing) + a routine sales report.", failId: "Peluang hilang karena tak dicatat; omzet hanya diketahui saat uang masuk rekening.", failEn: "Opportunities vanish untracked; revenue is only known when cash lands." },
  { no: 11, group: "MARKET", fn: "Partnership & Ecosystem", roleToday: "BizDev Lead", awam: "Penjalin mitra", whyId: "Mitra memperluas jangkauan jauh melampaui kekuatan sendiri.", qId: "Apakah kesepakatan dengan mitra/vendor utama tertulis, termasuk cara berhenti dengan baik?", qEn: "Are agreements with key partners/vendors written, including how to part ways cleanly?", docId: "Perjanjian mitra + daftar vendor alternatif untuk layanan kritis.", docEn: "Partner agreements + a backup-vendor list for critical services.", failId: "Bisnis utama bergantung pada satu vendor tanpa kontrak; krisis vendor = krisis usaha.", failEn: "The core business leans on one vendor with no contract; a vendor crisis becomes a business crisis." },
  { no: 12, group: "CONTROL", fn: "Finance", roleToday: "CFO", awam: "Penjaga uang", whyId: "Banyak usaha mati bukan karena tidak untung, tapi karena kas kering tanpa sadar.", qId: "Apakah uang usaha terpisah dari uang pribadi dan posisi kas hari ini bisa dibaca dalam lima menit?", qEn: "Is business money separated from personal money, and can today's cash position be read in five minutes?", docId: "Pemisahan rekening + pencatatan rutin + laporan kas bulanan dengan tren.", docEn: "Separate accounts + routine bookkeeping + a monthly cash report with trends.", failId: "Kas diketahui dari saldo rekening, bukan dari catatan; tagihan pelanggan tak dipantau jatuh tempo.", failEn: "Cash is known from the bank balance, not the books; receivables never tracked to due date." },
  { no: 13, group: "CONTROL", fn: "Risk", roleToday: "CRO / Risk Lead", awam: "Penduga bahaya", whyId: "Risiko yang tak dipetakan akan datang di waktu paling salah.", qId: "Apakah tiga risiko terbesar usaha ini ditulis — beserta rencana bila terjadi?", qEn: "Are this business's three biggest risks written down — with a plan if they happen?", docId: "Daftar risiko prioritas + mitigasi + pemilik per risiko.", docEn: "A priority risk list + mitigations + an owner per risk.", failId: "Risiko hanya dibicarakan setelah kejadian; reaksi selalu mendadak dan mahal.", failEn: "Risks are discussed only after they strike; responses are always sudden and expensive." },
  { no: 14, group: "CONTROL", fn: "Legal & Compliance", roleToday: "CLO", awam: "Pelindung hukum", whyId: "Tanpa pelindung hukum, bisnis bisa disegel atau digugat kapan saja.", qId: "Apakah legalitas inti (badan usaha, izin, perizinan KBLI) lengkap dan masa berlakunya dipantau?", qEn: "Are core legalities (entity, permits, KBLI licensing) complete with expiries monitored?", docId: "Daftar perizinan + jadwal perpanjangan + arsip digital dokumen legal.", docEn: "A permit register + renewal calendar + a digital legal archive.", failId: "Izin kedaluwarsa tanpa sadar; dokumen legal tersebar di berbagai telepon dan email.", failEn: "Permits expire unnoticed; legal documents scattered across phones and inboxes." },
  { no: 15, group: "CONTROL", fn: "Audit & Assurance", roleToday: "Internal Audit", awam: "Pemeriksa mandiri", whyId: "Yang memegang uang tidak boleh sekaligus memeriksa dirinya sendiri.", qId: "Apakah ada pemeriksa silang — pencatatan ≠ pemeriksa — untuk kas, stok, dan komitmen penting?", qEn: "Is there cross-checking — bookkeeper ≠ checker — for cash, stock, and key commitments?", docId: "Jadwal pemeriksaan internal + laporan temuan + tindak lanjut terdokumentasi.", docEn: "An internal review schedule + findings reports + documented follow-up.", failId: "Yang mencatat memeriksa dirinya sendiri; temuan tak pernah dicatat karena \"takut berkesan buruk\".", failEn: "The bookkeeper checks themselves; findings go unrecorded for fear of looking bad." },
  { no: 16, group: "PEOPLE", fn: "Human Capital", roleToday: "CHRO", awam: "Pengelola manusia", whyId: "Orang yang salah posisi membuat fungsi lain ikut tumbang.", qId: "Apakah setiap orang tahu tanggung jawabnya — dan cara kerjanya dinilai secara adil?", qEn: "Does everyone know their responsibilities — and is their work assessed fairly?", docId: "Deskripsi peran + proses masuk/keluar pegawai + review kinerja berkala.", docEn: "Role descriptions + on/offboarding processes + periodic performance reviews.", failId: "Pekerjaan dibagikan lewat kesan pribadi; resign mendadak mengekspos tugas yang tak pernah ditulis.", failEn: "Work is handed out by impression; a sudden resignation exposes tasks that were never written down." },
  { no: 17, group: "PEOPLE", fn: "Leadership & Succession", roleToday: "Board / Mentor", awam: "Penumbuh pemimpin", whyId: "Organisasi yang bergantung pada satu pemimpin mati bersama beliau.", qId: "Bila pemimpin utama tidak masuk 30 hari, siapa mengambil keputusan apa — dan itu tertulis?", qEn: "If the main leader is out for 30 days, who decides what — and is that written?", docId: "Jalur penggantian + delegasi wewenang + pembinaan calon pemimpin berjalan.", docEn: "A succession path + delegated authority + active grooming of future leaders.", failId: "Organisasi menunggu pulangnya satu orang untuk hal terkecil; calon pemimpin tidak pernah dilatih.", failEn: "The organization waits for one person's return over the smallest matters; future leaders never trained." },
  { no: 18, group: "INTELLIGENCE", fn: "Data & Analytics", roleToday: "CDO / Data Lead", awam: "Pembaca angka", whyId: "Keputusan tanpa data = menebak dengan uang sungguhan.", qId: "Apakah keputusan besar kemarin didukung angka (penjualan, biaya, pelanggan) — atau perasaan?", qEn: "Were yesterday's big decisions backed by numbers (sales, cost, customers) — or feelings?", docId: "Angka inti terkumpul rutin + dasbor sederhana yang benar-benar dipakai dalam rapat.", docEn: "Core numbers collected routinely + a simple dashboard actually used in meetings.", failId: "Rapat menuntaskan perbedaan pendapat dengan suara paling keras, bukan dengan data.", failEn: "Meetings settle disagreements by volume, not by data." },
  { no: 19, group: "INTELLIGENCE", fn: "Knowledge & Innovation", roleToday: "Knowledge Lead", awam: "Penjaga ilmu", whyId: "Ilmu yang hanya di kepala satu orang hilang saat ia pergi.", qId: "Apakah ilmu penting (prosedur, pelajaran, kontak) tersimpan di luar kepala orangnya?", qEn: "Does critical know-how (procedures, lessons, contacts) live outside people's heads?", docId: "Basis pengetahuan + notulen keputusan + sesi belajar rutin.", docEn: "A knowledge base + decision minutes + routine learning sessions.", failId: "Pertanyaan sama dicari ulang berkali-kali karena jawabannya hanya di kepala satu orang yang sibuk.", failEn: "The same question gets re-answered repeatedly because the answer lives in one busy head." },
  { no: 20, group: "RESILIENCE", fn: "Security, Safety & Continuity", roleToday: "CSO / BCP Lead", awam: "Penjaga keselamatan", whyId: "Bencana, kebobolan, atau kerusuhan tak mengenal jadwal usaha.", qId: "Apakah ada rencana bencana tertulis — dan pernah diuji?", qEn: "Is there a written disaster plan — and has it ever been rehearsed?", docId: "Rencana kesinambungan + kontak darurat + latihan minimal setahun sekali.", docEn: "A continuity plan + emergency contacts + at least one drill a year.", failId: "Rencana darurat tidak ada; bencana kecil (listrik, internet, kebocoran data) menghentikan segalanya.", failEn: "No emergency plan; a small disaster (power, internet, data breach) halts everything." },
  { no: 21, group: "RESILIENCE", fn: "Reputation, Stakeholder & Legacy", roleToday: "Comms / PR Lead", awam: "Penjaga nama baik", whyId: "Nama baik dibangun bertahun-tahun dan runtuh dalam semalam.", qId: "Apakah ada satu pintu resmi untuk menjawab media, mitra, dan pengaduan publik?", qEn: "Is there one official door for answering media, partners, and public complaints?", docId: "Protokol komunikasi publik + arsip komitmen publik + kanal resmi yang aktif dijaga.", docEn: "A public-communication protocol + an archive of public commitments + actively maintained official channels.", failId: "Nama baik diserahkan pada rumor; krisis komunikasi dijawab dengan emosi, bukan protokol.", failEn: "Reputation is left to rumor; communication crises answered with emotion, not protocol." },
];

/* ---------- 5 TINGKAT DOKUMEN (DOCUMENT ARCHITECTURE) ---------- */

export const UMEA_DOC_TIERS: UmeaDocTier[] = [
  {
    id: "D-10",
    docs: 10,
    nameId: "Minimum Launch Pack",
    nameEn: "Minimum Launch Pack",
    descId:
      "10 dokumen wajib untuk memulai: identitas bisnis, masalah & tujuan, profil pelanggan, katalog produk, harga & model pendapatan, peta proses, matriks peran, checklist legal, kendali kas, dan brief produk/website.",
    descEn:
      "10 mandatory launch documents: business identity, problem & objective, customer profile, product catalog, pricing & revenue model, process map, role matrix, legal checklist, cash control, and product/website brief.",
    forWhomId: "UMKM & usaha baru",
    forWhomEn: "MSMEs & new businesses",
    upId: "Titik nol — dibangun dari kertas kosong. Fokusnya bukan kelengkapan, tapi usaha boleh beroperasi dan terlindungi dasar.",
    upEn: "Ground zero — built from a blank page. The focus is not completeness but permission to operate with basic protection.",
    sampleId: "Contoh pembeda: kendali kas harian, checklist legal, matriks peran tiga orang.",
    sampleEn: "Signature documents: daily cash control, a legal checklist, a three-person role matrix.",
  },
  {
    id: "D-21",
    docs: 21,
    nameId: "Professional Foundation",
    nameEn: "Professional Foundation",
    descId:
      "D-10 + lapisan tata kelola: RACI, SOP, KPI, manajemen risiko, perjalanan pelanggan, vendor, data, keamanan, dan kesinambungan bisnis. Selaras semangat ISO 37000 tentang tata kelola organisasi.",
    descEn:
      "D-10 + a governance layer: RACI, SOPs, KPIs, risk management, customer journey, vendor, data, security, and business continuity. Aligned with the spirit of ISO 37000 on organizational governance.",
    forWhomId: "usaha bertumbuh & profesional",
    forWhomEn: "growing & professional businesses",
    upId: "Menambahkan D-10: lapisan tata kelola profesional — siapa memutuskan apa (RACI), mutu, risiko, perjalanan pelanggan, vendor, keamanan, kesinambungan.",
    upEn: "Adds to D-10: the professional governance layer — who decides what (RACI), quality, risk, customer journey, vendor, security, continuity.",
    sampleId: "Contoh pembeda: matriks RACI, SOP proses inti, KPI bulanan, rencana kesinambungan bisnis.",
    sampleEn: "Signature documents: a RACI matrix, core-process SOPs, monthly KPIs, a business continuity plan.",
  },
  {
    id: "D-39",
    docs: 39,
    nameId: "International Scale",
    nameEn: "International Scale",
    descId:
      "39 dokumen bisnis kelas dunia dalam 6 level: Vision, Strategic, Product & Technology, People & Organization, Ecosystem, hingga Investor — arsitektur JE-P3 yang disempurnakan.",
    descEn:
      "39 world-class business documents in 6 levels: Vision, Strategic, Product & Technology, People & Organization, Ecosystem, up to Investor — the refined JE-P3 architecture.",
    forWhomId: "perusahaan scale-up & investor-ready",
    forWhomEn: "scale-ups & investor-ready companies",
    upId: "Menambahkan D-21: enam level arsitektur bisnis — Vision → Strategic → Product & Technology → People & Organization → Ecosystem → Investor.",
    upEn: "Adds to D-21: six levels of business architecture — Vision → Strategic → Product & Technology → People & Organization → Ecosystem → Investor.",
    sampleId: "Contoh pembeda: deck strategi investor, arsitektur teknologi, peta ekosistem mitra.",
    sampleEn: "Signature documents: an investor strategy deck, technology architecture, a partner ecosystem map.",
  },
  {
    id: "D-75",
    docs: 75,
    nameId: "Enterprise Architecture",
    nameEn: "Enterprise Architecture",
    descId:
      "Jembatan 39 → 165: dokumentasi untuk banyak unit, cabang, sistem, vendor, dan aliran pendapatan ganda — termasuk tata kelola grup dan kontrol lintas entitas.",
    descEn:
      "The 39 → 165 bridge: documentation for multiple units, branches, systems, vendors, and dual revenue streams — including group governance and cross-entity controls.",
    forWhomId: "perusahaan besar & grup usaha",
    forWhomEn: "large companies & business groups",
    upId: "Menambahkan D-39: banyak unit & cabang, sistem bersama, vendor ganda, aliran pendapatan ganda, tata kelola grup, kontrol lintas entitas.",
    upEn: "Adds to D-39: multiple units & branches, shared systems, dual vendors, dual revenue streams, group governance, cross-entity controls.",
    sampleId: "Contoh pembeda: kebijakan grup, konsolidasi keuangan, kontrol cabang.",
    sampleEn: "Signature documents: group policies, financial consolidation, branch controls.",
  },
  {
    id: "D-165",
    docs: 165,
    nameId: "Institutional Architecture",
    nameEn: "Institutional Architecture",
    descId:
      "Arsitektur puncak PGA: 165 dokumen dalam 20 domain — Identity, Strategy, Governance & Legal, Finance, People, Data, International, Sovereignty Economics, hingga Defense/Resilience. Untuk institusi yang ingin bertahan seabad.",
    descEn:
      "The PGA peak architecture: 165 documents in 20 domains — Identity, Strategy, Governance & Legal, Finance, People, Data, International, Sovereignty Economics, up to Defense/Resilience. For institutions built to last a century.",
    forWhomId: "holding, asosiasi, federasi, koperasi besar",
    forWhomEn: "holdings, associations, federations, large cooperatives",
    upId: "Menambahkan D-75: 20 domain institusional — dari Identity hingga Sovereignty Economics dan Defense/Resilience.",
    upEn: "Adds to D-75: 20 institutional domains — from Identity to Sovereignty Economics and Defense/Resilience.",
    sampleId: "Contoh pembeda: piagam institusi, arsitektur kedaulatan data, protokol ketahanan.",
    sampleEn: "Signature documents: an institutional charter, data sovereignty architecture, resilience protocols.",
  },
];

/* ---------- 3 HUKUM BESAR ---------- */

export const UMEA_LAWS: UmeaLaw[] = [
  {
    no: 1,
    titleId: "Hukum Cakupan Fungsional",
    titleEn: "Functional Coverage Law",
    lawId: "Setiap fungsi kritis wajib memiliki penanggung jawab yang jelas — orang boleh merangkap, fungsi tidak boleh yatim.",
    lawEn: "Every critical function must have a clear accountable owner — people may double up, functions may never be orphaned.",
    awamId: "Boleh satu orang pakai banyak topi, tapi tidak boleh ada topi yang tak dipakai siapa pun.",
    corId: "Turunan operasional: satu matriks peran — setiap fungsi kritis punya satu nama pemilik yang ditulis, diketahui seluruh tim, dan direview setiap ada perubahan orang.",
    corEn: "Operational corollary: one role matrix — every critical function has one named owner in writing, known to the whole team, reviewed at every personnel change.",
    breachId: "Pelanggaran paling umum: \"legal diurus siapa yang sempat\" — fungsi ada di diagram organisasi, tidak ada di kenyataan.",
    breachEn: "The most common breach: \"legal is handled by whoever has time\" — the function exists on the org chart, not in reality.",
  },
  {
    no: 2,
    titleId: "Hukum Pemisahan Konflik Kritis",
    titleEn: "Separation of Critical Conflicts Law",
    lawId: "Satu orang tidak boleh mengendalikan fungsi yang saling bertentangan tanpa kendali kompensasi — Sales ≠ approval pembayaran, Finance ≠ audit independen, Developer ≠ approval produksi tunggal.",
    lawEn: "One person must not control conflicting functions without compensating controls — Sales ≠ payment approval, Finance ≠ independent audit, Developer ≠ sole production approval.",
    awamId: "Yang mengisi kas tidak boleh sekaligus memeriksa kas — seperti wasit tak boleh bermain di satu tim.",
    corId: "Turunan operasional: untuk kas, stok, dan komitmen penting — pencatat ≠ pemeriksa; peminta pembayaran ≠ penyetuju pembayaran; pemegang aset ≠ pencatatnya.",
    corEn: "Operational corollary: for cash, stock, and key commitments — bookkeeper ≠ checker; requester ≠ approver; asset holder ≠ its recorder.",
    breachId: "Pelanggaran paling umum: satu orang menjual, mengirim faktur, menerima pembayaran, dan mencatatnya sendiri — pintu fraud terbuka bahkan tanpa niat jahat.",
    breachEn: "The most common breach: one person sells, invoices, receives payment, and books it themselves — the fraud door is open even without bad intent.",
  },
  {
    no: 3,
    titleId: "Hukum Kontinuitas",
    titleEn: "Continuity Law",
    lawId: "Tidak ada fungsi kritis yang boleh bergantung permanen pada satu individu — harus ada backup, dokumentasi, dan jalur penggantian.",
    lawEn: "No critical function may permanently depend on one individual — there must be backup, documentation, and a succession path.",
    awamId: "Orang boleh pergi, fungsi harus tetap hidup — itulah beda organisasi dengan kelompok penggemar.",
    corId: "Turunan operasional: setiap peran kritis punya backup tertulis + uji ketahanan berkala — simulasi ketiadaan pemimpin/peran, bukan hanya catatan di diagram.",
    corEn: "Operational corollary: every critical role has a written backup + periodic resilience drills — leader-absence simulations, not just notes on a diagram.",
    breachId: "Pelanggaran paling umum: backup hanya di diagram — saat diuji sungguhan, tidak ada yang tahu harus mulai dari mana.",
    breachEn: "The most common breach: backup exists only on a chart — when truly tested, nobody knows where to begin.",
  },
];

/* ---------- UMEA MATURITY INDEX (UMI) ---------- */

export const UMI_BANDS = [
  { min: 0, max: 20, code: "Fragile", nameId: "Rapuh", nameEn: "Fragile", diagId: "Usaha hidup sepenuhnya di kepala satu orang; dokumen nyaris nol; satu gangguan kecil bisa menghentikan segalanya.", diagEn: "The business lives entirely in one head; documentation is near zero; a small disruption can stop everything.", doId: "Kunci D-10 dulu: identitas, kendali kas, proses inti, legal dasar — dalam urutan itu.", doEn: "Secure D-10 first: identity, cash control, core process, basic legal — in that order.", lv: "Selaras UMEA-03 — Sel Survival" },
  { min: 21, max: 40, code: "Survival", nameId: "Bertahan", nameEn: "Survival", diagId: "Ada niat menata: SOP mulai ditulis namun jarang dijalankan konsisten; kendali uang masih longgar.", diagEn: "Ordering intent exists: SOPs are being written but rarely enforced consistently; cash control is still loose.", doId: "Pilih tiga SOP yang paling sering gagal dan disiplinkan sampai jalan tanpa diingatkan; pisahkan rekening usaha.", doEn: "Pick the three most-failing SOPs and enforce them until they run without reminders; separate the business account.", lv: "UMEA-03 → UMEA-05" },
  { min: 41, max: 60, code: "Functional", nameId: "Fungsional", nameEn: "Functional", diagId: "Operasi harian jalan; namun kendali (risiko, legal, audit) dan data belum menutup celahnya.", diagEn: "Daily operations run; but controls (risk, legal, audit) and data have not closed the gaps.", doId: "Bangun kendali kas + pemeriksa silang + daftar risiko prioritas; pindahkan ilmu dari kepala ke dokumen.", doEn: "Build cash control + cross-checking + a priority risk register; move know-how from heads to documents.", lv: "UMEA-05 → UMEA-07" },
  { min: 61, max: 75, code: "Professional", nameId: "Profesional", nameEn: "Professional", diagId: "Sebagian besar fungsi punya pemilik dan SOP; sisa celah ada di pengukuran dan backup.", diagEn: "Most functions have owners and SOPs; the remaining gaps are measurement and backup.", doId: "Tutup fungsi yatim; mulai KPI ringkas + jadwal audit internal + pipeline penjualan tercatat.", doEn: "Close orphaned functions; start concise KPIs + an internal audit schedule + a recorded sales pipeline.", lv: "UMEA-07 → UMEA-10" },
  { min: 76, max: 85, code: "Scalable", nameId: "Scalable", nameEn: "Scalable", diagId: "Sistem jalan stabil; pengukuran dan backup belum merata di semua fungsi — siap naik kelas.", diagEn: "The system runs stable; measurement and backup are not yet even across functions — ready to level up.", doId: "Dasbor data untuk keputusan; backup formal per peran kritis; jalankan uji ketahanan pertama.", doEn: "A data dashboard for decisions; formal backup per critical role; run the first resilience drill.", lv: "UMEA-10 → UMEA-15" },
  { min: 86, max: 92, code: "Resilient", nameId: "Tangguh", nameEn: "Resilient", diagId: "21 fungsi hidup dengan pemilik dan backup; usaha bertahan bila kunci orang hilang sementara.", diagEn: "All 21 functions live with owners and backups; the business survives when a key person is temporarily gone.", doId: "Uji continuity berkala (simulasi ketiadaan pemimpin); rapikan efisiensi lintas fungsi; siapkan dokumentasi investor.", doEn: "Run periodic continuity drills (leader-absence simulation); tighten cross-function efficiency; prepare investor documentation.", lv: "UMEA-15" },
  { min: 93, max: 97, code: "Institutional", nameId: "Institusional", nameEn: "Institutional", diagId: "Sistem hidup di dokumen dan tim, bukan di satu kepala; penggantian teruji; tata kelola penuh.", diagEn: "The system lives in documents and team, not in one head; succession is tested; governance is full.", doId: "Kawal regenerasi kepemimpinan; selaraskan tata kelola dengan semangat ISO 37000; pertajam warisan institusi.", doEn: "Guard leadership succession; align governance with the spirit of ISO 37000; sharpen the institutional legacy.", lv: "UMEA-21" },
  { min: 98, max: 100, code: "Adaptive", nameId: "Adaptif / Frontier", nameEn: "Adaptive / Frontier", diagId: "Organisasi belajar dan berubah lebih cepat dari pasar; inovasi sudah proses, bukan kebetulan.", diagEn: "The organization learns and changes faster than the market; innovation is a process, not an accident.", doId: "Institusikan eksperimen; tulis warisan (Piagam 2125); arahkan pengaruh ke ekosistem dan generasi berikutnya.", doEn: "Institutionalize experimentation; write the legacy (the 2125 Charter); direct influence toward the ecosystem and the next generation.", lv: "UMEA-21+ — level abadi" },
] as const;

export function umiBand(score: number): (typeof UMI_BANDS)[number] {
  return UMI_BANDS.find((b) => score >= b.min && score <= b.max) ?? UMI_BANDS[0];
}

/* ---------- UMEA LEVEL DARI SKOR + UKURAN ---------- */

export function umiToLevel(score: number, people: number): UmeaLevel {
  const byPeople = [...UMEA_LEVELS].reverse().find((l) => l.people <= people) ?? UMEA_LEVELS[0];
  const byScore =
    score >= 86 ? UMEA_LEVELS[5]
    : score >= 76 ? UMEA_LEVELS[4]
    : score >= 61 ? UMEA_LEVELS[3]
    : score >= 41 ? UMEA_LEVELS[2]
    : score >= 21 ? UMEA_LEVELS[1]
    : UMEA_LEVELS[0];
  // Ambil yang lebih tinggi antara ukuran tim vs skor — target realistis
  return byPeople.people >= byScore.people ? byPeople : byScore;
}

/* ---------- 12 PERTANYAAN ASESMEN (SCORING ENGINE) ----------
 * Bobot per dimensi = komponen trade secret.
 * Skala jawaban 0-3 (0 = tidak ada, 1 = mulai, 2 = jalan, 3 = terdokumentasi & diaudit).
 */

export interface UmeaQuestion {
  id: string;
  dim: string; // dimensi fungsi (dipetakan ke 21 fungsi via grup)
  group: UmeaFunction["group"];
  qId: string;
  qEn: string;
  weight: number; // bobot internal
}

export const UMEA_QUESTIONS: UmeaQuestion[] = [
  { id: "q1", dim: "Direction", group: "DIRECTION", qId: "Apakah bisnis Anda punya visi, target, dan strategi tertulis yang jelas?", qEn: "Does your business have a clear written vision, targets, and strategy?", weight: 3 },
  { id: "q2", dim: "Governance", group: "DIRECTION", qId: "Apakah keputusan penting punya aturan main (siapa memutuskan apa)?", qEn: "Do key decisions have ground rules (who decides what)?", weight: 2 },
  { id: "q3", dim: "Operations", group: "VALUE", qId: "Apakah pekerjaan harian punya SOP sehingga tidak bergantung pada ingatan orang?", qEn: "Does daily work follow SOPs rather than living in people's heads?", weight: 3 },
  { id: "q4", dim: "Technology", group: "VALUE", qId: "Apakah alat/teknologi inti (sistem, website, mesin) terpelihara dan punya penanggung jawab?", qEn: "Are core tools/technology (systems, website, machines) maintained with a clear owner?", weight: 2 },
  { id: "q5", dim: "Customer", group: "MARKET", qId: "Apakah ada sistem menerima dan menindaklanjuti keluhan/masukan pelanggan?", qEn: "Is there a system to receive and act on customer complaints/feedback?", weight: 2 },
  { id: "q6", dim: "Revenue", group: "MARKET", qId: "Apakah alur penjualan terukur (dari prospek sampai closing)?", qEn: "Is the sales pipeline measured (from lead to closing)?", weight: 2 },
  { id: "q7", dim: "Finance", group: "CONTROL", qId: "Apakah keuangan dicatat terpisah dari uang pribadi, dengan laporan rutin?", qEn: "Are finances recorded separately from personal money, with regular reports?", weight: 3 },
  { id: "q8", dim: "Legal", group: "CONTROL", qId: "Apakah legalitas inti (badan usaha, izin, perizinan KBLI) lengkap dan ter-update?", qEn: "Are core legalities (entity, permits, KBLI licensing) complete and up to date?", weight: 3 },
  { id: "q9", dim: "Audit", group: "CONTROL", qId: "Apakah ada pemeriksaan silang (pencatatan ≠ yang memeriksa)?", qEn: "Is there cross-checking (bookkeeping ≠ the checker)?", weight: 2 },
  { id: "q10", dim: "People", group: "PEOPLE", qId: "Apakah setiap peran kritis punya backup atau dokumentasi penggantian?", qEn: "Does every critical role have a backup or handover documentation?", weight: 3 },
  { id: "q11", dim: "Data", group: "INTELLIGENCE", qId: "Apakah keputusan penting didukung data (angka penjualan, biaya, pelanggan)?", qEn: "Are key decisions supported by data (sales, cost, customer numbers)?", weight: 2 },
  { id: "q12", dim: "Continuity", group: "RESILIENCE", qId: "Jika pemilik/pimpinan utama hilang 30 hari, apakah usaha tetap jalan?", qEn: "If the owner/leader disappears for 30 days, does the business keep running?", weight: 3 },
];

export const UMEA_SCALE = [
  { value: 0, idId: "Tidak ada", idEn: "Not at all", descId: "Sama sekali belum ada", descEn: "Does not exist at all" },
  { value: 1, idId: "Mulai", idEn: "Starting", descId: "Ada niatnya, belum jalan", descEn: "Intended, not running yet" },
  { value: 2, idId: "Berjalan", idEn: "Running", descId: "Jalan tapi belum terdokumentasi", descEn: "Running but undocumented" },
  { value: 3, idId: "Terdokumentasi", idEn: "Documented", descId: "Tercatat, terukur, dan diaudit", descEn: "Recorded, measured, and audited" },
] as const;

/* ---------- MESIN SKOR ----------
 * UMI = Σ(weight × answer) / Σ(3 × weight) × 100
 * Titik lemah = dimensi dengan rasio terendah (prioritas perbaikan).
 */

export interface UmeaResult {
  umi: number;
  band: (typeof UMI_BANDS)[number];
  level: UmeaLevel;
  weakest: { dim: string; ratio: number }[];
  strengths: { dim: string; ratio: number }[];
  docs: UmeaDocTier;
}

export function scoreUmea(answers: Record<string, number>, people: number): UmeaResult {
  let num = 0;
  let den = 0;
  const ratios: { dim: string; ratio: number; weight: number }[] = [];
  for (const q of UMEA_QUESTIONS) {
    const a = Math.max(0, Math.min(3, answers[q.id] ?? 0));
    num += q.weight * a;
    den += q.weight * 3;
    ratios.push({ dim: q.dim, ratio: a / 3, weight: q.weight });
  }
  const umi = den === 0 ? 0 : Math.round((num / den) * 100);
  const sorted = [...ratios].sort((a, b) => a.ratio - b.ratio);
  const level = umiToLevel(umi, people);
  const docs =
    UMEA_DOC_TIERS.find((d) => d.id === level.docTier.split(" / ")[0]) ?? UMEA_DOC_TIERS[0];
  return {
    umi,
    band: umiBand(umi),
    level,
    weakest: sorted.slice(0, 3).map((r) => ({ dim: r.dim, ratio: Math.round(r.ratio * 100) })),
    strengths: [...sorted].reverse().slice(0, 2).map((r) => ({ dim: r.dim, ratio: Math.round(r.ratio * 100) })),
    docs,
  };
}

/* ---------- PIAGAM 2125 (FASE 3 — ARSITEKTUR ABADI) ---------- */

export const PIAGAM_2125 = {
  titleId: "Piagam 2125",
  titleEn: "The 2125 Charter",
  bodyId: [
    "Dilihat dari seratus tahun ke depan, GConsultant berdiri bukan sebagai penjual jasa, melainkan sebagai arsitek ketahanan organisasi Indonesia.",
    "Kami percaya usaha, asosiasi, koperasi, dan negara tidak runtuh karena kehilangan orang — mereka runtuh karena kehilangan fungsi kritis tanpa pengganti. Karena itu setiap karya kami diuji dengan satu pertanyaan: masihkah ini bernilai di tahun 2125?",
    "Kami mewariskan metodologi, bukan tren; arsitektur, bukan sekadar nasihat; dan keberanian moral untuk menolak jalan pintas yang mengkhianati amanah.",
    "Kepada pengguna tahun 2125: semoga sistem yang kami bangun hari ini membuat Anda lebih mudah membangun hari esok Anda.",
  ],
  bodyEn: [
    "Seen from a hundred years ahead, GConsultant stands not as a service vendor but as the architect of organizational resilience for Indonesia.",
    "We believe businesses, associations, cooperatives, and nations do not collapse from losing people — they collapse from losing critical functions without successors. Therefore every work of ours is tested with one question: will this still be valuable in 2125?",
    "We bequeath methodology, not trends; architecture, not mere advice; and the moral courage to refuse shortcuts that betray trust.",
    "To our users in 2125: may the systems we build today make it easier for you to build your tomorrow.",
  ],
} as const;

/* ---------- MESIN UMI™ — 6 TAHAP (bobot = trade secret, alur = terbuka) ---------- */

export interface UmeaEngineStep {
  no: number;
  stepId: string;
  stepEn: string;
  descId: string;
  descEn: string;
}

export const UMEA_ENGINE_STEPS: UmeaEngineStep[] = [
  { no: 1, stepId: "Jawab 12 dimensi", stepEn: "Answer 12 dimensions", descId: "12 pertanyaan asesmen memetakan 21 fungsi kritis melalui 7 grup — tiap jawaban mewakili kondisi nyata usaha.", descEn: "The 12 assessment questions map 21 critical functions through 7 groups — each answer reflects the business's real condition." },
  { no: 2, stepId: "Bobot internal (trade secret)", stepEn: "Internal weights (trade secret)", descId: "Setiap dimensi dibobot sesuai konsekuensi kegagalannya — nilai bobot tidak dipublikasi (Lapisan 3 — IP Fortress).", descEn: "Each dimension is weighted by the consequence of its failure — weight values are not published (Layer 3 — IP Fortress)." },
  { no: 3, stepId: "Skala 0–3", stepEn: "Scale 0–3", descId: "0 tidak ada · 1 mulai (belum jalan) · 2 berjalan belum terdokumentasi · 3 terdokumentasi, terukur, dan diaudit.", descEn: "0 absent · 1 starting (not running) · 2 running but undocumented · 3 documented, measured, and audited." },
  { no: 4, stepId: "Skor UMI 0–100", stepEn: "UMI score 0–100", descId: "UMI = Σ(bobot × jawaban) / Σ(3 × bobot) × 100 — dibulatkan; kematangan relatif, bukan nilai absolut.", descEn: "UMI = Σ(weight × answer) / Σ(3 × weight) × 100 — rounded; relative maturity, not an absolute grade." },
  { no: 5, stepId: "Band 8 tingkat", stepEn: "8 bands", descId: "Skor jatuh ke salah satu dari 8 band — dari Rapuh sampai Adaptif/Frontier — masing-masing dengan diagnosis dan fokus intervensi.", descEn: "The score falls into one of 8 bands — from Fragile to Adaptive/Frontier — each with a diagnosis and intervention focus." },
  { no: 6, stepId: "Level, dokumen, rencana", stepEn: "Level, documents, plan", descId: "Mesin memilih level UMEA (skor × ukuran tim), tier dokumen, tiga dimensi terlemah, dan dasar rencana tindakan.", descEn: "The engine picks the UMEA level (score × team size), document tier, three weakest dimensions, and the basis of an action plan." },
];

/* ---------- 3 PRINSIP ABADI (Z-SERIES) ---------- */

export interface UmeaPrinciple {
  code: string;
  titleId: string;
  titleEn: string;
  bodyId: string;
  bodyEn: string;
}

export const UMEA_PRINCIPLES: UmeaPrinciple[] = [
  { code: "Z1", titleId: "Modular Eternity", titleEn: "Modular Eternity", bodyId: "Setiap modul dibangun agar bisa diganti tanpa merobohkan modul lain — metodologi, situs, dan data hidup dalam lapisan terpisah yang saling melayani.", bodyEn: "Every module is built to be replaced without toppling the others — methodology, site, and data live in separate layers that serve each other." },
  { code: "Z2", titleId: "Content Outlives Code", titleEn: "Content Outlives Code", bodyId: "Konten dan data adalah aset abadi; kode hanyalah pembungkus yang boleh tua. Data murni dipisah dari tampilan sehingga bisa diwariskan lintas teknologi.", bodyEn: "Content and data are the enduring assets; code is merely a wrapper allowed to age. Pure data is separated from presentation so it can be inherited across technologies." },
  { code: "Z3", titleId: "IP Fortress", titleEn: "IP Fortress", bodyId: "Metodologi dilindungi berlapis: dokumen publik menjelaskan cara pakai; bobot, threshold, dan mesin skor tetap trade secret — dijaga dan siap didaftarkan (kit HKI docs/hki/).", bodyEn: "The methodology is protected in layers: public documents explain how to use it; weights, thresholds, and the scoring engine remain trade secrets — guarded and ready for registration (the IP kit in docs/hki/)." },
];

/* ---------- VALIDATOR (defensive — data harus utuh) ---------- */

export const UMEA_LEVELS_VALID =
  UMEA_LEVELS.length === 6 &&
  UMEA_LEVELS.every((l) => l.engineId && l.engineEn && l.failureId && l.failureEn && l.triggerId && l.triggerEn);
export const UMEA_FUNCTIONS_VALID =
  UMEA_FUNCTIONS.length === 21 &&
  UMEA_FUNCTIONS.every((f) => f.qId && f.qEn && f.docId && f.docEn && f.failId && f.failEn);
export const UMEA_DOC_TIERS_VALID =
  UMEA_DOC_TIERS.length === 5 && UMEA_DOC_TIERS.every((d) => d.upId && d.upEn && d.sampleId && d.sampleEn);
export const UMEA_LAWS_VALID =
  UMEA_LAWS.length === 3 && UMEA_LAWS.every((l) => l.corId && l.corEn && l.breachId && l.breachEn);
export const UMEA_QUESTIONS_VALID = UMEA_QUESTIONS.length === 12;
export const UMEA_ENGINE_VALID = UMEA_ENGINE_STEPS.length === 6;
export const UMEA_PRINCIPLES_VALID = UMEA_PRINCIPLES.length === 3;
export const UMI_BANDS_VALID =
  UMI_BANDS.length === 8 && UMI_BANDS.every((b) => b.diagId && b.diagEn && b.doId && b.doEn && b.lv);
/** Guard induk — dipakai fail-fast; bila false, build tidak boleh lolos. */
export const UMEA_MASTER_VALID =
  UMEA_LEVELS_VALID && UMEA_FUNCTIONS_VALID && UMEA_DOC_TIERS_VALID && UMEA_LAWS_VALID &&
  UMEA_QUESTIONS_VALID && UMEA_ENGINE_VALID && UMEA_PRINCIPLES_VALID && UMI_BANDS_VALID;
