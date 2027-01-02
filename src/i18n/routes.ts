/**
 * La table des adresses. Tout en dépend : pages construites, menu, canonical,
 * hreflang, sitemap et choix de la langue. Pour ajouter une page, ajouter une ligne ici.
 */
export const LANGS = ['fr', 'nl', 'en'] as const;
export type Lang = (typeof LANGS)[number];

/** Code écrit dans <html lang> et hreflang. */
export const HTML_LANG: Record<Lang, string> = { fr: 'fr-BE', nl: 'nl-BE', en: 'en' };

export type Paths = Record<Lang, string>;

export const PAGES = {
  home: { fr: '/', nl: '/nl/', en: '/en/' },
  lawyers: { fr: '/agent-avocats/', nl: '/nl/agent-advocaten/', en: '/en/law-firm-agent/' },
  about: { fr: '/cem-tekelli/', nl: '/nl/cem-tekelli/', en: '/en/cem-tekelli/' },
  booking: { fr: '/rendez-vous/', nl: '/nl/afspraak/', en: '/en/book-a-call/' },
  blog: { fr: '/blog/', nl: '/nl/blog/', en: '/en/blog/' },
  privacy: { fr: '/privacy/', nl: '/nl/privacy/', en: '/en/privacy/' },
} as const satisfies Record<string, Paths>;
export type PageKey = keyof typeof PAGES;

/** Articles : la clé est l'identifiant commun, la valeur le nom du fichier Markdown dans src/articles/<langue>/. */
export const ARTICLES = {
  hours: {
    fr: 'heures-jamais-facturees',
    nl: 'vergeten-uren-factureren',
    en: 'unbilled-hours',
  },
  agent: {
    fr: 'integrer-chatbot-ia-pme-belgique',
    nl: 'integrer-chatbot-ia-pme-belgique-nl',
    en: 'integrer-chatbot-ia-pme-belgique-en',
  },
  fastapi: {
    fr: 'fastapi-vs-nodejs-mvp-2026',
    nl: 'fastapi-vs-nodejs-mvp-2026-nl',
    en: 'fastapi-vs-nodejs-mvp-2026-en',
  },
} as const satisfies Record<string, Paths>;
export type ArticleKey = keyof typeof ARTICLES;

export const url = (page: PageKey, lang: Lang, hash = ''): string => PAGES[page][lang] + hash;

export const articlePaths = (key: ArticleKey): Paths => ({
  fr: `/blog/${ARTICLES[key].fr}/`,
  nl: `/nl/blog/${ARTICLES[key].nl}/`,
  en: `/en/blog/${ARTICLES[key].en}/`,
});

const ALL: Paths[] = [...Object.values(PAGES), ...(Object.keys(ARTICLES) as ArticleKey[]).map(articlePaths)];

/** Versions linguistiques d'une adresse, x-default compris. Rien si l'adresse n'est pas dans la table. */
export function alternates(path: string): { hreflang: string; path: string }[] | undefined {
  const paths = ALL.find((p) => LANGS.some((l) => p[l] === path));
  if (!paths) return undefined;
  return [...LANGS.map((l) => ({ hreflang: HTML_LANG[l], path: paths[l] })), { hreflang: 'x-default', path: paths.fr }];
}
