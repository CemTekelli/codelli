import type { Example } from '../types.ts';

/** L'exemple de l'entrée, à essayer. Le dessin est Planning.astro. */
const example: Example = {
  from: 'Karim',
  meta: '6 h 42',
  text: 'Je suis malade aujourd’hui, <mark>j’avais trois clients</mark>.',
  checks: [
    { text: 'Personne n’est libre', bad: true },
    { text: 'Deux visites peuvent changer d’heure', bad: false },
  ],
  draft: 'Les trois clients de Karim gardent leur heure. La crèche et l’éclairage sont décalés.',
  ask: 'Valider ce planning ?',
  yes: 'Oui',
  no: 'Non',
  doneYes: 'Tout le monde est prévenu.',
  doneNo: 'Rien n’a changé.',
  sent: [
    { to: 'Sofia', text: 'Deux clients en plus, la crèche à 13 h.' },
    { to: 'Marc', text: 'L’éclairage à 8 h, l’électricité à 14 h.' },
    { to: 'La crèche', text: 'Visite à 13 h au lieu de 9 h.' },
    { to: 'Karim', text: 'Tout est réglé, soignez-vous.' },
  ],
};

const home = {
  meta: {
    title: 'Codelli - L’IA sur mesure pour les entreprises belges',
    description:
      'Devis en retard, heures jamais facturées, pannes, planning à refaire : Codelli construit l’IA qui s’attaque à ce qui coûte cher à votre entreprise.',
  },
  hero: {
    title: 'L’IA prépare, vous décidez',
    text: 'Devis en retard, heures oubliées, planning à refaire : nous construisons l’IA sur mesure qui s’attaque à ce qui coûte cher aux entreprises belges.',
    see: 'Calculer ce que ça vous coûte',
    tag: 'Exemple fictif',
    again: 'Recommencer',
    example,
  },
  /** Les mots écrits dans les exemples dessinés (src/components/visuals). Les chiffres sont dans les composants. */
  visuals: {
    people: [{ name: 'Karim', role: 'Absent' }, { name: 'Sofia', role: '' }, { name: 'Marc', role: 'Électricien' }, { name: 'Inès', role: '' }],
    /** Les trois premiers sont ceux de Karim. */
    jobs: [['Bureaux', 'Ixelles'], ['École', 'Ixelles'], ['Électricité', 'Uccle'], ['Crèche', 'Ixelles'], ['Éclairage', 'Uccle'], ['Bureaux', 'Jette'], ['Magasin', 'Laeken']],
    quote: { frames: '42 châssis', glass: 'Vitrage', fitting: 'Pose', total: 'Total hors TVA' },
    hours: ['Heures prévues', 'Heures prestées', 'Heures facturées'],
    machine: { last: 'Dernière panne', night: 'Cette nuit', repair: 'Samedi' },
    notes: { name: 'Fiche', unit: 'bars' },
  },
  /** Choisir son problème, voir ce qu'il coûte, puis ce que l'IA préparerait. Les valeurs des curseurs sont dans src/cost.ts. */
  cost: {
    title: 'Quel problème vous coûte le plus cher ?',
    steps: { arrives: 'Ça arrive', prepares: 'L’IA prépare', decides: 'Vous décidez' },
    items: [
      {
        tab: 'Le devis part trop tard',
        text: 'Une école demande un prix pour 42 châssis, avant vendredi.',
        draft: 'Le devis complet, au prix du verre d’aujourd’hui.',
        ask: 'Envoyer ce devis ?',
        amount: 'Devis perdus par mois',
        value: 'Marge sur un devis',
      },
      {
        tab: 'Du travail n’est jamais facturé',
        text: 'Un chantier se termine : 134 heures prestées, 120 facturées.',
        draft: 'La facture des 14 heures oubliées, 910 €.',
        ask: 'Envoyer cette facture ?',
        amount: 'Heures oubliées par mois',
        value: 'Prix facturé de l’heure',
      },
      {
        tab: 'Un absent et la journée saute',
        text: 'Karim est malade. Il avait trois clients aujourd’hui.',
        draft: 'Une journée qui tient, avec deux visites décalées.',
        ask: 'Valider ce planning ?',
        amount: 'Heures perdues par semaine, toute l’équipe',
        value: 'Coût d’une heure de travail',
      },
      {
        tab: 'Une machine tombe en panne',
        text: 'Le compresseur chauffe cette nuit, comme avant la dernière panne.',
        draft: 'Une réparation samedi, quand la ligne est à l’arrêt.',
        ask: 'Planifier l’intervention ?',
        amount: 'Heures d’arrêt par mois',
        value: 'Coût d’une heure d’arrêt',
      },
      {
        tab: 'Celui qui sait s’en va',
        text: 'Comment régler la presse pour ce client ? Luc est à la retraite.',
        draft: 'La réponse, retrouvée dans ses fiches : 140 bars.',
        ask: 'Confirmer ce réglage ?',
        amount: 'Heures perdues à chercher, par semaine',
        value: 'Coût d’une heure de travail',
      },
    ],
    h: 'h',
    lost: 'perdus chaque année',
    yours: 'Mettez vos chiffres',
    /** À côté du pourcentage de la perte que l'IA doit récupérer. `hard` au-delà de 60 %, `not` si la perte est plus petite que le prix. */
    need: 'C’est la part que l’IA doit récupérer pour être rentable la première année.',
    hard: 'C’est la part que l’IA doit récupérer pour être rentable la première année. C’est beaucoup : mieux vaut mesurer avant.',
    not: 'À ce niveau, une IA ne se justifie pas. Nous vous le dirons aussi.',
    fix: 'Dès {first} la première année, diagnostic et suivi compris, puis dès {then} par an.',
    note: 'Exemples et chiffres de départ fictifs. Année de 12 mois ou de 46 semaines. Coût horaire de départ : moyenne belge, Eurostat, 2024. Prix hors TVA, utilisation de l’IA et hébergement en plus.',
  },
  path: {
    title: 'Comment ça se passe',
    text: 'Prix hors TVA, fixés par écrit avant de commencer.',
    steps: [
      { name: 'Un appel', text: 'Vous expliquez le problème. Si l’IA n’est pas la solution, nous vous le disons.' },
      { name: 'Un diagnostic', text: 'Nous étudions trois problèmes chez vous et mettons un montant sur chacun.' },
      { name: 'Votre IA', text: 'Branchée sur vos outils, testée sur vos vrais cas.' },
      { name: 'Un suivi', text: 'Nous la surveillons et l’améliorons, mois après mois.' },
    ],
    call: '30 minutes',
    free: 'Gratuit',
    fixed: 'Prix fixe',
    deducted: 'Déduit si vous continuez dans les 3 mois',
    one: 'Un problème',
    several: 'Plusieurs, reliés',
    many: 'Plusieurs',
    usage: 'Utilisation de l’IA et hébergement en plus, au prix coûtant',
  },
  who: {
    title: 'Qui s’en occupe ?',
    name: 'Cem Tekelli',
    text: 'a fondé Codelli à Bruxelles. Il conçoit et installe tout lui-même : vous parlez à celui qui construit.',
    more: 'À propos de Cem',
  },
  proof: {
    quote: '« Codelli a livré dans les délais, dans le budget, et le produit fonctionne exactement comme prévu. »',
    name: 'Fuat Yuksel',
    role: 'Managing Director, Nautilus',
    context: 'Codelli y a digitalisé une partie des opérations.',
  },
};
export default home;
export type Home = typeof home;
