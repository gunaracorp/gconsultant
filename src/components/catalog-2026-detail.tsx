"use client";

import {
  AlertTriangle,
  BadgePercent,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  FileCheck2,
  FileText,
  ListChecks,
  MapPin,
  MessageCircle,
  PiggyBank,
  ScrollText,
  Target,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/animations";
import { useLang } from "@/lib/i18n";
import { BRAND, waLink } from "@/lib/brand";
import { formatRp } from "@/data/services";
import type { ServiceFaq } from "@/data/services-types";

/** Baris ringan kartu terkait & tautan silang — dipetakan di server. */
export interface CatalogRelated26 {
  slug: string;
  kode: string;
  nama: string;
  hargaDiskon: number;
  diskon: number;
}

export interface CrossLink26 {
  slug: string;
  nama: string;
  label: string;
}

interface Props {
  slug: string;
  kode: string;
  nama: string;
  katNameId: string;
  subNameId: string;
  harga: number;
  diskon: number;
  hargaDiskon: number;
  hemat: number;
  descId: string;
  ringkasan: string;
  tujuan: string;
  lingkupId: string[];
  outputId: string[];
  dokumenId: string[];
  biayaLuar: string;
  estimasi: string;
  disclaimer: string;
  faq: ServiceFaq[];
  related: CatalogRelated26[];
  crossLinks: CrossLink26[];
  crossTitle: string;
  wilayah?: { provinsi: string; provinsiSlug: string };
}

/**
 * Halaman detail Katalog 2026 (v4.0.0) — 1 produk 1 halaman.
 * Konten per halaman berasal dari dokumen GConsultant-KONTEN-HALAMAN-513
 * (ringkasan, tujuan, ruang lingkup, output, dokumen awal, biaya di luar jasa,
 * estimasi waktu, disclaimer) + FAQ keluarga G26 + CTA WhatsApp.
 */
export function Catalog2026Detail({
  slug,
  kode,
  nama,
  katNameId,
  subNameId,
  harga,
  diskon,
  hargaDiskon,
  hemat,
  descId,
  ringkasan,
  tujuan,
  lingkupId,
  outputId,
  dokumenId,
  biayaLuar,
  estimasi,
  disclaimer,
  faq,
  related,
  crossLinks,
  crossTitle,
  wilayah,
}: Props) {
  const { t, lang } = useLang();

  const faqAll =
    wilayah && lang === "id"
      ? [
          ...faq,
          {
            qId: `Apakah ada perbedaan biaya atau syarat untuk wilayah ${wilayah.provinsi}?`,
            aId: `Harga jasa tampil pada halaman ini. Persyaratan teknis dan biaya pihak ketiga di ${wilayah.provinsi} (PNBP daerah, notaris, uji/lab) dapat berbeda dari jalur nasional — seluruh perbedaan dirinci dalam penawaran tertulis sebelum kontrak.`,
            qEn: `Are there cost or requirement differences for ${wilayah.provinsi}?`,
            aEn: `Service fees appear on this page. Technical requirements and third-party costs in ${wilayah.provinsi} (regional PNBP, notary, testing) may differ from the national route — all differences are itemized in the written offer before contract.`,
          } satisfies ServiceFaq,
        ]
      : faq;

  const waText =
    lang === "id"
      ? `Halo ${BRAND.name}, saya tertarik dengan layanan "${nama}" (kode ${kode}), harga ${formatRp(hargaDiskon)}. Mohon informasi & langkah selanjutnya.`
      : `Hello ${BRAND.name}, I'm interested in "${nama}" (code ${kode}), priced at ${formatRp(hargaDiskon)}. Please share details & next steps.`;

  return (
    <article className="bg-background">
      {/* Hero */}
      <header className="section-deep relative overflow-hidden pt-32 pb-16">
        <div className="pattern-dots absolute inset-0" aria-hidden="true" />
        <div className="pointer-events-none absolute -top-24 right-[-6rem] h-80 w-80 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-7">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-cream/60">
              <li>
                <Link href="/" className="transition-colors hover:text-gold-soft">
                  {t("spBreadcrumbHome")}
                </Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li>
                <Link href="/layanan" className="transition-colors hover:text-gold-soft">
                  {t("navServices")}
                </Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li className="max-w-[16rem] truncate text-gold-soft" aria-current="page">{nama}</li>
            </ol>
          </nav>

          <div className="grid items-start gap-10 lg:grid-cols-[1fr_380px]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 font-mono text-xs font-bold tracking-wider text-gold-soft">
                  {kode}
                </span>
                <span className="rounded-full border border-cream/20 bg-white/5 px-3 py-1 text-xs font-semibold text-cream/80">
                  {katNameId}
                </span>
                <span className="rounded-full border border-cream/20 bg-white/5 px-3 py-1 text-xs font-semibold text-cream/80">
                  {subNameId}
                </span>
                {wilayah && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-xs font-bold text-sky-300">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {wilayah.provinsi}
                  </span>
                )}
              </div>
              <h1 className="mt-5 font-display text-3xl font-bold leading-tight text-cream sm:text-4xl lg:text-[2.75rem]">
                {nama}
              </h1>
              <div className="gold-divider mt-4 w-28" />
              <p className="mt-5 max-w-2xl leading-relaxed text-cream/75">{descId}</p>
            </div>

            {/* Kartu harga */}
            <Reveal delay={0.1}>
              <aside
                aria-label={t("katPriceNow")}
                className="rounded-3xl border border-gold/25 bg-card/95 p-6 shadow-2xl shadow-black/20 backdrop-blur"
              >
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  <Wallet className="h-4 w-4 text-gold" aria-hidden="true" />
                  {t("katPriceNow")}
                </p>
                <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-display text-4xl font-black text-gold">
                    {formatRp(hargaDiskon)}
                  </span>
                  {diskon > 0 && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-gold px-2.5 py-0.5 text-xs font-black text-deep">
                      <BadgePercent className="h-3.5 w-3.5" aria-hidden="true" />
                      -{Math.round(diskon * 100)}%
                    </span>
                  )}
                </div>
                {diskon > 0 && (
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    <span className="mr-2 line-through decoration-red-400/70">{formatRp(harga)}</span>
                    <span className="mr-1 text-muted-foreground">{t("katWas")}</span>
                  </p>
                )}
                {hemat > 0 && (
                  <p className="mt-2 flex items-center gap-1.5 rounded-xl bg-sky-500/10 px-3 py-2 text-sm font-semibold text-sky-700 dark:text-sky-400">
                    <PiggyBank className="h-4 w-4" aria-hidden="true" />
                    {t("katSave")} {formatRp(hemat)}
                  </p>
                )}
                <Button asChild size="lg" className="mt-5 w-full rounded-full bg-gold font-bold text-deep hover:bg-gold-soft">
                  <a href={waLink(waText)} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                    {t("heroCta2")}
                  </a>
                </Button>
                <p className="mt-3 text-center text-[11px] leading-relaxed text-muted-foreground">
                  {BRAND.iso} · Garansi tertulis · Konsultasi awal gratis
                </p>
              </aside>
            </Reveal>
          </div>
        </div>
      </header>

      {/* Konten per halaman — dari dokumen KONTEN-HALAMAN */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <section aria-labelledby="g26-ringkasan" className="h-full rounded-3xl border border-border bg-card p-6">
              <h2 id="g26-ringkasan" className="flex items-center gap-3 font-display text-xl font-bold text-ink">
                <ScrollText className="h-5.5 w-5.5 text-gold" aria-hidden="true" />
                Ringkasan Layanan
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{ringkasan}</p>
            </section>
          </Reveal>
          <Reveal delay={0.1}>
            <section aria-labelledby="g26-tujuan" className="h-full rounded-3xl border border-border bg-card p-6">
              <h2 id="g26-tujuan" className="flex items-center gap-3 font-display text-xl font-bold text-ink">
                <Target className="h-5.5 w-5.5 text-gold" aria-hidden="true" />
                Tujuan Layanan
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{tujuan}</p>
            </section>
          </Reveal>
        </div>

        {/* Ruang lingkup */}
        <Reveal>
          <section aria-labelledby="g26-lingkup" className="mt-14">
            <h2 id="g26-lingkup" className="flex items-center gap-3 font-display text-2xl font-bold text-ink">
              <ListChecks className="h-6 w-6 text-gold" aria-hidden="true" />
              Ruang Lingkup & Batas Tanggung Jawab
            </h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {lingkupId.map((b, i) => (
                <li key={b} className="flex items-start gap-4 rounded-2xl border border-border bg-card p-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-display text-sm font-black text-gold-soft">
                    {i + 1}
                  </span>
                  <p className="pt-1.5 text-sm leading-relaxed text-muted-foreground">{b}</p>
                </li>
              ))}
            </ol>
          </section>
        </Reveal>

        {/* Output + Dokumen */}
        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          <Reveal>
            <section aria-labelledby="g26-output">
              <h2 id="g26-output" className="flex items-center gap-3 font-display text-2xl font-bold text-ink">
                <FileCheck2 className="h-6 w-6 text-gold" aria-hidden="true" />
                Output yang Anda Terima
              </h2>
              <ul className="mt-5 grid gap-3">
                {outputId.map((o) => (
                  <li key={o} className="flex items-start gap-2.5 rounded-2xl border border-border bg-card p-4 text-sm leading-relaxed text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold" aria-hidden="true" />
                    {o}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
          <Reveal delay={0.1}>
            <section aria-labelledby="g26-dokumen">
              <h2 id="g26-dokumen" className="flex items-center gap-3 font-display text-2xl font-bold text-ink">
                <FileText className="h-6 w-6 text-gold" aria-hidden="true" />
                Dokumen Awal Umum
              </h2>
              <p className="mt-2 text-xs italic text-muted-foreground">Bukan checklist final — daftar final ditentukan setelah asesmen khusus layanan.</p>
              <ul className="mt-4 space-y-3">
                {dokumenId.map((d) => (
                  <li key={d} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                    <ListChecks className="mt-0.5 h-4.5 w-4.5 shrink-0 text-primary" aria-hidden="true" />
                    {d}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        </div>

        {/* Estimasi + biaya luar jasa + disclaimer */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <section aria-labelledby="g26-estimasi" className="h-full rounded-3xl border border-border bg-card p-6">
              <h2 id="g26-estimasi" className="flex items-center gap-3 font-display text-xl font-bold text-ink">
                <Clock className="h-5.5 w-5.5 text-gold" aria-hidden="true" />
                Estimasi Waktu
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{estimasi}</p>
              <h3 className="mt-6 flex items-center gap-2 font-display text-base font-bold text-ink">
                <Wallet className="h-4.5 w-4.5 text-gold" aria-hidden="true" />
                Biaya di Luar Jasa
              </h3>
              <p className="mt-2.5 rounded-2xl bg-amber-500/10 p-4 text-sm leading-relaxed text-amber-900 dark:text-amber-400">
                {biayaLuar}
              </p>
            </section>
          </Reveal>
          <Reveal delay={0.1}>
            <section aria-labelledby="g26-disclaimer" className="h-full rounded-3xl border border-border bg-card p-6">
              <h2 id="g26-disclaimer" className="flex items-center gap-3 font-display text-xl font-bold text-ink">
                <AlertTriangle className="h-5.5 w-5.5 text-gold" aria-hidden="true" />
                Disclaimer & Batasan
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{disclaimer}</p>
              <p className="mt-4 text-xs italic text-muted-foreground">
                Status konten halaman ini mengikuti katalog resmi GConsultant dan diverifikasi berjenjang
                melalui gate operasional internal sebelum penawaran kontrak.
              </p>
            </section>
          </Reveal>
        </div>

        {/* FAQ */}
        <Reveal>
          <section aria-labelledby="g26-faq" className="mt-14">
            <h2 id="g26-faq" className="font-display text-2xl font-bold text-ink">
              FAQ — {subNameId}
            </h2>
            <div className="mt-5 grid gap-3">
              {faqAll.map((f) => (
                <details
                  key={f.qId}
                  className="group rounded-2xl border border-border bg-card px-5 py-4 transition-colors open:border-gold/40"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {lang === "id" ? f.qId : f.qEn}
                    <ChevronDown className="h-4.5 w-4.5 shrink-0 text-gold transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {lang === "id" ? f.aId : f.aEn}
                  </p>
                </details>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Tautan silang: varian provinsi / halaman wilayah induk */}
        {crossLinks.length > 0 && (
          <Reveal>
            <section aria-labelledby="g26-cross" className="mt-14">
              <h2 id="g26-cross" className="flex items-center gap-3 font-display text-2xl font-bold text-ink">
                <MapPin className="h-6 w-6 text-gold" aria-hidden="true" />
                {crossTitle}
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {crossLinks.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/layanan/${c.slug}`}
                      className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-gold/50 hover:shadow-lg"
                    >
                      <span className="text-sm font-semibold text-ink group-hover:text-gold">{c.label}</span>
                      <ChevronRight className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        )}

        {/* Related se-grup */}
        {related.length > 0 && (
          <Reveal>
            <section aria-labelledby="g26-related" className="mt-14">
              <h2 id="g26-related" className="font-display text-2xl font-bold text-ink">
                {t("katRelated")}
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/layanan/${r.slug}`}
                      className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-gold/50 hover:shadow-lg"
                    >
                      <span className="font-mono text-[10px] font-bold tracking-wider text-gold">{r.kode}</span>
                      <span className="mt-1.5 line-clamp-2 text-sm font-semibold text-ink group-hover:text-gold">
                        {r.nama}
                      </span>
                      <span className="mt-2 flex items-baseline gap-1.5">
                        <span className="text-sm font-bold text-primary">{formatRp(r.hargaDiskon)}</span>
                        {r.diskon > 0 && (
                          <span className="text-[11px] font-semibold text-sky-700 dark:text-sky-400">
                            -{Math.round(r.diskon * 100)}%
                          </span>
                        )}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        )}
      </div>
    </article>
  );
}
