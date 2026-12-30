import type { Case, Lawyers } from '../fr/lawyers.ts';

const cases: Case[] = [
  {
    from: 'Court registry',
    subject: 'Procedural timetable',
    time: '9:02 am',
    letter: [
      'Dear Counsel,',
      'The procedural timetable has been set as follows.',
      '<mark>Your submissions are due no later than {{53|long}}.</mark>',
      'The hearing will be scheduled after that date.',
    ],
    read: [
      { label: 'File', value: '1042, Renard' },
      { label: 'Deadline', value: '{{53|full}}' },
    ],
    check: [
      { label: 'File', value: 'Found by its number', bad: false },
      { label: 'Diary', value: 'This date is not in it', bad: true },
    ],
    ready: 'Letter filed under 1042. Reminder ready for {{39|day}}.',
    decision: {
      question: 'Add {{53|day}} to the diary?',
      yes: 'Add it',
      no: 'Correct the date',
      doneYes: 'Added to the diary, with a reminder two weeks before.',
      doneNo: 'The date still needs correcting. Nothing has been added.',
    },
    slot: { index: 39, text: '{{53|day}}: submissions, file 1042', keepOnNo: false },
  },
  {
    from: 'Maître Dubois',
    subject: 'Disclosure of exhibits',
    time: '8:47 am',
    letter: [
      'Dear Colleague,',
      '<mark>Please find enclosed my exhibits 1 to 14</mark> in the matter between our clients.',
      'Yours sincerely,',
    ],
    read: [
      { label: 'File', value: '918, Lemaire' },
      { label: 'Announced', value: '14 exhibits' },
    ],
    check: [
      { label: 'Received', value: '13 exhibits', bad: false },
      { label: 'Missing', value: 'Exhibit 9', bad: true },
    ],
    ready: 'The 13 exhibits are filed. The email to opposing counsel is drafted.',
    decision: {
      question: 'Ask for exhibit 9?',
      yes: 'Send the request',
      no: 'Wait',
      doneYes: 'Request sent to opposing counsel.',
      doneNo: 'Noted. The agent will remind you tomorrow.',
    },
  },
  {
    from: 'Court-appointed expert',
    subject: 'Expert meeting',
    time: '8:30 am',
    letter: [
      'Dear Counsel,',
      'You are invited to the first expert meeting.',
      '<mark>It will take place on {{22|long}} at 10 am</mark>, on site.',
    ],
    read: [
      { label: 'File', value: '871, Vasseur' },
      { label: 'Meeting', value: '{{22|day}}, 10 am' },
    ],
    check: [
      { label: 'Diary', value: 'There is a hearing at 9:30 am', bad: true },
      { label: 'Travel', value: 'No other appointment that day', bad: false },
    ],
    ready: 'The reply to the expert is drafted, with two other dates.',
    decision: {
      question: 'Ask for another date?',
      yes: 'Send the reply',
      no: 'Keep this date',
      doneYes: 'Reply sent to the expert.',
      doneNo: 'Meeting added on {{22|day}}. The conflict stays flagged.',
    },
    slot: { index: 16, text: '{{22|day}}: hearing at 9:30 am, expert meeting at 10 am', keepOnNo: true },
  },
  {
    from: 'Ms Renard',
    subject: 'Signed mandate',
    time: '8:12 am',
    letter: ['Good morning,', '<mark>Here is the signed mandate</mark>, as agreed.', 'Kind regards,'],
    read: [
      { label: 'File', value: '1042, Renard' },
      { label: 'Document', value: 'Signed mandate' },
    ],
    check: [
      { label: 'Signature', value: 'Present', bad: false },
      { label: 'Document', value: 'Expected since {{-7|day}}', bad: false },
    ],
    ready: 'Mandate filed, acknowledgement ready.',
    nothing: 'Nothing to decide. The file is up to date.',
  },
  {
    from: 'Legal publisher',
    subject: 'Subscription offer',
    time: '7:55 am',
    letter: ['Dear customer,', 'Take advantage of our current offer on all our journals.'],
    read: [
      { label: 'File', value: 'None' },
      { label: 'Type', value: 'Advertising' },
    ],
    check: [{ label: 'Client', value: 'Sender unknown to the firm', bad: false }],
    ready: 'Set aside, not deleted.',
    nothing: 'Nothing to decide. You can ignore it.',
  },
];

const lawyers: Lawyers = {
  meta: {
    title: 'AI agent for law firms: mail and deadlines - Codelli',
    description:
      'An AI agent that files your firm’s incoming mail and flags deadlines missing from the diary. You approve everything. Pilot programme.',
  },
  breadcrumb: 'Ready to use',
  trade: 'Law firms',
  status: 'Pilot programme',
  title: 'The agent that reads your mail and watches your deadlines',
  text: 'It matches each letter to the right file, compares the dates with your diary and prepares the next step. You approve before anything is sent or entered.',
  tryIt: 'Try the demo',
  letter: { title: 'Letter', label: 'Submissions due by', tag: 'Not in the diary' },
  does: {
    title: 'What it does',
    items: [
      'It matches each letter to its file.',
      'It picks out deadlines and compares them with the diary.',
      'It flags exhibits that were announced but are missing.',
      'It prepares the filing, the diary entry and the reply.',
    ],
  },
  doesNot: {
    title: 'What it does not do',
    items: ['Give legal advice.', 'Send a message without your approval.', 'Delete a letter.'],
  },
  demo: {
    title: 'Try it: five letters came in this morning',
    text: 'Open them one by one. On the left, the letter. On the right, what the agent does with it.',
    inbox: 'Received this morning',
    reads: 'It reads',
    checks: 'It checks',
    prepares: 'It prepares',
    next: 'Next letter',
    diary: 'The firm’s diary',
    diaryNote: 'In light blue: the date in the open letter.',
    note: 'Demonstration. People, files and letters are fictional.',
    cases,
  },
  pilot: {
    title: 'What the pilot includes',
    items: [
      'Installation in your mailbox, your files and your diary',
      'Tuning the agent on your own mail',
      'A single point of contact, the founder',
    ],
    card: 'Pilot programme',
    text: 'Price, duration and scope are set in writing before we begin.',
    secrecyTitle: 'Professional secrecy first',
    secrecy:
      'Before any access to a file, you receive our written answers on where your data is hosted, who can access it and how long it is kept.',
  },
  closing: 'How many letters this morning?',
};
export default lawyers;
