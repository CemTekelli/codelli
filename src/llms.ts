/** Contenu de /llms.txt et /llms-full.txt, écrit à partir des textes du site : rien à tenir à jour à la main. */
import { getEntry } from 'astro:content';
import { COMPANY, PRICES, SITE } from './config.ts';
import type { ArticleKey, Lang, PageKey } from './i18n/routes.ts';
import { ARTICLES, LANGS, PAGES, articlePaths, url } from './i18n/routes.ts';
import { price } from './i18n/text.ts';
import { content } from './content/index.ts';

const NAMES: Record<Lang, string> = { fr: 'Français', nl: 'Nederlands', en: 'English' };
const plain = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\u00a0/g, ' ');
const list = (items: string[]) => items.map((x) => `- ${plain(x)}`).join('\n');

const prices = (lang: Lang) => {
  const { site } = content(lang);
  return list((Object.keys(PRICES) as (keyof typeof PRICES)[]).map((k) =>
    `${site.offers[k].name} : ${k === 'diagnosis' ? '' : `${site.from} `}${price(PRICES[k], lang)}${k === 'care' ? site.perMonth : ''}. ${site.offers[k].short}`));
};
const pages = (lang: Lang) => {
  const c = content(lang);
  return (Object.keys(PAGES) as PageKey[]).map((p) => `- [${plain(c[p].meta.title)}](${SITE}${url(p, lang)}): ${plain(c[p].meta.description)}`).join('\n');
};
const articles = async (lang: Lang) =>
  (await Promise.all((Object.keys(ARTICLES) as ArticleKey[]).map(async (k) => {
    const { data } = (await getEntry('articles', `${lang}/${ARTICLES[k][lang]}`))!;
    return `- [${data.title}](${SITE}${articlePaths(k)[lang]}): ${data.description}`;
  }))).join('\n');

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
    const { site, home, lawyers, custom, about, booking } = content(lang);
    const t = custom.tasks;
    return `# ${plain(home.hero.title)} (${NAMES[lang]})

${plain(home.hero.text)}

## ${plain(home.ways.title)}

### ${plain(home.ways.ready.title)}

${plain(home.ways.ready.text)} ${plain(home.ways.ready.when)} ${plain(home.ways.ready.status)}.

### ${plain(home.ways.custom.title)}

${plain(home.ways.custom.text)} ${plain(home.ways.custom.when)}

## ${plain(home.prices.title)}

${plain(home.prices.text)}

${prices(lang)}

## ${plain(lawyers.title)}

${plain(lawyers.text)} ${plain(lawyers.status)}, ${plain(lawyers.trade)}.

### ${plain(lawyers.does.title)}

${list(lawyers.does.items)}

### ${plain(lawyers.doesNot.title)}

${list(lawyers.doesNot.items)}

### ${plain(lawyers.pilot.title)}

${list(lawyers.pilot.items)}

${plain(lawyers.pilot.text)} ${plain(lawyers.pilot.secrecy)}

## ${plain(custom.title)}

${plain(custom.text)}

### ${plain(t.title)}

${list([t.sort, t.check, t.complete, t.find, t.watch].map((x) => `${x.name} : ${x.lead} ${x.text}`))}

### ${plain(custom.sectors.title)}

${plain(custom.sectors.text)}

${list(custom.sectors.rows.map((r) => `${r.name} (${r.input}) : ${r.finds}. ${r.makes}.`))}

### ${plain(custom.method.title)}

${list(custom.method.steps.map((s) => `${s.name}. ${custom.method.you} : ${s.you} ${custom.method.us} : ${s.us}`))}

## ${plain(home.faq.title)}

${home.faq.items.map((x) => `### ${plain(x.q)}\n\n${plain(x.a)}`).join('\n\n')}

## ${plain(about.title)}

${plain(about.text)} ${plain(about.before.title)}. ${plain(about.before.text)}

${list(about.principles.items.map((x) => `${x.name} : ${x.text}`))}

${plain(about.noctix.title)} : ${plain(about.noctix.text)}

## ${plain(site.book)}

${plain(booking.text)} ${plain(booking.who)}

${plain(home.proof.quote)} ${home.proof.name}, ${home.proof.role}
`;
  });
  return `${parts.join('\n---\n\n')}
---

${COMPANY.name}, BCE ${COMPANY.number}, ${plain(content('fr').site.closing.city)}

${contact}
`;
}
