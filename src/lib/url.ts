/**
 * The site's public address, used for share cards, the sitemap and canonical
 * links. Vercel fills in VERCEL_PROJECT_PRODUCTION_URL by itself, so setting
 * NEXT_PUBLIC_SITE_URL is only needed to override it.
 */
export function siteUrl(): string {
  const own = process.env.NEXT_PUBLIC_SITE_URL;
  if (own) return own.replace(/\/+$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;

  return "http://localhost:3000";
}
