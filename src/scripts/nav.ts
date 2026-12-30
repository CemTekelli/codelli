/** En-tête : fond blanc dès qu'on défile, caché vers le bas, de retour vers le haut. */
const nav = document.getElementById('nav')!;
let last = scrollY;
const follow = () => {
  const y = scrollY;
  nav.classList.toggle('stuck', y > 24);
  if (y < 140 || y < last - 5) nav.classList.remove('away');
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
menu.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  if (t === menu || t.closest('a')) menu.close();
});
matchMedia('(min-width: 1101px)').addEventListener('change', (e) => e.matches && menu.close());
export {};
