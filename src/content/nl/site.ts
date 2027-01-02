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
  closing: { title: 'Vertel ons uw probleem', text: '30 minuten, gratis.', city: 'Brussel' },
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
    text: 'Mogen we',
    more: 'uw bezoek meetellen?',
    accept: 'Ja',
    refuse: 'Nee',
  },
  notFound: {
    title: 'Deze pagina bestaat niet meer',
    text: 'De site is vernieuwd, deze pagina is verdwenen.',
    back: 'Naar de startpagina',
  },
  share: { alt: 'Een planning die AI heeft herschikt, en één vraag: goedkeuren?' },
  from: 'vanaf',
  perMonth: '/maand',
  offers: {
    diagnosis: { name: 'Doorlichting', short: 'Drie problemen onderzocht in uw bedrijf, met op elk een bedrag. Afgetrokken als u binnen 3 maanden verdergaat.' },
    automation: { name: 'Automatisering', short: 'AI voor één probleem, gekoppeld aan de software die u al gebruikt.' },
    system: { name: 'Systeem op maat', short: 'Meerdere problemen aan elkaar gekoppeld, met een eigen scherm voor uw bedrijf.' },
    care: { name: 'Opvolging van één automatisering', short: 'We houden uw AI in de gaten en verbeteren ze. AI-gebruik en hosting komen erbij, tegen kostprijs.' },
    systemCare: { name: 'Opvolging van een systeem op maat', short: 'We houden het geheel in de gaten en verbeteren het. AI-gebruik en hosting komen erbij, tegen kostprijs.' },
  },
};
export default site;
