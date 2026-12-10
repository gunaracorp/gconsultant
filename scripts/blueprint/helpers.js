// helpers.js — palet, font, dan komponen dasar untuk Blueprint GConsultant
// Mengikuti skill docx: design-system.md (R2/MIN-1), common-rules.md (Profile A), report scene.
const {
  Paragraph, TextRun, Table, TableRow, TableCell, ImageRun,
  AlignmentType, HeadingLevel, WidthType, BorderStyle, ShadingType,
  TableLayoutType, PageBreak,
} = require("docx");
const fs = require("fs");
const _sz = require("image-size");
const sizeOf = _sz.imageSize || _sz.default || _sz;

// ── Palet MIN-1 (Warm Gold — consulting) dari design-system.md ──
const P = {
  bg: "F3F1ED", primary: "000000", accent: "D6C096",
  cover: { titleColor: "000000", subtitleColor: "606060", metaColor: "707070", footerColor: "A0A0A0" },
  table: { headerBg: "D6C096", headerText: "1A1A1A", accentLine: "000000", innerLine: "DDD8CC", surface: "F5F3ED" },
};
const BODY_COLOR = "000000"; // Profile A — murni hitam
const FONT = { ascii: "Times New Roman", eastAsia: "SimSun" };
const FONT_H = { ascii: "Times New Roman", eastAsia: "SimHei" };

const NB = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const noBorders = { top: NB, bottom: NB, left: NB, right: NB };
const allNoBorders = { top: NB, bottom: NB, left: NB, right: NB, insideHorizontal: NB, insideVertical: NB };

function safeText(v, ph) {
  if (v === undefined || v === null || v === "" || String(v) === "NaN" || String(v) === "undefined") {
    return ph || "【mohon lengkapi】";
  }
  return String(v);
}

// ── Judul bab (H1/H2) — wajib HeadingLevel agar terindeks TOC ──
function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 160, line: 312 },
    children: [new TextRun({ text: safeText(text), bold: true, size: 32, color: P.primary, font: FONT_H })],
  });
}
function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 120, line: 312 },
    children: [new TextRun({ text: safeText(text), bold: true, size: 28, color: P.primary, font: FONT_H })],
  });
}

// ── Paragraf isi — Latin: rata kiri-kanan (konvensi laporan formal Indonesia), tanpa indent ──
function body(text, opts = {}) {
  const runs = Array.isArray(text)
    ? text.map(t => new TextRun({ text: safeText(t.t ?? t), bold: !!t.b, size: 24, color: BODY_COLOR, font: FONT }))
    : [new TextRun({ text: safeText(text), size: 24, color: BODY_COLOR, font: FONT })];
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { line: 312, after: 120, ...(opts.spacing || {}) },
    children: runs,
  });
}

// Paragraf penutup bab berisi PageBreak (teks + break agar tidak halaman kosong)
function bodyWithBreak(text) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { line: 312, after: 120 },
    children: [
      new TextRun({ text: safeText(text), size: 24, color: BODY_COLOR, font: FONT }),
      new PageBreak(),
    ],
  });
}

// ── Tabel gaya Horizontal-Only (business default) dengan token MIN-1 ──
let tableNo = 0;
function tableTitle(text) {
  tableNo += 1;
  return new Paragraph({
    keepNext: true,
    spacing: { before: 160, after: 80, line: 312 },
    children: [new TextRun({ text: `Tabel ${tableNo}: ${safeText(text)}`, bold: true, size: 21, color: BODY_COLOR, font: FONT })],
  });
}

function cell(text, opts = {}) {
  return new TableCell({
    width: { size: opts.w || 20, type: WidthType.PERCENTAGE },
    shading: opts.fill ? { type: ShadingType.CLEAR, fill: opts.fill } : undefined,
    margins: { top: 60, bottom: 60, left: 120, right: 120 },
    children: [new Paragraph({
      alignment: opts.center ? AlignmentType.CENTER : AlignmentType.LEFT,
      spacing: { line: 312 },
      children: [new TextRun({
        text: safeText(text), size: 21, bold: !!opts.bold,
        color: opts.color || BODY_COLOR, font: FONT,
      })],
    })],
  });
}

function dataTable(headers, rows, widths) {
  const headerRow = new TableRow({
    tableHeader: true, cantSplit: true,
    children: headers.map((t, i) => cell(t, { bold: true, fill: P.table.headerBg, color: P.table.headerText, w: widths[i], center: true })),
  });
  const dataRows = rows.map((r, ri) => new TableRow({
    cantSplit: true,
    children: r.map((t, i) => cell(t, { w: widths[i], fill: ri % 2 === 0 ? P.table.surface : "FFFFFF" })),
  }));
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: P.table.accentLine },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: P.table.accentLine },
      left: NB, right: NB,
      insideHorizontal: { style: BorderStyle.SINGLE, size: 1, color: P.table.innerLine },
      insideVertical: NB,
    },
    rows: [headerRow, ...dataRows],
  });
}

// ── Gambar dengan rasio aspek asli (image-size) + caption ──
let figNo = 0;
function figure(pngPath, caption, displayWidth = 500) {
  figNo += 1;
  const buf = fs.readFileSync(pngPath);
  const dims = sizeOf(buf);
  const h = Math.round(displayWidth * (dims.height / dims.width));
  return [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 160, after: 60 },
      children: [new ImageRun({ data: buf, transformation: { width: displayWidth, height: h }, type: "png" })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 160, line: 312 },
      children: [new TextRun({ text: `Gambar ${figNo}: ${safeText(caption)}`, size: 21, color: "606060", italics: true, font: FONT })],
    }),
  ];
}

// ── Kalkulasi judul sampul — width-aware (Latin ~55% lebar CJK) ──
function estimateTextWidth(text, pt) {
  let w = 0;
  for (const ch of text) {
    const code = ch.codePointAt(0);
    const isCJK = (code >= 0x4E00 && code <= 0x9FFF) || (code >= 0x3400 && code <= 0x4DBF) ||
      (code >= 0x3000 && code <= 0x303F) || (code >= 0xFF00 && code <= 0xFFEF);
    w += isCJK ? pt * 20 : pt * 11;
  }
  return w;
}
function calcTitleLayoutMixed(title, maxWidthTwips, preferredPt = 40, minPt = 24) {
  let titlePt = preferredPt;
  let lines = [title];
  const split = (t, pt) => {
    const words = t.split(" ");
    const out = []; let cur = "";
    for (const wd of words) {
      const trial = cur ? cur + " " + wd : wd;
      if (estimateTextWidth(trial, pt) <= maxWidthTwips) cur = trial;
      else { if (cur) out.push(cur); cur = wd; }
    }
    if (cur) out.push(cur);
    return out;
  };
  while (titlePt >= minPt) {
    lines = estimateTextWidth(title, titlePt) <= maxWidthTwips ? [title] : split(title, titlePt);
    if (lines.length <= 3) break;
    titlePt -= 2;
  }
  return { titlePt, titleLines: lines };
}

// ── Sampul R2 (Double-Rule Frame) — resep tervalidasi, MIN-1 ──
function buildCoverR2(config) {
  const padL = 1400, padR = 1400;
  const { titlePt, titleLines } = calcTitleLayoutMixed(config.title, 11906 - padL - padR, 40, 24);
  const titleSize = titlePt * 2;
  const thickBorder = { style: BorderStyle.SINGLE, size: 18, color: P.accent, space: 20 };
  const children = [];

  // 1. Garis tebal atas (border paragraf — bukan karakter)
  children.push(new Paragraph({
    indent: { left: padL - 400, right: padR - 400 }, spacing: { before: 1200, after: 200 },
    border: { top: thickBorder }, children: [],
  }));
  // 2. Ruang
  children.push(new Paragraph({ spacing: { before: 1800 } }));
  // 3. Label Inggris
  if (config.englishLabel) {
    children.push(new Paragraph({
      alignment: AlignmentType.CENTER, spacing: { after: 500 },
      children: [new TextRun({ text: config.englishLabel.split("").join("  "),
        size: 18, color: "8A7433", font: { ascii: "Calibri" }, characterSpacing: 40 })],
    }));
  }
  // 4. Judul utama
  for (let i = 0; i < titleLines.length; i++) {
    children.push(new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: i < titleLines.length - 1 ? 80 : 300, line: Math.ceil(titlePt * 23), lineRule: "atLeast" },
      children: [new TextRun({ text: titleLines[i], size: titleSize, bold: true,
        color: P.cover.titleColor, font: { eastAsia: "SimHei", ascii: "Times New Roman" } })],
    }));
  }
  // 5. Subjudul
  if (config.subtitle) {
    children.push(new Paragraph({
      alignment: AlignmentType.CENTER, spacing: { after: 400, line: 320, lineRule: "atLeast" },
      children: [new TextRun({ text: config.subtitle, size: 24, color: P.cover.subtitleColor,
        font: { eastAsia: "Microsoft YaHei", ascii: "Times New Roman" } })],
    }));
  }
  // 6. Ruang
  children.push(new Paragraph({ spacing: { before: 1200 } }));
  // 7. Baris meta — 18pt
  for (const line of (config.metaLines || [])) {
    children.push(new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 100, line: Math.ceil(18 * 23), lineRule: "atLeast" },
      children: [new TextRun({ text: line, size: 36, color: P.cover.metaColor,
        font: { eastAsia: "Microsoft YaHei", ascii: "Times New Roman" } })],
    }));
  }
  // 8. Ruang
  children.push(new Paragraph({ spacing: { before: 2000 } }));
  // 9. Footer + garis tebal bawah
  children.push(new Paragraph({
    alignment: AlignmentType.CENTER,
    indent: { left: padL - 400, right: padR - 400 }, spacing: { before: 200 },
    border: { bottom: thickBorder },
    children: [new TextRun({ text: config.footerRight || "", size: 18, color: P.cover.footerColor, font: { ascii: "Times New Roman" } })],
  }));

  // Pembungkus tunggal 16838 exact — satu-satunya tabel
  return [new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: allNoBorders,
    rows: [new TableRow({
      height: { value: 16838, rule: "exact" },
      children: [new TableCell({
        shading: { type: ShadingType.CLEAR, fill: P.bg }, borders: noBorders,
        verticalAlign: "top",
        children,
      })],
    })],
  })];
}

module.exports = { P, BODY_COLOR, FONT, FONT_H, NB, noBorders, allNoBorders, safeText, h1, h2, body, bodyWithBreak, tableTitle, dataTable, figure, buildCoverR2 };
