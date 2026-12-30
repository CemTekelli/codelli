/** Textes communs à toutes les pages. Le français définit la forme : une clé oubliée en NL ou EN arrête la construction. */
const site = {
  skip: 'Aller au contenu',
  home: 'Codelli, accueil',
  nav: {
    label: 'Principal',
    lawyers: 'Agent avocats',
    custom: 'Sur mesure',
    prices: 'Prix',
    about: 'À propos',
    menu: 'Menu',
    close: 'Fermer',
    languages: 'Langue',
  },
  book: 'Réserver un appel',
  closing: { title: 'Quel dossier n’avance pas chez vous ?', city: 'Bruxelles, Belgique' },
  footer: {
    label: 'Pied de page',
    blog: 'Blog',
    privacy: 'Confidentialité',
    legal: 'Mentions légales',
    cookies: 'Choix des cookies',
    company: 'Codelli, BCE',
  },
  cookies: {
    label: 'Mesure d’audience',
    text: 'Nous comptons les visites de ce site, seulement si vous êtes d’accord.',
    more: 'En savoir plus',
    accept: 'Accepter',
    refuse: 'Refuser',
  },
  notFound: {
    title: 'Cette page n’existe plus',
    text: 'Elle a peut-être changé d’adresse avec le nouveau site.',
    back: 'Retour à l’accueil',
  },
  share: { alt: 'Une rangée de dossiers noirs et blancs, un seul est bleu' },
  from: 'à partir de',
  perMonth: '/mois',
  offers: {
    diagnosis: { name: 'Diagnostic', short: 'Savoir où l’IA rapporte chez vous, et où elle ne sert à rien.' },
    automation: { name: 'Automatisation', short: 'Un processus complet, dans les outils de votre équipe.' },
    system: { name: 'Système métier', short: 'Plusieurs étapes reliées, avec votre propre interface.' },
    care: { name: 'Suivi', short: 'Le système reste entretenu et évolue avec votre activité.' },
  },
};
export default site;
export type Site = typeof site;
