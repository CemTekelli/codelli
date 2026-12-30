/** Rassemble les textes des trois langues. Chaque fichier NL et EN a la forme exacte du fichier français. */
import type { Lang } from '../i18n/routes.ts';
import { typography } from '../i18n/text.ts';
import * as fr from './fr/index.ts';
import * as nl from './nl/index.ts';
import * as en from './en/index.ts';

export type Content = typeof fr;
const all: Record<Lang, Content> = { fr: typography({ ...fr }, 'fr'), nl: typography({ ...nl }, 'nl'), en: typography({ ...en }, 'en') };
export const content = (lang: Lang): Content => all[lang];
