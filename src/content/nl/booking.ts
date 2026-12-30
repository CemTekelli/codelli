import type { Booking } from '../fr/booking.ts';

const booking: Booking = {
  meta: {
    title: 'Plan een gesprek van 30 minuten - Codelli',
    description:
      'Dertig minuten met de oprichter om te weten of AI u kan helpen. Gratis, in het Nederlands, het Frans of het Engels.',
  },
  title: '30 minuten om erover te praten',
  text: 'U vertelt wat u veel geld kost. Cem zegt of AI kan helpen, en tegen welke prijs.',
  calendar: {
    title: 'Kies een moment',
    duration: 'Gratis, via videogesprek, in het Nederlands, het Frans of het Engels.',
    open: 'Bekijk de vrije momenten',
    note: 'Kalender van Calendly.',
    frame: 'Kalender voor een afspraak',
    outside: 'Ziet u de kalender niet? Open hem in een nieuw tabblad.',
  },
  form: {
    title: 'Of schrijf ons',
    name: 'Uw naam',
    email: 'Uw e-mailadres',
    message: 'Wat kost u veel geld?',
    trap: 'Niet invullen',
    send: 'Versturen',
    sending: 'Bezig met versturen',
    errors: {
      name: 'Vul uw naam in.',
      email: 'Dit e-mailadres lijkt niet volledig.',
      message: 'Vertel het ons in één zin.',
    },
    sent: 'Goed ontvangen. Cem antwoordt u persoonlijk.',
    failed: 'Uw bericht is niet vertrokken. Probeer opnieuw, of schrijf naar tekelli.cem@outlook.com.',
    privacy: 'Uw gegevens',
  },
};
export default booking;
