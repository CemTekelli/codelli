import type { Lang } from './routes.ts';

/** Espaces insécables du français, posées ici une fois pour toutes : on écrit les textes avec des espaces simples. */
const frenchSpaces = (s: string): string =>
  s
    .replace(/ ([?!:;%€»°])/g, '\u00a0$1')
    .replace(/« /g, '«\u00a0')
    .replace(/(\d) (\d{3})(?!\d)/g, '$1\u00a0$2')
    .replace(/(\d) h (\d)/g, '$1\u00a0h\u00a0$2');
const otherSpaces = (s: string): string => s.replace(/€ (\d)/g, '€\u00a0$1').replace(/ °/g, '\u00a0°');

/** Applique une fonction à tous les textes d'un objet de contenu. */
function mapText<T>(value: T, f: (s: string) => string): T {
  if (typeof value === 'string') return f(value) as T;
  if (Array.isArray(value)) return value.map((v) => mapText(v, f)) as T;
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, mapText(v, f)])) as T;
  return value;
}
export const typography = <T>(content: T, lang: Lang): T => mapText(content, lang === 'fr' ? frenchSpaces : otherSpaces);

/** Les grands titres en deux temps : la virgule est aussi le retour à la ligne. */
export const atComma = (title: string): string => title.replace(/, /, ',<br>');

/**
 * Prix écrit comme on l'écrit dans chaque langue. À la main : Intl change d'une version de Node à l'autre.
 */
export const price = (n: number, lang: Lang): string => {
  const sep = { fr: '\u00a0', nl: '.', en: ',' }[lang];
  const s = String(n).replace(/\B(?=(\d{3})+$)/g, sep);
  return lang === 'fr' ? `${s}\u00a0€` : lang === 'nl' ? `€\u00a0${s}` : `€${s}`;
};

/** Une heure de la journée, en minutes depuis minuit, écrite comme dans chaque langue. */
export const clock = (minutes: number, lang: Lang): string => {
  const h = Math.floor(minutes / 60) % 24;
  const m = String(Math.floor(minutes) % 60).padStart(2, '0');
  return lang === 'fr' ? `${h}\u00a0h\u00a0${m}` : lang === 'nl' ? `${h}.${m}\u00a0u.` : `${h % 12 || 12}:${m}\u00a0${h < 12 ? 'am' : 'pm'}`;
};
