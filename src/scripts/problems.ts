/** Le problème choisi : son exemple se joue. */
import { replay } from './decide.ts';
import { whenSeen } from './seen.ts';

const section = document.getElementById('problemes')!;
const scenes = [...section.querySelectorAll<HTMLElement>('.decision')];
const radios = [...section.querySelectorAll<HTMLInputElement>('[name=probleme]')];
const narrow = matchMedia('(max-width: 1000px)');

/** Où se trouvait la réponse sous le doigt : en se fermant, l'exemple d'avant ne doit pas la déplacer. */
let place: number | undefined;
section.addEventListener('pointerdown', (e) => (place = (e.target as HTMLElement).closest('.pick p')?.getBoundingClientRect().top));
section.addEventListener('keydown', () => (place = undefined));
radios.forEach((r, i) =>
  r.addEventListener('change', () => {
    replay(scenes[i]!);
    if (!narrow.matches || place === undefined) return;
    const line = r.closest('p')!;
    scrollBy({ top: line.getBoundingClientRect().top - place, behavior: 'instant' });
    line.scrollIntoView();
    place = undefined;
  }),
);
/** Le premier exemple attend qu'on arrive à lui pour se jouer. */
const first = scenes[radios.findIndex((r) => r.checked)]!;
first.classList.add('play', 'wait');
whenSeen(first, 0.4, () => first.classList.remove('wait'));
