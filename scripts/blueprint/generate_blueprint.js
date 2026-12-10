// generate_blueprint.js — perakitan akhir Blueprint Strategis GConsultant (R2/MIN-1, 3 seksi)
const {
  Document, Packer, Paragraph, TextRun, Header, Footer,
  AlignmentType, PageNumber, NumberFormat, SectionType,
  TableOfContents, PageBreak, PageOrientation,
} = require("docx");
const fs = require("fs");
const { P, FONT, FONT_H, buildCoverR2 } = require("./helpers");
const k1 = require("./konten1");
const k2 = require("./konten2");

const pgSize = { width: 11906, height: 16838, orientation: PageOrientation.PORTRAIT };
const pgMargin = { top: 1440, bottom: 1440, left: 1701, right: 1417 };

// ── Footer nomor halaman (tanpa penyebut total) ──
function pageNumFooter() {
  return new Footer({
    children: [new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ children: [PageNumber.CURRENT], size: 18, color: "808080", font: { ascii: "Times New Roman" } })],
    })],
  });
}
function docHeader() {
  return new Header({
    children: [new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 60 },
      children: [new TextRun({
        text: "GConsultant — Blueprint Menuju Nomor Satu Dunia (Internal)",
        size: 18, color: "808080", font: { ascii: "Times New Roman", eastAsia: "SimSun" },
      })],
    })],
  });
}

// ── Seksi 2: Daftar Isi (angka Romawi) ──
const tocChildren = [
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 240, after: 200 },
    children: [new TextRun({ text: "DAFTAR ISI", bold: true, size: 32, font: FONT_H, color: P.primary })],
  }),
  new TableOfContents("Daftar Isi", { hyperlink: true, headingStyleRange: "1-3" }),
  new Paragraph({
    spacing: { before: 120 },
    children: [new TextRun({
      text: "Catatan: Daftar isi ini dibuat dengan field code. Setelah dokumen diedit, klik kanan daftar isi lalu pilih \u201cUpdate Field\u201d agar nomor halaman akurat.",
      italics: true, size: 16, color: "888888", font: FONT,
    })],
  }),
  // Tidak ada PageBreak di akhir seksi — section break NEXT_PAGE sudah memindahkan isi
];

// ── Seksi 3: Isi utama ──
const bodyChildren = [
  ...k1.bab1, ...k1.bab2, ...k1.bab3, ...k1.bab4, ...k1.bab5, ...k1.bab6, ...k1.bab7,
  ...k2.bab8, ...k2.bab9, ...k2.bab10, ...k2.bab11, ...k2.bab12, ...k2.lampiranA, ...k2.lampiranB,
];

const doc = new Document({
  creator: "GConsultant Strategic Office",
  title: "Blueprint Nomor Satu Dunia — GConsultant 2026-2029",
  description: "Blueprint strategis internal menuju konsultan kelas dunia",
  styles: {
    default: {
      document: {
        run: { font: { ascii: "Times New Roman", eastAsia: "SimSun" }, size: 24, color: "000000" },
        paragraph: { spacing: { line: 312 } },
      },
      heading1: {
        run: { font: { ascii: "Times New Roman", eastAsia: "SimHei" }, size: 32, bold: true, color: P.primary },
        paragraph: { spacing: { before: 360, after: 160, line: 312 }, outlineLevel: 0 },
      },
      heading2: {
        run: { font: { ascii: "Times New Roman", eastAsia: "SimHei" }, size: 28, bold: true, color: P.primary },
        paragraph: { spacing: { before: 240, after: 120, line: 312 }, outlineLevel: 1 },
      },
      heading3: {
        run: { font: { ascii: "Times New Roman", eastAsia: "SimHei" }, size: 24, bold: true, color: P.primary },
        paragraph: { spacing: { before: 200, after: 100, line: 312 }, outlineLevel: 2 },
      },
    },
  },
  sections: [
    { // Seksi 1: Sampul — margin 0, tanpa footer/header
      properties: {
        page: { size: pgSize, margin: { top: 0, bottom: 0, left: 0, right: 0 } },
      },
      children: buildCoverR2({
        englishLabel: "GCONSULTANT STRATEGIC BLUEPRINT",
        title: "Blueprint Nomor Satu Dunia",
        subtitle: "Dari Platform Perizinan Indonesia Menjadi Standar Global Kematangan Organisasi — 2026-2029",
        metaLines: [
          "Disusun untuk : Pimpinan dan Dewan Pakar GConsultant",
          "Basis analisis : Audit kode v3.12.1 + data pasar terverifikasi",
          "Klasifikasi : Internal - Rahasia",
          "Tanggal : 10 Desember 2026",
        ],
        footerRight: "GCONSULTANT — THE POLYMATHIC PROBLEM SOLVER",
      }),
    },
    { // Seksi 2: Daftar isi — Romawi
      properties: {
        type: SectionType.NEXT_PAGE,
        page: { size: pgSize, margin: pgMargin, pageNumbers: { start: 1, formatType: NumberFormat.UPPER_ROMAN } },
      },
      headers: { default: docHeader() },
      footers: { default: pageNumFooter() },
      children: tocChildren,
    },
    { // Seksi 3: Isi — Arab mulai 1
      properties: {
        type: SectionType.NEXT_PAGE,
        page: { size: pgSize, margin: pgMargin, pageNumbers: { start: 1, formatType: NumberFormat.DECIMAL } },
      },
      headers: { default: docHeader() },
      footers: { default: pageNumFooter() },
      children: bodyChildren,
    },
  ],
});

const OUT = "/home/z/my-project/download/GConsultant_Blueprint_Nomor_Satu_Dunia.docx";
Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync(OUT, buf);
  console.log("OK ditulis:", OUT, buf.length, "bytes");
});
