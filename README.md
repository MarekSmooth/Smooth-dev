# smooth-development.com

Web Smooth Development (Marek Hladký, IČO 30192994). React 18 + Vite + Tailwind, hostováno na Netlify.

## Vývoj

```bash
npm ci
npm run dev       # vývojový server (bez prerenderu)
npm run build     # produkční build do dist/ včetně prerenderu
npm run lint
```

## Jak funguje build

1. `vite build`: klientský bundle,
2. `vite build --ssr src/entry-server.tsx`: serverový render,
3. `scripts/prerender.mjs`: každou stránku z `src/routes.ts` vykreslí do `dist/<stránka>.html`
   (celý text + vlastní title/description/canonical), vytvoří `dist/404.html` a `dist/sitemap.xml`.

Netlify servíruje hotové HTML; neexistující URL dostanou 404. Staré anglické URL přesměrovává
`netlify.toml` (301).

## Kde co je

| Co | Soubor |
| --- | --- |
| Seznam stránek a URL | `src/routes.ts` |
| Texty webu | `src/i18n/texts.ts` |
| Údaje podnikatele | `src/data/business.ts` + JSON-LD v `index.html` |
| Služby | `src/data/services.tsx` |
| Reference (sekce je skrytá, dokud je seznam prázdný) | `src/data/references.ts` |
| Formuláře (Web3Forms + honeypot) | `src/lib/forms.ts` |
| OG obrázek | `scripts/og-image.html` → `npm run og-image` |
