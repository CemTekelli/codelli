import type { Site } from '../fr/site.ts';

const site: Site = {
  skip: 'Naar de inhoud',
  home: 'Codelli, startpagina',
  nav: {
    label: 'Hoofdmenu',
    examples: 'Voorbeelden',
    prices: 'Prijzen',
    lawyers: 'Advocaten',
    menu: 'Menu',
    close: 'Sluiten',
    languages: 'Taal',
  },
  book: 'Plan een gesprek',
  closing: { title: 'Praten we erover?', text: '30 minuten, gratis.', city: 'Brussel' },
  footer: {
    label: 'Voettekst',
    about: 'Over ons',
    blog: 'Blog',
    privacy: 'Privacy',
    legal: 'Wettelijke vermeldingen',
    cookies: 'Cookies',
    company: 'Codelli, KBO',
  },
  cookies: {
    label: 'Bezoekersmeting',
    text: 'Mogen we uw bezoek meetellen?',
    more: 'Meer weten',
    accept: 'Ja',
    refuse: 'Nee',
  },
  notFound: {
    title: 'Deze pagina bestaat niet meer',
    text: 'De site is veranderd, deze pagina ook.',
    back: 'Naar de startpagina',
  },
  share: { alt: 'Een rij zwart-witte dossiers, één ervan is blauw' },
  from: 'vanaf',
  perMonth: '/maand',
  offers: {
    diagnosis: { name: 'Diagnose', short: 'We zoeken waar AI u tijd bespaart.' },
    automation: { name: 'Automatisering', short: 'AI neemt één taak over.' },
    system: { name: 'Bedrijfssysteem', short: 'Meerdere taken samen, met uw eigen scherm.' },
    care: { name: 'Opvolging', short: 'We onderhouden en verbeteren uw AI.' },
  },
};
export default site;
