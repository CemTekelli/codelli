import type { Case, Lawyers } from '../fr/lawyers.ts';

const cases: Case[] = [
  {
    from: 'Griffie van de rechtbank',
    subject: 'Conclusiekalender',
    time: '9.02 u.',
    letter: [
      'Meester,',
      'De conclusiekalender is als volgt vastgelegd.',
      '<mark>Uw conclusie wordt uiterlijk op {{53|long}} verwacht.</mark>',
      'De zitting wordt na die datum bepaald.',
    ],
    read: [
      { label: 'Dossier', value: '1042, Renard' },
      { label: 'Uiterste datum', value: '{{53|full}}' },
    ],
    check: [
      { label: 'Dossier', value: 'Teruggevonden via het nummer', bad: false },
      { label: 'Agenda', value: 'Deze datum staat er niet in', bad: true },
    ],
    ready: 'Brief geklasseerd in 1042. Herinnering klaar voor {{39|day}}.',
    decision: {
      question: '{{53|day}} in de agenda zetten?',
      yes: 'In de agenda',
      no: 'Datum verbeteren',
      doneYes: 'In de agenda gezet, met een herinnering twee weken vooraf.',
      doneNo: 'De datum moet nog verbeterd worden. Er is niets ingeschreven.',
    },
    slot: { index: 39, text: '{{53|day}}: conclusie, dossier 1042', keepOnNo: false },
  },
  {
    from: 'Meester Dubois',
    subject: 'Mededeling van stukken',
    time: '8.47 u.',
    letter: [
      'Waarde confrater,',
      '<mark>Hierbij deel ik u mijn stukken 1 tot 14 mee</mark> in de zaak tussen onze cliënten.',
      'Met confraternele groeten,',
    ],
    read: [
      { label: 'Dossier', value: '918, Lemaire' },
      { label: 'Aangekondigd', value: '14 stukken' },
    ],
    check: [
      { label: 'Ontvangen', value: '13 stukken', bad: false },
      { label: 'Ontbreekt', value: 'Stuk 9', bad: true },
    ],
    ready: 'De 13 stukken zijn geklasseerd. De e-mail aan de confrater is opgesteld.',
    decision: {
      question: 'Stuk 9 opvragen?',
      yes: 'Vraag versturen',
      no: 'Wachten',
      doneYes: 'Vraag verstuurd naar de confrater.',
      doneNo: 'Genoteerd. De agent herinnert u er morgen aan.',
    },
  },
  {
    from: 'Gerechtsdeskundige',
    subject: 'Installatievergadering',
    time: '8.30 u.',
    letter: [
      'Meester,',
      'Ik roep u op voor de eerste vergadering van het deskundigenonderzoek.',
      '<mark>Ze vindt plaats op {{22|long}} om 10 uur</mark>, ter plaatse.',
    ],
    read: [
      { label: 'Dossier', value: '871, Vasseur' },
      { label: 'Vergadering', value: '{{22|day}}, 10 uur' },
    ],
    check: [
      { label: 'Agenda', value: 'Er is een zitting om 9.30 uur', bad: true },
      { label: 'Verplaatsing', value: 'Geen andere afspraak die dag', bad: false },
    ],
    ready: 'Het antwoord aan de deskundige is opgesteld, met twee andere data.',
    decision: {
      question: 'Een andere datum vragen?',
      yes: 'Antwoord versturen',
      no: 'Deze datum houden',
      doneYes: 'Antwoord verstuurd naar de deskundige.',
      doneNo: 'Vergadering ingeschreven op {{22|day}}. Het conflict blijft gemeld.',
    },
    slot: { index: 16, text: '{{22|day}}: zitting om 9.30 uur, vergadering om 10 uur', keepOnNo: true },
  },
  {
    from: 'Mevrouw Renard',
    subject: 'Getekend mandaat',
    time: '8.12 u.',
    letter: ['Goedemorgen Meester,', '<mark>Hierbij het getekende mandaat</mark>, zoals afgesproken.', 'Met vriendelijke groeten,'],
    read: [
      { label: 'Dossier', value: '1042, Renard' },
      { label: 'Document', value: 'Getekend mandaat' },
    ],
    check: [
      { label: 'Handtekening', value: 'Aanwezig', bad: false },
      { label: 'Stuk', value: 'Verwacht sinds {{-7|day}}', bad: false },
    ],
    ready: 'Mandaat geklasseerd, ontvangstbevestiging klaar.',
    nothing: 'Niets te beslissen. Het dossier is bijgewerkt.',
  },
  {
    from: 'Juridische uitgeverij',
    subject: 'Aanbod voor een abonnement',
    time: '7.55 u.',
    letter: ['Beste klant,', 'Profiteer van ons huidige aanbod op al onze tijdschriften.'],
    read: [
      { label: 'Dossier', value: 'Geen' },
      { label: 'Aard', value: 'Reclame' },
    ],
    check: [{ label: 'Cliënt', value: 'Afzender onbekend bij het kantoor', bad: false }],
    ready: 'Opzijgelegd, niet verwijderd.',
    nothing: 'Niets te beslissen. U mag dit negeren.',
  },
];

const lawyers: Lawyers = {
  meta: {
    title: 'AI-agent voor advocaten: post en termijnen - Codelli',
    description:
      'Een AI-agent die de post van uw kantoor klasseert en termijnen meldt die niet in de agenda staan. U keurt alles goed. Pilootprogramma.',
  },
  breadcrumb: 'Kant-en-klaar',
  trade: 'Advocatenkantoren',
  status: 'Pilootprogramma',
  title: 'De agent die uw post leest en uw termijnen bewaakt',
  text: 'Hij koppelt elke brief aan het juiste dossier, vergelijkt de datums met uw agenda en bereidt de volgende stap voor. U keurt goed voor er iets verstuurd of ingeschreven wordt.',
  tryIt: 'Probeer de demo',
  letter: { title: 'Brief', label: 'Conclusie uiterlijk op', tag: 'Niet in de agenda' },
  does: {
    title: 'Wat hij doet',
    items: [
      'Hij koppelt elke brief aan het juiste dossier.',
      'Hij haalt de uiterste datums eruit en vergelijkt ze met de agenda.',
      'Hij meldt stukken die aangekondigd zijn maar ontbreken.',
      'Hij bereidt het klasseren, het inschrijven en het antwoord voor.',
    ],
  },
  doesNot: {
    title: 'Wat hij niet doet',
    items: ['Juridisch advies geven.', 'Een bericht versturen zonder uw akkoord.', 'Een brief verwijderen.'],
  },
  demo: {
    title: 'Probeer het: vijf brieven kwamen vanmorgen binnen',
    text: 'Open ze één voor één. Links de brief. Rechts wat de agent ermee doet.',
    inbox: 'Vanmorgen ontvangen',
    reads: 'Hij leest',
    checks: 'Hij controleert',
    prepares: 'Hij bereidt voor',
    next: 'Volgende brief',
    diary: 'De agenda van het kantoor',
    diaryNote: 'In lichtblauw: de datum van de geopende brief.',
    note: 'Demonstratie. Personen, dossiers en brieven zijn fictief.',
    cases,
  },
  pilot: {
    title: 'Wat het pilootprogramma inhoudt',
    items: [
      'De installatie in uw mailbox, uw dossiers en uw agenda',
      'De afstelling van de agent op uw eigen post',
      'Eén aanspreekpunt, de oprichter',
    ],
    card: 'Pilootprogramma',
    text: 'Prijs, duur en omvang liggen schriftelijk vast voor we starten.',
    secrecyTitle: 'Het beroepsgeheim eerst',
    secrecy:
      'Voor er toegang is tot een dossier, krijgt u schriftelijk onze antwoorden over de hosting, de toegang en de bewaring van uw gegevens.',
  },
  closing: 'Hoeveel brieven vanmorgen?',
};
export default lawyers;
