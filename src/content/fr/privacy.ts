/** Mentions légales, confidentialité et cookies. Texte à garder d'accord avec ce que fait vraiment le site. */
const privacy = {
  meta: {
    title: 'Confidentialité et mentions légales - Codelli',
    description: 'Qui édite ce site, quelles données il utilise, pourquoi, et comment exercer vos droits.',
  },
  title: 'Confidentialité et mentions légales',
  updated: 'Dernière mise à jour : 30 décembre 2026',
  legal: {
    title: 'Mentions légales',
    rows: [
      ['Éditeur', 'Cem Tekelli, sous le nom commercial Codelli'],
      ['Forme juridique', 'Entreprise individuelle'],
      ['BCE et TVA', 'BE 1006.208.714'],
      ['Siège social', 'Bruxelles, Belgique'],
      ['E-mail', '<a href="mailto:info@codelli.tech">info@codelli.tech</a>'],
      ['Téléphone', '<a href="tel:+32472628430">+32 472 62 84 30</a>'],
      ['Responsable de publication', 'Cem Tekelli'],
      ['Hébergeur du site', 'Netlify, Inc.'],
    ],
    text: 'Les textes, images et logos de ce site sont protégés par le droit d’auteur et appartiennent à Cem Tekelli, sauf mention contraire.',
  },
  data: {
    title: 'Vos données',
    intro:
      'Cem Tekelli est responsable du traitement de vos données, au sens du Règlement général sur la protection des données (RGPD, UE 2016/679) et du droit belge.',
    collected: {
      title: 'Ce que nous recevons',
      items: [
        'Votre nom, votre e-mail, le nom de votre entreprise et votre message, si vous remplissez le formulaire',
        'Les informations que vous donnez à Calendly, si vous réservez un appel',
        'Vos visites sur ce site, seulement si vous avez accepté la mesure d’audience',
      ],
    },
    purposes: {
      title: 'Pourquoi, et sur quelle base',
      items: [
        '<strong>Répondre à votre message</strong> : mesures prises avant un éventuel contrat, à votre demande',
        '<strong>Organiser un appel</strong>, avec Calendly : votre consentement',
        '<strong>Compter les visites et améliorer le site</strong>, avec Google Analytics : votre consentement',
      ],
    },
    retention: {
      title: 'Combien de temps',
      text: 'Vos messages sont gardés <strong>3 ans</strong> après notre dernier échange. Les données de visite sont gardées <strong>13 mois</strong> au maximum.',
    },
    recipients: {
      title: 'Qui y a accès',
      intro: 'Vos données ne sont jamais vendues. Trois prestataires les traitent pour nous :',
      items: [
        '<strong>Netlify, Inc.</strong> héberge le site et reçoit les messages du formulaire',
        '<strong>Calendly, LLC</strong> gère la prise de rendez-vous',
        '<strong>Google</strong> mesure l’audience, si vous l’avez acceptée',
      ],
      note: 'Ces prestataires peuvent traiter des données hors de l’Union européenne. Les transferts sont encadrés par les clauses contractuelles types de la Commission européenne ou par le EU-US Data Privacy Framework.',
    },
    rights: {
      title: 'Vos droits',
      intro: 'Vous pouvez à tout moment :',
      items: [
        'obtenir une copie de vos données',
        'les faire corriger ou effacer',
        'vous opposer à leur utilisation ou la faire limiter',
        'les recevoir dans un format réutilisable',
        'retirer un accord que vous avez donné',
      ],
      contact:
        'Écrivez à <a href="mailto:info@codelli.tech">info@codelli.tech</a>. Nous répondons dans les <strong>30 jours</strong>. Vous pouvez aussi introduire une réclamation auprès de l’<a href="https://www.autoriteprotectiondonnees.be" rel="noopener">Autorité de protection des données</a>.',
    },
  },
  cookies: {
    title: 'Cookies',
    text: 'Tant que vous n’avez pas répondu, ce site ne dépose aucun cookie et n’appelle aucun service extérieur. Vous pouvez changer d’avis quand vous voulez.',
    change: 'Revoir mon choix',
    caption: 'Ce qui est enregistré sur votre appareil',
    heads: ['Nom', 'Fournisseur', 'À quoi ça sert', 'Durée'],
    rows: [
      ['codelli_cookie_consent', 'Codelli', 'Retenir votre choix', '12 mois'],
      ['_ga, _ga_*', 'Google Analytics', 'Compter les visites, seulement après votre accord', '13 mois'],
    ],
    calendly:
      'Le calendrier de rendez-vous vient de Calendly. Il se charge seulement quand vous cliquez sur « Voir les créneaux » et peut alors déposer ses propres cookies, selon la politique de Calendly.',
  },
  liability: {
    title: 'Responsabilité',
    text: 'Nous tenons ces informations à jour, sans pouvoir garantir qu’elles sont complètes ou exactes à tout moment. Codelli n’est pas responsable du contenu des sites vers lesquels nous renvoyons.',
  },
};
export default privacy;
export type Privacy = typeof privacy;
