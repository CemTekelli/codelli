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
  closing: { title: 'Praten we over uw probleem?', text: '30 minuten, gratis.', city: 'Brussel' },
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
    accept: 'Accepteren',
    refuse: 'Weigeren',
  },
  notFound: {
    title: 'Deze pagina bestaat niet meer',
    text: 'De site is veranderd, deze pagina ook.',
    back: 'Naar de startpagina',
  },
  share: { alt: 'Een planning die AI heeft aangepast, en één vraag: goedkeuren?' },
  from: 'vanaf',
  perMonth: '/maand',
  offers: {
    diagnosis: { name: 'Diagnose', short: 'Drie problemen bij u onderzocht, elk met een bedrag. Afgetrokken als u binnen 3 maanden verdergaat.' },
    automation: { name: 'Automatisering', short: 'AI voor één probleem, gekoppeld aan uw tools.' },
    system: { name: 'Bedrijfssysteem', short: 'Meerdere problemen gekoppeld, met uw eigen scherm.' },
    care: { name: 'Opvolging van een automatisering', short: 'We bewaken en verbeteren uw AI. AI-gebruik en hosting komen erbij, tegen kostprijs.' },
    systemCare: { name: 'Opvolging van een bedrijfssysteem', short: 'We bewaken en verbeteren het geheel. AI-gebruik en hosting komen erbij, tegen kostprijs.' },
  },
};
export default site;
