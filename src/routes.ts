// Single source of truth for the site's public URLs. The router, the build-time prerender
// (one static HTML file per entry) and sitemap.xml are all generated from this list.

import { SERVICE_PAGES } from './data/servicePages';

export const SITE_URL = 'https://smooth-development.com';

export const PATHS = {
  home: '/',
  services: '/sluzby',
  about: '/o-mne',
  work: '/realizace',
  contact: '/kontakt',
  audit: '/audit-webu',
  privacy: '/ochrana-osobnich-udaju',
  marek: '/marek',
} as const;

export interface PageRoute {
  path: string;
  /** Translation keys for <title> and meta description… */
  seoTitleKey?: string;
  seoDescriptionKey?: string;
  /** …or literal strings (service landing pages keep their copy in data/servicePages.ts). */
  seoTitle?: string;
  seoDescription?: string;
  sitemap: { priority: number; changefreq: 'weekly' | 'monthly' } | null;
}

export const PAGE_ROUTES: PageRoute[] = [
  { path: PATHS.home, seoTitleKey: 'seo.home.title', seoDescriptionKey: 'seo.home.description', sitemap: { priority: 1.0, changefreq: 'weekly' } },
  { path: PATHS.services, seoTitleKey: 'seo.services.title', seoDescriptionKey: 'seo.services.description', sitemap: { priority: 0.9, changefreq: 'monthly' } },
  { path: PATHS.about, seoTitleKey: 'seo.about.title', seoDescriptionKey: 'seo.about.description', sitemap: { priority: 0.7, changefreq: 'monthly' } },
  { path: PATHS.work, seoTitleKey: 'seo.made.title', seoDescriptionKey: 'seo.made.description', sitemap: { priority: 0.8, changefreq: 'monthly' } },
  { path: PATHS.contact, seoTitleKey: 'seo.contact.title', seoDescriptionKey: 'seo.contact.description', sitemap: { priority: 0.8, changefreq: 'monthly' } },
  { path: PATHS.audit, seoTitleKey: 'seo.audit.title', seoDescriptionKey: 'seo.audit.description', sitemap: { priority: 0.9, changefreq: 'monthly' } },
  { path: PATHS.privacy, seoTitleKey: 'seo.privacy.title', seoDescriptionKey: 'seo.privacy.description', sitemap: { priority: 0.2, changefreq: 'monthly' } },
  { path: PATHS.marek, seoTitleKey: 'seo.marek.title', seoDescriptionKey: 'seo.marek.description', sitemap: { priority: 0.5, changefreq: 'monthly' } },
  ...SERVICE_PAGES.map((page): PageRoute => ({
    path: page.path,
    seoTitle: page.seoTitle,
    seoDescription: page.seoDescription,
    sitemap: { priority: 0.9, changefreq: 'monthly' },
  })),
];

export const routeTitle = (r: PageRoute, t: (key: string) => string) => r.seoTitle ?? t(r.seoTitleKey ?? '');
export const routeDescription = (r: PageRoute, t: (key: string) => string) =>
  r.seoDescription ?? t(r.seoDescriptionKey ?? '');

/** Rendered into dist/404.html, which Netlify serves with HTTP 404 for any unknown URL. */
export const NOT_FOUND_ROUTE = {
  path: '/404',
  seoTitleKey: 'seo.notfound.title',
  seoDescriptionKey: 'seo.notfound.description',
};

/** Old URLs → current ones. Emitted as 301s in netlify.toml (kept in sync by hand); each points
 *  straight at the final URL, never at another redirect. */
export const LEGACY_REDIRECTS: Record<string, string> = {
  '/services': PATHS.services,
  '/about': PATHS.about,
  '/o-nas': PATHS.about,
  '/made-by-smooth': PATHS.work,
  '/contact': PATHS.contact,
};
