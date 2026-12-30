const about = {
  meta: {
    title: 'Cem Tekelli, fondateur de Codelli',
    description:
      'Vous parlez à celui qui construit. Cem Tekelli conçoit et met en route des systèmes d’IA pour les entreprises belges, à Bruxelles.',
  },
  title: 'Vous parlez à celui qui construit',
  text: 'Cem Tekelli a fondé Codelli à Bruxelles. Il conçoit, développe et met en route chaque système. Zéro sous-traitance.',
  job: 'Fondateur de Codelli',
  before: {
    title: 'Avant Codelli, cinq ans chez IBM, DXC Technology et RTBF',
    text: 'Pour des clients dans les assurances, les laboratoires, l’énergie et les médias.',
  },
  principles: {
    title: 'Comment nous travaillons',
    items: [
      { name: 'Vous gardez la main', text: 'Le système prépare, vous validez ce qui engage l’entreprise.' },
      { name: 'Rien à réapprendre', text: 'Il s’installe dans les outils que votre équipe utilise déjà.' },
      { name: 'Tout par écrit', text: 'Le périmètre, le prix et la date sont fixés avant de démarrer.' },
    ],
  },
  noctix: {
    title: 'Noctix, notre propre produit',
    text: 'Une billetterie complète, conçue et développée par Codelli. En cours de développement.',
    ticket: 'Votre billet',
    ticketNote: 'Démonstration',
  },
};
export default about;
export type About = typeof about;
