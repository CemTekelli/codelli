import type { Site } from '../fr/site.ts';

const site: Site = {
  skip: 'Skip to content',
  home: 'Codelli, home',
  nav: {
    label: 'Main',
    examples: 'Examples',
    prices: 'Prices',
    lawyers: 'Law firms',
    menu: 'Menu',
    close: 'Close',
    languages: 'Language',
  },
  book: 'Book a call',
  closing: { title: 'Tell us about your problem', text: '30 minutes, free.', city: 'Brussels' },
  footer: {
    label: 'Footer',
    about: 'About',
    blog: 'Blog',
    privacy: 'Privacy',
    legal: 'Legal notice',
    cookies: 'Cookies',
    company: 'Codelli, company no.',
  },
  cookies: {
    label: 'Visitor statistics',
    text: 'May we',
    more: 'count your visit?',
    accept: 'Yes',
    refuse: 'No',
  },
  notFound: {
    title: 'This page no longer exists',
    text: 'The site has changed, and so has this page.',
    back: 'Back to the home page',
  },
  share: { alt: 'A schedule redone by AI, and one question: approve it?' },
  from: 'from',
  perMonth: '/month',
  offers: {
    diagnosis: { name: 'Assessment', short: 'Three problems studied at your company, with a figure on each one. Deducted if you go ahead within 3 months.' },
    automation: { name: 'Automation', short: 'AI for one problem, connected to the tools you already use.' },
    system: { name: 'Custom system', short: 'Several problems connected, with a screen of your own.' },
    care: { name: 'Support for one automation', short: 'We keep an eye on your AI and improve it. AI usage and hosting are extra, charged at cost.' },
    systemCare: { name: 'Support for a custom system', short: 'We keep an eye on the whole system and improve it. AI usage and hosting are extra, charged at cost.' },
  },
};
export default site;
