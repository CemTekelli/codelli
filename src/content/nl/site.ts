import type { Site } from '../fr/site.ts';

const site: Site = {
  skip: 'Naar de inhoud',
  home: 'Codelli, startpagina',
  nav: {
    label: 'Hoofdmenu',
    lawyers: 'Agent advocaten',
    custom: 'Op maat',
    prices: 'Prijzen',
    about: 'Over ons',
    menu: 'Menu',
    close: 'Sluiten',
    languages: 'Taal',
  },
  book: 'Plan een gesprek',
  closing: { title: 'Welk dossier zit bij u vast?', city: 'Brussel, België' },
  footer: {
    label: 'Voettekst',
    blog: 'Blog',
    privacy: 'Privacy',
    legal: 'Wettelijke vermeldingen',
    cookies: 'Cookiekeuze',
    company: 'Codelli, KBO',
  },
  cookies: {
    label: 'Bezoekersmeting',
    text: 'We tellen de bezoeken aan deze site, alleen als u dat goedvindt.',
    more: 'Meer weten',
    accept: 'Aanvaarden',
    refuse: 'Weigeren',
  },
  notFound: {
    title: 'Deze pagina bestaat niet meer',
    text: 'Misschien kreeg ze met de nieuwe site een ander adres.',
    back: 'Naar de startpagina',
  },
  share: { alt: 'Een rij zwart-witte dossiers, één ervan is blauw' },
  from: 'vanaf',
  perMonth: '/maand',
  offers: {
    diagnosis: { name: 'Diagnose', short: 'Weten waar AI bij u loont, en waar ze niets oplevert.' },
    automation: { name: 'Automatisering', short: 'Eén volledig proces, in de tools van uw team.' },
    system: { name: 'Bedrijfssysteem', short: 'Meerdere stappen met elkaar verbonden, met een eigen scherm.' },
    care: { name: 'Opvolging', short: 'Het systeem blijft onderhouden en groeit mee met uw activiteit.' },
  },
};
export default site;
