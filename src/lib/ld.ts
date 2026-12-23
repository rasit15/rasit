// schema.org yapılandırılmış verileri (JSON-LD)
import { DICT, ROUTES, url, TEL, EPOSTA, type Lang } from '../i18n';
const abs = (site: URL, p: string) => new URL(url(p), site).href;
export const siteLd = (lang: Lang, site: URL) => ({
  '@context': 'https://schema.org', '@type': 'WebSite', name: 'Mine', url: abs(site, ROUTES[lang].home), inLanguage: lang,
});
export const clinicLd = (lang: Lang, site: URL) => {
  const d = DICT[lang];
  return {
    '@context': 'https://schema.org', '@type': 'Dentist', '@id': abs(site, '/#klinik'), name: lang === 'tr' ? 'Mine Akıllı Diş Kliniği' : 'Mine Smart Dental Clinic',
    description: d.home.description, url: abs(site, ROUTES[lang].home), image: abs(site, `/og/anasayfa-${lang}.jpg`), logo: abs(site, '/apple-touch-icon.png'),
    telephone: TEL, email: EPOSTA, priceRange: '₺₺', currenciesAccepted: 'TRY',
    address: { '@type': 'PostalAddress', streetAddress: lang === 'tr' ? 'Çiçek Sokak No 12' : '12 Cicek Street', addressLocality: 'İstanbul', addressCountry: 'TR' },
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '20:00' }],
    availableLanguage: ['tr', 'en'],
    employee: d.doctors.map(([n, b]) => ({ '@type': 'Person', name: n, jobTitle: b })),
    makesOffer: { '@type': 'Offer', itemOffered: { '@type': 'MedicalProcedure', name: d.treatments.tarama }, price: '950', priceCurrency: 'TRY' },
    potentialAction: { '@type': 'ReserveAction', target: abs(site, ROUTES[lang].appt) },
  };
};
export const crumbLd = (site: URL, items: [string, string][]) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: abs(site, p) })),
});
export const faqLd = (qa: string[][]) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});
export const procLd = (lang: Lang, site: URL) => {
  const d = DICT[lang].detail;
  return { '@context': 'https://schema.org', '@type': 'MedicalWebPage', name: d.mobileTitle, description: d.description, url: abs(site, ROUTES[lang].detail), inLanguage: lang,
    about: { '@type': 'MedicalProcedure', name: d.mobileTitle, procedureType: 'https://schema.org/NoninvasiveProcedure', howPerformed: d.lead },
    offers: { '@type': 'Offer', price: '950', priceCurrency: 'TRY' } };
};
