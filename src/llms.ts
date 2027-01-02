/** Contenu de /llms.txt et /llms-full.txt, écrit à partir des textes du site : rien à tenir à jour à la main. */
import { getEntry } from 'astro:content';
import { COMPANY, PRICES, SITE, fixed, monthly, type Offer } from './config.ts';
import type { ArticleKey, Lang, PageKey } from './i18n/routes.ts';
import { ARTICLES, LANGS, PAGES, articlePaths, url } from './i18n/routes.ts';
import { price } from './i18n/text.ts';
import { content } from './content/index.ts';

const NAMES: Record<Lang, string> = { fr: 'Français', nl: 'Nederlands', en: 'English' };
const plain = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\u00a0/g, ' ');
const list = (items: string[]) => items.map((x) => `- ${plain(x)}`).join('\n');

const prices = (lang: Lang) => {
  const { site } = content(lang);
  return list((Object.keys(PRICES) as Offer[]).map((k) =>
    `${site.offers[k].name} : ${fixed(k) ? '' : `${site.from} `}${price(PRICES[k], lang)}${monthly(k) ? site.perMonth : ''}. ${site.offers[k].short}`));
};
const pages = (lang: Lang) => {
  const c = content(lang);
  return (Object.keys(PAGES) as PageKey[]).map((p) => `- [${plain(c[p].meta.title)}](${SITE}${url(p, lang)}): ${plain(c[p].meta.description)}`).join('\n');
};
const articles = async (lang: Lang) =>
  (await Promise.all((Object.keys(ARTICLES) as ArticleKey[]).map(async (k) => {
    const { data } = (await getEntry('articles', `${lang}/${ARTICLES[k][lang]}`))!;
    return data.listed && `- [${data.title}](${SITE}${articlePaths(k)[lang]}): ${data.description}`;
  }))).filter(Boolean).join('\n');

const contact = `- ${COMPANY.email}\n- ${COMPANY.phone}\n- ${SITE}${url('booking', 'fr')}\n- ${COMPANY.linkedin}`;

export async function short(): Promise<string> {
  const c = content('fr');
  return `# Codelli

> ${plain(c.home.meta.description)}

${plain(c.home.hero.text)} ${plain(c.about.text)}

## Offres (prix hors TVA)

${prices('fr')}
- ${plain(c.lawyers.title)} : ${plain(c.lawyers.text)} ${c.lawyers.status}.

${(await Promise.all(LANGS.map(async (l) => `## ${NAMES[l]}\n\n${pages(l)}\n${await articles(l)}`))).join('\n\n')}

## Contact

${contact}
`;
}

export async function full(): Promise<string> {
  const parts = LANGS.map((lang) => {
    const { site, home, lawyers, about, booking } = content(lang);
    const example = (x: (typeof home.cost.items)[number]) => `${x.tab}. ${x.text} ${x.draft} ${x.ask}`;
    return `# ${plain(home.hero.title)} (${NAMES[lang]})

${plain(home.hero.text)}

## ${plain(home.cost.title)}

${list(home.cost.items.map(example))}

${plain(home.cost.note)}

## ${plain(home.path.title)}

${list(home.path.steps.map((x) => `${x.name} : ${x.text}`))}

${plain(home.path.text)}

${prices(lang)}

## ${plain(lawyers.title)}

${plain(lawyers.trade)}. ${plain(lawyers.status)}. ${plain(lawyers.text)}

### ${plain(lawyers.limits.title)}

${list(lawyers.limits.items.map((x) => `${x.name}. ${x.text}`))}

### ${plain(lawyers.pilot.title)}

${plain(lawyers.pilot.text)}

## ${plain(about.title)}

${plain(about.text)}

${list(about.rows.map((x) => `${x.name} : ${x.text}`))}

## ${plain(site.book)}

${plain(booking.text)} ${plain(booking.calendar.duration)}

${plain(home.proof.quote)} ${home.proof.name}, ${home.proof.role}. ${plain(home.proof.context)}
`;
  });
  return `${parts.join('\n---\n\n')}
---

${COMPANY.name}, BCE ${COMPANY.number}, ${plain(content('fr').site.closing.city)}

${contact}
`;
}
