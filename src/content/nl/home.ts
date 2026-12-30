import type { Home } from '../fr/home.ts';

const home: Home = {
  meta: {
    title: 'Codelli - AI-agents op maat voor Belgische bedrijven',
    description:
      'AI bereidt voor, u beslist. AI-agents die uw documenten lezen, controleren en verwerken, in uw eigen tools. Gevestigd in Brussel, FR, NL, EN.',
  },
  hero: {
    // Espaces insécables : « bereidt voor » ne se coupe pas en deux lignes.
    title: 'AI bereidt\u00a0voor, u\u00a0beslist',
    text: 'AI-agents die uw documenten, beelden en gegevens lezen, controleren en verwerken, in de tools die u al gebruikt. Voor Belgische bedrijven van 20 tot 250 mensen.',
    demo: 'Bekijk de demo',
    alt: 'Een rij zwart-witte dossiers, één ervan is blauw',
    card: {
      label: 'Voorbeeld van een beslissing',
      who: 'Aan u om te beslissen',
      question: 'Factuur € 320 hoger dan de offerte. Betwisten?',
      yes: 'Betwisten',
      no: 'Betalen',
      doneYes: 'De brief is vertrokken. Het dossier is geklasseerd.',
      doneNo: 'De betaling is gepland. Het dossier is geklasseerd.',
      again: 'Neem het dossier terug',
    },
  },
  ways: {
    title: 'Twee manieren om met ons te werken',
    ready: {
      title: 'Kant-en-klaar',
      text: 'Een AI-agent voor uw vak, geïnstalleerd in uw tools.',
      when: 'Voor u als het probleem vaak voorkomt in uw beroep.',
      status: 'Pilootprogramma',
      name: 'Inkomende post en termijnen',
      detail: 'Voor advocatenkantoren. Hij klasseert elke brief en meldt termijnen die niet in de agenda staan.',
      cta: 'Bekijk de demo',
      letter: { title: 'Brief', label: 'Uiterlijk op', tag: 'Niet in de agenda' },
    },
    custom: {
      title: 'Op maat',
      text: 'Een systeem gebouwd voor een behoefte die eigen is aan uw bedrijf.',
      when: 'Voor u als geen enkele bestaande software doet wat u nodig hebt.',
      tasksLabel: 'Wat u ons kunt toevertrouwen',
      tasks: ['Sorteren', 'Controleren', 'Aanvullen', 'Terugvinden', 'Bewaken'],
      cta: 'Bekijk voorbeelden',
    },
  },
  story: {
    title: 'Eén geval, van begin tot eind',
    text: 'Een klant schrijft en twee dingen kloppen niet. Dit doet de agent ermee.',
    note: 'Fictief voorbeeld',
    read: {
      title: 'De agent leest',
      text: 'Hij onthoudt de kern: wie, wat, tegen wanneer.',
      from: 'Atelier Morel',
      when: '8.12 u.',
      message:
        'Goedemorgen, <mark>we zijn klaar op donderdag en niet op dinsdag</mark>. Kunt u <mark>de plaatsing verschuiven</mark>? Er komt ook <mark>het raam op de eerste verdieping</mark> bij, dat was niet voorzien. Bedankt, Claire Morel',
    },
    check: {
      title: 'Hij controleert',
      text: 'Hij vergelijkt met uw contract, uw planning en de getekende offerte.',
      rows: [
        { source: 'Contract', text: 'Verschuiven kan tot twee dagen vooraf', status: 'In orde', bad: false },
        { source: 'Planning', text: 'Donderdag is de ploeg al bezet', status: 'Conflict', bad: true },
        { source: 'Getekende offerte', text: 'Het raam op de eerste verdieping staat er niet in', status: 'Verschil', bad: true },
      ],
    },
    prepare: {
      title: 'Hij bereidt voor',
      text: 'Moet er iemand kiezen, dan stopt hij en vraagt hij het u.',
      rows: [
        { name: 'Offerte', text: 'Aanvulling voor één raam, opgesteld' },
        { name: 'Antwoord', text: 'E-mail aan Claire Morel, opgesteld' },
      ],
      question: 'Donderdag is al bezet. Vrijdag voorstellen?',
      yes: 'Vrijdag voorstellen',
      no: 'Donderdag vrijmaken',
      doneYes: 'Het antwoord en de offerte zijn vertrokken, de planning is bijgewerkt.',
      doneNo: 'De ploeg is verwittigd, het antwoord en de offerte zijn vertrokken.',
      again: 'Terug naar de vraag',
    },
  },
  proof: {
    quote: '“Codelli leverde op tijd, binnen budget, en het product werkt precies zoals gepland.”',
    name: 'Fuat Yuksel',
    role: 'Managing Director, Nautilus',
    text: 'U praat met de oprichter, in het Nederlands, het Frans of het Engels. Geen onderaanneming.',
    link: 'Wie is Cem Tekelli',
  },
  prices: {
    title: 'Waar begint u?',
    text: 'Omvang, prijs en datum liggen schriftelijk vast voor we starten. Prijzen exclusief btw.',
    link: 'Bekijk de details van het aanbod',
  },
  faq: {
    title: 'De vragen die u ons moet stellen',
    items: [
      {
        q: 'En als de AI zich vergist?',
        a: 'Dat kan. Daarom toont het systeem zijn bronnen, meldt het zijn twijfels en laat het u goedkeuren wat het bedrijf bindt.',
      },
      {
        q: 'Moeten we van tools veranderen?',
        a: 'Nee. Het systeem komt in de tools die uw team al gebruikt: mailbox, planning, facturatie, gedeelde mappen.',
      },
      {
        q: 'Moet mijn team er iets van kennen?',
        a: 'Nee. Wie een e-mail kan beantwoorden, kan ermee werken. We tekenen het scherm samen met de mensen die het zullen gebruiken.',
      },
      {
        q: 'Wat gebeurt er na de ingebruikname?',
        a: 'Een maandelijkse opvolging onderhoudt het systeem en laat het meegroeien met uw activiteit.',
      },
    ],
  },
};
export default home;
