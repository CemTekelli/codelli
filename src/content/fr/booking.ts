const booking = {
  meta: {
    title: 'Réserver un appel de 30 minutes - Codelli',
    description:
      'Trente minutes avec le fondateur pour savoir si l’IA peut vous aider. Gratuit, en français, néerlandais ou anglais.',
  },
  title: '30 minutes pour en parler',
  text: 'Vous racontez ce qui vous prend du temps. Cem vous dit si l’IA peut aider, et à quel prix.',
  calendar: {
    title: 'Choisissez un moment',
    duration: 'Gratuit, en visio, en français, néerlandais ou anglais.',
    open: 'Voir les créneaux',
    note: 'Calendrier fourni par Calendly.',
    frame: 'Calendrier de rendez-vous',
    outside: 'Le calendrier ne s’affiche pas ? Ouvrez-le dans un nouvel onglet.',
  },
  form: {
    title: 'Ou écrivez-nous',
    name: 'Votre nom',
    email: 'Votre e-mail',
    message: 'Qu’est-ce qui vous prend du temps ?',
    trap: 'Ne pas remplir',
    send: 'Envoyer',
    sending: 'Envoi en cours',
    errors: {
      name: 'Indiquez votre nom.',
      email: 'Cette adresse e-mail semble incomplète.',
      message: 'Dites-le nous en une phrase.',
    },
    sent: 'Bien reçu. Cem vous répond personnellement.',
    failed: 'Votre message n’est pas parti. Réessayez, ou écrivez à info@codelli.tech.',
    privacy: 'Vos données',
  },
};
export default booking;
export type Booking = typeof booking;
