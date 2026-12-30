import type { Booking } from '../fr/booking.ts';

const booking: Booking = {
  meta: {
    title: 'Book a 30-minute call - Codelli',
    description:
      'Thirty minutes with the founder to find out whether AI can help you. Free, in English, French or Dutch.',
  },
  title: '30 minutes to talk it through',
  text: 'You tell us what costs you money. Cem tells you whether AI can help, and at what price.',
  calendar: {
    title: 'Pick a time',
    duration: 'Free, by video call, in English, French or Dutch.',
    open: 'See available times',
    note: 'Calendar provided by Calendly.',
    frame: 'Appointment calendar',
    outside: 'Calendar not showing? Open it in a new tab.',
  },
  form: {
    title: 'Or write to us',
    name: 'Your name',
    email: 'Your email',
    message: 'What is costing you money?',
    trap: 'Leave this empty',
    send: 'Send',
    sending: 'Sending',
    errors: {
      name: 'Please enter your name.',
      email: 'This email address looks incomplete.',
      message: 'Tell us in one sentence.',
    },
    sent: 'Received. Cem will answer you personally.',
    failed: 'Your message was not sent. Try again, or write to tekelli.cem@outlook.com.',
    privacy: 'Your data',
  },
};
export default booking;
