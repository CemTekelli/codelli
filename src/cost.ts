import { PRICES } from './config.ts';

/**
 * Le calcul de l'accueil : un par problème, dans l'ordre de `home.cost.items`.
 * Quantité × valeur × nombre de périodes. Les valeurs de départ sont des exemples, sauf 48 € :
 * coût horaire moyen de la main-d'œuvre en Belgique, 48,2 € en 2024 (Eurostat, lc_lci_lev).
 * 14 heures et 65 € sont celles de l'exemple dessiné à côté (14 h, 910 €).
 */
type Slider = { min: number; max: number; step: number; start: number };
export type Cost = { amount: Slider; hours: boolean; value: Slider; every: 'month' | 'week' };

const HOUR: Slider = { min: 25, max: 90, step: 1, start: 48 };
export const COSTS: Cost[] = [
  { amount: { min: 0, max: 10, step: 1, start: 2 }, hours: false, value: { min: 200, max: 10000, step: 100, start: 1000 }, every: 'month' },
  { amount: { min: 0, max: 80, step: 1, start: 14 }, hours: true, value: { min: 30, max: 150, step: 5, start: 65 }, every: 'month' },
  { amount: { min: 0, max: 40, step: 1, start: 8 }, hours: true, value: HOUR, every: 'week' },
  { amount: { min: 0, max: 24, step: 1, start: 4 }, hours: true, value: { min: 100, max: 3000, step: 100, start: 700 }, every: 'month' },
  { amount: { min: 0, max: 40, step: 1, start: 10 }, hours: true, value: HOUR, every: 'week' },
];
/** 52 semaines, moins 4 de congé légal et 2 de jours fériés. */
const TIMES = { month: 12, week: 46 } as const;

/** On compare une année de perte à une année de prix : une automatisation, diagnostic déduit, et douze mois de suivi. */
export const CARE_YEAR = PRICES.care * 12;
export const FIRST_YEAR = PRICES.automation + CARE_YEAR;

/** Arrondi à la centaine : c'est un ordre de grandeur, pas un devis. */
export const yearly = (amount: number, value: number, every: Cost['every']): number => Math.round((amount * value * TIMES[every]) / 100) * 100;

/**
 * La part de la perte que l'IA doit récupérer pour payer sa première année, en pour cent, et ce qu'on en dit.
 * Au-delà de 60 %, on prévient. Si la perte est plus petite que le prix, on le dit aussi : à garder.
 */
export const judge = (lost: number): { share: number; say: 'need' | 'hard' | 'not' } => {
  const share = lost ? Math.ceil((FIRST_YEAR / lost) * 100) : Infinity;
  return { share, say: share > 100 ? 'not' : share > 60 ? 'hard' : 'need' };
};
