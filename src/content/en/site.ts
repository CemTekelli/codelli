import type { Site } from '../fr/site.ts';

const site: Site = {
  skip: 'Skip to content',
  home: 'Codelli, home',
  nav: {
    label: 'Main',
    lawyers: 'Law firm agent',
    custom: 'Custom systems',
    prices: 'Prices',
    about: 'About',
    menu: 'Menu',
    close: 'Close',
    languages: 'Language',
  },
  book: 'Book a call',
  closing: { title: 'Which file is stuck at your company?', city: 'Brussels, Belgium' },
  footer: {
    label: 'Footer',
    blog: 'Blog',
    privacy: 'Privacy',
    legal: 'Legal notice',
    cookies: 'Cookie choices',
    company: 'Codelli, company no.',
  },
  cookies: {
    label: 'Visitor statistics',
    text: 'We count visits to this site, only if you agree.',
    more: 'Find out more',
    accept: 'Accept',
    refuse: 'Refuse',
  },
  notFound: {
    title: 'This page no longer exists',
    text: 'It may have moved when the new site went live.',
    back: 'Back to the home page',
  },
  share: { alt: 'A row of black and white files, one of them blue' },
  from: 'from',
  perMonth: '/month',
  offers: {
    diagnosis: { name: 'Diagnosis', short: 'Know where AI pays off for you, and where it does not.' },
    automation: { name: 'Automation', short: 'One complete process, in your team’s own tools.' },
    system: { name: 'Business system', short: 'Several connected steps, with an interface of your own.' },
    care: { name: 'Follow-up', short: 'The system is maintained and grows with your business.' },
  },
};
export default site;
