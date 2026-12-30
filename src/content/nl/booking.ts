import type { Booking } from '../fr/booking.ts';

const booking: Booking = {
  meta: {
    title: 'Plan een gesprek van 30 minuten - Codelli',
    description:
      'Dertig minuten met de oprichter om te weten of een AI-systeem bij u zin heeft. Gratis, in het Nederlands, het Frans of het Engels.',
  },
  title: 'Dertig minuten om te weten of een systeem zin heeft',
  text: 'U vertelt wat er vastloopt. Wij zeggen of AI kan helpen, waar u begint en tegen welke prijs. Soms is het antwoord nee.',
  who: 'Met Cem Tekelli, de oprichter. Via videogesprek, in het Nederlands, het Frans of het Engels. Gratis.',
  prepare: {
    title: 'Zo haalt u er het meeste uit',
    items: [
      'Kies de taak die uw team de meeste tijd kost.',
      'Noteer welke tools het team vandaag gebruikt.',
      'Denk aan een recent geval. Stuur ons geen vertrouwelijke documenten voor het gesprek.',
    ],
  },
  after: {
    title: 'En daarna?',
    text: 'Heeft een systeem zin, dan krijgt u een schriftelijk voorstel met de omvang, de prijs en de datum. Zo niet, dan zeggen we dat tijdens het gesprek.',
  },
  calendar: {
    title: 'Kies een moment',
    duration: '30 minuten, via videogesprek',
    open: 'Bekijk de vrije momenten',
    note: 'De kalender komt van Calendly en laadt pas wanneer u klikt.',
    frame: 'Kalender voor een afspraak',
    outside: 'Ziet u de kalender niet? Open hem in een nieuw tabblad.',
  },
  form: {
    title: 'Schrijft u liever?',
    name: 'Uw naam',
    email: 'Uw e-mailadres',
    company: 'Uw bedrijf',
    optional: 'niet verplicht',
    message: 'Wat loopt er vast?',
    trap: 'Niet invullen',
    send: 'Versturen',
    sending: 'Bezig met versturen',
    errors: {
      name: 'Vul uw naam in.',
      email: 'Dit e-mailadres lijkt niet volledig.',
      message: 'Vertel ons in één zin wat er vastloopt.',
    },
    sent: 'Uw bericht is aangekomen. Cem antwoordt u persoonlijk.',
    failed: 'Uw bericht is niet vertrokken. Probeer opnieuw, of schrijf naar info@codelli.tech.',
    privacy: 'Wat we met uw gegevens doen',
  },
};
export default booking;
