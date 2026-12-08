// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readBlogSitemapData, readSiteSitemapAlternates, NOINDEX_PATHS } from './src/lib/blog-sitemap.mjs';

const SITE = 'https://design.sestepa.com';

const { noindex: noindexBlog, lastmod: blogLastmod, alternates: blogAlternates, all: blogPaths } =
  readBlogSitemapData();
const siteAlternates = readSiteSitemapAlternates();
/**
 * Legacy project-slug aliases (see PROJECT_PATH_ALIASES in src/data/site-urls.ts).
 * Each of these either 301-redirects to the canonical project URL or serves 200
 * with a canonical pointing elsewhere — either way it must NOT be in the sitemap
 * (Google: submit only canonical 200 URLs). The redirects stay; only the sitemap
 * entries go. Keep in sync if PROJECT_PATH_ALIASES changes.
 */
const ALIAS_PATHS = [
  '/crestatx/',
  '/finca-garden-campos-mallorca/',
  '/seaside-house-alcudia/',
  '/es/crestatx-garden-design/',
  '/es/finca-garden-campos-mallorca/',
  '/es/casa-de-mar-alcudia/',
  '/es/paisajista-fincas-lujo-son-vida/',
  '/de/crestatx-garden-design/',
  '/de/finca-garten-campos-mallorca/',
  '/de/haus-am-meer-alcudia/',
  '/de/finca-gartengestaltung-mallorca-campos/',
  '/de/luxus-landschaftsarchitektur-mallorca-andratx/',
];

/** Every pathname that must NOT appear in the sitemap (noindex, or non-canonical alias). */
const EXCLUDE = new Set([...NOINDEX_PATHS, ...noindexBlog, ...ALIAS_PATHS]);

const pathOf = (url) => new URL(url).pathname;

// https://astro.build/config
export default defineConfig({
  site: SITE,
  build: {
    inlineStylesheets: 'auto',
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          es: 'es',
          de: 'de',
        },
      },
      // Drop noindex pages — they otherwise trip Search Console's
      // "noindexed URL submitted in sitemap".
      filter: (page) => !EXCLUDE.has(pathOf(page)),
      serialize: (item) => {
        const p = pathOf(item.url);
        // Real <lastmod> for blog posts (updatedDate ?? pubDate). Other pages
        // get none rather than a misleading per-deploy date.
        const lm = blogLastmod[p];
        if (lm) item.lastmod = lm;
        // Fix hreflang clusters: @astrojs/sitemap only auto-pairs identical
        // slugs, so blog posts and localised static/project slugs need
        // explicit (en, es, de, x-default) clusters.
        if (blogPaths.has(p)) item.links = blogAlternates[p];
        else if (siteAlternates[p]) item.links = siteAlternates[p];
        return item;
      },
    }),
  ],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'de'],
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false,
    },
  },
});
