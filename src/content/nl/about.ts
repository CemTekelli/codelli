import type { About } from '../fr/about.ts';

const about: About = {
  meta: {
    title: 'Cem Tekelli, oprichter van Codelli',
    description:
      'U praat met wie het bouwt. Cem Tekelli ontwerpt AI-systemen voor Belgische bedrijven en neemt ze in gebruik, vanuit Brussel.',
  },
  title: 'U praat met wie het bouwt',
  text: 'Cem Tekelli richtte Codelli op in Brussel. Hij ontwerpt en ontwikkelt elk systeem en neemt het zelf in gebruik. Geen onderaanneming.',
  job: 'Oprichter van Codelli',
  before: {
    title: 'Vóór Codelli vijf jaar bij IBM, DXC Technology en RTBF',
    text: 'Voor klanten in verzekeringen, laboratoria, energie en media.',
  },
  principles: {
    title: 'Hoe we werken',
    items: [
      { name: 'U houdt de controle', text: 'Het systeem bereidt voor, u keurt goed wat het bedrijf bindt.' },
      { name: 'Niets opnieuw te leren', text: 'Het komt in de tools die uw team al gebruikt.' },
      { name: 'Alles op papier', text: 'Omvang, prijs en datum liggen vast voor we starten.' },
    ],
  },
  noctix: {
    title: 'Noctix, ons eigen product',
    text: 'Een volledig ticketplatform, ontworpen en ontwikkeld door Codelli. In ontwikkeling.',
    ticket: 'Uw ticket',
    ticketNote: 'Demonstratie',
  },
};
export default about;
