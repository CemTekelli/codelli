/** Remet les dates des démonstrations à la semaine de la visite. */
import type { DateFormat } from '../i18n/dates.ts';
import { formatDate } from '../i18n/dates.ts';

const lang = document.documentElement.lang.slice(0, 2);
for (const el of document.querySelectorAll<HTMLElement>('time[data-day]')) {
  const s = formatDate(Number(el.dataset.day), el.dataset.format as DateFormat, lang);
  if (el.textContent !== s) el.textContent = s;
}
