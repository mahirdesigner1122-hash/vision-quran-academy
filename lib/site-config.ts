/**
 * Central site configuration.
 *
 * SITE_URL is the real, currently-known production domain (the live Netlify
 * URL). Update NEXT_PUBLIC_SITE_URL in your environment (or this fallback)
 * the day a custom domain is connected — every canonical URL, sitemap entry,
 * Open Graph tag, and JSON-LD reference reads from this one place.
 */
export const SITE_NAME = "Vision Quran Academy";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://visionquranacadmey.netlify.app";

/**
 * One verified description of the academy, reused everywhere (metadata,
 * Organization schema, About page) so the entity is described consistently
 * across the site. Only claims that are actually true belong here.
 */
export const SITE_DESCRIPTION =
  "Vision Quran Academy is an online Quran education academy offering one-to-one Quran Reading, Quran with Tajweed, Hifz (Quran memorization), Noorani Qaida, and Islamic Studies classes for children and adults, with flexible scheduling and a free trial class.";

export const WHATSAPP_DISPLAY_NUMBER = "+92 301 2711955";

export function absoluteUrl(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${clean === "/" ? "" : clean}`;
}
