/** Le calcul de l'accueil. 48 € : coût horaire moyen de la main-d'œuvre en Belgique, 48,2 € en 2024 (Eurostat, lc_lci_lev). */
export const COST = {
  people: { min: 1, max: 20, start: 3 },
  hours: { min: 1, max: 20, start: 4 },
  rate: { min: 25, max: 90, start: 48 },
  /** 52 semaines, moins 4 de congé légal et 2 de jours fériés. */
  weeks: 46,
} as const;

/** Arrondi à la centaine : c'est un ordre de grandeur, pas un devis. */
export const yearly = (people: number, hours: number, rate: number): number =>
  Math.round((people * hours * rate * COST.weeks) / 100) * 100;
