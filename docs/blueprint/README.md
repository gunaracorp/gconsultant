# Blueprint Strategis 2026–2029 — Menuju Nomor Satu Dunia

> Dokumen kerja strategis GConsultant, disusun 10 Desember 2026 berbasis
> **audit kode v3.12.1** (repositori ini) + data pasar terverifikasi sumber terbuka.

## Isi Folder

| Berkas | Deskripsi |
|---|---|
| `GConsultant_Blueprint_Nomor_Satu_Dunia.docx` | Dokumen utama (22 halaman): 12 bab + 2 lampiran, 8 tabel data, 3 grafik |
| `GConsultant_Blueprint_Nomor_Satu_Dunia.pdf` | Versi PDF untuk distribusi |
| `assets/chart1_pasar.png` | Pasar konsultan manajemen Indonesia 2025–2031 (Mordor Intelligence) |
| `assets/chart2_umi.png` | Tangga kematangan UMI™ ↔ pemetaan tangga produk |
| `assets/chart3_roadmap.png` | Peta jalan 36 bulan (3 fase + milestone) |

## Ringkasan Strategi

1. **Diagnosa** — aset terukur: 552 layanan (50 unggulan + 502 katalog), 38 provinsi, 570 URL SEO,
   metodologi UMEA™ lengkap (6 level · 21 fungsi · 5 tier · 3 hukum), funnel WhatsApp 0-form, ISO 9001:2015.
2. **Definisi kemenangan** — 4 ranah (pangsa ekonomi, otoritas metodologi, teknologi, reputasi) +
   North Star: izin/sertifikat terbit per bulan + UMI™ rata-rata klien aktif.
3. **Enam gerbang ketat (moat)** — data (grafik regulasi 552×38), metodologi/IP, teknologi+AI,
   media & publikasi, jaringan mitra provinsi, kepercayaan-regulasi.
4. **Tiga strategi inti** — (I) UMEA™ open-core → standar dunia + Laporan Indeks UMI™ Nasional +
   sertifikasi profesional; (II) tangga produk + Compliance-as-a-Service (pendapatan berulang);
   (III) mesin pertumbuhan SEO 570 URL + AI Copilot (SDK sudah di dependensi) + vertikal IATA sebagai
   cetak biru replikasi.
5. **Eksekusi** — peta jalan 3 fase (36 bulan) dengan KPI per fase, penerapan UMEA™ ke organisasi
   sendiri (band Tangguh 86–92), register risiko + mitigasi, rencana 90 hari pertama.

## Verifikasi Angka

- Internal: dihitung dari `src/data/katalog.ts` (502 item; median Rp3,38 jt; nilai katalog ±Rp2,98 M;
  rata-rata diskon 22,9%) dan dikonfirmasi `/api/status` (552 layanan, modul UMEA™ lengkap).
- Eksternal: [Mordor Intelligence](https://www.mordorintelligence.com/industry-reports/indonesia-management-consulting-services-market)
  (USD 4,63 M 2025 → 6,38 B 2031, CAGR 5,38%) dan
  [Kadin Indonesia / Kementerian UMKM](https://kadin.id/data-dan-statistik/umkm-indonesia)
  (30,21 juta UMKM tercatat per 31 Des 2025; 99,7% mikro). Rincian di Lampiran B dokumen.

## Regenerasi Dokumen

```bash
cd scripts/blueprint
bun add docx image-size          # dependensi generator
python3 buat_grafik.py           # 3 grafik PNG → folder skrip
bun run generate_blueprint.js    # rakit docx (butuh docx di node_modules)
python3 patch_footer.py          # romawi/arab + bersih-artifak TOC
# lalu: add_toc_placeholders.py (skill docx) bila tersedia, dan konversi PDF via soffice
```

Skrip berisi path absolut sandbox (`/home/z/my-project/...`) — sesuaikan `OUT`/`CH` saat memindah.

## Uji Lintas Perbaikan

- `postcheck` dokumen: 9/9 lulus, 0 error · TOC 24 entri · 3 gambar tertanam ·
  spasi baris seragam 312 · halaman: 22 (PDF).
