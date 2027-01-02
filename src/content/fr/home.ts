import type { Stage } from '../types.ts';

const stage: Stage = {
  title: 'Quel problème vous coûte le plus cher ?',
  steps: { arrives: 'Ça arrive', prepares: 'L’IA prépare', decides: 'Vous décidez' },
  again: 'Recommencer',
  note: 'Exemples de ce que nous pouvons construire. Données fictives.',
  items: [
    {
      tab: 'Le devis part trop tard',
      trade: 'dans une menuiserie',
      from: 'École communale',
      meta: 'Demande de prix',
      text: 'Bonjour, il nous faut <mark>un prix pour 42 châssis avant vendredi</mark>.',
      checks: [
        { text: 'Quatre chantiers semblables retrouvés', bad: false },
        { text: 'Le prix du verre a monté depuis', bad: true },
      ],
      draft: '42 châssis, pose comprise : 46 200 €. Marge de 22 %, comme d’habitude.',
      ask: 'Envoyer ce devis ?',
      yes: 'Oui',
      no: 'Non',
      doneYes: 'Parti aujourd’hui, pas la semaine prochaine.',
      doneNo: 'Rien n’est parti.',
    },
    {
      tab: 'Du travail n’est jamais facturé',
      trade: 'chez un installateur',
      from: 'Chantier Delvaux',
      meta: 'Terminé',
      rows: [
        { label: 'Heures prévues', value: '120', mark: false },
        { label: 'Heures prestées', value: '134', mark: true },
        { label: 'Heures facturées', value: '120', mark: false },
      ],
      checks: [
        { text: '14 heures en plus, signées par le client', bad: false },
        { text: 'Elles ne sont sur aucune facture', bad: true },
      ],
      draft: 'Facture complémentaire : 14 heures, 910 €.',
      ask: 'Envoyer cette facture ?',
      yes: 'Oui',
      no: 'Non',
      doneYes: 'Envoyée, avec le bon signé.',
      doneNo: 'Rien n’est parti.',
    },
    {
      tab: 'Un absent et la journée saute',
      trade: 'dans une société d’entretien',
      from: 'Karim',
      meta: '6 h 42',
      text: 'Je suis malade aujourd’hui, <mark>j’avais trois clients</mark>.',
      checks: [
        { text: 'Sofia passe à côté des deux premiers', bad: false },
        { text: 'Le troisième exige un électricien agréé', bad: true },
      ],
      draft: 'Sofia prend les deux premiers. Marc, électricien, le troisième à 14 heures.',
      ask: 'Valider ce planning ?',
      yes: 'Oui',
      no: 'Non',
      doneYes: 'L’équipe et les clients sont prévenus.',
      doneNo: 'Rien n’a changé.',
    },
    {
      tab: 'Une machine tombe en panne',
      trade: 'dans une usine',
      from: 'Compresseur 2',
      meta: 'Cette nuit',
      rows: [
        { label: 'D’habitude', value: '71 °C', mark: false },
        { label: 'Cette nuit', value: '83 °C', mark: true },
      ],
      checks: [
        { text: 'Même signe avant la dernière panne', bad: true },
        { text: 'La pièce est en stock', bad: false },
      ],
      draft: 'Remplacer le joint samedi matin, quand la ligne est à l’arrêt.',
      ask: 'Planifier l’intervention ?',
      yes: 'Oui',
      no: 'Non',
      doneYes: 'Samedi, 7 heures. Le technicien est prévenu.',
      doneNo: 'Rien n’est planifié.',
    },
    {
      tab: 'Celui qui sait s’en va',
      trade: 'dans un atelier',
      from: 'Nadia',
      meta: '10 h 15',
      text: 'Comment régler la presse pour le client Vasseur ? <mark>Luc est à la retraite</mark>.',
      checks: [
        { text: 'Réglage retrouvé dans trois fiches de Luc', bad: false },
        { text: 'La plus récente dit autre chose', bad: true },
      ],
      draft: '140 bars, d’après sa dernière fiche.',
      ask: 'Confirmer ce réglage ?',
      yes: 'Oui',
      no: 'Non',
      doneYes: 'Nadia peut continuer, la fiche est à jour.',
      doneNo: 'La question reste ouverte.',
    },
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
    text: 'Nous construisons l’IA sur mesure qui s’attaque à ce qui coûte le plus cher à votre entreprise.',
    see: 'Voir des exemples',
  },
  /** Les mots écrits dans les exemples dessinés (src/components/visuals). Les chiffres sont dans les composants. */
  visuals: {
    people: [{ name: 'Karim', role: 'Absent' }, { name: 'Sofia', role: '' }, { name: 'Marc', role: 'Électricien' }, { name: 'Inès', role: '' }],
    /** Les trois premiers sont ceux de Karim. */
    jobs: [['Bureaux', 'Ixelles'], ['École', 'Ixelles'], ['Électricité', 'Uccle'], ['Crèche', 'Ixelles'], ['Éclairage', 'Uccle'], ['Bureaux', 'Jette'], ['Magasin', 'Laeken']],
    quote: { frames: '42 châssis', glass: 'Vitrage', fitting: 'Pose', total: 'Total hors TVA' },
    machine: { last: 'Dernière panne', night: 'Cette nuit', repair: 'Samedi' },
    notes: { name: 'Fiche', unit: 'bars' },
  },
  stage,
  cost: {
    title: 'Combien vous coûte-t-il ?',
    which: 'Votre problème',
    /** Les deux curseurs de chaque problème, dans l’ordre de `stage.items`. Les valeurs sont dans src/cost.ts. */
    items: [
      { amountLabel: 'Devis perdus par mois', valueLabel: 'Marge sur un devis' },
      { amountLabel: 'Heures oubliées par mois', valueLabel: 'Prix facturé de l’heure' },
      { amountLabel: 'Heures perdues par semaine, toute l’équipe', valueLabel: 'Coût d’une heure de travail' },
      { amountLabel: 'Heures d’arrêt par mois', valueLabel: 'Coût d’une heure d’arrêt' },
      { amountLabel: 'Heures perdues à chercher, par semaine', valueLabel: 'Coût d’une heure de travail' },
    ],
    h: 'h',
    months: 'mois',
    weeks: 'semaines',
    lost: 'perdus chaque année',
    fix: 'la première année, diagnostic et suivi compris',
    then: 'puis {p} par an',
    worth: 'L’IA ne récupère pas tout. Le diagnostic vous dit combien.',
    not: 'À ce niveau, une IA ne se justifie pas. Nous vous le dirons aussi.',
    note: 'Chiffres de départ fictifs : mettez les vôtres. Prix hors TVA, utilisation de l’IA et hébergement en plus.',
    rate: '48 € : coût horaire moyen en Belgique, Eurostat, 2024.',
  },
  path: {
    title: 'Comment on le règle',
    text: 'Prix hors TVA, fixés par écrit avant de commencer.',
    steps: [
      { name: 'On en parle', text: 'Vous expliquez le problème. Si l’IA n’est pas la solution, on vous le dit.' },
      { name: 'On le mesure', text: 'Le vôtre et deux autres, étudiés chez vous et chiffrés.' },
      { name: 'On construit votre IA', text: 'Branchée sur vos outils, testée sur vos vrais cas.' },
      { name: 'On veille dessus', text: 'Surveillée et améliorée, mois après mois.' },
    ],
    call: 'Appel de 30 minutes',
    free: 'Gratuit',
    deducted: 'Déduit si vous continuez dans les 3 mois',
    one: 'Un problème',
    several: 'Plusieurs, reliés',
    many: 'Plusieurs',
    usage: 'Utilisation de l’IA et hébergement en plus, au prix coûtant',
  },
  who: {
    title: 'Qui s’en occupe ?',
    name: 'Cem Tekelli.',
    text: 'Il a fondé Codelli à Bruxelles. Il conçoit et installe tout : vous parlez à celui qui construit.',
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
