/** Textes communs à toutes les pages. Le français définit la forme : une clé oubliée en NL ou EN arrête la construction. */
const site = {
  skip: 'Aller au contenu',
  home: 'Codelli, accueil',
  nav: {
    label: 'Principal',
    examples: 'Exemples',
    prices: 'Prix',
    lawyers: 'Avocats',
    menu: 'Menu',
    close: 'Fermer',
    languages: 'Langue',
  },
  book: 'Réserver un appel',
  closing: { title: 'On en parle ?', text: '30 minutes, gratuit.', city: 'Bruxelles' },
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
    text: 'Pouvons-nous compter votre visite ?',
    more: 'En savoir plus',
    accept: 'Oui',
    refuse: 'Non',
  },
  notFound: {
    title: 'Cette page n’existe plus',
    text: 'Le site a changé, elle aussi.',
    back: 'Retour à l’accueil',
  },
  share: { alt: 'Une rangée de dossiers noirs et blancs, un seul est bleu' },
  from: 'dès',
  perMonth: '/mois',
  offers: {
    diagnosis: { name: 'Diagnostic', short: 'Nous trouvons où l’IA vous fait gagner du temps.' },
    automation: { name: 'Automatisation', short: 'L’IA prend une tâche en charge.' },
    system: { name: 'Système métier', short: 'Plusieurs tâches reliées, avec votre propre écran.' },
    care: { name: 'Suivi', short: 'Nous entretenons et améliorons votre IA.' },
  },
};
export default site;
export type Site = typeof site;
