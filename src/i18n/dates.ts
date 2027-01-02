/**
 * Les démonstrations montrent des dates. Pour qu'elles ne vieillissent jamais, le contenu écrit
 * {{53|long}} : 53 jours après le lundi de la semaine en cours, au format « long ».
 * La page est construite avec la date du jour, puis src/scripts/dates.ts la remet à jour à la visite.
 */
export const FORMATS = {
  long: { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' },
  full: { day: 'numeric', month: 'long', year: 'numeric' },
  weekday: { weekday: 'long', day: 'numeric', month: 'long' },
  day: { day: 'numeric', month: 'long' },
  short: { day: 'numeric', month: 'short' },
  month: { month: 'long', year: 'numeric' },
  number: { day: 'numeric' },
  letter: { weekday: 'narrow' },
} as const satisfies Record<string, Intl.DateTimeFormatOptions>;
export type DateFormat = keyof typeof FORMATS;

const LOCALE: Record<string, string> = { fr: 'fr-BE', nl: 'nl-BE', en: 'en-GB' };

/** Le week-end, on montre déjà la semaine suivante. */
export function monday(now = new Date()): Date {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12);
  const day = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - day + (day > 4 ? 7 : 0));
  return d;
}

export function formatDate(offset: number, format: DateFormat, lang: string, now?: Date): string {
  const d = monday(now);
  d.setDate(d.getDate() + offset);
  const s = new Intl.DateTimeFormat(LOCALE[lang] ?? lang, FORMATS[format]).format(d);
  // Le jour ne se sépare jamais de son mois en fin de ligne.
  return (lang === 'fr' ? s.replace(/^((?:\S+ )?)1 /, '$11er ') : s).replace(/(\d(?:er)?) (?=\p{L})/u, '$1\u00a0');
}

/** Remplace les {{jour|format}} par une balise que le navigateur saura remettre à jour. */
export const withDates = (text: string, lang: string): string =>
  text.replace(/\{\{(-?\d+)\|(\w+)\}\}/g, (_, j: string, f: string) =>
    `<time data-day="${j}" data-format="${f}">${formatDate(Number(j), f as DateFormat, lang)}</time>`);
