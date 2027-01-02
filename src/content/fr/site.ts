/** Textes communs à toutes les pages. Le français définit la forme : une clé oubliée en NL ou EN arrête la construction. */
const site = {
  skip: 'Aller au contenu',
  home: 'Codelli, accueil',
  nav: {
    label: 'Principal',
    examples: 'Exemples',
    prices: 'Prix',
    lawyers: 'Cabinets d’avocats',
    menu: 'Menu',
    close: 'Fermer',
    languages: 'Langue',
  },
  book: 'Réserver un appel',
  closing: { title: 'Parlons de votre problème', text: '30 minutes, gratuit.', city: 'Bruxelles' },
  footer: {
    label: 'Pied de page',
    about: 'À propos',
    blog: 'Blog',
    privacy: 'Confidentialité',
    legal: 'Mentions légales',
    cookies: 'Cookies',
    company: 'Codelli, BCE',
  },
  cookies: {
    label: 'Mesure d’audience',
    text: 'Pouvons-nous',
    /** La suite de la question, et le lien vers l'explication. */
    more: 'compter votre visite ?',
    accept: 'Oui',
    refuse: 'Non',
  },
  notFound: {
    title: 'Cette page n’existe plus',
    text: 'Le site a changé, elle aussi.',
    back: 'Retour à l’accueil',
  },
  share: { alt: 'Un planning refait par l’IA, et une question : le valider ?' },
  from: 'dès',
  perMonth: '/mois',
  offers: {
    diagnosis: { name: 'Diagnostic', short: 'Trois problèmes étudiés chez vous, un montant sur chacun. Déduit si vous continuez dans les 3 mois.' },
    automation: { name: 'Automatisation', short: 'Une IA pour un problème, branchée sur vos outils.' },
    system: { name: 'Système métier', short: 'Plusieurs problèmes reliés, avec votre propre écran.' },
    care: { name: 'Suivi d’une automatisation', short: 'Nous surveillons et améliorons votre IA. Utilisation de l’IA et hébergement en plus, au prix coûtant.' },
    systemCare: { name: 'Suivi d’un système métier', short: 'Nous surveillons et améliorons l’ensemble. Utilisation de l’IA et hébergement en plus, au prix coûtant.' },
  },
};
export default site;
export type Site = typeof site;
