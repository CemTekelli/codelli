/** Un problème et son exemple : ce qui arrive, ce que l'IA prépare, ce que vous décidez. */
export type Example = {
  /** Le problème, en une phrase que le client dirait lui-même. */
  tab: string;
  /** Où ça se passe. Se lit après « Ça arrive ». */
  trade?: string;
  from: string;
  meta?: string;
  /** Ce qui arrive : un message ou des lignes de chiffres. */
  text?: string;
  rows?: { label: string; value: string; mark: boolean }[];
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
