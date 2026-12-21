#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
patch-v410.py — Patch GEO v4.1.0:
1. next.config.ts: header X-Robots-Tag global (all, max-image-preview:large,
   max-snippet:-1, max-video-preview:-1) — memperkuat snippet & gambar untuk
   Google, Bing, dan mesin AI.
2. src/lib/seo.ts: hreflang x-default pada pageMetadata.
3. src/app/layanan/[slug]/page.tsx: hreflang x-default pada catalogMetadata &
   k2026Metadata.
"""
from pathlib import Path

REPO = Path("/home/z/my-project/gconsultant")

# 1) next.config.ts — X-Robots-Tag
p = REPO / "next.config.ts"
s = p.read_text(encoding="utf-8")
anchor = '  { key: "X-Content-Type-Options", value: "nosniff" },'
addition = (
    '  {\n'
    '    key: "X-Robots-Tag",\n'
    '    value: "all, max-image-preview:large, max-snippet:-1, max-video-preview:-1",\n'
    '  },\n'
)
if 'X-Robots-Tag' not in s:
    assert anchor in s
    s = s.replace(anchor, addition + anchor, 1)
    p.write_text(s, encoding="utf-8")
    print("[OK] next.config.ts: X-Robots-Tag ditambahkan")
else:
    print("[SKIP] next.config.ts: X-Robots-Tag sudah ada")

# 2) seo.ts — x-default hreflang
p = REPO / "src/lib/seo.ts"
s = p.read_text(encoding="utf-8")
old = """    alternates: {
      canonical: opts.path,
      languages: {
        "id-ID": opts.path,
        "en": opts.path,
      },
    },"""
new = """    alternates: {
      canonical: opts.path,
      languages: {
        "id-ID": opts.path,
        "en": opts.path,
        "x-default": opts.path,
      },
    },"""
if '"x-default"' not in s:
    assert old in s
    s = s.replace(old, new, 1)
    p.write_text(s, encoding="utf-8")
    print("[OK] seo.ts: x-default ditambahkan")
else:
    print("[SKIP] seo.ts: x-default sudah ada")

# 3) [slug]/page.tsx — x-default pada catalogMetadata & k2026Metadata
p = REPO / "src/app/layanan/[slug]/page.tsx"
s = p.read_text(encoding="utf-8")
old_lang = """      languages: {
        "id-ID": `/layanan/${item.slug}`,
        "en": `/layanan/${item.slug}`,
      },"""
new_lang = """      languages: {
        "id-ID": `/layanan/${item.slug}`,
        "en": `/layanan/${item.slug}`,
        "x-default": `/layanan/${item.slug}`,
      },"""
n = s.count(old_lang)
s = s.replace(old_lang, new_lang)
p.write_text(s, encoding="utf-8")
print(f"[OK] [slug]/page.tsx: x-default pada {n} fungsi metadata")
