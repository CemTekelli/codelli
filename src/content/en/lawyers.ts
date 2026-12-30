import type { Lawyers } from '../fr/lawyers.ts';

const lawyers: Lawyers = {
  meta: {
    title: 'AI for law firms: mail and deadlines - Codelli',
    description:
      'AI reads your firm’s mail, files it and flags deadlines missing from the diary. You approve everything. Pilot programme.',
  },
  trade: 'Law firms',
  status: 'Pilot programme',
  title: 'Your mail read, your deadlines watched',
  text: 'AI files every letter and flags the dates missing from your diary.',
  tryIt: 'Try it',
  letter: { title: 'Letter', label: 'Submissions due by', tag: 'Not in the diary' },
  stage: {
    title: 'Three letters, this morning',
    steps: { arrives: 'Something arrives', prepares: 'AI prepares', decides: 'You decide' },
    again: 'Start again',
    note: 'Fictional examples',
    items: [
      {
        tab: 'A deadline slips by',
        from: 'Court registry',
        meta: '9:02 am',
        text: 'Dear Counsel, <mark>your submissions are due no later than {{53|full}}</mark>.',
        checks: [
          { text: 'Renard file', bad: false },
          { text: 'This date is not in your diary', bad: true },
        ],
        draft: '{{53|day}}: Renard submissions. Reminder two weeks before.',
        ask: 'Add it to the diary?',
        yes: 'Yes',
        no: 'No',
        doneYes: 'Added, with a reminder.',
        doneNo: 'Nothing was added.',
      },
      {
        tab: 'An exhibit is missing',
        from: 'Maître Dubois',
        meta: '8:47 am',
        text: 'Dear Colleague, please find enclosed <mark>my exhibits 1 to 14</mark>.',
        checks: [
          { text: 'Lemaire file', bad: false },
          { text: 'Exhibit 9 is not attached', bad: true },
        ],
        draft: 'Dear Colleague, exhibit 9 is missing from your letter.',
        ask: 'Ask for it?',
        yes: 'Yes',
        no: 'No',
        doneYes: 'Request sent.',
        doneNo: 'Nothing was sent.',
      },
      {
        tab: 'Two appointments clash',
        from: 'Court-appointed expert',
        meta: '8:30 am',
        text: 'Dear Counsel, the expert meeting will take place <mark>on {{22|day}} at 10 am</mark>.',
        checks: [
          { text: 'Vasseur file', bad: false },
          { text: 'You have a hearing at 9:30 am', bad: true },
        ],
        draft: 'Dear Expert, may I suggest two other dates?',
        ask: 'Ask for another date?',
        yes: 'Yes',
        no: 'No',
        doneYes: 'Request sent.',
        doneNo: 'Nothing was sent.',
      },
    ],
  },
  limits: {
    title: 'What it never does',
    items: [
      { name: 'Give advice', text: 'The law remains your profession.' },
      { name: 'Send on its own', text: 'Nothing goes out without your approval.' },
      { name: 'Delete', text: 'No letter is ever erased.' },
    ],
  },
  pilot: {
    title: 'Join the pilot',
    text: 'The price, the duration and how your data is handled are set in writing before any access to a file.',
  },
};
export default lawyers;
