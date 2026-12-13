import site from '@/data/site.json';
import type { Locale } from '@/i18n/config';

const ORG_ID = `${site.url}/#organization`;
const WEBSITE_ID = `${site.url}/#website`;

export function absoluteUrl(path: string): string {
  return new URL(path, site.url).toString();
}

/** Entitas bisnis: dipakai Google (rich result lokal) & mesin AI (GEO). */
export function organizationSchema() {
  return {
    '@type': ['Organization', 'HomeAndConstructionBusiness'],
    '@id': ORG_ID,
    name: site.name,
    url: `${site.url}/`,
    logo: absoluteUrl('/logo-kanopikaca.png'),
    image: absoluteUrl('/logo-kanopikaca.png'),
    email: site.email,
    telephone: site.phoneE164,
    slogan: site.tagline.id,
    description:
      'Kanopikaca adalah brand fabrikasi dan pemasangan kanopi kaca rangka besi hollow untuk rumah, carport, ruko, dan gedung di Jabodetabek, dikerjakan di workshop sendiri. Kanopikaca juga mengerjakan railing kaca, kanopi kaca balkon, serta struktur mezzanine dan balkon rangka besi.',
    knowsAbout: [
      'Kanopi kaca',
      'Kanopi kaca rangka besi hollow',
      'Kanopi carport',
      'Kanopi kaca ruko dan gedung',
      'Railing kaca balkon',
      'Kanopi kaca balkon',
      'Mezzanine rangka besi',
      'Kaca tempered dan laminated',
      'Fabrikasi rangka besi',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: site.phoneE164,
      email: site.email,
      contactType: 'customer service',
      areaServed: 'ID',
      availableLanguage: ['id', 'en'],
    },
    // Kanopikaca adalah brand spesialis di bawah grup Inland.
    parentOrganization: {
      '@type': 'Organization',
      name: 'Inland',
      url: 'https://inland.co.id/',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    areaServed: site.areaServed.map((name) => ({ '@type': 'City', name })),
    openingHoursSpecification: site.openingHours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days.map((d) => `https://schema.org/${dayName(d)}`),
      opens: h.opens,
      closes: h.closes,
    })),
    // sameAs sengaja tidak diisi: akun media sosial saat ini milik Inland, bukan entitas Kanopikaca.
  };
}

function dayName(d: string): string {
  return (
    (
      { Mo: 'Monday', Tu: 'Tuesday', We: 'Wednesday', Th: 'Thursday', Fr: 'Friday', Sa: 'Saturday', Su: 'Sunday' } as Record<string, string>
    )[d] ?? d
  );
}

export function websiteSchema(locale: Locale) {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: site.url,
    name: site.name,
    inLanguage: locale === 'id' ? 'id-ID' : 'en',
    publisher: { '@id': ORG_ID },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export function graph(...nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}

export { ORG_ID, WEBSITE_ID };

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function serviceSchema(opts: { name: string; description: string; path: string; image?: string; locale: Locale }) {
  return {
    '@type': 'Service',
    '@id': `${absoluteUrl(opts.path)}#service`,
    name: opts.name,
    serviceType: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    ...(opts.image ? { image: opts.image } : {}),
    inLanguage: opts.locale === 'id' ? 'id-ID' : 'en',
    provider: { '@id': ORG_ID },
    areaServed: site.areaServed.map((name) => ({ '@type': 'City', name })),
  };
}
