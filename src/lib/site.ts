// Canonical public origin of the storefront (no trailing slash).
// Set via NEXT_PUBLIC_SITE_URL in the hosting environment (Netlify -> Site configuration -> Environment variables).
const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.NEXT_PUBLIC_BASE_URL ||
  process.env.URL ||
  'https://rasenmaherwerkzeuge.de';

export const SITE_URL = rawSiteUrl.replace(/\/+$/, '');
