#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""update-copy-v400.py — angkat copy jumlah layanan 500+ → 2.800+/2,880 (v4.0.0)."""
import re
from pathlib import Path

REPO = Path("/home/z/my-project/gconsultant")
edits = {
    "src/lib/i18n.tsx": [
        # ID
        ("dari 500+ perizinan & legalitas usaha", "dari 2.800+ perizinan & legalitas usaha"),
        ("500+ jenis perizinan lintas sektor", "2.800+ jenis perizinan lintas sektor"),
        ('svcTitle: "500+ Perizinan, Satu Pintu"', 'svcTitle: "2.800+ Perizinan, Satu Pintu"'),
        ("500+ perizinan & legalitas usaha, arsitektur sistem bisnis", "2.800+ perizinan & legalitas usaha, arsitektur sistem bisnis"),
        ("// Katalog lengkap (500 layanan)", "// Katalog lengkap (2.827 entri — katalog lama + Katalog 2026)"),
        ("dengan 500+ jenis perizinan dan sistem mutu", "dengan 2.800+ jenis perizinan dan sistem mutu"),
        ("Menyediakan 500+ jenis perizinan dalam satu pintu", "Menyediakan 2.800+ jenis perizinan dalam satu pintu"),
        # EN
        ("from 500+ licensing & legalization services", "from 2,800+ licensing & legalization services"),
        ("500+ license types across sectors", "2,800+ license types across sectors"),
        ('svcTitle: "500+ Licenses, One Door"', 'svcTitle: "2,800+ Licenses, One Door"'),
        ("500+ licensing & legalization services, UMEA™ business systems architecture", "2,800+ licensing & legalization services, UMEA™ business systems architecture"),
        ("with 500+ license types and an ISO 9001:2015", "with 2,800+ license types and an ISO 9001:2015"),
        ("Provide 500+ license types in one service door", "Provide 2,800+ license types in one service door"),
    ],
    "src/app/layanan/page.tsx": [
        ('"500 layanan perizinan"', '"2.880 layanan perizinan"'),
    ],
}

for rel, pairs in edits.items():
    p = REPO / rel
    s = p.read_text(encoding="utf-8")
    for old, new in pairs:
        if old not in s:
            print(f"[MISS] {rel}: {old[:60]}")
        s = s.replace(old, new)
    p.write_text(s, encoding="utf-8")
    print(f"[OK] {rel}")

# sisa "500" kontekstual — laporkan saja
for f in (REPO / "src").rglob("*.tsx"):
    for i, line in enumerate(f.read_text(encoding="utf-8").splitlines(), 1):
        if "500+" in line or "500 layanan" in line:
            print(f"[SISA] {f.relative_to(REPO)}:{i}: {line.strip()[:120]}")
