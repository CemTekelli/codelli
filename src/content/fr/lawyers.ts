/**
 * Page de l'agent pour avocats. Les dates {{jour|format}} sont comptées depuis le lundi de la semaine
 * en cours, voir src/i18n/dates.ts. Le champ `slot` est la case de l'agenda : semaine x 5 + jour.
 */
export type Case = {
  from: string;
  subject: string;
  time: string;
  letter: string[];
  read: { label: string; value: string }[];
  check: { label: string; value: string; bad: boolean }[];
  ready: string;
  /** Absent quand il n'y a rien à décider. */
  decision?: { question: string; yes: string; no: string; doneYes: string; doneNo: string };
  nothing?: string;
  slot?: { index: number; text: string; keepOnNo: boolean };
};

const cases: Case[] = [
  {
    from: 'Greffe du tribunal',
    subject: 'Calendrier de procédure',
    time: '9 h 02',
    letter: [
      'Maître,',
      'Le calendrier de procédure est arrêté comme suit.',
      '<mark>Vos conclusions sont attendues au plus tard le {{53|long}}.</mark>',
      'L’audience sera fixée après cette date.',
    ],
    read: [
      { label: 'Dossier', value: '1042, Renard' },
      { label: 'Date limite', value: '{{53|full}}' },
    ],
    check: [
      { label: 'Dossier', value: 'Retrouvé grâce au numéro', bad: false },
      { label: 'Agenda', value: 'Cette date n’y figure pas', bad: true },
    ],
    ready: 'Courrier classé dans 1042. Rappel prêt pour le {{39|day}}.',
    decision: {
      question: 'Inscrire le {{53|day}} à l’agenda ?',
      yes: 'Inscrire',
      no: 'Corriger la date',
      doneYes: 'Inscrit à l’agenda, avec un rappel deux semaines avant.',
      doneNo: 'La date reste à corriger. Rien n’a été inscrit.',
    },
    slot: { index: 39, text: '{{53|day}} : conclusions, dossier 1042', keepOnNo: false },
  },
  {
    from: 'Maître Dubois',
    subject: 'Communication de pièces',
    time: '8 h 47',
    letter: [
      'Mon cher Confrère,',
      '<mark>Je vous communique mes pièces 1 à 14</mark> dans l’affaire qui oppose nos clients.',
      'Votre bien dévoué,',
    ],
    read: [
      { label: 'Dossier', value: '918, Lemaire' },
      { label: 'Annoncé', value: '14 pièces' },
    ],
    check: [
      { label: 'Reçu', value: '13 pièces', bad: false },
      { label: 'Manque', value: 'La pièce 9', bad: true },
    ],
    ready: 'Les 13 pièces sont classées. L’e-mail au confrère est rédigé.',
    decision: {
      question: 'Réclamer la pièce 9 ?',
      yes: 'Envoyer la demande',
      no: 'Attendre',
      doneYes: 'Demande envoyée au confrère.',
      doneNo: 'Noté. L’agent vous le rappellera demain.',
    },
  },
  {
    from: 'Expert judiciaire',
    subject: 'Réunion d’expertise',
    time: '8 h 30',
    letter: [
      'Maître,',
      'Je vous convoque à la première réunion d’expertise.',
      '<mark>Elle aura lieu le {{22|long}} à 10 heures</mark>, sur place.',
    ],
    read: [
      { label: 'Dossier', value: '871, Vasseur' },
      { label: 'Réunion', value: '{{22|day}}, 10 h' },
    ],
    check: [
      { label: 'Agenda', value: 'Une audience est prévue à 9 h 30', bad: true },
      { label: 'Trajet', value: 'Aucun autre rendez-vous ce jour-là', bad: false },
    ],
    ready: 'La réponse à l’expert est rédigée, avec deux autres dates.',
    decision: {
      question: 'Demander une autre date ?',
      yes: 'Envoyer la réponse',
      no: 'Garder cette date',
      doneYes: 'Réponse envoyée à l’expert.',
      doneNo: 'Réunion inscrite le {{22|day}}. Le conflit reste signalé.',
    },
    slot: { index: 16, text: '{{22|day}} : audience à 9 h 30, expertise à 10 h', keepOnNo: true },
  },
  {
    from: 'Madame Renard',
    subject: 'Mandat signé',
    time: '8 h 12',
    letter: ['Bonjour Maître,', '<mark>Voici le mandat signé</mark>, comme convenu.', 'Bien à vous,'],
    read: [
      { label: 'Dossier', value: '1042, Renard' },
      { label: 'Document', value: 'Mandat signé' },
    ],
    check: [
      { label: 'Signature', value: 'Présente', bad: false },
      { label: 'Pièce', value: 'Attendue depuis le {{-7|day}}', bad: false },
    ],
    ready: 'Mandat classé, accusé de réception prêt.',
    nothing: 'Rien à décider. Le dossier est à jour.',
  },
  {
    from: 'Éditeur juridique',
    subject: 'Offre d’abonnement',
    time: '7 h 55',
    letter: ['Chère cliente, cher client,', 'Profitez de notre offre du moment sur toutes nos revues.'],
    read: [
      { label: 'Dossier', value: 'Aucun' },
      { label: 'Nature', value: 'Publicité' },
    ],
    check: [{ label: 'Client', value: 'Expéditeur inconnu du cabinet', bad: false }],
    ready: 'Mis de côté, sans le supprimer.',
    nothing: 'Rien à décider. Vous pouvez l’ignorer.',
  },
];

const lawyers = {
  meta: {
    title: 'Agent IA pour avocats : courrier et délais - Codelli',
    description:
      'Un agent IA qui classe le courrier de votre cabinet et signale les délais absents de l’agenda. Vous validez tout. Programme pilote.',
  },
  breadcrumb: 'Prêt à l’emploi',
  trade: 'Cabinets d’avocats',
  status: 'Programme pilote',
  title: 'L’agent qui lit votre courrier et surveille vos délais',
  text: 'Il rattache chaque courrier au bon dossier, compare les dates à votre agenda et prépare la suite. Vous validez avant tout envoi et toute inscription.',
  tryIt: 'Essayer la démo',
  letter: { title: 'Courrier', label: 'Conclusions au plus tard le', tag: 'Absente de l’agenda' },
  does: {
    title: 'Ce qu’il fait',
    items: [
      'Il rattache chaque courrier à son dossier.',
      'Il relève les dates limites et les compare à l’agenda.',
      'Il signale les pièces annoncées mais absentes.',
      'Il prépare le classement, l’inscription et la réponse.',
    ],
  },
  doesNot: {
    title: 'Ce qu’il ne fait pas',
    items: ['Donner un avis juridique.', 'Envoyer un message sans votre accord.', 'Supprimer un courrier.'],
  },
  demo: {
    title: 'Essayez : cinq courriers sont arrivés ce matin',
    text: 'Ouvrez-les un par un. À gauche, le courrier. À droite, ce que l’agent en fait.',
    inbox: 'Reçus ce matin',
    reads: 'Il lit',
    checks: 'Il vérifie',
    prepares: 'Il prépare',
    next: 'Courrier suivant',
    diary: 'L’agenda du cabinet',
    diaryNote: 'En bleu clair : la date du courrier ouvert.',
    note: 'Démonstration. Personnes, dossiers et courriers fictifs.',
    cases,
  },
  pilot: {
    title: 'Ce que comprend le pilote',
    items: [
      'L’installation dans votre messagerie, vos dossiers et votre agenda',
      'Le réglage de l’agent sur vos propres courriers',
      'Un seul interlocuteur, le fondateur',
    ],
    card: 'Programme pilote',
    text: 'Le prix, la durée et le périmètre sont fixés par écrit avant de démarrer.',
    secrecyTitle: 'Le secret professionnel d’abord',
    secrecy:
      'Avant tout accès à un dossier, vous recevez par écrit nos réponses sur l’hébergement, l’accès et la conservation de vos données.',
  },
  closing: 'Combien de courriers ce matin ?',
};
export default lawyers;
export type Lawyers = typeof lawyers;
