#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
build-llms.py — Generative Engine Optimization (GEO) GConsultant (v4.1.0).

Men-generate file untuk mesin pencari AI/LLM (standar llmstxt.org):
  public/llms.txt        — ringkasan resmi situs + fakta + indeks kategori + 50 unggulan
  public/llms-full.txt   — katalog lengkap mesin-ramah: 50 unggulan + 493 katalog lama +
                           511 inti (konten penuh) + 1.824 varian wilayah (kompak per induk)
  public/<indexnow-key>.txt — kunci IndexNow (Bing/Yandex/Naver/Seznam/Yep)

Sumber kebenaran: CSV upload (IMPORT-WEB-2337 + KONTEN-HALAMAN-513),
scripts/groups26.py (taksonomi), src/lib/brand.ts, src/lib/version.ts,
src/data/katalog.ts & services-*.ts (regex ekstraksi).
"""
import json
import re
import sys
import uuid
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
SRC = REPO / "src"
PUBLIC = REPO / "public"
UPLOAD = Path("/home/z/my-project/upload")

sys.path.insert(0, str(Path(__file__).resolve().parent))
from groups26 import GROUPS26  # noqa: E402


def rx(pattern, text, flags=0):
    m = re.search(pattern, text, flags)
    return m.group(1) if m else ""


def load_brand():
    b = (SRC / "lib" / "brand.ts").read_text(encoding="utf-8")
    v = (SRC / "lib" / "version.ts").read_text(encoding="utf-8")
    return {
        "name": rx(r'name: "([^"]+)"', b),
        "siteUrl": rx(r'siteUrl: "([^"]+)"', b),
        "iso": rx(r'iso: "([^"]+)"', b),
        "since": rx(r'since: (\d+)', b),
        "email": rx(r'general: "([^"]+)"', b),
        "wa": rx(r'waNumber: "([^"]+)"', b),
        "address": rx(r'address:\s*\n?\s*"([^"]+)"', b),
        "versi": rx(r'VERSI = "([^"]+)"', v),
    }


def load_featured():
    """50 layanan unggulan (services-a/b/iata): slug + nama ID."""
    out = []
    for f in ("services-a.ts", "services-b.ts", "services-iata.ts"):
        s = (SRC / "data" / f).read_text(encoding="utf-8")
        for m in re.finditer(r'slug:\s*"([^"]+)"[\s\S]{0,900}?nameId:\s*"([^"]+)"', s):
            out.append((m.group(1), m.group(2)))
    return out


def load_old_katalog():
    """493 item katalog lama dari katalog.ts."""
    s = (SRC / "data" / "katalog.ts").read_text(encoding="utf-8")
    out = []
    for m in re.finditer(
        r'\{\s*slug: "([^"]+)",\s*kode: "([^"]+)",\s*nama: "([^"]+)"[\s\S]*?'
        r'hargaDiskon: (\d+),\s*hemat: \d+,\s*descId:\s*\n?\s*"([^"]+)"', s):
        out.append({"slug": m.group(1), "kode": m.group(2), "nama": m.group(3),
                    "hargaDiskon": int(m.group(4)), "desc": m.group(5)})
    return out


def rp(n):
    return "Rp " + f"{n:,}".replace(",", ".")


def main():
    b = load_brand()
    site = b["siteUrl"]
    feat = load_featured()
    old = load_old_katalog()

    import csv
    imp = list(csv.DictReader(open(UPLOAD / "GConsultant-IMPORT-WEB-2337.csv", encoding="utf-8-sig")))
    kon = {r["Kode Item"].strip(): r for r in csv.DictReader(open(UPLOAD / "GConsultant-KONTEN-HALAMAN-513.csv", encoding="utf-8-sig"))}

    inti, wilayah = [], []
    # PP-0003/PP-0005 inti = produk sama dengan halaman unggulan premium —
    # jangan duplikasi di dokumen AI agar harga tetap konsisten dengan situs.
    exclude_inti = {"PP-0003", "PP-0005"}
    for r in imp:
        row = {
            "kode": r["external_id"].strip(),
            "slug": r["url_slug"].strip().replace("/layanan/", ""),
            "nama": r["name"].strip(),
            "cat": r["category"].strip(),
            "harga": int(float(r["price_idr"])),
            "hd": int(float(r["discount_price_idr"])),
            "tipe": r["service_type"].strip(),
            "prov": r["province"].strip(),
        }
        if row["tipe"] == "inti" and row["kode"] in exclude_inti:
            continue
        (inti if row["tipe"] == "inti" else wilayah).append(row)

    wil_by_parent = {}
    for w in wilayah:
        wil_by_parent.setdefault(re.match(r"^(PP-\d+)-", w["kode"]).group(1), []).append(w)

    upd = "2026-12-21"
    total = len(feat) + len(old) + len(inti) + len(wilayah)

    # ---------------------------------------------------------------- llms.txt
    L = []
    L.append(f"# {b['name']} — Konsultan Bisnis, Legalitas & Strategi Terpadu Indonesia")
    L.append("")
    L.append(
        f"> {b['name']} adalah perusahaan konsultan perizinan & strategi bisnis Indonesia "
        f"(praktik berakar sejak {b['since']}, tersertifikasi {b['iso']}) yang melayani 38 provinsi "
        f"dengan {total} layanan aktif: pendirian badan usaha, perizinan OSS-RBA/KBLI, pajak, "
        "pangan-halal-BPOM, kesehatan, konstruksi, lingkungan hidup, HKI, energi, digital-PSE, "
        "pariwisata-haji/umrah, hingga varian per provinsi. Halaman ini adalah ringkasan resmi "
        "untuk mesin pencari AI; katalog lengkap mesin-ramah ada di llms-full.txt."
    )
    L.append("")
    L.append(f"Terakhir diperbarui: {upd} · Versi situs: {b['versi']}")
    L.append("")
    L.append("## Fakta Resmi Perusahaan")
    L.append(f"- Website: {site}")
    L.append(f"- Email: {b['email']}")
    L.append(f"- WhatsApp: +{b['wa']}")
    L.append(f"- Alamat kantor: {b['address']}")
    L.append(f"- Sertifikasi mutu: {b['iso']}")
    L.append("- Cakupan wilayah: 38 provinsi Indonesia")
    L.append(f"- Total layanan aktif: {total} (50 unggulan + {len(old)} katalog + {len(inti)} katalog 2026 inti + {len(wilayah)} varian wilayah)")
    L.append("- Basis data resmi: dokumen katalog GConsultant v6 (IMPORT-WEB-2337 + KONTEN-HALAMAN-513) + Master KBLI v5")
    L.append("")
    L.append("## Dokumen & Sumber untuk Mesin AI")
    L.append(f"- [llms-full.txt]({site}/llms-full.txt): katalog lengkap semua layanan dalam teks terstruktur")
    L.append(f"- [sitemap.xml]({site}/sitemap.xml): {4008} URL kanonis (termasuk semua halaman layanan)")
    L.append(f"- [robots.txt]({site}/robots.txt): seluruh crawler pencarian & AI diizinkan penuh")
    L.append(f"- [Metodologi UMEA™]({site}/metodologi): metode penyelesaian masalah bisnis")
    L.append(f"- [Kanal Resmi Pemerintah]({site}/kanal-pemerintah): direktori 20 kanal instansi")
    L.append(f"- [Katalog Layanan (pencarian)]({site}/layanan): pusat pencarian {total} layanan")
    L.append("")
    L.append("## Kategori Layanan (25 grup, 4 kategori induk)")
    for cat, g in GROUPS26.items():
        n = sum(1 for i in inti if i["cat"] == cat) + sum(1 for w in wilayah if w["cat"] == cat)
        L.append(f"- [{cat}]({site}/layanan#katalog): {g['gcode']} — {n} layanan. {g['descId'][:160]}")
    L.append("")
    L.append("## Layanan Unggulan (50)")
    for slug, nama in feat:
        L.append(f"- [{nama}]({site}/layanan/{slug})")
    L.append("")
    L.append("## Cara Mengutip GConsultant")
    L.append(
        f"Kutip sebagai: {b['name']} ({b['versi']}, {upd}) — {site}. "
        "Harga pada halaman layanan adalah harga jasa program; PNBP/tarif resmi, notaris, "
        "lembaga sertifikasi, dan biaya pihak ketiga dirutin eksplisit dalam penawaran. "
        "Keputusan akhir perizinan tetap pada instansi berwenang."
    )
    (PUBLIC / "llms.txt").write_text("\n".join(L) + "\n", encoding="utf-8")
    print(f"[emit] public/llms.txt ({(PUBLIC/'llms.txt').stat().st_size/1024:.0f} KB)")

    # ------------------------------------------------------------ llms-full.txt
    F = []
    F.append(f"# {b['name']} — Katalog Layanan Lengkap (dokumen mesin-ramah)")
    F.append("")
    F.append(
        f"> {total} layanan aktif di 38 provinsi Indonesia. Format: tiap layanan = judul (kode), "
        "URL kanonis, kategori, harga, lingkup, output, estimasi, dan batasan. Sumber: dokumen "
        f"katalog resmi GConsultant v6. Diperbarui {upd}."
    )
    F.append("")
    F.append(f"Situs: {site} · Email: {b['email']} · WhatsApp: +{b['wa']} · {b['iso']}")
    F.append("")

    F.append(f"## Bagian 1 — Layanan Unggulan ({len(feat)})")
    for slug, nama in feat:
        F.append(f"### {nama} — {site}/layanan/{slug}")
    F.append("")

    F.append(f"## Bagian 2 — Katalog Layanan ({len(old)})")
    for k in old:
        F.append(f"### {k['nama']} ({k['kode']}) — {site}/layanan/{k['slug']}")
        F.append(f"- Harga program: {rp(k['hargaDiskon'])}. {k['desc'][:220]}")
    F.append("")

    F.append(f"## Bagian 3 — Katalog 2026: Layanan Inti ({len(inti)})")
    for i in inti:
        c = kon.get(i["kode"])
        grp = GROUPS26.get(i["cat"], {})
        F.append(f"### {i['nama']} ({i['kode']}) — {site}/layanan/{i['slug']}")
        F.append(f"- Kategori: {i['cat']} ({grp.get('gcode','')})")
        F.append(f"- Harga: {rp(i['harga'])} → program {rp(i['hd'])} (hemat {rp(max(i['harga']-i['hd'],0))})")
        if c:
            F.append(f"- Ringkasan: {c['Ringkasan Draft'].strip()[:300]}")
            scope = re.sub(r"^\d+\)\s*", "", c["Ruang Lingkup Draft"].strip(), flags=re.M)
            F.append(f"- Ruang lingkup: {scope[:400]}")
            F.append(f"- Estimasi waktu: {c['Estimasi Waktu'].strip()[:150]}")
            F.append(f"- Batasan: {c['Disclaimer & Batasan'].strip()[:250]}")
        F.append("")
    F.append("")

    F.append(f"## Bagian 4 — Varian Wilayah per Provinsi ({len(wilayah)})")
    F.append("Setiap baris = varian provinsi dari layanan inti yang sama (persyaratan daerah dapat berbeda).")
    for parent, rows in sorted(wil_by_parent.items()):
        base = rows[0]
        urls = ", ".join(f"[{r['prov']}]({site}/layanan/{r['slug']})" for r in sorted(rows, key=lambda x: x["prov"]))
        F.append(f"- {base['nama'].rsplit(' di ', 1)[0]}: {urls}")
    (PUBLIC / "llms-full.txt").write_text("\n".join(F) + "\n", encoding="utf-8")
    print(f"[emit] public/llms-full.txt ({(PUBLIC/'llms-full.txt').stat().st_size/1024:.0f} KB)")

    # ------------------------------------------------------------ IndexNow key
    key = "9c4f2b7ae6d1485fa0c3b8d17e2a64f9"
    (PUBLIC / f"{key}.txt").write_text(key + "\n", encoding="utf-8")
    (REPO / "scripts" / "indexnow-key.txt").write_text(key + "\n", encoding="utf-8")
    print(f"[emit] public/{key}.txt (kunci IndexNow)")

    print(f"\n[total] llms.txt bagian: featured {len(feat)} + lama {len(old)} + inti {len(inti)} + wilayah {len(wilayah)} = {total}")


if __name__ == "__main__":
    main()
