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
  closing: { title: 'Shall we talk about your problem?', text: '30 minutes, free.', city: 'Brussels' },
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
    text: 'May we count your visit?',
    more: 'Find out more',
    accept: 'Accept',
    refuse: 'Decline',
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
    diagnosis: { name: 'Diagnosis', short: 'Three problems studied at your company, each with a figure. Deducted if you go ahead within 3 months.' },
    automation: { name: 'Automation', short: 'AI for one problem, connected to your tools.' },
    system: { name: 'Business system', short: 'Several problems connected, with your own screen.' },
    care: { name: 'Follow-up of an automation', short: 'We monitor and improve your AI. AI usage and hosting are extra, charged at cost.' },
    systemCare: { name: 'Follow-up of a business system', short: 'We monitor and improve the whole. AI usage and hosting are extra, charged at cost.' },
  },
};
export default site;
