/**
 * La journée de l'accueil : une photo par problème, dans l'ordre de `home.stage.items`.
 * Les repères sont posés sur les objets de la photo : x et y de 0 à 1 dans l'image, z le relief (1 = tout près),
 * donné par scripts/jour.py. Le bleu est ce qui reste à décider.
 */
export type Mark = { x: number; y: number; z: number };
export type Side = 'up' | 'down' | 'left' | 'right';
/** Une étiquette accrochée à un repère. `to` : le côté préféré. Si un texte y est déjà, elle prend le premier côté libre. */
export type Pin = Mark & { to: Side };
export type Photo = 'cles' | 'chassis' | 'presse' | 'chantier' | 'compresseur' | 'jour';
export type Hour = {
  photo: Photo;
  /** L'heure affichée, en minutes depuis minuit. */
  time: number;
  /** Ce qui reste visible quand l'écran est plus étroit que la photo, de 0 (gauche) à 1 (droite). */
  narrow: number;
  /** D'où vient le problème. */
  source: Mark;
  blue: Mark;
  /** Les deux contrôles de l'IA. */
  checks: [Pin, Pin];
};

export const DAY: Hour[] = [
  {
    photo: 'cles',
    time: 402,
    narrow: 0.25,
    source: { x: 0.2, y: 0.862, z: 0.75 },
    blue: { x: 0.521, y: 0.378, z: 0.38 },
    checks: [{ x: 0.433, y: 0.59, z: 0.38, to: 'down' }, { x: 0.535, y: 0.378, z: 0.35, to: 'right' }],
  },
  {
    photo: 'chassis',
    time: 510,
    narrow: 0.56,
    source: { x: 0.655, y: 0.5, z: 0.78 },
    blue: { x: 0.531, y: 0.35, z: 0.87 },
    checks: [{ x: 0.395, y: 0.29, z: 0.43, to: 'up' }, { x: 0.65, y: 0.47, z: 0.78, to: 'down' }],
  },
  {
    photo: 'presse',
    time: 615,
    narrow: 0.52,
    source: { x: 0.432, y: 0.615, z: 0.87 },
    blue: { x: 0.511, y: 0.317, z: 0.82 },
    checks: [{ x: 0.436, y: 0.25, z: 0.74, to: 'left' }, { x: 0.511, y: 0.36, z: 0.82, to: 'down' }],
  },
  {
    photo: 'chantier',
    time: 1020,
    narrow: 0.66,
    source: { x: 0.62, y: 0.52, z: 0.75 },
    blue: { x: 0.641, y: 0.494, z: 0.64 },
    checks: [{ x: 0.598, y: 0.475, z: 0.54, to: 'up' }, { x: 0.641, y: 0.505, z: 0.69, to: 'down' }],
  },
  {
    photo: 'compresseur',
    time: 1430,
    narrow: 0.6,
    source: { x: 0.648, y: 0.465, z: 0.63 },
    blue: { x: 0.57, y: 0.595, z: 0.67 },
    checks: [{ x: 0.598, y: 0.36, z: 0.53, to: 'left' }, { x: 0.605, y: 0.755, z: 0.63, to: 'down' }],
  },
];
/** Le soir, le tableau de clés du matin est plein. */
export const END = { photo: 'jour', time: 402 + 1440, narrow: 0.25 } as const;

/** Durée de chaque moment, en hauteurs d'écran : l'ouverture, une heure de la journée, la fin. */
export const SPAN = { hero: 0.8, hour: 1.95, end: 1.1 } as const;
/** Dans une heure : l'IA prépare, second contrôle, réponse prête, à vous, la décision emporte l'écran. */
export const STEP = { first: 0.4, second: 0.6, draft: 0.8, ask: 1, turn: 1.37 } as const;
/** Où la journée se joue : ailleurs (mouvement réduit, téléphone couché, très petit écran), photos et textes se suivent. Le même choix que dans Day.astro. */
export const LIVE = '(prefers-reduced-motion: no-preference) and (min-width: 350px) and (orientation: portrait), (prefers-reduced-motion: no-preference) and (min-width: 961px)';
