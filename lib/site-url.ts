// Абсолютный адрес сайта для Open Graph и canonical: задаётся вручную (NEXT_PUBLIC_SITE_URL),
// автоматически на GitHub Pages (workflow) и на Vercel (VERCEL_PROJECT_PRODUCTION_URL).
// Уже включает подпапку GitHub Pages, поэтому пути в метаданных указываются без basePath.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "")
).replace(/\/+$/, "");
