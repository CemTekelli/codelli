import type { Stage } from '../types.ts';

const stage: Stage = {
  title: 'Essayez un exemple',
  steps: { arrives: 'Ça arrive', prepares: 'L’IA prépare', decides: 'Vous décidez' },
  again: 'Recommencer',
  note: 'Exemples fictifs',
  items: [
    {
      tab: 'Un mail',
      from: 'Claire Morel',
      meta: '8 h 12',
      text: 'Bonjour, nous serons prêts <mark>jeudi, pas mardi</mark>. On peut décaler ?',
      checks: [
        { text: 'Jeudi, votre équipe est prise', bad: true },
        { text: 'Vendredi, elle est libre', bad: false },
      ],
      draft: 'Bonjour Claire, nous viendrons vendredi à 8 heures.',
      ask: 'Envoyer cette réponse ?',
      yes: 'Oui',
      no: 'Non',
      doneYes: 'Envoyé. Votre planning est à jour.',
      doneNo: 'Rien n’est parti.',
    },
    {
      tab: 'Une facture',
      from: 'Peintures Lambert',
      meta: 'Facture',
      rows: [
        { label: 'Peinture, trois pièces', value: '1 250 €', mark: false },
        { label: 'Supplément', value: '320 €', mark: true },
        { label: 'Total', value: '1 570 €', mark: false },
      ],
      checks: [
        { text: 'Le devis signé disait 1 250 €', bad: false },
        { text: 'Le supplément n’était pas prévu', bad: true },
      ],
      draft: 'Bonjour, le supplément de 320 € ne figure pas au devis.',
      ask: 'Contester la facture ?',
      yes: 'Oui',
      no: 'Non',
      doneYes: 'La contestation est partie.',
      doneNo: 'Rien n’est parti.',
    },
    {
      tab: 'Un dossier',
      from: 'Dossier Renard',
      meta: '12 pièces',
      pieces: { total: 12, missing: 8 },
      checks: [
        { text: '11 pièces sont en ordre', bad: false },
        { text: 'L’attestation d’assurance manque', bad: true },
      ],
      draft: 'Bonjour Monsieur Renard, il nous manque votre attestation.',
      ask: 'La lui demander ?',
      yes: 'Oui',
      no: 'Non',
      doneYes: 'Demande envoyée.',
      doneNo: 'Rien n’est parti.',
    },
  ],
};

const home = {
  meta: {
    title: 'Codelli - L’IA pour les entreprises belges',
    description:
      'Codelli installe une IA qui traite vos e-mails, vos factures et vos dossiers. Vous validez. Pour les entreprises belges, en FR, NL et EN.',
  },
  hero: {
    title: 'L’IA prépare, vous décidez',
    text: 'Nous installons une IA qui traite vos mails, vos factures et vos dossiers. Vous validez, c’est tout.',
    alt: 'Une haute pile de papiers en désordre, et tout en bas un dossier bleu',
    start: { n: 17, text: 'dossiers ce matin' },
    end: { n: 1, text: 'décision pour vous' },
    replay: 'Revoir',
  },
  stage,
  how: {
    title: 'Comment ça se passe',
    items: [
      { name: 'On en parle', text: '30 minutes, gratuit.' },
      { name: 'On l’installe', text: 'Dans les outils que vous avez déjà.' },
      { name: 'Vous validez', text: 'Vous avez toujours le dernier mot.' },
    ],
  },
  prices: {
    title: 'Combien ça coûte',
    text: 'Hors TVA. Le prix est fixé par écrit avant de commencer.',
  },
  lawyers: {
    title: 'Vous êtes avocat ?',
    text: 'L’IA lit votre courrier et repère les délais absents de votre agenda.',
    cta: 'Essayer',
    letter: { title: 'Courrier', label: 'Au plus tard le', tag: 'Pas à l’agenda' },
  },
  proof: {
    quote: '« Codelli a livré dans les délais, dans le budget, et le produit fonctionne exactement comme prévu. »',
    name: 'Fuat Yuksel',
    role: 'Managing Director, Nautilus',
  },
};
export default home;
export type Home = typeof home;
