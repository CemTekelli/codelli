/** Page avocats. Les dates {{jour|format}} sont comptées depuis le lundi de la semaine en cours, voir src/i18n/dates.ts. */
import type { Stage } from '../types.ts';

const stage: Stage = {
  title: 'Trois courriers, ce matin',
  steps: { arrives: 'Ça arrive', prepares: 'L’IA prépare', decides: 'Vous décidez' },
  again: 'Recommencer',
  note: 'Exemples fictifs',
  items: [
    {
      tab: 'Un délai passe inaperçu',
      from: 'Greffe du tribunal',
      meta: '9 h 02',
      text: 'Maître, <mark>vos conclusions sont attendues au plus tard le {{53|full}}</mark>.',
      checks: [
        { text: 'Dossier Renard', bad: false },
        { text: 'Cette date n’est pas dans votre agenda', bad: true },
      ],
      draft: '{{53|day}} : conclusions Renard. Rappel deux semaines avant.',
      ask: 'L’inscrire à l’agenda ?',
      yes: 'Oui',
      no: 'Non',
      doneYes: 'C’est inscrit, avec un rappel.',
      doneNo: 'Rien n’a été inscrit.',
    },
    {
      tab: 'Une pièce manque',
      from: 'Maître Dubois',
      meta: '8 h 47',
      text: 'Mon cher Confrère, je vous communique <mark>mes pièces 1 à 14</mark>.',
      checks: [
        { text: 'Dossier Lemaire', bad: false },
        { text: 'La pièce 9 n’est pas jointe', bad: true },
      ],
      draft: 'Mon cher Confrère, la pièce 9 manque à votre envoi.',
      ask: 'La réclamer ?',
      yes: 'Oui',
      no: 'Non',
      doneYes: 'Demande envoyée.',
      doneNo: 'Rien n’est parti.',
    },
    {
      tab: 'Deux rendez-vous se croisent',
      from: 'Expert judiciaire',
      meta: '8 h 30',
      text: 'Maître, la réunion d’expertise aura lieu <mark>le {{22|day}} à 10 heures</mark>.',
      checks: [
        { text: 'Dossier Vasseur', bad: false },
        { text: 'Vous avez une audience à 9 h 30', bad: true },
      ],
      draft: 'Monsieur l’Expert, je vous propose deux autres dates.',
      ask: 'Demander une autre date ?',
      yes: 'Oui',
      no: 'Non',
      doneYes: 'Demande envoyée.',
      doneNo: 'Rien n’est parti.',
    },
  ],
};

const lawyers = {
  meta: {
    title: 'IA pour avocats : courrier et délais - Codelli',
    description:
      'Une IA lit le courrier de votre cabinet, le classe et signale les délais absents de l’agenda. Vous validez tout. Programme pilote.',
  },
  trade: 'Cabinets d’avocats',
  status: 'Programme pilote',
  title: 'Votre courrier lu, vos délais surveillés',
  text: 'L’IA classe chaque courrier et vous signale les dates absentes de votre agenda.',
  tryIt: 'Essayer',
  stage,
  /** Les mots écrits dans les exemples dessinés. */
  visuals: { hearing: 'Audience', meeting: 'Expertise' },
  limits: {
    title: 'Ce qu’elle ne fait jamais',
    items: [
      { name: 'Donner un avis', text: 'Le droit reste votre métier.' },
      { name: 'Envoyer seule', text: 'Rien ne part sans votre accord.' },
      { name: 'Supprimer', text: 'Aucun courrier n’est effacé.' },
    ],
  },
  pilot: {
    title: 'Rejoindre le pilote',
    text: 'Le prix, la durée et le traitement de vos données sont fixés par écrit avant tout accès à un dossier.',
  },
};
export default lawyers;
export type Lawyers = typeof lawyers;
