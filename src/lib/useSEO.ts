import { useEffect } from 'react';
import { PAGE_ROUTES, SITE_URL } from '../routes';
import { useLanguage } from '../contexts/LanguageContext';

interface SEOOptions {
  title: string;
  description: string;
  path: string;
}

// Every page's <head> is already correct in its prerendered HTML (scripts/prerender.mjs).
// This hook keeps it correct during client-side navigation and language switching, where
// the browser never fetches the next page's HTML.
export function useSEO({ title, description, path }: SEOOptions) {
  useEffect(() => {
    const url = `${SITE_URL}${path}`;
    document.title = title;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setCanonical(url);
  }, [title, description, path]);
}

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', value);
}

function setCanonical(href: string) {
  let tag = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!tag) {
    tag = document.createElement('link');
    tag.rel = 'canonical';
    document.head.appendChild(tag);
  }
  tag.href = href;
}

/** useSEO for one of the PAGE_ROUTES entries, translated into the active language. */
export function usePageSEO(path: string) {
  const { t } = useLanguage();
  const route = PAGE_ROUTES.find((r) => r.path === path);
  if (!route) throw new Error(`usePageSEO: unknown route ${path}`);
  useSEO({ title: t(route.seoTitleKey), description: t(route.seoDescriptionKey), path });
}
