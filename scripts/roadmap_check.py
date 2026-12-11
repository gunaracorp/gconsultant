#!/usr/bin/env python3
"""roadmap_check.py — gate integritas Roadmap 99 (docs/ROADMAP_99.md).

Pemeriksaan:
1. Setiap baris langkah bernomor 01–99 unik, tanpa lompatan.
2. Hanya berisi penanda status resmi: ✅ / 🔄 / ⬜ (satu per langkah).
3. Total = 99; angka ringkasan di seksi "Posisi Audit" sama dengan hasil hitung.
4. Cetak rekap per fase.
Exit 1 bila ada yang tidak konsisten.
"""
import re
import sys
from pathlib import Path

DOC = Path(__file__).resolve().parent.parent / "docs" / "ROADMAP_99.md"
MARKS = ["✅", "🔄", "⬜"]

text = DOC.read_text(encoding="utf-8")
lines = text.splitlines()

steps: dict[int, str] = {}
fase_of: dict[int, str] = {}
current_fase = "?"
for line in lines:
    m = re.match(r"^## (Fase \d+.*)$", line)
    if m:
        current_fase = m.group(1).strip()
        continue
    m = re.match(r"^\|\s*(\d{2})\s*\|", line)
    if m:
        no = int(m.group(1))
        mark = next((k for k in MARKS if k in line), None)
        if mark is None:
            print(f"GAGAL: langkah {no:02d} tanpa penanda status resmi: {line[:80]}")
            sys.exit(1)
        if no in steps:
            print(f"GAGAL: langkah {no:02d} duplikat.")
            sys.exit(1)
        steps[no] = mark
        fase_of[no] = current_fase

expected = list(range(1, 100))
missing = [n for n in expected if n not in steps]
if missing:
    print(f"GAGAL: langkah hilang: {missing}")
    sys.exit(1)

counts = {k: sum(1 for v in steps.values() if v == k) for k in MARKS}
total = len(steps)

# Ringkasan di seksi Posisi Audit harus cocok dengan hasil hitung
m = re.search(r"\*\*(\d+) ✅ tuntas · (\d+) 🔄 berjalan · (\d+) ⬜ menunggu\*\*", text)
if not m:
    print("GAGAL: baris ringkasan '63 ✅ tuntas · ...' tidak ditemukan di dokumen.")
    sys.exit(1)
claimed = (int(m.group(1)), int(m.group(2)), int(m.group(3)))
actual = (counts["✅"], counts["🔄"], counts["⬜"])
if claimed != actual:
    print(f"GAGAL: ringkasan dokumen {claimed} ≠ hasil hitung {actual}")
    sys.exit(1)

print(f"OK: total langkah {total}/99 — ✅ {actual[0]} · 🔄 {actual[1]} · ⬜ {actual[2]}")
fase_order: list[str] = []
for n in expected:
    f = fase_of[n]
    if f not in fase_order:
        fase_order.append(f)
for f in fase_order:
    nums = [n for n in expected if fase_of[n] == f]
    ok = sum(1 for n in nums if steps[n] == "✅")
    print(f"  {f}: {ok}/11 ✅  (langkah {nums[0]:02d}–{nums[-1]:02d})")
