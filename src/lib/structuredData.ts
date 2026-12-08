import { SITE_URL, PATHS } from '../routes';
import { findServicePage } from '../data/servicePages';

// Page-specific JSON-LD, injected into the prerendered <head> by scripts/prerender.mjs.
// The ProfessionalService node itself lives in index.html (on every page) under BUSINESS_ID.
export const BUSINESS_ID = `${SITE_URL}/#business`;

const AREA_SERVED = [
  { '@type': 'City', name: 'Brno' },
  { '@type': 'AdministrativeArea', name: 'Jihomoravský kraj' },
];
// Development work is done remotely for clients anywhere in the country; on-site IT service stays local.
const AREA_SERVED_REMOTE = [...AREA_SERVED, { '@type': 'Country', name: 'Česká republika' }];

// The LinkedIn profile linked on /marek (slug percent-encoded, as schema.org expects a plain URL).
const MAREK_LINKEDIN = 'https://www.linkedin.com/in/marek-hladk%C3%BD';

function personMarek(): object {
  const url = `${SITE_URL}${PATHS.marek}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${url}#person`,
    name: 'Marek Hladký',
    jobTitle: 'Vývojář webů a IT specialista',
    url,
    image: `${SITE_URL}/personalpage/marek-800.webp`,
    worksFor: { '@id': BUSINESS_ID },
    sameAs: [MAREK_LINKEDIN],
  };
}

export function structuredDataFor(path: string): object[] {
  if (path === PATHS.marek) return [personMarek()];
  const page = findServicePage(path);
  if (!page) return [];
  const url = `${SITE_URL}${page.path}`;

  const service: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: page.h1,
    serviceType: page.name,
    description: page.seoDescription,
    url,
    provider: { '@id': BUSINESS_ID },
    areaServed: page.priceList ? AREA_SERVED : AREA_SERVED_REMOTE,
  };
  if (page.minPrice) {
    service.offers = {
      '@type': 'Offer',
      url,
      priceSpecification: { '@type': 'PriceSpecification', minPrice: page.minPrice, priceCurrency: 'CZK' },
    };
  }

  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Úvod', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Služby', item: `${SITE_URL}${PATHS.services}` },
      { '@type': 'ListItem', position: 3, name: page.name, item: url },
    ],
  };

  return [service, breadcrumbs];
}
