/** Un exemple à essayer : ce qui arrive, ce que l'IA a trouvé et préparé, ce que vous décidez. */
export type Example = {
  from: string;
  meta: string;
  /** Le message reçu. */
  text: string;
  checks: { text: string; bad: boolean }[];
  draft: string;
  ask: string;
  yes: string;
  no: string;
  doneYes: string;
  doneNo: string;
  /** Après « Oui », ce qui est parti, et chez qui. Prend la place de la proposition. */
  sent?: { to: string; text: string }[];
};
export type Stage = {
  title: string;
  /** Écrit dans chaque exemple : on ne doit pas le prendre pour un vrai dossier. */
  tag: string;
  again: string;
  items: (Example & { tab: string })[];
};
