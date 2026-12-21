#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
build-katalog-2026.py — GConsultant v4.0.0 "Katalog 2.337 Layanan"

Sumber (upload pengguna):
  1. GConsultant-IMPORT-WEB-2337.csv      → 2.337 layanan (513 inti + 1.824 wilayah)
  2. GConsultant-KONTEN-HALAMAN-513.csv   → konten halaman 513 layanan inti
  3. GConsultant-GATE-OPERASIONAL-513.csv → gate operasional (status draft/HOLD)

Keluaran:
  src/data/katalog-2026.ts          → 511 layanan inti + konten lengkap per halaman
  src/data/katalog-2026-wilayah.ts  → 1.824 varian wilayah (join konten ke induk)
  src/data/katalog-2026-meta.ts     → taksonomi 25 grup G26 (lingkup/proses/dokumen/FAQ)
  src/data/katalog-2026-lite.ts     → indeks ringan pencarian klien (inti + wilayah)
  + pembersihan 7 item katalog lama yang bentrok slug, manifest CSV, dan statistik.

Aturan kebijakan (keputusan desain):
  - PP-0002 "Pendirian PT PMDN" (slug dokumen: pendirian-pt) → diganti slug
    "pendirian-pt-pmdn" karena slug dokumen sudah dipakai halaman unggulan PT.
  - PP-0003 "Pendirian PT PMA" dan PP-0005 "Pendirian CV" inti TIDAK dibuat halaman
    baru karena produk yang sama sudah tersedia di halaman unggulan premium
    (pendirian-pt-pma / pendirian-cv); kontennya tetap dipakai anak wilayah.
  - 7 slug katalog lama yang identik dengan slug dokumen (produk sama) dihapus dari
    katalog lama; URL-nya kini dilayani halaman katalog 2026.
"""
import csv
import json
import re
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
SRC = REPO / "src" / "data"
UPLOAD = Path("/home/z/my-project/upload")
DOWNLOAD = Path("/home/z/my-project/download")

SLUG_OVERRIDE = {"PP-0002": "pendirian-pt-pmdn"}
EXCLUDE_INTI = {"PP-0003", "PP-0005"}
OLD_CONFLICT_SLUGS = [
    "pendaftaran-desain-industri",
    "pendaftaran-paten-sederhana",
    "pengalihan-hak-merek",
    "perubahan-anggaran-dasar-pt",
    "perubahan-data-sertifikat-halal",
    "sertifikasi-haccp",
    "sertifikasi-iso-37001-anti-penyuapan",
]
TS_PROV_SLUG_FALLBACK = True

sys.path.insert(0, str(Path(__file__).resolve().parent))
from groups26 import GROUPS26, build_group  # noqa: E402


def ts(v):
    """Serialize nilai Python → literal TypeScript (JSON, non-ASCII utuh)."""
    return json.dumps(v, ensure_ascii=False)


def split_scope(s):
    """Ruang lingkup dokumen: '1) aaa; 2) bbb' → ['aaa', 'bbb']."""
    parts = [re.sub(r"^\d+\)\s*", "", p).strip() for p in s.split("; ")]
    return [p for p in parts if p]


def split_semi(s):
    parts = [p.strip() for p in s.split(";")]
    return [p for p in parts if p]


def slugify(name):
    s = name.lower()
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return s


def main():
    # ---------------------------------------------------------------- load CSV
    imp = list(csv.DictReader(open(UPLOAD / "GConsultant-IMPORT-WEB-2337.csv", encoding="utf-8-sig")))
    kon = list(csv.DictReader(open(UPLOAD / "GConsultant-KONTEN-HALAMAN-513.csv", encoding="utf-8-sig")))
    assert len(imp) == 2337, f"IMPORT-WEB: {len(imp)} baris (harap 2337)"
    assert len(kon) == 513, f"KONTEN: {len(kon)} baris (harap 513)"

    # ------------------------------------------------- cek taksonomi 25 kategori
    cats = {r["category"] for r in imp}
    missing = cats - set(GROUPS26)
    if missing:
        raise SystemExit(f"Kategori tanpa taksonomi G26: {missing}")
    print(f"[taksonomi] {len(cats)} kategori terpetakan ke {len(GROUPS26)} grup G26")

    # ------------------------------------------- peta provinsi → slug (wilayah.ts)
    wt = (SRC / "wilayah.ts").read_text(encoding="utf-8")
    prov_slug = {m[0]: m[1] for m in re.findall(
        r'\{ nama: "([^"]+)", slug: "([^"]+)", kawasan', wt)}
    print(f"[wilayah] {len(prov_slug)} provinsi terbaca dari wilayah.ts")

    # ------------------------------------------- pembersihan katalog lama (7 slug)
    kt_path = SRC / "katalog.ts"
    kt = kt_path.read_text(encoding="utf-8")
    removed = 0
    for slug in OLD_CONFLICT_SLUGS:
        pat = re.compile(r"\n  \{\n    slug: \"" + re.escape(slug) + r"\",.*?\n  \},\n", re.S)
        kt, n = pat.subn("\n", kt, count=1)
        if n:
            removed += 1
        else:
            print(f"[PERINGATAN] slug lama tidak ditemukan: {slug}")
    kt_path.write_text(kt, encoding="utf-8")
    print(f"[katalog lama] {removed} item bentrok dihapus dari katalog.ts")

    # ------------------------------------------------- slug existing (anti-bentrok)
    existing = set(re.findall(r'slug: "([^"]+)"', kt))
    for f in ("services-a.ts", "services-b.ts", "services-iata.ts"):
        existing |= set(re.findall(r'slug: "([^"]+)"', (SRC / f).read_text(encoding="utf-8")))
    print(f"[existing] {len(existing)} slug unggulan + katalog lama tersisa")

    # --------------------------------------------- konten 513 layanan inti (KONTEN)
    CONTENT = {}
    for r in kon:
        kode = r["Kode Item"].strip()
        grp = build_group(r["Kategori"].strip())
        CONTENT[kode] = {
            "seoTitle": r["SEO Title Draft"].strip(),
            "metaDesc": r["Meta Description Draft"].strip(),
            "ringkasan": r["Ringkasan Draft"].strip(),
            "tujuan": r["Tujuan Layanan Draft"].strip(),
            "lingkup": split_scope(r["Ruang Lingkup Draft"]),
            "output": split_semi(r["Output Draft"]),
            "dokumen": split_semi(r["Dokumen Awal Umum (bukan checklist final)"]),
            "biayaLuar": r["Biaya di Luar Jasa (konfirmasi penawaran)"].strip(),
            "estimasi": r["Estimasi Waktu"].strip(),
            "disclaimer": r["Disclaimer & Batasan"].strip(),
            "grp": grp,
        }
    print(f"[konten] {len(CONTENT)} konten inti dari KONTEN-HALAMAN-513")

    # -------------------------------------------------------- bangun item inti/wilayah
    inti, wilayah, lite = [], [], []
    seen = set()
    cat_counts = {}

    for r in imp:
        kode = r["external_id"].strip()
        slug = r["url_slug"].strip().replace("/layanan/", "")
        nama = r["name"].strip()
        cat = r["category"].strip()
        grp = build_group(cat)
        harga = int(float(r["price_idr"]))
        hd = int(float(r["discount_price_idr"]))
        hemat = max(harga - hd, 0)
        diskon = round((harga - hd) / harga, 4) if harga else 0.0
        row = (kode, nama, slug, harga, hd, hemat, diskon, cat, grp["gcode"], grp["kat"])

        if slug in seen:
            raise SystemExit(f"Slug dobel di dalam CSV: {slug}")
        seen.add(slug)

        lite.append({"slug": slug, "kode": kode, "nama": nama, "catCode": grp["kat"],
                     "subCode": grp["gcode"], "harga": harga, "diskon": diskon,
                     "hargaDiskon": hd})
        cat_counts[cat] = cat_counts.get(cat, 0) + 1

        if r["service_type"].strip() == "inti":
            slug_final = SLUG_OVERRIDE.get(kode, slug)
            if kode in EXCLUDE_INTI:
                continue  # produk sudah terlayani halaman unggulan premium
            if slug_final in existing:
                raise SystemExit(f"Slug inti bentrok existing: {slug_final} ({kode})")
            c = CONTENT[kode]
            inti.append({
                "slug": slug_final, "kode": kode, "nama": nama,
                "catCode": grp["kat"], "subCode": grp["gcode"],
                "harga": harga, "diskon": diskon, "hargaDiskon": hd, "hemat": hemat,
                "descId": c["ringkasan"][:197] + ("..." if len(c["ringkasan"]) > 197 else ""),
                "seoTitle": c["seoTitle"], "metaDesc": c["metaDesc"],
                "ringkasan": c["ringkasan"], "tujuan": c["tujuan"],
                "lingkupId": c["lingkup"], "outputId": c["output"], "dokumenId": c["dokumen"],
                "biayaLuar": c["biayaLuar"], "estimasi": c["estimasi"],
                "disclaimer": c["disclaimer"],
            })
        else:  # wilayah
            m = re.match(r"^(PP-\d+)-([A-Z0-9]+)$", kode)
            if not m:
                raise SystemExit(f"Kode wilayah tak berpola: {kode}")
            parent = m.group(1)
            if parent not in CONTENT:
                raise SystemExit(f"Induk wilayah tidak ada: {kode} → {parent}")
            prov = r["province"].strip()
            pslug = prov_slug.get(prov, slugify(prov))
            p = CONTENT[parent]
            desc = p["ringkasan"]
            short = desc[:170] + ("..." if len(desc) > 170 else "")
            wilayah.append({
                "slug": slug, "kode": kode, "nama": nama,
                "catCode": grp["kat"], "subCode": grp["gcode"],
                "harga": harga, "diskon": diskon, "hargaDiskon": hd, "hemat": hemat,
                "descId": short, "parentKode": parent,
                "provinsi": prov, "provinsiSlug": pslug,
            })

    # --------------------------------------------------------------- validasi akhir
    new_slugs = [i["slug"] for i in inti] + [w["slug"] for w in wilayah]
    if len(new_slugs) != len(set(new_slugs)):
        raise SystemExit("Slug baru dobel antar inti/wilayah!")
    clash = set(new_slugs) & existing
    if clash:
        raise SystemExit(f"Bentrok dengan slug existing: {sorted(clash)}")
    print(f"[validasi] {len(new_slugs)} slug baru unik & bebas bentrok")

    # ------------------------------------------------------------------- emit TS
    def emit(path, header, body):
        path.write_text(header + body + "\n", encoding="utf-8")
        print(f"[emit] {path.name} ({path.stat().st_size/1024:.0f} KB)")

    # 1) meta 25 grup
    hdr = (
        "/**\n"
        " * META G26 — taksonomi 25 grup Katalog 2.337 Layanan (v4.0.0).\n"
        " * Sumber: GConsultant-IMPORT-WEB-2337.csv (25 kategori) + KONTEN-HALAMAN-513.\n"
        " * Konten keluarga-layanan (lingkup/proses/dokumen/FAQ) bilingual ID/EN,\n"
        " * digenerate scripts/build-katalog-2026.py — JANGAN edit manual.\n"
        " */\n"
        'import type { ServiceFaq } from "./services-types";\n'
        'import type { CatalogSub } from "./katalog-meta";\n\n'
        "export const GROUPS26: CatalogSub[] = [\n"
    )
    body = ""
    for cat, g in GROUPS26.items():
        m = build_group(cat)
        body += (
            "  {\n"
            f'    kode: {ts(m["gcode"])},\n'
            f'    kat: {ts(m["kat"])},\n'
            f'    nameId: {ts(cat)},\n'
            f'    nameEn: {ts(m["nameEn"])},\n'
            f'    descId: {ts(m["descId"])},\n'
            f'    descEn: {ts(m["descEn"])},\n'
            f'    lingkupId: {ts(m["lingkupId"])},\n'
            f'    lingkupEn: {ts(m["lingkupEn"])},\n'
            f'    prosesId: {ts(m["prosesId"])},\n'
            f'    prosesEn: {ts(m["prosesEn"])},\n'
            f'    dokumenId: {ts(m["dokumenId"])},\n'
            f'    dokumenEn: {ts(m["dokumenEn"])},\n'
            f'    faq: {ts(m["faq"])},\n'
            "  },\n"
        )
    body += (
        "];\n\n"
        "export const SUB26_MAP: Record<string, CatalogSub> = Object.fromEntries(\n"
        "  GROUPS26.map((s) => [s.kode, s]),\n"
        ");\n\n"
        "export function getSub2026(kode: string): CatalogSub | undefined {\n"
        "  return SUB26_MAP[kode];\n"
        "}\n\n"
        "export const GROUPS26_COUNT = GROUPS26.length;\n"
    )
    emit(SRC / "katalog-2026-meta.ts", hdr, body)

    # 2) inti 511
    hdr = (
        "/**\n"
        " * KATALOG 2026 — layanan INTI Katalog 2.337 (v4.0.0).\n"
        " * Sumber: GConsultant-IMPORT-WEB-2337.csv (service_type=inti) +\n"
        " * GConsultant-KONTEN-HALAMAN-513.csv — digenerate scripts/build-katalog-2026.py.\n"
        " * PP-0003 & PP-0005 inti tidak diemit (sudah dilayani halaman unggulan premium);\n"
        " * PP-0002 memakai slug pendirian-pt-pmdn (slug dokumen = halaman unggulan PT).\n"
        " * JANGAN edit manual — jalankan ulang generator.\n"
        " */\n"
        "export interface Item2026 {\n"
        "  slug: string;\n  kode: string;\n  nama: string;\n"
        "  catCode: string;\n  subCode: string;\n"
        "  harga: number;\n  diskon: number;\n  hargaDiskon: number;\n  hemat: number;\n"
        "  descId: string;\n  seoTitle: string;\n  metaDesc: string;\n"
        "  ringkasan: string;\n  tujuan: string;\n"
        "  lingkupId: string[];\n  outputId: string[];\n  dokumenId: string[];\n"
        "  biayaLuar: string;\n  estimasi: string;\n  disclaimer: string;\n"
        "}\n\n"
        "export const KATALOG2026: Item2026[] = [\n"
    )
    body = ""
    for i in inti:
        body += "  {\n"
        for k in ("slug", "kode", "nama", "catCode", "subCode", "harga", "diskon",
                  "hargaDiskon", "hemat", "descId", "seoTitle", "metaDesc",
                  "ringkasan", "tujuan"):
            body += f"    {k}: {ts(i[k])},\n"
        for k in ("lingkupId", "outputId", "dokumenId"):
            body += f"    {k}: {ts(i[k])},\n"
        for k in ("biayaLuar", "estimasi", "disclaimer"):
            body += f"    {k}: {ts(i[k])},\n"
        body += "  },\n"
    body += (
        "];\n\n"
        "export const K2026_COUNT = KATALOG2026.length;\n\n"
        "export function getInti2026(slug: string): Item2026 | undefined {\n"
        "  return KATALOG2026.find((k) => k.slug === slug);\n"
        "}\n\n"
        "export const INTI2026_BY_KODE: Record<string, Item2026> = Object.fromEntries(\n"
        "  KATALOG2026.map((k) => [k.kode, k]),\n"
        ");\n"
    )
    emit(SRC / "katalog-2026.ts", hdr, body)

    # 3) wilayah 1824
    hdr = (
        "/**\n"
        " * KATALOG 2026 — varian WILAYAH per provinsi (v4.0.0).\n"
        " * Konten halaman di-join dari induk (INTI2026_BY_KODE / CONTENT_KODE2026)\n"
        " * oleh renderer + catatan provinsi. Digenerate scripts/build-katalog-2026.py.\n"
        " * JANGAN edit manual — jalankan ulang generator.\n"
        " */\n"
        "export interface Wilayah2026 {\n"
        "  slug: string;\n  kode: string;\n  nama: string;\n"
        "  catCode: string;\n  subCode: string;\n"
        "  harga: number;\n  diskon: number;\n  hargaDiskon: number;\n  hemat: number;\n"
        "  descId: string;\n  parentKode: string;\n  provinsi: string;\n  provinsiSlug: string;\n"
        "}\n\n"
        "export const WILAYAH2026: Wilayah2026[] = [\n"
    )
    body = ""
    for w in wilayah:
        body += "  {\n"
        for k in ("slug", "kode", "nama", "catCode", "subCode", "harga", "diskon",
                  "hargaDiskon", "hemat", "descId", "parentKode", "provinsi", "provinsiSlug"):
            body += f"    {k}: {ts(w[k])},\n"
        body += "  },\n"
    body += (
        "];\n\n"
        "export const W2026_COUNT = WILAYAH2026.length;\n\n"
        "export function getWilayah2026(slug: string): Wilayah2026 | undefined {\n"
        "  return WILAYAH2026.find((k) => k.slug === slug);\n"
        "}\n"
    )
    emit(SRC / "katalog-2026-wilayah.ts", hdr, body)

    # 4) lite (inti + wilayah)
    hdr = (
        "/**\n"
        " * Indeks ringan komponen klien Katalog 2026 (search hub /layanan) — TANPA\n"
        " * deskripsi agar bundle browser tetap ramping.\n"
        " * Digenerate scripts/build-katalog-2026.py — JANGAN edit manual.\n"
        " */\n"
        "export interface Lite26 {\n"
        "  slug: string;\n  kode: string;\n  nama: string;\n"
        "  catCode: string;\n  subCode: string;\n"
        "  harga: number;\n  diskon: number;\n  hargaDiskon: number;\n"
        "}\n\n"
        "export const LITE26: Lite26[] = [\n"
    )
    body = ""
    for l in lite:
        body += (
            "    { " + ", ".join(f"{k}: {ts(l[k])}" for k in
            ("slug", "kode", "nama", "catCode", "subCode", "harga", "diskon", "hargaDiskon")) + " },\n"
        )
    body += "];\n\nexport const LITE26_COUNT = LITE26.length;\n"
    emit(SRC / "katalog-2026-lite.ts", hdr, body)

    # --------------------------------------------------------------- manifest CSV
    DOWNLOAD.mkdir(parents=True, exist_ok=True)
    with open(DOWNLOAD / "katalog-2026-manifest.csv", "w", newline="", encoding="utf-8") as f:
        wcsv = csv.writer(f)
        wcsv.writerow(["kode", "nama", "slug", "tipe", "kategori", "provinsi",
                       "harga", "harga_diskon", "hemat"])
        for i in inti:
            wcsv.writerow([i["kode"], i["nama"], i["slug"], "inti",
                           i["subCode"], "-", i["harga"], i["hargaDiskon"], i["hemat"]])
        for w in wilayah:
            wcsv.writerow([w["kode"], w["nama"], w["slug"], "wilayah",
                           w["subCode"], w["provinsi"], w["harga"], w["hargaDiskon"], w["hemat"]])
    print("[manifest] download/katalog-2026-manifest.csv")

    # ------------------------------------------------------------------- statistik
    print("\n===== STATISTIK =====")
    print(f"Layanan inti baru      : {len(inti)}")
    print(f"Layanan wilayah baru   : {len(wilayah)}")
    print(f"Total halaman baru     : {len(inti) + len(wilayah)}")
    print(f"Layanan lite (search)  : {len(lite)}")
    print(f"Katalog lama tersisa   : {len(re.findall(r'slug: \"', kt))}")
    print(f"Slug existing total    : {len(existing)}")
    total_all = len(existing) + len(inti) + len(wilayah)
    print(f"TOTAL layanan situs    : {total_all}")
    print("\nSebaran grup G26 (inti+wilayah):")
    for cat, n in sorted(cat_counts.items(), key=lambda x: -x[1]):
        print(f"  {n:5d}  {GROUPS26[cat]['gcode']:16s} {cat}")
    print("\nContoh slug inti :", [i["slug"] for i in inti[:5]])
    print("Contoh slug wilayah:", [w["slug"] for w in wilayah[:5]])
    wilayah_pp0002 = [w["slug"] for w in wilayah if w["parentKode"] == "PP-0002"]
    print("Contoh wilayah PP-0002:", wilayah_pp0002[:4])


if __name__ == "__main__":
    main()
