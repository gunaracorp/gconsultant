"use client";

import Link from "next/link";
import {
  Compass,
  Scale,
  ShieldCheck,
  Users,
  Quote,
  AlertTriangle,
  Workflow,
  KeyRound,
  CircleAlert,
  CheckCircle2,
  Gauge,
  Milestone,
  Cog,
  TrendingUp,
  Infinity as InfinityIcon,
  ArrowRight,
  HelpCircle,
  ScanSearch,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem, SectionHeading } from "@/components/animations";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import {
  UMEA_LAWS,
  UMEA_LEVELS,
  UMEA_FUNCTIONS,
  UMEA_DOC_TIERS,
  UMI_BANDS,
  UMEA_ENGINE_STEPS,
  UMEA_PRINCIPLES,
} from "@/data/umea";

const LAW_ICONS = [Compass, Scale, ShieldCheck];
const PRINCIPLE_ICONS = [Cog, InfinityIcon, KeyRound];
const ENGINE_ICONS = [HelpCircle, KeyRound, Gauge, Milestone, TrendingUp, CheckCircle2];
const GROUP_ORDER = ["DIRECTION", "VALUE", "MARKET", "CONTROL", "PEOPLE", "INTELLIGENCE", "RESILIENCE"] as const;
const GROUP_LABEL: Record<string, string> = {
  DIRECTION: "Direction — Arah",
  VALUE: "Value Creation — Nilai",
  MARKET: "Market — Pasar",
  CONTROL: "Control — Kendali",
  PEOPLE: "People — Manusia",
  INTELLIGENCE: "Intelligence — Kecerdasan",
  RESILIENCE: "Resilience — Ketahanan",
};

/**
 * Halaman metodologi UMEA™ — GOD MODE TIER MAX (v4.2.0).
 * Pola visual konsisten dengan situs: section terang (kartu putih card-lux +
 * teks ink) berselang pita gelap section-deep (kartu kaca bg-deep/70 + teks cream).
 * Semua konten dari sumber kebenaran tunggal src/data/umea.ts.
 */
export function UmeaMethodology() {
  const { t, lang } = useLang();
  const isId = lang === "id";

  return (
    <article>
      {/* ============ 3 HUKUM BESAR + TURUNAN (TERANG) ============ */}
      <section className="bg-background py-20 sm:py-24" aria-labelledby="umea-laws">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={t("metoLawKicker")}
            title={t("metoLawTitle")}
            sub={t("metoLawSub")}
          />

          <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
            {UMEA_LAWS.map((law, i) => {
              const Icon = LAW_ICONS[i];
              return (
                <StaggerItem key={law.no}>
                  <div className="card-lux group h-full rounded-3xl p-7">
                    <div className="flex items-center gap-3">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-gold-soft shadow-lg shadow-primary/25 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[11px] font-bold tracking-widest text-primary/70 uppercase">
                          HUKUM #{law.no}
                        </p>
                        <h3 className="font-display text-lg font-bold text-ink">
                          {isId ? law.titleId : law.titleEn}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-ink/75">
                      {isId ? law.lawId : law.lawEn}
                    </p>
                    <blockquote className="mt-4 flex gap-2 rounded-xl border border-gold/25 bg-gold/10 p-3.5 text-[13px] italic leading-relaxed text-ink/80">
                      <Quote className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                      {law.awamId}
                    </blockquote>
                    <div className="mt-4 space-y-2.5 border-t border-ink/10 pt-4 text-[13px] leading-relaxed">
                      <p className="flex gap-2 text-ink/75">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                        <span>
                          <span className="font-bold text-primary">{t("metoLawCorLabel")}: </span>
                          {isId ? law.corId : law.corEn}
                        </span>
                      </p>
                      <p className="flex gap-2 text-ink/75">
                        <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-600/80" aria-hidden="true" />
                        <span>
                          <span className="font-bold text-red-700/90">{t("metoLawBreachLabel")}: </span>
                          {isId ? law.breachId : law.breachEn}
                        </span>
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* ============ 6 TINGKAT ORGANISASI + MESIN/KEROPOK/PEMICU (PITA GELAP) ============ */}
      <section className="section-deep relative py-20 sm:py-24" aria-labelledby="umea-levels">
        <div className="pattern-lines pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={t("metoLevelsKicker")}
            title={t("metoLevelsTitle")}
            sub={t("metoLevelsSub")}
            dark
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {UMEA_LEVELS.map((lv, i) => (
              <Reveal key={lv.id} delay={i * 0.05}>
                <div className="group h-full rounded-3xl border border-gold/25 bg-deep/70 p-7 shadow-lg shadow-deep/40 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-gold/60 hover:shadow-xl hover:shadow-gold/15">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-xl font-black tracking-tight text-gradient-gold">
                        {lv.id} — {isId ? lv.nameId : lv.nameEn}
                      </p>
                      <p className="mt-1 text-[11px] font-bold tracking-[0.2em] text-cream/55 uppercase">
                        {lv.code}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/12 px-3.5 py-1.5 font-display text-sm font-bold text-gold-soft">
                      <Users className="h-3.5 w-3.5" aria-hidden="true" />
                      {lv.people} {t("metoLevelPeople")}
                    </span>
                  </div>

                  <div className="mt-5 space-y-4">
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.2em] text-gold-soft/80 uppercase">
                        {t("metoLevelProfLabel")}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-cream/85">
                        {isId ? lv.profId : lv.profEn}
                      </p>
                    </div>
                    <div className="grid gap-2.5 text-[13px] leading-relaxed">
                      <p className="rounded-xl border border-gold/20 bg-black/20 p-3.5 text-cream/85">
                        <span className="mb-1 flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-gold-soft uppercase">
                          <Cog className="h-3.5 w-3.5" aria-hidden="true" />
                          {t("metoLevelEngineLabel")}
                        </span>
                        {isId ? lv.engineId : lv.engineEn}
                      </p>
                      <p className="rounded-xl border border-red-900/40 bg-red-950/25 p-3.5 text-cream/80">
                        <span className="mb-1 flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-red-300/90 uppercase">
                          <CircleAlert className="h-3.5 w-3.5" aria-hidden="true" />
                          {t("metoLevelFailLabel")}
                        </span>
                        {isId ? lv.failureId : lv.failureEn}
                      </p>
                      <p className="rounded-xl border border-gold/20 bg-gold/10 p-3.5 text-gold-soft/95">
                        <span className="mb-1 flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-gold-soft uppercase">
                          <Milestone className="h-3.5 w-3.5" aria-hidden="true" />
                          {t("metoLevelTriggerLabel")}
                        </span>
                        {isId ? lv.triggerId : lv.triggerEn}
                      </p>
                    </div>
                    <blockquote className="flex gap-2 rounded-xl border border-gold/20 bg-black/25 p-3.5 text-[13px] italic leading-relaxed text-gold-soft/95">
                      <Quote className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                      <span>
                        <span className="mb-1 block text-[10px] font-bold tracking-widest text-gold-soft/80 not-italic uppercase">
                          {t("metoLevelAwamLabel")}
                        </span>
                        {isId ? lv.awamId : lv.awamEn}
                      </span>
                    </blockquote>
                  </div>

                  <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-gold/15 pt-4 text-[13px]">
                    <div>
                      <dt className="font-semibold text-cream/50">{t("metoLevelBest")}</dt>
                      <dd className="mt-0.5 text-cream/85">{isId ? lv.bestForId : lv.bestForEn}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-cream/50">{t("metoLevelDocs")}</dt>
                      <dd className="mt-0.5 font-bold text-gold-soft">{lv.docTier}</dd>
                    </div>
                  </dl>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 21 FUNGSI KRITIS — TABEL (TERANG) ============ */}
      <section className="bg-background py-20 sm:py-24" aria-labelledby="umea-funcs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={t("metoFuncKicker")}
            title={t("metoFuncTitle")}
            sub={t("metoFuncSub")}
          />

          <Reveal className="mt-14">
            <div className="card-lux overflow-hidden rounded-3xl">
              <div className="max-h-[620px] overflow-y-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <caption className="sr-only">
                    21 fungsi kritis UMEA dengan wujud jabatan hari ini dan bahasa sehari-hari
                  </caption>
                  <thead className="sticky top-0 z-10 bg-primary/95 backdrop-blur">
                    <tr className="text-[11px] tracking-widest text-gold-soft uppercase">
                      <th scope="col" className="px-5 py-4 font-bold">
                        {t("metoFuncNo")}
                      </th>
                      <th scope="col" className="px-5 py-4 font-bold">
                        Fungsi Kritis
                      </th>
                      <th scope="col" className="px-5 py-4 font-bold">
                        {t("metoFuncRole")}
                      </th>
                      <th scope="col" className="px-5 py-4 font-bold">
                        {t("metoFuncAwamLabel")}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {UMEA_FUNCTIONS.map((f, i) => (
                      <tr
                        key={f.no}
                        className={`border-b border-ink/8 transition-colors hover:bg-gold/10 ${
                          i % 2 === 1 ? "bg-gold/4" : ""
                        }`}
                      >
                        <td className="px-5 py-3.5 font-display font-bold text-primary">{f.no}</td>
                        <td className="px-5 py-3.5">
                          <span className="font-semibold text-ink">{f.fn}</span>
                          <span className="mt-0.5 block text-[11px] tracking-wide text-ink/50 uppercase">
                            {GROUP_LABEL[f.group]}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-ink/75">{f.roleToday}</td>
                        <td className="px-5 py-3.5 text-[13px] italic text-primary/85">
                          {f.awam}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ DIAGNOSIS 21 FUNGSI — 3 LENSA (PITA GELAP) ============ */}
      <section className="section-deep relative py-20 sm:py-24" aria-labelledby="umea-diag">
        <div className="pattern-dots pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={t("metoFuncDiagKicker")}
            title={t("metoFuncDiagTitle")}
            sub={t("metoFuncDiagSub")}
            dark
          />

          <div className="mt-14 space-y-10">
            {GROUP_ORDER.map((g) => {
              const fns = UMEA_FUNCTIONS.filter((f) => f.group === g);
              return (
                <Reveal key={g}>
                  <div>
                    <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/12 px-4 py-1.5 text-[11px] font-bold tracking-[0.18em] text-gold-soft uppercase">
                      <ScanSearch className="h-3.5 w-3.5" aria-hidden="true" />
                      {GROUP_LABEL[g]} · {fns.length}
                    </p>
                    <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                      {fns.map((f) => (
                        <div
                          key={f.no}
                          className="flex h-full flex-col rounded-2xl border border-gold/20 bg-deep/70 p-5 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-gold/55"
                        >
                          <p className="flex items-baseline gap-2">
                            <span className="font-display text-lg font-black text-gradient-gold">
                              {String(f.no).padStart(2, "0")}
                            </span>
                            <span className="font-semibold text-cream">{f.fn}</span>
                          </p>
                          <div className="mt-3 flex-1 space-y-2.5 text-[12.5px] leading-relaxed">
                            <p className="text-cream/80">
                              <span className="font-bold tracking-wide text-gold-soft">{t("metoDiagQLabel")} · </span>
                              {isId ? f.qId : f.qEn}
                            </p>
                            <p className="text-cream/75">
                              <span className="font-bold tracking-wide text-gold-soft">{t("metoDiagDocLabel")} · </span>
                              {isId ? f.docId : f.docEn}
                            </p>
                            <p className="rounded-lg border border-red-900/40 bg-red-950/25 p-2.5 text-cream/75">
                              <span className="font-bold tracking-wide text-red-300/90">{t("metoDiagFailLabel")} · </span>
                              {isId ? f.failId : f.failEn}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ 5 TINGKAT DOKUMEN + PEMBEDA (TERANG) ============ */}
      <section className="bg-background py-20 sm:py-24" aria-labelledby="umea-docs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={t("metoDocsKicker")}
            title={t("metoDocsTitle")}
            sub={t("metoDocsSub")}
          />

          <Stagger className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {UMEA_DOC_TIERS.map((d) => (
              <StaggerItem key={d.id}>
                <div className="group flex h-full flex-col rounded-3xl border border-ink/10 bg-card p-6 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lg">
                  <p className="font-display text-3xl font-black text-primary">{d.id}</p>
                  <p className="mt-1 text-[11px] font-bold tracking-widest text-ink/55 uppercase">
                    {d.docs} dokumen
                  </p>
                  <h3 className="mt-3 font-display text-base font-bold text-ink">
                    {isId ? d.nameId : d.nameEn}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[13px] leading-relaxed text-ink/75">
                    {isId ? d.descId : d.descEn}
                  </p>
                  <p className="mt-4 rounded-xl border border-gold/30 bg-gold/10 p-3 text-[12.5px] leading-relaxed text-ink/75">
                    <span className="font-bold text-primary">{t("metoDocsUpLabel")}: </span>
                    {isId ? d.upId : d.upEn}
                  </p>
                  <p className="mt-2.5 text-[12.5px] leading-relaxed text-ink/70">
                    <span className="font-bold text-primary">{t("metoDocsSampleLabel")}: </span>
                    {isId ? d.sampleId : d.sampleEn}
                  </p>
                  <p className="mt-4 border-t border-ink/10 pt-3 text-xs text-ink/65">
                    <span className="font-semibold text-primary/90">{t("metoDocsFor")}: </span>
                    {isId ? d.forWhomId : d.forWhomEn}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ============ MESIN UMI™ — 6 TAHAP (PITA GELAP) ============ */}
      <section className="section-deep relative py-20 sm:py-24" aria-labelledby="umea-engine">
        <div className="pattern-lines pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={t("metoEngineKicker")}
            title={t("metoEngineTitle")}
            sub={t("metoEngineSub")}
            dark
          />

          <Stagger className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {UMEA_ENGINE_STEPS.map((s, i) => {
              const Icon = ENGINE_ICONS[i] ?? Workflow;
              return (
                <StaggerItem key={s.no}>
                  <div className="flex h-full gap-4 rounded-2xl border border-gold/25 bg-deep/70 p-5 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-gold/55">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/40 bg-gold/12 text-gold-soft">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="flex items-center gap-2 font-display text-[15px] font-bold text-cream">
                        <span className="text-gold-soft">{s.no}.</span>
                        {isId ? s.stepId : s.stepEn}
                      </p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-cream/75">
                        {isId ? s.descId : s.descEn}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* ============ UMI BANDS TERPERINCI + CTA (TERANG) ============ */}
      <section className="bg-background py-20 sm:py-24" aria-labelledby="umea-umi">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={t("metoUmiKicker")}
            title={t("metoUmiTitle")}
            sub={t("metoUmiSub")}
          />

          <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {UMI_BANDS.map((b, i) => (
              <Reveal key={b.code} delay={i * 0.04}>
                <div className="card-lux flex h-full flex-col rounded-2xl p-5 transition-transform duration-500 hover:-translate-y-1">
                  <div className="flex items-center justify-between">
                    <p className="font-display text-2xl font-black text-primary">
                      {b.min}
                      {b.max === 100 ? "+" : `–${b.max}`}
                    </p>
                    <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold tracking-widest text-primary/80 uppercase">
                      {b.code}
                    </span>
                  </div>
                  <p className="mt-1 font-display text-sm font-bold text-ink">
                    {isId ? b.nameId : b.nameEn}
                  </p>
                  <p className="mt-3 flex-1 text-[12.5px] leading-relaxed text-ink/75">
                    <span className="font-bold text-primary">{t("metoBandDiagLabel")}: </span>
                    {isId ? b.diagId : b.diagEn}
                  </p>
                  <p className="mt-2.5 text-[12.5px] leading-relaxed text-ink/75">
                    <span className="font-bold text-primary">{t("metoBandDoLabel")}: </span>
                    {isId ? b.doId : b.doEn}
                  </p>
                  <p className="mt-3 flex items-center gap-1.5 border-t border-ink/10 pt-3 text-[11px] font-semibold text-primary/85">
                    <Milestone className="h-3.5 w-3.5" aria-hidden="true" />
                    {t("metoBandLvLabel")}: {b.lv}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 3 PRINSIP ABADI Z (PITA GELAP) + CTA ============ */}
      <section className="section-deep relative py-20 sm:py-24" aria-labelledby="umea-principles">
        <div className="pattern-dots pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={t("metoPrinKicker")}
            title={t("metoPrinTitle")}
            sub={t("metoPrinSub")}
            dark
          />

          <Stagger className="mt-14 grid gap-5 md:grid-cols-3">
            {UMEA_PRINCIPLES.map((p, i) => {
              const Icon = PRINCIPLE_ICONS[i];
              return (
                <StaggerItem key={p.code}>
                  <div className="h-full rounded-3xl border border-gold/25 bg-deep/70 p-7 backdrop-blur transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/60">
                    <div className="flex items-center gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/40 bg-gold/12 text-gold-soft">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-display text-lg font-black tracking-wide text-gradient-gold">
                          Z-{p.code.slice(1)} · {isId ? p.titleId : p.titleEn}
                        </p>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-cream/80">{isId ? p.bodyId : p.bodyEn}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* ============ CTA ke /asesmen + DISCLAIMER (TERANG) ============ */}
      <section className="bg-background py-20 sm:py-24" aria-labelledby="umea-cta">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl">
            <div className="ornament-frame rounded-3xl p-8 text-center sm:p-12">
              <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                {t("metoCtaTitle")}
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink/70 sm:text-base">
                {t("metoCtaSub")}
              </p>
              <Button
                asChild
                size="lg"
                className="btn-shine mt-7 rounded-full bg-primary px-8 font-bold text-gold-soft shadow-lg shadow-primary/25"
              >
                <Link href="/asesmen">
                  {t("metoCtaBtn")}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </Reveal>

          <Reveal className="mx-auto mt-10 max-w-3xl">
            <p className="flex gap-2.5 rounded-2xl border border-gold/40 bg-gold/10 p-4 text-[12px] leading-relaxed text-ink/70">
              <AlertTriangle className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              {t("metoDisclaimer")}
            </p>
          </Reveal>
        </div>
      </section>
    </article>
  );
}
