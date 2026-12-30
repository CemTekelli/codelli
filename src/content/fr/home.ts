const home = {
  meta: {
    title: 'Codelli - Agents IA sur mesure pour entreprises belges',
    description:
      'L’IA prépare, vous décidez. Des agents IA qui lisent, vérifient et traitent vos documents, dans vos outils. Basé à Bruxelles, FR, NL, EN.',
  },
  hero: {
    title: 'L’IA prépare, vous décidez',
    text: 'Des agents IA qui lisent, vérifient et traitent vos documents, vos images et vos données, dans les outils que vous utilisez déjà. Pour les entreprises belges de 20 à 250 personnes.',
    demo: 'Voir la démo',
    alt: 'Une rangée de dossiers noirs et blancs, un seul est bleu',
    card: {
      label: 'Exemple de décision à prendre',
      who: 'À vous de décider',
      question: 'Facture 320 € plus haute que le devis. Contester ?',
      yes: 'Contester',
      no: 'Payer',
      doneYes: 'La lettre est partie. Le dossier est rangé.',
      doneNo: 'Le paiement est prévu. Le dossier est rangé.',
      again: 'Ressortir le dossier',
    },
  },
  ways: {
    title: 'Deux façons de travailler avec nous',
    ready: {
      title: 'Prêt à l’emploi',
      text: 'Un agent IA pour votre métier, installé dans vos outils.',
      when: 'Pour vous si le problème est courant dans votre profession.',
      status: 'Programme pilote',
      name: 'Courrier entrant et délais',
      detail: 'Pour cabinets d’avocats. Il classe chaque courrier et signale les délais absents de l’agenda.',
      cta: 'Voir la démo',
      letter: { title: 'Courrier', label: 'Au plus tard le', tag: 'Pas à l’agenda' },
    },
    custom: {
      title: 'Sur mesure',
      text: 'Un système construit pour un besoin propre à votre entreprise.',
      when: 'Pour vous si aucun logiciel existant ne fait ce qu’il vous faut.',
      tasksLabel: 'Ce que vous pouvez nous confier',
      tasks: ['Trier', 'Vérifier', 'Compléter', 'Retrouver', 'Surveiller'],
      cta: 'Voir des exemples',
    },
  },
  story: {
    title: 'Un cas, du début à la fin',
    text: 'Un client écrit et deux choses ne collent pas. Voici ce que l’agent en fait.',
    note: 'Exemple fictif',
    read: {
      title: 'L’agent lit',
      text: 'Il retient l’essentiel : qui, quoi, pour quand.',
      from: 'Atelier Morel',
      when: '8 h 12',
      message:
        'Bonjour, <mark>nous serons prêts jeudi et non mardi</mark>. Pouvez-vous <mark>décaler la pose</mark> ? Il faudrait aussi compter <mark>la fenêtre du premier</mark>, qui n’était pas prévue. Merci, Claire Morel',
    },
    check: {
      title: 'Il vérifie',
      text: 'Il compare avec votre contrat, votre planning et le devis signé.',
      rows: [
        { source: 'Contrat', text: 'Un report est possible jusqu’à deux jours avant', status: 'En ordre', bad: false },
        { source: 'Planning', text: 'Jeudi, l’équipe de pose est déjà prise', status: 'Conflit', bad: true },
        { source: 'Devis signé', text: 'La fenêtre du premier n’y est pas', status: 'Écart', bad: true },
      ],
    },
    prepare: {
      title: 'Il prépare',
      text: 'S’il faut trancher, il s’arrête et vous demande.',
      rows: [
        { name: 'Devis', text: 'Complément pour une fenêtre, rédigé' },
        { name: 'Réponse', text: 'E-mail à Claire Morel, rédigé' },
      ],
      question: 'Jeudi est déjà pris. Proposer vendredi ?',
      yes: 'Proposer vendredi',
      no: 'Libérer jeudi',
      doneYes: 'La réponse et le devis sont partis, le planning est à jour.',
      doneNo: 'L’équipe est prévenue, la réponse et le devis sont partis.',
      again: 'Revoir la question',
    },
  },
  proof: {
    quote: '« Codelli a livré dans les délais, dans le budget, et le produit fonctionne exactement comme prévu. »',
    name: 'Fuat Yuksel',
    role: 'Managing Director, Nautilus',
    text: 'Vous parlez au fondateur, en français, en néerlandais ou en anglais. Zéro sous-traitance.',
    link: 'Qui est Cem Tekelli',
  },
  prices: {
    title: 'Par où commencer ?',
    text: 'Le périmètre, le prix et la date sont fixés par écrit avant de démarrer. Prix hors TVA.',
    link: 'Voir le détail des offres',
  },
  faq: {
    title: 'Les questions qu’il faut nous poser',
    items: [
      {
        q: 'Et si l’IA se trompe ?',
        a: 'Elle peut se tromper. C’est pourquoi le système montre ses sources, signale ses doutes et vous laisse valider ce qui engage l’entreprise.',
      },
      {
        q: 'Faut-il changer d’outils ?',
        a: 'Non. Le système s’installe dans ceux que votre équipe utilise déjà : messagerie, planning, facturation, dossiers partagés.',
      },
      {
        q: 'Mon équipe doit-elle s’y connaître ?',
        a: 'Non. Qui sait répondre à un e-mail sait s’en servir. L’interface est dessinée avec les personnes qui l’utiliseront.',
      },
      {
        q: 'Que se passe-t-il après la mise en route ?',
        a: 'Un suivi mensuel entretient le système et le fait évoluer avec votre activité.',
      },
    ],
  },
};
export default home;
export type Home = typeof home;
