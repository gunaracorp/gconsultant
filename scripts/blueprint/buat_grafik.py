"""Grafik untuk Blueprint Strategis GConsultant — tema emas-hitam (MIN-1)."""
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

plt.rcParams["axes.unicode_minus"] = False
plt.rcParams["font.family"] = "DejaVu Sans"

# Palet MIN-1 (consulting warm gold)
GOLD = "#B08050"; GOLD_L = "#D6C096"; INK = "#241E1A"; GREY = "#68605A"
GRID = "#E0E0E0"; TEXT = "#333333"

OUT = "/home/z/my-project/scripts/docx-work"

# ============ GRAFIK 1: Pasar konsultan manajemen Indonesia ============
fig, ax = plt.subplots(figsize=(10, 5.5))
cats = ["2025", "2026", "2031 (proyeksi)"]
vals = [4.63, 4.91, 6.38]
colors = [GOLD_L, GOLD, INK]
bars = ax.bar(cats, vals, color=colors, width=0.55, edgecolor="white")
for b, v in zip(bars, vals):
    ax.text(b.get_x() + b.get_width()/2, b.get_height() + 0.08, f"USD {v:.2f} M",
            ha="center", va="bottom", fontsize=11, color=TEXT, fontweight="bold")
ax.annotate("CAGR 5,38% (2026-2031)", xy=(1.5, 5.6), fontsize=10, color=GREY,
            ha="center", style="italic")
ax.set_ylabel("USD miliar", fontsize=11, color=TEXT)
ax.set_title("Pasar Konsultan Manajemen Indonesia — Sumber: Mordor Intelligence (2025)",
             fontsize=13, pad=14, color=INK)
ax.set_ylim(0, 7.4)
ax.spines[["top", "right"]].set_visible(False)
ax.grid(axis="y", alpha=0.3, color=GRID)
fig.savefig(f"{OUT}/chart1_pasar.png", dpi=200, bbox_inches="tight", pad_inches=0.1,
            facecolor="white", edgecolor="none")
plt.close(fig)

# ============ GRAFIK 2: Tangga UMI + pemetaan produk ============
fig, ax = plt.subplots(figsize=(10, 6))
bands = [
    ("Adaptif", 98, 100, ""),
    ("Institusional", 93, 97, ""),
    ("Tangguh", 86, 92, "Embedded Consultant D-75/165"),
    ("Scalable", 76, 85, "Compliance-as-a-Service D-39/75"),
    ("Profesional", 61, 75, "Paket Unggulan + Dokumen D-21"),
    ("Fungsional", 41, 60, "Layanan Katalog (median Rp3,38 jt)"),
    ("Bertahan", 21, 40, "Paket Launch D-10"),
    ("Rapuh", 0, 20, "Diagnostik UMI (mandiri)"),
]
grad = [INK, "#3A3430", "#54493E", GOLD, "#C99B6C", "#D6C096", "#E3D3B4", "#F0E7D4"]
for i, (nama, lo, hi, tier) in enumerate(bands):
    tc = "white" if i < 4 else INK
    ax.barh(i, hi - lo, left=lo, height=0.72, color=grad[i], edgecolor="white")
    ax.text(lo + 1, i, f"{nama} ({lo}-{hi})", va="center", ha="left", fontsize=9.5,
            color=tc, fontweight="bold")
    if tier:
        ax.text(101.5, i, tier, va="center", ha="left", fontsize=9, color=GREY, style="italic")
ax.set_xlim(0, 168)
ax.set_yticks([])
ax.set_xlabel("Skor UMI (0-100)", fontsize=11, color=TEXT)
ax.set_title("Tangga Kematangan UMI dan Pemetaan Tangga Produk GConsultant",
             fontsize=13, pad=14, color=INK)
ax.spines[["top", "right", "left"]].set_visible(False)
ax.grid(axis="x", alpha=0.3, color=GRID)
fig.savefig(f"{OUT}/chart2_umi.png", dpi=200, bbox_inches="tight", pad_inches=0.1,
            facecolor="white", edgecolor="none")
plt.close(fig)

# ============ GRAFIK 3: Peta jalan 36 bulan ============
fig, ax = plt.subplots(figsize=(10.5, 5.8))
fase = [
    ("FASE 1 — Fondasi & Standarisasi\nBulan 0-12", 0, 12, GOLD_L, INK),
    ("FASE 2 — Skala Nasional & AI\nBulan 12-24", 12, 12, GOLD, "white"),
    ("FASE 3 — ASEAN & Institusi\nBulan 24-36", 24, 12, INK, "white"),
]
miles = [
    (3, 0, "Core UMEA terbuka\n+ CaaS MVP"),
    (12, 0, "1.000 UMI terkumpul\n+ 10 mitra provinsi"),
    (18, 1, "AI Copilot GA\n+ 25 mitra provinsi"),
    (24, 1, "Laporan UMI Nasional #1\n+ 100 retainer"),
    (30, 2, "Sertifikasi UMEA\nProfessional diluncurkan"),
    (36, 2, "KYB API berbayar\n+ kantor ASEAN pertama"),
]
for i, (nama, mulai, durasi, warna, tc) in enumerate(fase):
    ax.broken_barh([(mulai, durasi)], (i - 0.3, 0.6), facecolors=warna, edgecolor="white")
    ax.text(mulai + durasi/2, i, nama, ha="center", va="center", fontsize=9.5,
            color=tc, fontweight="bold")
for bulan, baris, label in miles:
    ax.plot(bulan, baris + 0.42, marker="D", color=GOLD, markersize=7,
            markeredgecolor=INK, zorder=5)
    ax.text(bulan, baris + 0.62, label, ha="center", va="bottom", fontsize=7.8, color=GREY)
ax.set_ylim(-0.7, 3.15)
ax.set_xlim(-0.5, 38.5)
ax.set_yticks([])
ax.set_xticks(range(0, 37, 6))
ax.set_xlabel("Bulan", fontsize=11, color=TEXT)
ax.set_title("Peta Jalan 36 Bulan — Dari Platform Perizinan Menjadi Standar Dunia",
             fontsize=13, pad=14, color=INK)
ax.spines[["top", "right", "left"]].set_visible(False)
ax.grid(axis="x", alpha=0.3, color=GRID)
fig.savefig(f"{OUT}/chart3_roadmap.png", dpi=200, bbox_inches="tight", pad_inches=0.1,
            facecolor="white", edgecolor="none")
plt.close(fig)

# Verifikasi tidak kosong
from PIL import Image
for f in ["chart1_pasar", "chart2_umi", "chart3_roadmap"]:
    im = Image.open(f"{OUT}/{f}.png").convert("L")
    h = im.histogram()
    print(f, im.size, "non-white:", round(1 - h[255]/sum(h), 4))
