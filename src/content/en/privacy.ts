import type { Privacy } from '../fr/privacy.ts';

const privacy: Privacy = {
  meta: {
    title: 'Privacy and legal notice - Codelli',
    description: 'Who publishes this site, what data it uses, why, and how to exercise your rights.',
  },
  title: 'Privacy and legal notice',
  updated: 'Last updated: 30 December 2026',
  legal: {
    title: 'Legal notice',
    rows: [
      ['Publisher', 'Cem Tekelli, trading as Codelli'],
      ['Legal form', 'Sole proprietorship'],
      ['Company and VAT number', 'BE 1006.208.714'],
      ['Registered office', 'Brussels, Belgium'],
      ['Email', '<a href="mailto:tekelli.cem@outlook.com">tekelli.cem@outlook.com</a>'],
      ['Phone', '<a href="tel:+32472628430">+32 472 62 84 30</a>'],
      ['Responsible for publication', 'Cem Tekelli'],
      ['Site hosting', 'Netlify, Inc.'],
    ],
    text: 'The texts, images and logos on this site are protected by copyright and belong to Cem Tekelli, unless stated otherwise.',
  },
  data: {
    title: 'Your data',
    intro:
      'Cem Tekelli is the controller of your data, within the meaning of the General Data Protection Regulation (GDPR, EU 2016/679) and Belgian law.',
    collected: {
      title: 'What we receive',
      items: [
        'Your name, your email and your message, if you fill in the form',
        'The information you give Calendly, if you book a call',
        'Your visits to this site, only if you have accepted visitor statistics',
      ],
    },
    purposes: {
      title: 'Why, and on what basis',
      items: [
        '<strong>Answering your message</strong>: steps taken before a possible contract, at your request',
        '<strong>Arranging a call</strong>, with Calendly: your consent',
        '<strong>Counting visits and improving the site</strong>, with Google Analytics: your consent',
      ],
    },
    retention: {
      title: 'For how long',
      text: 'Your messages are kept for <strong>3 years</strong> after our last exchange. Visit data is kept for <strong>13 months</strong> at most.',
    },
    recipients: {
      title: 'Who has access',
      intro: 'Your data is never sold. Three suppliers process it for us:',
      items: [
        '<strong>Netlify, Inc.</strong> hosts the site and receives the form messages',
        '<strong>Calendly, LLC</strong> handles appointments',
        '<strong>Google</strong> measures visits, if you have accepted',
      ],
      note: 'These suppliers may process data outside the European Union. Transfers are covered by the European Commission’s standard contractual clauses or by the EU-US Data Privacy Framework.',
    },
    rights: {
      title: 'Your rights',
      intro: 'At any time, you can:',
      items: [
        'get a copy of your data',
        'have it corrected or deleted',
        'object to its use, or have it restricted',
        'receive it in a reusable format',
        'withdraw consent you have given',
      ],
      contact:
        'Write to <a href="mailto:tekelli.cem@outlook.com">tekelli.cem@outlook.com</a>. We answer within <strong>30 days</strong>. You can also lodge a complaint with the <a href="https://www.dataprotectionauthority.be" rel="noopener">Belgian Data Protection Authority</a>.',
    },
  },
  cookies: {
    title: 'Cookies',
    text: 'Until you have answered, this site sets no cookies and calls no outside service. You can change your mind whenever you like.',
    change: 'Review my choice',
    caption: 'What is stored on your device',
    heads: ['Name', 'Provider', 'What it is for', 'Duration'],
    rows: [
      ['codelli_cookie_consent', 'Codelli', 'Remembering your choice', '12 months'],
      ['_ga, _ga_*', 'Google Analytics', 'Counting visits, only after you agree', '13 months'],
    ],
    calendly:
      'The appointment calendar comes from Calendly. It loads only when you click “See available times” and may then set its own cookies, under Calendly’s policy.',
  },
  liability: {
    title: 'Liability',
    text: 'We keep this information up to date, without being able to guarantee that it is complete or accurate at all times. Codelli is not responsible for the content of the sites we link to.',
  },
};
export default privacy;
