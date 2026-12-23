import type { APIRoute } from 'astro';
import { ROUTES, url } from '../i18n';
export const GET: APIRoute = ({ site }) => {
  const abs = (p: string) => new URL(url(p), site).href;
  const keys = ['home', 'detail', 'appt'] as const;
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${keys.flatMap((k) => (['tr', 'en'] as const).map((l) => `  <url>
    <loc>${abs(ROUTES[l][k])}</loc>
    <lastmod>2026-12-23</lastmod>
    <xhtml:link rel="alternate" hreflang="tr" href="${abs(ROUTES.tr[k])}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${abs(ROUTES.en[k])}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(ROUTES.tr[k])}"/>
  </url>`)).join('\n')}
</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
