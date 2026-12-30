/** Réglages communs du site. Une seule source pour chaque information. */
export const SITE = 'https://codelli.tech';

export const COMPANY = {
  name: 'Codelli',
  founder: 'Cem Tekelli',
  email: 'tekelli.cem@outlook.com',
  phone: '+32 472 62 84 30',
  phoneHref: 'tel:+32472628430',
  /** Numéro d'entreprise (BCE) */
  number: '1006.208.714',
  linkedin: 'https://www.linkedin.com/company/codelli-engineering/',
  instagram: 'https://www.instagram.com/codelli.tech/',
} as const;

/** Prix hors TVA, en euros. Repris par les pages, les données structurées et llms.txt. */
export const PRICES = { diagnosis: 1500, automation: 6000, system: 20000, care: 250, systemCare: 500 } as const;
export type Offer = keyof typeof PRICES;
/** Le suivi se paie au mois, le diagnostic a un prix fixe. Le reste est un prix de départ. */
export const monthly = (k: Offer): boolean => k === 'care' || k === 'systemCare';
export const fixed = (k: Offer): boolean => k === 'diagnosis';

export const CALENDLY = 'https://calendly.com/cem-tkl98/30min';

/** Google Tag Manager. Chargé seulement après accord, voir src/scripts/consent.ts. */
export const GTM = 'GTM-N6J49WQW';
export const CONSENT_KEY = 'codelli_cookie_consent';
