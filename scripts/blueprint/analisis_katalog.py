"""Analisis katalog layanan GConsultant — statistik harga, kategori, diskon.
Sumber: src/data/katalog.ts + services-a.ts + services-b.ts (data resmi repo)."""
import re, json, statistics

BASE = "/home/z/my-project/gconsultant/src/data"

# ---- Parse katalog.ts (CatalogItem: harga, diskon, hargaDiskon, hemat, catCode, sub) ----
src = open(f"{BASE}/katalog.ts", encoding="utf-8").read()
items = []
pattern = re.compile(
    r'\{\s*slug:\s*"([^"]+)".*?kode:\s*"([^"]+)".*?catCode:\s*"([^"]+)".*?subCode:\s*"([^"]+)".*?sub:\s*"([^"]+)".*?harga:\s*(\d+).*?diskon:\s*([\d.]+).*?hargaDiskon:\s*(\d+).*?hemat:\s*(\d+)',
    re.S)
for m in pattern.finditer(src):
    items.append({
        "slug": m.group(1), "kode": m.group(2), "cat": m.group(3),
        "subCode": m.group(4), "sub": m.group(5), "harga": int(m.group(6)),
        "diskon": float(m.group(7)), "hargaDiskon": int(m.group(8)), "hemat": int(m.group(9)),
    })

print(f"Jumlah item katalog terparse: {len(items)}")
bycat = {}
for it in items:
    bycat.setdefault(it["cat"], []).append(it)
print("\n== Item per kode kategori ==")
for c in sorted(bycat):
    vals = [i["hargaDiskon"] for i in bycat[c]]
    print(f"  {c}: {len(vals)} layanan | median harga diskon Rp{int(statistics.median(vals)):,} | min Rp{min(vals):,} | max Rp{max(vals):,}")

hargas = [i["hargaDiskon"] for i in items]
print(f"\nMedian harga diskon semua: Rp{int(statistics.median(hargas)):,}")
print(f"Rata-rata: Rp{int(statistics.mean(hargas)):,} | Termurah: Rp{min(hargas):,} | Termahal: Rp{max(hargas):,}")
print(f"Potensi nilai katalog (sum hargaDiskon): Rp{sum(hargas):,} (~Rp{sum(hargas)/1e9:.1f} miliar)")
print(f"Rata-rata diskon: {statistics.mean(i['diskon'] for i in items)*100:.1f}%")
print(f"Total 'hemat' yang dijanjikan: Rp{sum(i['hemat'] for i in items)/1e9:.2f} miliar")

# ---- Sub-kategori (mikro-niche) ----
subs = {}
for it in items:
    subs.setdefault(it["sub"], []).append(it)
print(f"\nJumlah sub-kategori unik: {len(subs)}")
top = sorted(subs.items(), key=lambda kv: -len(kv[1]))[:12]
print("12 sub-kategori terbesar:", [(k, len(v)) for k, v in top])

# ---- Layanan unggulan (services-a + services-b) ----
pa = open(f"{BASE}/services-a.ts", encoding="utf-8").read()
pb = open(f"{BASE}/services-b.ts", encoding="utf-8").read()
slugs = re.findall(r'slug:\s*"([^"]+)"', pa + pb)
harga_ungg = re.findall(r'hargaDiskon:\s*(\d+)', pa + pb) or re.findall(r'harga:\s*(\d+)', pa + pb)
print(f"\nLayanan unggulan (slug unik): {len(set(slugs))}")
if harga_ungg:
    hv = [int(x) for x in harga_ungg]
    print(f"  Median harga unggulan: Rp{int(statistics.median(hv)):,} | max Rp{max(hv):,}")

# ---- IATA travel ----
pi = open(f"{BASE}/services-iata.ts", encoding="utf-8").read()
slugs_i = re.findall(r'slug:\s*"([^"]+)"', pi)
print(f"Item IATA/travel: {len(set(slugs_i))}")

# ---- Blog ----
pb = open(f"{BASE}/blog.ts", encoding="utf-8").read()
titles = re.findall(r'title(?:Id)?:\s*"([^"]+)"', pb)
print(f"Entri blog ditemukan (judul unik): {len(set(titles))}")
