// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/config.ts';
import { alternates } from './src/i18n/routes.ts';

export default defineConfig({
  site: SITE,
  output: 'static',
  trailingSlash: 'always',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  build: { inlineStylesheets: 'always' },
  markdown: { shikiConfig: { theme: 'github-dark-default' } },
  vite: {
    build: {
      // Aucun script écrit dans la page : la politique de sécurité de netlify.toml les refuse.
      assetsInlineLimit: 0,
      // La compression CSS fusionne animation-timeline dans animation, une syntaxe que les navigateurs rejettent.
      cssMinify: false,
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      // Les versions NL et EN de chaque adresse viennent de la table src/i18n/routes.ts.
      serialize(item) {
        const links = alternates(new URL(item.url).pathname);
        return links ? { ...item, links: links.map(({ hreflang, path }) => ({ lang: hreflang, url: SITE + path })) } : item;
      },
    }),
  ],
});
