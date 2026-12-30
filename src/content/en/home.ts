import type { Home } from '../fr/home.ts';

const home: Home = {
  meta: {
    title: 'Codelli - Custom AI agents for Belgian companies',
    description:
      'AI prepares, you decide. AI agents that read, check and process your documents, inside your own tools. Based in Brussels, FR, NL, EN.',
  },
  hero: {
    title: 'AI prepares, you decide',
    text: 'AI agents that read, check and process your documents, images and data, inside the tools you already use. For Belgian companies of 20 to 250 people.',
    demo: 'See the demo',
    alt: 'A row of black and white files, one of them blue',
    card: {
      label: 'Example of a decision to make',
      who: 'Your call',
      question: 'Invoice is €320 above the quote. Dispute it?',
      yes: 'Dispute',
      no: 'Pay',
      doneYes: 'The letter has gone out. The file is put away.',
      doneNo: 'The payment is scheduled. The file is put away.',
      again: 'Take the file back out',
    },
  },
  ways: {
    title: 'Two ways to work with us',
    ready: {
      title: 'Ready to use',
      text: 'An AI agent for your profession, installed in your tools.',
      when: 'For you if the problem is common in your line of work.',
      status: 'Pilot programme',
      name: 'Incoming mail and deadlines',
      detail: 'For law firms. It files every letter and flags deadlines missing from the diary.',
      cta: 'See the demo',
      letter: { title: 'Letter', label: 'No later than', tag: 'Not in the diary' },
    },
    custom: {
      title: 'Custom',
      text: 'A system built for a need that is specific to your company.',
      when: 'For you if no existing software does what you need.',
      tasksLabel: 'What you can hand over to us',
      tasks: ['Sort', 'Check', 'Complete', 'Find', 'Watch'],
      cta: 'See examples',
    },
  },
  story: {
    title: 'One case, from start to finish',
    text: 'A customer writes and two things do not add up. Here is what the agent does with it.',
    note: 'Fictional example',
    read: {
      title: 'The agent reads',
      text: 'It keeps what matters: who, what, by when.',
      from: 'Atelier Morel',
      when: '8:12 am',
      message:
        'Good morning, <mark>we will be ready on Thursday, not Tuesday</mark>. Could you <mark>move the installation</mark>? Please also add <mark>the first-floor window</mark>, which was not planned. Thank you, Claire Morel',
    },
    check: {
      title: 'It checks',
      text: 'It compares with your contract, your schedule and the signed quote.',
      rows: [
        { source: 'Contract', text: 'Can be moved up to two days before', status: 'Fine', bad: false },
        { source: 'Schedule', text: 'The crew is already booked on Thursday', status: 'Conflict', bad: true },
        { source: 'Signed quote', text: 'The first-floor window is not in it', status: 'Gap', bad: true },
      ],
    },
    prepare: {
      title: 'It prepares',
      text: 'When someone has to choose, it stops and asks you.',
      rows: [
        { name: 'Quote', text: 'Addition for one window, drafted' },
        { name: 'Reply', text: 'Email to Claire Morel, drafted' },
      ],
      question: 'Thursday is already taken. Offer Friday?',
      yes: 'Offer Friday',
      no: 'Free up Thursday',
      doneYes: 'The reply and the quote have gone out, the schedule is up to date.',
      doneNo: 'The crew has been told, the reply and the quote have gone out.',
      again: 'Back to the question',
    },
  },
  proof: {
    quote: '“Codelli delivered on time, on budget, and the product works exactly as planned.”',
    name: 'Fuat Yuksel',
    role: 'Managing Director, Nautilus',
    text: 'You talk to the founder, in English, French or Dutch. No subcontracting.',
    link: 'Who is Cem Tekelli',
  },
  prices: {
    title: 'Where to start?',
    text: 'Scope, price and date are set in writing before we begin. Prices exclude VAT.',
    link: 'See what each offer includes',
  },
  faq: {
    title: 'The questions you should ask us',
    items: [
      {
        q: 'What if the AI gets it wrong?',
        a: 'It can. That is why the system shows its sources, flags its doubts and lets you approve whatever commits the company.',
      },
      {
        q: 'Do we have to change tools?',
        a: 'No. The system goes into the ones your team already uses: email, schedule, invoicing, shared folders.',
      },
      {
        q: 'Does my team need technical skills?',
        a: 'No. Anyone who can answer an email can use it. The interface is designed with the people who will work with it.',
      },
      {
        q: 'What happens after launch?',
        a: 'A monthly follow-up maintains the system and lets it grow with your business.',
      },
    ],
  },
};
export default home;
