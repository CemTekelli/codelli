import type { Privacy } from '../fr/privacy.ts';

const privacy: Privacy = {
  meta: {
    title: 'Privacy en wettelijke vermeldingen - Codelli',
    description: 'Wie deze site uitgeeft, welke gegevens ze gebruikt, waarom, en hoe u uw rechten uitoefent.',
  },
  title: 'Privacy en wettelijke vermeldingen',
  updated: 'Laatst bijgewerkt: 30 december 2026',
  legal: {
    title: 'Wettelijke vermeldingen',
    rows: [
      ['Uitgever', 'Cem Tekelli, onder de handelsnaam Codelli'],
      ['Rechtsvorm', 'Eenmanszaak'],
      ['KBO en btw', 'BE 1006.208.714'],
      ['Zetel', 'Brussel, België'],
      ['E-mail', '<a href="mailto:info@codelli.tech">info@codelli.tech</a>'],
      ['Telefoon', '<a href="tel:+32472628430">+32 472 62 84 30</a>'],
      ['Verantwoordelijke uitgever', 'Cem Tekelli'],
      ['Hosting van de site', 'Netlify, Inc.'],
    ],
    text: 'De teksten, beelden en logo’s op deze site zijn auteursrechtelijk beschermd en behoren toe aan Cem Tekelli, tenzij anders vermeld.',
  },
  data: {
    title: 'Uw gegevens',
    intro:
      'Cem Tekelli is verantwoordelijk voor de verwerking van uw gegevens, in de zin van de Algemene verordening gegevensbescherming (GDPR, EU 2016/679) en het Belgische recht.',
    collected: {
      title: 'Wat we ontvangen',
      items: [
        'Uw naam, uw e-mailadres, de naam van uw bedrijf en uw bericht, als u het formulier invult',
        'De gegevens die u aan Calendly geeft, als u een gesprek plant',
        'Uw bezoeken aan deze site, alleen als u de bezoekersmeting hebt aanvaard',
      ],
    },
    purposes: {
      title: 'Waarom, en op welke basis',
      items: [
        '<strong>Uw bericht beantwoorden</strong>: stappen vóór een mogelijk contract, op uw vraag',
        '<strong>Een gesprek plannen</strong>, met Calendly: uw toestemming',
        '<strong>Bezoeken tellen en de site verbeteren</strong>, met Google Analytics: uw toestemming',
      ],
    },
    retention: {
      title: 'Hoelang',
      text: 'Uw berichten worden <strong>3 jaar</strong> bewaard na ons laatste contact. Bezoekgegevens worden maximaal <strong>13 maanden</strong> bewaard.',
    },
    recipients: {
      title: 'Wie toegang heeft',
      intro: 'Uw gegevens worden nooit verkocht. Drie leveranciers verwerken ze voor ons:',
      items: [
        '<strong>Netlify, Inc.</strong> host de site en ontvangt de berichten van het formulier',
        '<strong>Calendly, LLC</strong> beheert de afspraken',
        '<strong>Google</strong> meet de bezoeken, als u dat hebt aanvaard',
      ],
      note: 'Deze leveranciers kunnen gegevens buiten de Europese Unie verwerken. Die doorgiften vallen onder de standaardcontractbepalingen van de Europese Commissie of onder het EU-US Data Privacy Framework.',
    },
    rights: {
      title: 'Uw rechten',
      intro: 'U kunt op elk moment:',
      items: [
        'een kopie van uw gegevens krijgen',
        'ze laten verbeteren of wissen',
        'bezwaar maken tegen het gebruik ervan, of het laten beperken',
        'ze ontvangen in een herbruikbaar formaat',
        'een toestemming intrekken',
      ],
      contact:
        'Schrijf naar <a href="mailto:info@codelli.tech">info@codelli.tech</a>. We antwoorden binnen <strong>30 dagen</strong>. U kunt ook een klacht indienen bij de <a href="https://www.gegevensbeschermingsautoriteit.be" rel="noopener">Gegevensbeschermingsautoriteit</a>.',
    },
  },
  cookies: {
    title: 'Cookies',
    text: 'Zolang u niet hebt geantwoord, plaatst deze site geen cookies en roept ze geen externe dienst op. U kunt altijd van gedacht veranderen.',
    change: 'Mijn keuze herzien',
    caption: 'Wat er op uw toestel bewaard wordt',
    heads: ['Naam', 'Leverancier', 'Waarvoor', 'Duur'],
    rows: [
      ['codelli_cookie_consent', 'Codelli', 'Uw keuze onthouden', '12 maanden'],
      ['_ga, _ga_*', 'Google Analytics', 'Bezoeken tellen, alleen na uw akkoord', '13 maanden'],
    ],
    calendly:
      'De afsprakenkalender komt van Calendly. Hij laadt pas wanneer u op “Bekijk de vrije momenten” klikt en kan dan eigen cookies plaatsen, volgens het beleid van Calendly.',
  },
  liability: {
    title: 'Aansprakelijkheid',
    text: 'We houden deze informatie bij, zonder te kunnen garanderen dat ze op elk moment volledig of juist is. Codelli is niet verantwoordelijk voor de inhoud van de sites waarnaar we verwijzen.',
  },
};
export default privacy;
