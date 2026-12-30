const booking = {
  meta: {
    title: 'Réserver un appel de 30 minutes - Codelli',
    description:
      'Trente minutes avec le fondateur pour savoir si un système IA se justifie chez vous. Gratuit, en français, néerlandais ou anglais.',
  },
  title: 'Trente minutes pour savoir si un système se justifie',
  text: 'Vous racontez ce qui coince. Nous vous disons si l’IA peut aider, par où commencer et à quel prix. Parfois, la réponse est non.',
  who: 'Avec Cem Tekelli, le fondateur. En visioconférence, en français, en néerlandais ou en anglais. Gratuit.',
  prepare: {
    title: 'Pour que l’appel soit utile',
    items: [
      'Choisissez la tâche qui prend le plus de temps à votre équipe.',
      'Notez les outils qu’elle utilise aujourd’hui.',
      'Pensez à un cas récent. Ne nous envoyez aucun document confidentiel avant l’appel.',
    ],
  },
  after: {
    title: 'Et après ?',
    text: 'Si un système se justifie, vous recevez une proposition écrite avec le périmètre, le prix et la date. Sinon, nous vous le disons pendant l’appel.',
  },
  calendar: {
    title: 'Choisissez un moment',
    duration: '30 minutes, en visioconférence',
    open: 'Voir les créneaux',
    note: 'Le calendrier est fourni par Calendly et se charge quand vous cliquez.',
    frame: 'Calendrier de rendez-vous',
    outside: 'Le calendrier ne s’affiche pas ? Ouvrez-le dans un nouvel onglet.',
  },
  form: {
    title: 'Vous préférez écrire ?',
    name: 'Votre nom',
    email: 'Votre e-mail',
    company: 'Votre entreprise',
    optional: 'facultatif',
    message: 'Qu’est-ce qui coince ?',
    trap: 'Ne pas remplir',
    send: 'Envoyer',
    sending: 'Envoi en cours',
    errors: {
      name: 'Indiquez votre nom.',
      email: 'Cette adresse e-mail semble incomplète.',
      message: 'Dites-nous en une phrase ce qui coince.',
    },
    sent: 'Votre message est arrivé. Cem vous répond personnellement.',
    failed: 'Votre message n’est pas parti. Réessayez, ou écrivez à info@codelli.tech.',
    privacy: 'Ce que nous faisons de vos données',
  },
};
export default booking;
export type Booking = typeof booking;
