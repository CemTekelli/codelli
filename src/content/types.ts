/** Un exemple à essayer : ce qui arrive, ce que l'IA prépare, ce que vous décidez. */
export type Example = {
  tab: string;
  from: string;
  meta: string;
  /** Ce qui arrive : un texte, des lignes de facture, ou des pièces dont une manque. */
  text?: string;
  rows?: { label: string; value: string; mark: boolean }[];
  pieces?: { total: number; missing: number };
  checks: { text: string; bad: boolean }[];
  draft: string;
  ask: string;
  yes: string;
  no: string;
  doneYes: string;
  doneNo: string;
};
export type Stage = {
  title: string;
  steps: { arrives: string; prepares: string; decides: string };
  again: string;
  note: string;
  items: Example[];
};
