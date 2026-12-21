import type { MetadataRoute } from "next";
import { BRAND } from "@/lib/brand";

/**
 * robots.txt dinamis (v4.1.0 — Full Power Search & AI / GEO).
 * Sumber kebenaran tunggal: BRAND.siteUrl — referensi sitemap selalu
 * sinkron dengan domain produksi tanpa perlu diedit manual.
 *
 * Dewan SEO & GEO (Generative Engine Optimization):
 * - /api/ diblokir (tanpa nilai indeks, hemat crawl budget).
 * - Seluruh crawler pencarian web (Google, Bing, Yandex, DuckDuckGo, Yahoo,
 *   Baidu, Naver, Seznam) diizinkan penuh.
 * - Seluruh crawler mesin pencari & asisten AI diizinkan EKSPLISIT satu per satu:
 *   OpenAI (GPTBot, OAI-SearchBot, ChatGPT-User), Anthropic (ClaudeBot,
 *   Claude-Web, anthropic-ai), Perplexity (PerplexityBot, Perplexity-User),
 *   Google AI (Google-Extended, Gemini/Vertex diizinkan via Googlebot),
 *   Apple (Applebot, Applebot-Extended), Amazon (Amazonbot/Alexa), Common Crawl
 *   (CCBot — korpus pelatihan & indeks), Meta (meta-externalagent), ByteDance
 *   (Bytespider), DuckDuckGo (DuckAssistBot), You.com (YouBot), Cohere,
 *   Mistral (MistralAI-User), Huawei (PetalBot), Diffbot, dan lainnya.
 * - Konten mesin-ramah: /llms.txt (ringkasan resmi) & /llms-full.txt
 *   (katalog 2.880 layanan terstruktur) — standar llmstxt.org.
 */
const SEARCH_ENGINES = [
  "Googlebot",
  "Googlebot-Image",
  "Googlebot-News",
  "Bingbot",
  "DuckDuckBot",
  "YandexBot",
  "Slurp",
  "Baiduspider",
  "Yeti",
  "naver",
  "SeznamBot",
  "Applebot",
];

const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Amazonbot",
  "CCBot",
  "Bytespider",
  "meta-externalagent",
  "meta-externalfetcher",
  "DuckAssistBot",
  "YouBot",
  "cohere-ai",
  "MistralAI-User",
  "ImagesiftBot",
  "Diffbot",
  "PetalBot",
];

export default function robots(): MetadataRoute.Robots {
  const allowAll = { allow: "/", disallow: ["/api/"] };
  return {
    rules: [
      { userAgent: "*", ...allowAll },
      ...SEARCH_ENGINES.map((userAgent) => ({ userAgent, ...allowAll })),
      ...AI_CRAWLERS.map((userAgent) => ({ userAgent, ...allowAll })),
    ],
    sitemap: `${BRAND.siteUrl}/sitemap.xml`,
    host: BRAND.siteUrl,
  };
}
