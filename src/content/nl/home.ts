import type { Home } from '../fr/home.ts';

const home: Home = {
  meta: {
    title: 'Codelli - AI voor Belgische bedrijven',
    description:
      'Codelli installeert AI die uw e-mails, facturen en dossiers verwerkt. U keurt goed. Voor Belgische bedrijven, in het NL, FR en EN.',
  },
  hero: {
    title: 'AI bereidt voor, u beslist',
    text: 'We installeren AI die uw mails, facturen en dossiers verwerkt. U keurt goed, meer niet.',
    alt: 'Een hoge, slordige stapel papier, met helemaal onderaan een blauw dossier',
    start: { n: 17, text: 'dossiers vanmorgen' },
    end: { n: 1, text: 'beslissing voor u' },
    replay: 'Opnieuw',
  },
  stage: {
    title: 'Probeer een voorbeeld',
    steps: { arrives: 'Er komt iets binnen', prepares: 'AI bereidt voor', decides: 'U beslist' },
    again: 'Opnieuw beginnen',
    note: 'Fictieve voorbeelden',
    items: [
      {
        tab: 'Een mail',
        from: 'Claire Morel',
        meta: '8.12 u.',
        text: 'Goedemorgen, we zijn <mark>donderdag klaar, niet dinsdag</mark>. Kunt u het verplaatsen?',
        checks: [
          { text: 'Donderdag is uw ploeg bezet', bad: true },
          { text: 'Vrijdag is ze vrij', bad: false },
        ],
        draft: 'Dag Claire, we komen vrijdag om 8 uur.',
        ask: 'Dit antwoord versturen?',
        yes: 'Ja',
        no: 'Nee',
        doneYes: 'Verstuurd. Uw planning is bijgewerkt.',
        doneNo: 'Er is niets vertrokken.',
      },
      {
        tab: 'Een factuur',
        from: 'Schilderwerken Lambert',
        meta: 'Factuur',
        rows: [
          { label: 'Schilderwerk, drie kamers', value: '€ 1.250', mark: false },
          { label: 'Meerkost', value: '€ 320', mark: true },
          { label: 'Totaal', value: '€ 1.570', mark: false },
        ],
        checks: [
          { text: 'De getekende offerte was € 1.250', bad: false },
          { text: 'De meerkost was niet afgesproken', bad: true },
        ],
        draft: 'Goedemorgen, de meerkost van € 320 staat niet in de offerte.',
        ask: 'De factuur betwisten?',
        yes: 'Ja',
        no: 'Nee',
        doneYes: 'De betwisting is verstuurd.',
        doneNo: 'Er is niets vertrokken.',
      },
      {
        tab: 'Een dossier',
        from: 'Dossier Renard',
        meta: '12 stukken',
        pieces: { total: 12, missing: 8 },
        checks: [
          { text: '11 stukken zijn in orde', bad: false },
          { text: 'Het verzekeringsattest ontbreekt', bad: true },
        ],
        draft: 'Dag meneer Renard, we missen nog uw attest.',
        ask: 'Het hem vragen?',
        yes: 'Ja',
        no: 'Nee',
        doneYes: 'Vraag verstuurd.',
        doneNo: 'Er is niets vertrokken.',
      },
    ],
  },
  how: {
    title: 'Hoe het gaat',
    items: [
      { name: 'We praten', text: '30 minuten, gratis.' },
      { name: 'We installeren', text: 'In de tools die u al hebt.' },
      { name: 'U keurt goed', text: 'U hebt altijd het laatste woord.' },
    ],
  },
  prices: {
    title: 'Wat het kost',
    text: 'Exclusief btw. De prijs ligt schriftelijk vast voor we starten.',
  },
  lawyers: {
    title: 'Bent u advocaat?',
    text: 'AI leest uw post en vindt de termijnen die niet in uw agenda staan.',
    cta: 'Probeer het',
    letter: { title: 'Brief', label: 'Uiterlijk op', tag: 'Niet in de agenda' },
  },
  proof: {
    quote: '“Codelli leverde op tijd, binnen budget, en het product werkt precies zoals gepland.”',
    name: 'Fuat Yuksel',
    role: 'Managing Director, Nautilus',
  },
};
export default home;
