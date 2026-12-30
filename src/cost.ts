import { PRICES } from './config.ts';

/**
 * Le calcul de l'accueil : un par problème, dans l'ordre de `home.stage.items`.
 * Quantité × valeur × nombre de périodes. Les valeurs de départ sont des exemples, sauf 48 € :
 * coût horaire moyen de la main-d'œuvre en Belgique, 48,2 € en 2024 (Eurostat, lc_lci_lev).
 */
type Slider = { min: number; max: number; step: number; start: number };
export type Cost = { amount: Slider; hours: boolean; value: Slider; every: 'month' | 'week' };

const HOUR: Slider = { min: 25, max: 90, step: 1, start: 48 };
export const COSTS: Cost[] = [
  { amount: { min: 1, max: 20, step: 1, start: 1 }, hours: false, value: { min: 500, max: 20000, step: 500, start: 2000 }, every: 'month' },
  { amount: { min: 1, max: 100, step: 1, start: 25 }, hours: true, value: { min: 30, max: 150, step: 5, start: 65 }, every: 'month' },
  { amount: { min: 1, max: 60, step: 1, start: 8 }, hours: true, value: HOUR, every: 'week' },
  { amount: { min: 1, max: 40, step: 1, start: 4 }, hours: true, value: { min: 100, max: 5000, step: 100, start: 500 }, every: 'month' },
  { amount: { min: 1, max: 60, step: 1, start: 12 }, hours: true, value: HOUR, every: 'week' },
];
/** 52 semaines, moins 4 de congé légal et 2 de jours fériés. */
export const TIMES = { month: 12, week: 46 } as const;

/** On compare une année de perte à une année de prix : diagnostic, une automatisation et douze mois de suivi. */
export const CARE_YEAR = PRICES.care * 12;
export const FIRST_YEAR = PRICES.diagnosis + PRICES.automation + CARE_YEAR;

/** Arrondi à la centaine : c'est un ordre de grandeur, pas un devis. */
export const yearly = (amount: number, value: number, every: Cost['every']): number => Math.round((amount * value * TIMES[every]) / 100) * 100;
