/** Données structurées schema.org. Les prix et les coordonnées viennent de src/config.ts, les textes des contenus. */
import { COMPANY, PRICES, SITE } from './config.ts';
import type { Lang, PageKey } from './i18n/routes.ts';
import { HTML_LANG, url } from './i18n/routes.ts';
import { content } from './content/index.ts';

const ORG = `${SITE}/#codelli`;
const CEM = `${SITE}/#cem-tekelli`;
const plain = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\u00a0/g, ' ');

export const organization = (lang: Lang) => ({
  '@type': 'ProfessionalService',
  '@id': ORG,
  name: COMPANY.name,
  url: SITE + url('home', lang),
  logo: `${SITE}/icon-512.png`,
  image: `${SITE}/partage-${lang}.jpg`,
  description: plain(content(lang).home.meta.description),
  email: COMPANY.email,
  telephone: COMPANY.phone,
  vatID: `BE${COMPANY.number}`,
  address: { '@type': 'PostalAddress', addressLocality: { fr: 'Bruxelles', nl: 'Brussel', en: 'Brussels' }[lang], addressCountry: 'BE' },
  areaServed: { '@type': 'Country', name: { fr: 'Belgique', nl: 'België', en: 'Belgium' }[lang] },
  availableLanguage: ['fr', 'nl', 'en'],
  founder: { '@id': CEM },
  sameAs: [COMPANY.linkedin, COMPANY.instagram],
});

export const person = (lang: Lang) => ({
  '@type': 'Person',
  '@id': CEM,
  name: COMPANY.founder,
  jobTitle: plain(content(lang).about.job),
  url: SITE + url('about', lang),
  worksFor: { '@id': ORG },
});

export const website = (lang: Lang) => ({
  '@type': 'WebSite',
  '@id': `${SITE}/#site`,
  name: COMPANY.name,
  url: `${SITE}/`,
  inLanguage: HTML_LANG[lang],
  publisher: { '@id': ORG },
});

export function offers(lang: Lang) {
  const { offers: names } = content(lang).site;
  return (Object.keys(PRICES) as (keyof typeof PRICES)[]).map((k) => ({
    '@type': 'Service',
    name: plain(names[k].name),
    description: plain(names[k].short),
    provider: { '@id': ORG },
    areaServed: 'BE',
    offers: {
      '@type': 'Offer',
      url: SITE + url('custom', lang, '#prix'),
      priceSpecification: {
        '@type': k === 'care' ? 'UnitPriceSpecification' : 'PriceSpecification',
        ...(k === 'diagnosis' ? { price: PRICES[k] } : { minPrice: PRICES[k] }),
        ...(k === 'care' ? { unitCode: 'MON' } : {}),
        priceCurrency: 'EUR',
        valueAddedTaxIncluded: false,
      },
    },
  }));
}

export const faq = (items: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map(({ q, a }) => ({ '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: plain(a) } })),
});

export const breadcrumb = (lang: Lang, name: string, path: string, parent?: { page: PageKey; name: string }) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { name: COMPANY.name, item: SITE + url('home', lang) },
    ...(parent ? [{ name: plain(parent.name), item: SITE + url(parent.page, lang) }] : []),
    { name: plain(name), item: SITE + path },
  ].map((x, i) => ({ '@type': 'ListItem', position: i + 1, ...x })),
});

export const lawyersService = (lang: Lang) => {
  const c = content(lang).lawyers;
  return {
    '@type': 'Service',
    name: plain(c.title),
    description: plain(c.text),
    serviceType: plain(c.trade),
    provider: { '@id': ORG },
    areaServed: 'BE',
    url: SITE + url('lawyers', lang),
  };
};

export const article = (a: { title: string; description: string; path: string; lang: Lang; published: Date; modified: Date }) => ({
  '@type': 'BlogPosting',
  headline: plain(a.title),
  description: plain(a.description),
  url: SITE + a.path,
  mainEntityOfPage: SITE + a.path,
  inLanguage: HTML_LANG[a.lang],
  datePublished: a.published.toISOString().slice(0, 10),
  dateModified: a.modified.toISOString().slice(0, 10),
  image: `${SITE}/partage-${a.lang}.jpg`,
  author: { '@type': 'Person', '@id': CEM, name: COMPANY.founder, url: SITE + url('about', a.lang) },
  publisher: { '@type': 'Organization', '@id': ORG, name: COMPANY.name, logo: `${SITE}/icon-512.png` },
});
