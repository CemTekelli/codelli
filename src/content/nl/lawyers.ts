import type { Lawyers } from '../fr/lawyers.ts';

const lawyers: Lawyers = {
  meta: {
    title: 'AI voor advocaten: post en termijnen - Codelli',
    description:
      'AI leest de post van uw kantoor, klasseert ze en meldt termijnen die niet in de agenda staan. U beslist over alles. Pilootprogramma.',
  },
  trade: 'Advocatenkantoren',
  status: 'Pilootprogramma',
  title: 'Uw post gelezen, uw termijnen bewaakt',
  text: 'AI klasseert elke brief en waarschuwt u als een datum niet in uw agenda staat.',
  tryIt: 'Probeer het',
  stage: {
    title: 'Drie brieven, vanmorgen',
    again: 'Opnieuw',
    tag: 'Fictief voorbeeld',
    items: [
      {
        tab: 'Een termijn wordt over het hoofd gezien',
        from: 'Griffie van de rechtbank',
        meta: '9.02 u.',
        text: 'Meester, <mark>uw conclusie wordt uiterlijk op {{53|full}} verwacht</mark>.',
        checks: [
          { text: 'Dossier Renard', bad: false },
          { text: 'Deze datum staat niet in uw agenda', bad: true },
        ],
        draft: '{{53|day}}: conclusie Renard. Herinnering twee weken vooraf.',
        ask: 'In de agenda zetten?',
        yes: 'Ja',
        no: 'Nee',
        doneYes: 'Staat erin, met een herinnering.',
        doneNo: 'Er is niets toegevoegd.',
      },
      {
        tab: 'Een stuk ontbreekt',
        from: 'Meester Dubois',
        meta: '8.47 u.',
        text: 'Waarde confrater, hierbij deel ik u <mark>mijn stukken 1 tot 14</mark> mee.',
        checks: [
          { text: 'Dossier Lemaire', bad: false },
          { text: 'Stuk 9 is niet bijgevoegd', bad: true },
        ],
        draft: 'Waarde confrater, stuk 9 zat niet bij uw zending.',
        ask: 'Het opvragen?',
        yes: 'Ja',
        no: 'Nee',
        doneYes: 'Vraag verstuurd.',
        doneNo: 'Er is niets verstuurd.',
      },
      {
        tab: 'Twee afspraken botsen',
        from: 'Gerechtsdeskundige',
        meta: '8.30 u.',
        text: 'Meester, de vergadering van het deskundigenonderzoek vindt plaats <mark>op {{22|day}} om 10 uur</mark>.',
        checks: [
          { text: 'Dossier Vasseur', bad: false },
          { text: 'U hebt een zitting om 9.30 uur', bad: true },
        ],
        draft: 'Geachte deskundige, ik stel u twee andere data voor.',
        ask: 'Een andere datum vragen?',
        yes: 'Ja',
        no: 'Nee',
        doneYes: 'Vraag verstuurd.',
        doneNo: 'Er is niets verstuurd.',
      },
    ],
  },
  visuals: { hearing: 'Zitting', meeting: 'Deskundige' },
  limits: {
    title: 'Wat AI hier nooit doet',
    items: [
      { name: 'Advies geven', text: 'Het recht blijft uw vak.' },
      { name: 'Zelf versturen', text: 'Er gaat niets de deur uit zonder uw akkoord.' },
      { name: 'Verwijderen', text: 'Er wordt geen enkele brief gewist.' },
    ],
  },
  pilot: {
    title: 'Doe mee aan het pilootprogramma',
    text: 'De prijs, de duur en de verwerking van uw gegevens leggen we op papier vast, voor we ook maar één dossier zien.',
  },
};
export default lawyers;
