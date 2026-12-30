import type { Booking } from '../fr/booking.ts';

const booking: Booking = {
  meta: {
    title: 'Book a 30-minute call - Codelli',
    description:
      'Thirty minutes with the founder to find out whether an AI system is worth it for you. Free, in English, French or Dutch.',
  },
  title: 'Thirty minutes to find out whether a system is worth it',
  text: 'You tell us what is stuck. We tell you whether AI can help, where to start and at what price. Sometimes the answer is no.',
  who: 'With Cem Tekelli, the founder. By video call, in English, French or Dutch. Free.',
  prepare: {
    title: 'To make the call useful',
    items: [
      'Choose the task that takes your team the most time.',
      'Note the tools the team uses today.',
      'Think of a recent case. Please do not send us confidential documents before the call.',
    ],
  },
  after: {
    title: 'And then?',
    text: 'If a system is worth it, you receive a written proposal with the scope, the price and the date. If not, we tell you during the call.',
  },
  calendar: {
    title: 'Pick a time',
    duration: '30 minutes, by video call',
    open: 'See available times',
    note: 'The calendar is provided by Calendly and loads when you click.',
    frame: 'Appointment calendar',
    outside: 'Calendar not showing? Open it in a new tab.',
  },
  form: {
    title: 'Would you rather write?',
    name: 'Your name',
    email: 'Your email',
    company: 'Your company',
    optional: 'optional',
    message: 'What is stuck?',
    trap: 'Leave this empty',
    send: 'Send',
    sending: 'Sending',
    errors: {
      name: 'Please enter your name.',
      email: 'This email address looks incomplete.',
      message: 'Tell us in one sentence what is stuck.',
    },
    sent: 'Your message has arrived. Cem will answer you personally.',
    failed: 'Your message was not sent. Try again, or write to info@codelli.tech.',
    privacy: 'What we do with your data',
  },
};
export default booking;
