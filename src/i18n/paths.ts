import type { ArticleKey, Lang, PageKey } from './routes.ts';
import { ARTICLES, LANGS, PAGES, articlePaths } from './routes.ts';

const param = (path: string) => path.replace(/^\/|\/$/g, '') || undefined;

/**
 * Un fichier de src/pages/ par type de page, qui donne ses trois adresses.
 * Des fichiers séparés : chaque page ne porte que ses propres styles.
 */
export const pagePaths = (page: PageKey) => LANGS.map((lang) => ({ params: { path: param(PAGES[page][lang]) }, props: { lang } }));

export const articleStaticPaths = () =>
  (Object.keys(ARTICLES) as ArticleKey[]).flatMap((article) =>
    LANGS.map((lang) => ({ params: { path: param(articlePaths(article)[lang]) }, props: { lang, article } })));

export type PageProps = { lang: Lang };
export type ArticleProps = { lang: Lang; article: ArticleKey };
