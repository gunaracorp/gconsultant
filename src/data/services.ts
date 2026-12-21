import { CATEGORIES, type Service, type ServiceCategory } from "./services-types";
import { SERVICES_A } from "./services-a";
import { SERVICES_B } from "./services-b";
import { SERVICES_IATA } from "./services-iata";

export type { Service, ServiceCategory, ServiceFaq } from "./services-types";
export { CATEGORIES } from "./services-types";

export const SERVICES: Service[] = [...SERVICES_A, ...SERVICES_B, ...SERVICES_IATA];

export const SERVICE_COUNT = SERVICES.length;
export const SERVICE_SLUGS = SERVICES.map((s) => s.slug);

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getCategory(id: string): ServiceCategory | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

export function servicesByCategory(catId: string): Service[] {
  return SERVICES.filter((s) => s.cat === catId);
}

export function relatedServices(service: Service, limit = 4): Service[] {
  const same = SERVICES.filter((s) => s.cat === service.cat && s.slug !== service.slug);
  return same.slice(0, limit);
}

/** Valid: setiap service harus punya kategori & slug unik & konten lengkap */
export function validateServices(): string[] {
  const errors: string[] = [];
  const seen = new Set<string>();
  for (const s of SERVICES) {
    if (seen.has(s.slug)) errors.push(`Duplicate slug: ${s.slug}`);
    seen.add(s.slug);
    if (!getCategory(s.cat)) errors.push(`Unknown category: ${s.slug} → ${s.cat}`);
    if (!s.keywords?.length) errors.push(`No keywords: ${s.slug}`);
    if (!s.faq?.length) errors.push(`No FAQ: ${s.slug}`);
  }
  return errors;
}

/* ============================================================
 * KATALOG LENGKAP — integrasi 500 layanan (v3.2.0)
 * Dua tier: SERVICES (50 unggulan, halaman detail penuh bilingual)
 * + KATALOG (500, harga resmi & diskon). Total 550 layanan aktif.
 * ============================================================ */
import { KATALOG, getCatalog, catalogBySub, KATALOG_COUNT, type CatalogItem } from "./katalog";
import { getCatalogSub, getCatalogKat, SUB_ALL, type CatalogSub, type CatalogKat } from "./katalog-meta";
import {
  KATALOG2026,
  K2026_COUNT,
  getInti2026,
  INTI2026_BY_KODE,
  type Item2026,
} from "./katalog-2026";
import { WILAYAH2026, W2026_COUNT, getWilayah2026 } from "./katalog-2026-wilayah";

export { KATALOG, getCatalog, catalogBySub, KATALOG_COUNT } from "./katalog";
export type { CatalogItem } from "./katalog";
export { getCatalogSub, getCatalogKat, SUB_ALL } from "./katalog-meta";
export type { CatalogSub, CatalogKat } from "./katalog-meta";
export { KATALOG2026, K2026_COUNT, INTI2026_BY_KODE, type Item2026 } from "./katalog-2026";
export { WILAYAH2026, W2026_COUNT } from "./katalog-2026-wilayah";
export { GROUPS26, getSub2026 } from "./katalog-2026-meta";

/** Total seluruh layanan aktif GConsultant (unggulan + katalog + katalog 2026). */
export const ALL_COUNT = SERVICES.length + KATALOG_COUNT + K2026_COUNT + W2026_COUNT;

/** Format harga Rupiah: 3380000 → "Rp 3.380.000" */
export function formatRp(n: number): string {
  return "Rp " + n.toLocaleString("id-ID");
}

/** Hasil resolusi tier Katalog 2026: konten lengkap inti atau join induk-wilayah. */
export interface Resolved2026 {
  item: Item2026;
  wilayah?: { provinsi: string; provinsiSlug: string };
}

/** Konten halaman wilayah = konten induk + penyesuaian provinsi (renderer 2026). */
export function resolve2026(slug: string): Resolved2026 | undefined {
  const i = getInti2026(slug);
  if (i) return { item: i };
  const w = getWilayah2026(slug);
  if (!w) return undefined;
  const p = INTI2026_BY_KODE[w.parentKode];
  if (!p) return undefined;
  const item: Item2026 = {
    ...p,
    slug: w.slug,
    kode: w.kode,
    nama: w.nama,
    catCode: w.catCode,
    subCode: w.subCode,
    harga: w.harga,
    diskon: w.diskon,
    hargaDiskon: w.hargaDiskon,
    hemat: w.hemat,
    descId: w.descId,
    seoTitle: `${w.nama} | GConsultant`,
    metaDesc: `${p.metaDesc} Melayani ${w.provinsi} dan sekitarnya.`,
    ringkasan: `${p.ringkasan} Layanan wilayah mencakup pendampingan di ${w.provinsi} dengan koordinasi instansi daerah setempat.`,
    lingkupId: [
      ...p.lingkupId,
      `Koordinasi kantor instansi cabang daerah di ${w.provinsi} bila jalur provinsi diperlukan`,
    ],
    estimasi: `${p.estimasi} Untuk wilayah ${w.provinsi}, waktu dapat berbeda tergantung instansi daerah.`,
  };
  return { item, wilayah: { provinsi: w.provinsi, provinsiSlug: w.provinsiSlug } };
}

/**
 * Resolver union: cari slug di layanan unggulan dahulu, lalu katalog, lalu
 * Katalog 2026 (inti & wilayah). `kind` menentukan renderer halaman detail.
 */
export function resolveAnySlug(
  slug: string
): { kind: "featured"; service: Service } | { kind: "catalog"; item: CatalogItem } | { kind: "k2026"; item: Item2026; wilayah?: { provinsi: string; provinsiSlug: string } } | undefined {
  const svc = getService(slug);
  if (svc) return { kind: "featured", service: svc };
  const item = getCatalog(slug);
  if (item) return { kind: "catalog", item };
  const r26 = resolve2026(slug);
  if (r26) return { kind: "k2026", item: r26.item, wilayah: r26.wilayah };
  return undefined;
}

/** Semua slug aktif untuk sitemap & validasi (unggulan + katalog + katalog 2026). */
export function allSlugs(): string[] {
  return [
    ...SERVICE_SLUGS,
    ...KATALOG.map((k) => k.slug),
    ...KATALOG2026.map((k) => k.slug),
    ...WILAYAH2026.map((k) => k.slug),
  ];
}

/** Validasi anti-bentrokan slug lintas tier + kelengkapan meta katalog. */
export function validateAllSlugs(): string[] {
  const errors = validateServices();
  const seen = new Set(SERVICE_SLUGS);
  for (const k of KATALOG) {
    if (seen.has(k.slug)) errors.push(`Slug bentrok featured/katalog: ${k.slug}`);
    seen.add(k.slug);
    if (!getCatalogSub(k.subCode)) errors.push(`Sub meta hilang: ${k.subCode} (${k.slug})`);
    if (!getCatalogKat(k.catCode)) errors.push(`Kategori meta hilang: ${k.catCode} (${k.slug})`);
  }
  for (const k of [...KATALOG2026, ...WILAYAH2026]) {
    if (seen.has(k.slug)) errors.push(`Slug bentrok tier sebelumnya: ${k.slug}`);
    seen.add(k.slug);
    if (!getSub2026(k.subCode)) errors.push(`Grup G26 hilang: ${k.subCode} (${k.slug})`);
  }
  for (const k of WILAYAH2026) {
    if (!INTI2026_BY_KODE[k.parentKode]) errors.push(`Induk wilayah hilang: ${k.parentKode} (${k.slug})`);
  }
  return errors;
}
