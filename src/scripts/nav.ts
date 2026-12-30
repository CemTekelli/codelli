/** En-tête : fond blanc dès qu'on défile, caché vers le bas, de retour vers le haut. */
const nav = document.getElementById('nav')!;
const narrow = matchMedia('(max-width: 960px)');
let last = scrollY;
/** Vrai pendant qu'un lien nous amène à une section : sur téléphone, l'en-tête ne vient pas se poser sur son titre. */
let going = false;
let timer = 0;
const arrive = (ms: number) => {
  clearTimeout(timer);
  timer = window.setTimeout(() => (going = false), ms);
};
const follow = () => {
  const y = scrollY;
  nav.classList.toggle('stuck', y > 24);
  if (going) {
    nav.classList.toggle('away', y >= 140);
    arrive(200);
  } else if (y < 140 || y < last - 5) nav.classList.remove('away');
  else if (y > last + 5) nav.classList.add('away');
  last = y;
};
addEventListener('scroll', follow, { passive: true });
follow();

/** Menu mobile. Les attributs command/commandfor suffisent aux navigateurs récents, voici pour les autres. */
const menu = document.getElementById('menu') as HTMLDialogElement;
if (!('commandForElement' in HTMLButtonElement.prototype)) {
  document.querySelector('[command="show-modal"]')?.addEventListener('click', () => menu.showModal());
  menu.querySelector('[command="close"]')?.addEventListener('click', () => menu.close());
}
document.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  const a = t.closest('a');
  const here = a?.pathname === location.pathname && a?.host === location.host;
  if (here && a?.hash && narrow.matches) {
    going = true;
    arrive(700);
  }
  // Vers une autre page, le menu reste ouvert jusqu'à son arrivée : l'ancienne page ne réapparaît pas entre les deux.
  if (menu.open && (t === menu || here)) menu.close();
});
// Pareil quand on choisit un problème : la page se recale sur la réponse, l'en-tête ne vient pas dessus.
document.addEventListener('change', (e) => {
  if (!narrow.matches || !(e.target as HTMLElement).matches('[name=probleme]')) return;
  going = true;
  arrive(700);
});
addEventListener('pageshow', (e) => e.persisted && menu.close());
// Le navigateur rend le focus au bouton « Menu » : utile au clavier, un cadre de trop au doigt.
let touch = false;
addEventListener('pointerdown', () => (touch = true), true);
addEventListener('keydown', () => (touch = false), true);
menu.addEventListener('close', () => touch && (document.activeElement as HTMLElement | null)?.blur());
matchMedia('(min-width: 961px)').addEventListener('change', (e) => e.matches && menu.close());
export {};
