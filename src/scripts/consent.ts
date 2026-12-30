/**
 * Accord pour la mesure d'audience. Rien n'est chargé chez Google avant un « oui ».
 * Le choix est gardé 12 mois dans le navigateur.
 */
import { CONSENT_KEY, GTM } from '../config.ts';

type Choice = 'accepted' | 'rejected';
const YEAR = 365 * 24 * 3600 * 1000;
const store = {
  get(): Choice | null {
    try {
      const v = localStorage.getItem(CONSENT_KEY) as Choice | null;
      if (!v) return null;
      const at = Number(localStorage.getItem(`${CONSENT_KEY}_at`));
      if (!at) localStorage.setItem(`${CONSENT_KEY}_at`, String(Date.now()));
      return at && Date.now() - at > YEAR ? null : v;
    } catch {
      return null;
    }
  },
  set(v: Choice) {
    try {
      localStorage.setItem(CONSENT_KEY, v);
      localStorage.setItem(`${CONSENT_KEY}_at`, String(Date.now()));
    } catch {
      /* navigation privée : la question reviendra */
    }
  },
};

declare global {
  interface Window { dataLayer?: unknown[] }
}
const layer = (window.dataLayer ??= []);
// GTM attend l'objet `arguments`, pas un tableau.
function gtag(..._args: unknown[]) {
  // eslint-disable-next-line prefer-rest-params
  layer.push(arguments);
}
const SIGNALS = ['ad_storage', 'ad_user_data', 'ad_personalization', 'analytics_storage'];
const all = (state: 'granted' | 'denied') => Object.fromEntries(SIGNALS.map((k) => [k, state]));

let loaded = false;
function start() {
  if (loaded) return;
  loaded = true;
  gtag('consent', 'default', { ...all('denied'), analytics_storage: 'granted' });
  layer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM}`;
  document.head.append(s);
}

/** L'accord est repris : on coupe la mesure, on efface ses cookies et on recharge la page sans elle. */
function forget() {
  for (const c of document.cookie.split('; ')) {
    const name = c.split('=')[0] ?? '';
    const id = /^_ga_(\w+)$/.exec(name)?.[1];
    if (id) (window as unknown as Record<string, boolean>)[`ga-disable-G-${id}`] = true;
    if (/^_g(a|id|at|cl)/.test(name)) for (const d of ['', `; domain=.${location.hostname}`]) document.cookie = `${name}=; max-age=0; path=/${d}`;
  }
  location.reload();
}

const banner = document.getElementById('cookies-banner')!;
let opener: HTMLElement | null = null;
const choice = store.get();
if (choice === 'accepted') start();
if (!choice) {
  // La question attend le premier défilement, ou huit secondes : elle ne couvre pas l'ouverture de la page.
  const wait = new AbortController();
  const ask = () => {
    wait.abort();
    clearTimeout(timer);
    if (!store.get()) banner.hidden = false;
  };
  const timer = setTimeout(ask, 8000);
  addEventListener('scroll', ask, { passive: true, signal: wait.signal });
}

banner.addEventListener('click', (e) => {
  const v = (e.target as HTMLElement).closest<HTMLElement>('[data-consent]')?.dataset.consent as Choice | undefined;
  if (!v) return;
  const before = store.get();
  store.set(v);
  banner.hidden = true;
  opener?.focus({ preventScroll: true });
  opener = null;
  if (v === 'accepted') start();
  else if (loaded || before === 'accepted') forget();
});
document.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-cookies]');
  if (!b) return;
  opener = b;
  banner.hidden = false;
  banner.focus();
});
