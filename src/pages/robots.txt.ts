import type { APIRoute } from 'astro';
import { url } from '../i18n';
export const GET: APIRoute = ({ site }) => new Response(`User-agent: *
Allow: /

# Yapay zekâ tarayıcıları da içeriği okuyabilir
User-agent: GPTBot
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: PerplexityBot
Allow: /

Sitemap: ${new URL(url('/sitemap.xml'), site).href}
`);
