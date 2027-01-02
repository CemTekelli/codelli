/**
 * Les évènements envoyés à Google Tag Manager. Rien n'est noté avant l'accord du visiteur, même en attente :
 * un geste fait avant le « oui » n'est jamais envoyé après coup.
 */
declare global {
  interface Window { dataLayer?: unknown[] }
}
export const track = (event: string, data: Record<string, string | number> = {}) => {
  if (document.querySelector('script[src*="googletagmanager.com"]')) window.dataLayer?.push({ event, ...data });
};
