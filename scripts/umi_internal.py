#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
umi_internal.py — Self-assessment UMI™ internal GConsultant (Roadmap #89, Task 45).

Mereplikasi PERSIS mesin skor situs (src/data/umea.ts → scoreUmea):
  UMI = Σ(weight × answer) / Σ(3 × weight) × 100   (jawaban 0–3, dibulatkan)
Skala: 0=Tidak ada · 1=Mulai · 2=Berjalan (belum terdokumentasi) · 3=Terdokumentasi & diaudit.

Setiap jawaban WAJIB punya bukti repo/worklog — prinsip roadmap: tanpa bukti, tidak naik skor.
Output: skor, band, dimensi terlemah/terkuat + skenario rencana tindakan menuju ≥86 (target #89)
dan ≥93 (target #99 studi kasus publik).
"""
WEIGHTS = {  # dari UMEA_QUESTIONS (umea.ts) — trade secret internal, jangan ubah
    "q1": ("Direction", 3), "q2": ("Governance", 2), "q3": ("Operations", 3),
    "q4": ("Technology", 2), "q5": ("Customer", 2), "q6": ("Revenue", 2),
    "q7": ("Finance", 3), "q8": ("Legal", 3), "q9": ("Audit", 2),
    "q10": ("People", 3), "q11": ("Data", 2), "q12": ("Continuity", 3),
}
BANDS = [(0, 20, "Rapuh"), (21, 40, "Bertahan"), (41, 60, "Fungsional"),
         (61, 75, "Profesional"), (76, 85, "Scalable"), (86, 92, "Tangguh"),
         (93, 97, "Institusional"), (98, 100, "Adaptif / Frontier")]

# Jawaban T45 (bukti di docs/UMI_INTERNAL_2026.md):
ANSWERS = {"q1": 3, "q2": 3, "q3": 3, "q4": 3, "q5": 2, "q6": 1,
           "q7": 2, "q8": 3, "q9": 2, "q10": 2, "q11": 2, "q12": 1}


def score(answers: dict) -> tuple[int, list]:
    num = den = 0
    ratios = []
    for qid, (dim, w) in WEIGHTS.items():
        a = max(0, min(3, answers.get(qid, 0)))
        num += w * a
        den += w * 3
        ratios.append((dim, a / 3, w))
    umi = round(num / den * 100)
    return umi, ratios


def band(umi):
    return next(n for lo, hi, n in BANDS if lo <= umi <= hi)


def weak_strong(ratios):
    s = sorted(ratios, key=lambda r: r[1])  # stabil — sama seperti engine situs
    return [(d, round(r * 100)) for d, r, _ in s[:3]], [(d, round(r * 100)) for d, r, _ in list(reversed(s))[:2]]


def raw(answers):
    return sum(w * max(0, min(3, answers.get(q, 0))) for q, (_, w) in WEIGHTS.items())


if __name__ == "__main__":
    umi, ratios = score(ANSWERS)
    w, s = weak_strong(ratios)
    print(f"=== UMI INTERNAL GCONSULTANT (T45, 2026-12-21) ===")
    for q, (dim, wt) in WEIGHTS.items():
        a = ANSWERS[q]
        print(f"  {q:<4} {dim:<11} bobot {wt} × {a} = {wt * a:>2}  ({a * 100 // 3}%)")
    print(f"  TOTAL = {raw(ANSWERS)}/90 → UMI {umi} → band {band(umi)}")
    print(f"  Terlemah 3: {w}")
    print(f"  Terkuat 2 : {s}")

    # Skenario rencana tindakan (naikkan jawaban, bukan bobot)
    scen = {
        "T1+T2: Revenue 1→3 & Continuity 1→3 (pipeline terukur + runbook continuity)": dict(ANSWERS, q6=3, q12=3),
        "+T3: Customer 2→3 (SOP keluhan terdokumentasi)": dict(ANSWERS, q6=3, q12=3, q5=3),
        "+T4: Finance 2→3 & Audit 2→3 (laporan rutin + pemeriksa silang)": dict(ANSWERS, q6=3, q12=3, q5=3, q7=3, q9=3),
        "+T5: People 2→3 & Data 2→3 (backup peran + GA4/Clarity aktif #10)": dict(ANSWERS, q6=3, q12=3, q5=3, q7=3, q9=3, q10=3, q11=3),
    }
    print("\n=== SKENARIO MENUJU TARGET ===")
    for label, a in scen.items():
        u, _ = score(a)
        print(f"  UMI {u:>3} ({band(u)}) — {label}")
    u_full, _ = score({q: 3 for q in WEIGHTS})
    print(f"  UMI 100 (Institusional penuh) — semua 3")
    # Titik ambang band, untuk tabel target:
    for target in (86, 93):
        need = -(-target * 90 // 100)  # ceil
        print(f"  Ambang UMI {target} = mentah ≥ {need}/90")
