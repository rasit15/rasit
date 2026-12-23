import type { APIRoute } from 'astro';
import { ROUTES, url, DICT, TEL_GOR, EPOSTA } from '../i18n';
// llms.txt: yapay zekâ arama motorları için sitenin özeti (https://llmstxt.org)
export const GET: APIRoute = ({ site }) => {
  const a = (p: string) => new URL(url(p), site).href;
  const tr = DICT.tr, en = DICT.en;
  return new Response(`# Mine Akıllı Diş Kliniği (Mine Smart Dental Clinic)

> İstanbul'da 3D ağız taraması ile çalışan kurgusal bir diş kliniğinin Türkçe ve İngilizce web sitesi. Bir üniversite öğrenci projesidir; gerçek bir sağlık hizmeti sunmaz.
> A Turkish and English website for a fictional dental clinic in Istanbul built around 3D intraoral scanning. This is a university student project, not a real healthcare provider.

Önemli bilgiler / Key facts:
- 3D ağız taraması 3 dakika sürer, ölçü macunu kullanılmaz, radyasyon içermez. Muayene ile birlikte 950 TL.
- Her hastanın 32 dişi "diş kartı" adlı dijital kartta tutulur.
- Çalışma saatleri: ${tr.footer.hours}. Telefon: ${TEL_GOR}. E-posta: ${EPOSTA}. Adres: ${tr.footer.address}.
- Hekimler: ${tr.doctors.map(([n, b]) => `${n} (${b})`).join(', ')}.

## Türkçe sayfalar
- [Ana sayfa](${a(ROUTES.tr.home)}): ${tr.home.description}
- [3D ağız taraması](${a(ROUTES.tr.detail)}): ${tr.detail.description}
- [Randevu ve iletişim](${a(ROUTES.tr.appt)}): ${tr.appt.description}

## English pages
- [Home](${a(ROUTES.en.home)}): ${en.home.description}
- [3D intraoral scan](${a(ROUTES.en.detail)}): ${en.detail.description}
- [Book a visit and contact](${a(ROUTES.en.appt)}): ${en.appt.description}

## Sık sorulanlar / FAQ
${tr.detail.faq.items.map(([q, x]) => `- ${q} ${x}`).join('\n')}
${en.detail.faq.items.map(([q, x]) => `- ${q} ${x}`).join('\n')}
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
