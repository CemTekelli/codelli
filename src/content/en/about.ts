import type { About } from '../fr/about.ts';

const about: About = {
  meta: {
    title: 'Cem Tekelli, founder of Codelli',
    description:
      'You talk to the person who builds it. Cem Tekelli designs and launches AI systems for Belgian companies, from Brussels.',
  },
  title: 'You talk to the person who builds it',
  text: 'Cem Tekelli founded Codelli in Brussels. He designs, develops and launches every system himself. No subcontracting.',
  job: 'Founder of Codelli',
  before: {
    title: 'Before Codelli, five years at IBM, DXC Technology and RTBF',
    text: 'For clients in insurance, laboratories, energy and media.',
  },
  principles: {
    title: 'How we work',
    items: [
      { name: 'You stay in control', text: 'The system prepares, you approve whatever commits the company.' },
      { name: 'Nothing to relearn', text: 'It goes into the tools your team already uses.' },
      { name: 'Everything in writing', text: 'Scope, price and date are set before we begin.' },
    ],
  },
  noctix: {
    title: 'Noctix, our own product',
    text: 'A complete ticketing platform, designed and developed by Codelli. In development.',
    ticket: 'Your ticket',
    ticketNote: 'Demonstration',
  },
};
export default about;
