import type { Home } from '../fr/home.ts';

const home: Home = {
  meta: {
    title: 'Codelli - AI for Belgian companies',
    description:
      'Codelli installs AI that handles your emails, invoices and files. You approve. For Belgian companies, in EN, FR and NL.',
  },
  hero: {
    title: 'AI prepares, you decide',
    text: 'We install AI that handles your emails, invoices and files. You approve, that’s all.',
    alt: 'A tall, messy pile of paper with a blue folder at the very bottom',
    start: { n: 17, text: 'files this morning' },
    end: { n: 1, text: 'decision for you' },
    replay: 'Replay',
  },
  stage: {
    title: 'Try an example',
    steps: { arrives: 'Something arrives', prepares: 'AI prepares', decides: 'You decide' },
    again: 'Start again',
    note: 'Fictional examples',
    items: [
      {
        tab: 'An email',
        from: 'Claire Morel',
        meta: '8:12 am',
        text: 'Hello, we will be ready <mark>on Thursday, not Tuesday</mark>. Can you move it?',
        checks: [
          { text: 'Your crew is booked on Thursday', bad: true },
          { text: 'It is free on Friday', bad: false },
        ],
        draft: 'Hello Claire, we will come on Friday at 8 am.',
        ask: 'Send this reply?',
        yes: 'Yes',
        no: 'No',
        doneYes: 'Sent. Your schedule is up to date.',
        doneNo: 'Nothing was sent.',
      },
      {
        tab: 'An invoice',
        from: 'Lambert Painting',
        meta: 'Invoice',
        rows: [
          { label: 'Painting, three rooms', value: '€1,250', mark: false },
          { label: 'Extra', value: '€320', mark: true },
          { label: 'Total', value: '€1,570', mark: false },
        ],
        checks: [
          { text: 'The signed quote said €1,250', bad: false },
          { text: 'The extra was never agreed', bad: true },
        ],
        draft: 'Hello, the €320 extra is not in the quote.',
        ask: 'Dispute the invoice?',
        yes: 'Yes',
        no: 'No',
        doneYes: 'The dispute has been sent.',
        doneNo: 'Nothing was sent.',
      },
      {
        tab: 'A file',
        from: 'Renard file',
        meta: '12 documents',
        pieces: { total: 12, missing: 8 },
        checks: [
          { text: '11 documents are in order', bad: false },
          { text: 'The insurance certificate is missing', bad: true },
        ],
        draft: 'Hello Mr Renard, we still need your certificate.',
        ask: 'Ask him for it?',
        yes: 'Yes',
        no: 'No',
        doneYes: 'Request sent.',
        doneNo: 'Nothing was sent.',
      },
    ],
  },
  how: {
    title: 'How it works',
    items: [
      { name: 'We talk', text: '30 minutes, free.' },
      { name: 'We install it', text: 'In the tools you already have.' },
      { name: 'You approve', text: 'You always have the last word.' },
    ],
  },
  prices: {
    title: 'What it costs',
    text: 'Excluding VAT. The price is set in writing before we start.',
  },
  lawyers: {
    title: 'Are you a lawyer?',
    text: 'AI reads your mail and finds the deadlines missing from your diary.',
    cta: 'Try it',
    letter: { title: 'Letter', label: 'No later than', tag: 'Not in the diary' },
  },
  proof: {
    quote: '“Codelli delivered on time, on budget, and the product works exactly as planned.”',
    name: 'Fuat Yuksel',
    role: 'Managing Director, Nautilus',
  },
};
export default home;
