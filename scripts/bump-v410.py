#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""bump-v410.py — sinkronisasi versi 4.1.0 (version.ts, package.json, CHANGELOG, worklog, README)."""
from pathlib import Path

REPO = Path("/home/z/my-project/gconsultant")

# 1) version.ts
p = REPO / "src/lib/version.ts"; s = p.read_text(encoding="utf-8")
s = s.replace('export const VERSI = "4.0.0";', 'export const VERSI = "4.1.0";')
s = s.replace(
    'export const NAMA_RILIS = "GCONSULTANT KATALOG 2.337 LAYANAN — 2.335 Halaman Baru (511 Inti + 1.824 Wilayah) dari Dokumen Katalog v6";',
    'export const NAMA_RILIS = "GCONSULTANT AI SEARCH FULL POWER — GEO: llms.txt + robots AI allowlist + IndexNow + X-Robots-Tag";')
s = s.replace('export const TANGGAL_RILIS = "2026-12-21";', 'export const TANGGAL_RILIS = "2026-12-21";')
p.write_text(s, encoding="utf-8"); print("[OK] version.ts → 4.1.0")

# 2) package.json
p = REPO / "package.json"; s = p.read_text(encoding="utf-8")
s = s.replace('"version": "4.0.0",', '"version": "4.1.0",', 1)
p.write_text(s, encoding="utf-8"); print("[OK] package.json → 4.1.0")

# 3) CHANGELOG — prepend v4.1.0
p = REPO / "CHANGELOG.md"; s = p.read_text(encoding="utf-8")
entry = """## [4.1.0] — 2026-12-21 — AI Search Full Power: GEO (Generative Engine Optimization)

### Added
- **robots.txt allowlist AI eksplisit (v4.1.0)**: 12 crawler mesin pencari (Googlebot×3, Bingbot, DuckDuckBot, YandexBot, Slurp, Baiduspider, Naver Yeti, SeznamBot, Applebot) + 21 crawler mesin pencari & asisten AI (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-Web, anthropic-ai, PerplexityBot, Perplexity-User, Google-Extended, Applebot-Extended, Amazonbot, CCBot, Bytespider, meta-externalagent/fetcher, DuckAssistBot, YouBot, cohere-ai, MistralAI-User, ImagesiftBot, Diffbot, PetalBot) — semua diizinkan penuh ke seluruh konten.
- **llms.txt + llms-full.txt (standar llmstxt.org)**, digenerate `scripts/build-llms.py`: `public/llms.txt` — ringkasan resmi perusahaan + fakta + 25 kategori + 50 layanan unggulan + panduan kutip; `public/llms-full.txt` (±935 KB) — katalog mesin-ramah 2.880 layanan (50 unggulan + 495 katalog + 511 inti konten penuh + 1.824 varian wilayah) dengan URL kanonis, harga, lingkup, estimasi, dan batasan. Total disinkronkan dengan situs (2.880).
- **IndexNow**: kunci publik `/9c4f2b7ae6d1485fa0c3b8d17e2a64f9.txt` + `scripts/indexnow-submit.sh` — satu panggilan men-submit ±4.008 URL ke Bing, Yandex, Naver, Seznam & mitra IndexNow (jalankan setelah deploy).
- **Header `X-Robots-Tag`** global (`all, max-image-preview:large, max-snippet:-1, max-video-preview:-1`) di `next.config.ts` — snippet penuh & pratinjau gambar besar untuk semua mesin.

### Changed
- **hreflang `x-default`** ditambahkan di seluruh tipe halaman (`pageMetadata` + `catalogMetadata` + `k2026Metadata`) — sinyal internasional lengkap untuk Google & mesin AI.
- Versi 4.0.0 → 4.1.0 (version.ts, package.json, CHANGELOG, worklog; /api/status otomatis).

"""
anchor = "## [4.0.0]"
assert anchor in s
s = s.replace(anchor, entry + anchor, 1)
p.write_text(s, encoding="utf-8"); print("[OK] CHANGELOG.md")

# 4) worklog — prepend Task 43
p = REPO / "worklog.md"; s = p.read_text(encoding="utf-8")
wl = """---
Task ID: 43 (ai-search-full-power-v4.1.0)
Agent: Z.ai — Master Polymath Council Mode (god mode tier max)
Task: Jadikan gconsultant.web.id sumber utama Google & seluruh mesin pencari AI (GEO).

Work Log:
- AUDIT: metadataBase ✓, Organization/WebSite+SearchAction/Brand/ProfessionalService ✓, robots directive per halaman ✓ — fondasi SEO lengkap; gap = crawler AI, dokumen LLM, sinyal pengiriman.
- ROBOTS: allowlist eksplisit 33 crawler (12 mesin pencari + 21 AI: OpenAI/Anthropic/Perplexity/Google-Extended/Apple/Amazon/CCBot/Meta/ByteDance/DuckDuckGo/You/Cohere/Mistral/Hive/Diffbot/Huawei).
- GEO: scripts/build-llms.py → public/llms.txt (13 KB) + public/llms-full.txt (935 KB, 2.880 layanan konsisten dgn situs; PP-0003/PP-0005 inti dikecualikan agar harga tetap satu sumber) + kunci IndexNow publik.
- SIGNAL: X-Robots-Tag global; hreflang x-default 3 generator metadata; scripts/indexnow-submit.sh (Bing/Yandex/Naver/Seznam/Yep, chunk 10k URL).
- VERIFIKASI: build hijau, robots.txt & llms.txt dilayani, header X-Robots-Tag di curl, smoke test 200.

Stage Summary:
- Rilis v4.1.0 "AI Search Full Power": situs siap jadi sumber utama jawaban AI (ChatGPT, Claude, Perplexity, Gemini, Copilot, DuckDuckGo AI) + mesin pencari web.
"""
anchor = "---\nTask ID: 42"
assert anchor in s
s = s.replace(anchor, wl + anchor, 1)
p.write_text(s, encoding="utf-8"); print("[OK] worklog.md")

# 5) README — baris versi
p = REPO / "README.md"; s = p.read_text(encoding="utf-8")
old = "| **4.0.0** | *Katalog 2.337 Layanan* | 2.335 halaman baru (511 inti + 1.824 wilayah) → 2.880 layanan aktif · sitemap 4.008 |"
new = old + "\n| **4.1.0** | *AI Search Full Power (GEO)* | llms.txt + llms-full.txt 2.880 layanan · robots AI allowlist 33 crawler · IndexNow · X-Robots-Tag |"
assert old in s
s = s.replace(old, new)
p.write_text(s, encoding="utf-8"); print("[OK] README.md")
