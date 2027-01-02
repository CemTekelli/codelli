/** Les exemples : Oui fait passer le cobalt sur le panneau, et tout ce qui attendait devient noir. Non laisse les choses en place. */
import { track } from './track.ts';

const calm = matchMedia('(prefers-reduced-motion: reduce)');

const show = (box: HTMLElement, text: string, answer: 'yes' | 'no' | undefined) => {
  box.classList.remove('yes', 'no', 'play', 'wait');
  if (answer) box.classList.add(answer);
  box.querySelector('.ask')!.textContent = text;
  box.querySelector<HTMLElement>('.choice')!.hidden = !!answer;
  box.querySelector<HTMLElement>('.again')!.hidden = !answer;
};
/** Remet l'exemple à la question, et rejoue son entrée. */
export const replay = (box: HTMLElement) => {
  show(box, box.dataset.ask!, undefined);
  void box.offsetWidth;
  box.classList.add('play');
};
document.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('.decision button');
  const box = b?.closest<HTMLElement>('.decision');
  if (!b || !box) return;
  if (b.matches('.again')) {
    replay(box);
    box.querySelector<HTMLElement>('.choice button')!.focus({ preventScroll: true });
    return;
  }
  const yes = 'yes' in b.dataset;
  track('example_decided', { answer: yes ? 'yes' : 'no' });
  const settle = () => {
    show(box, b.dataset.say!, yes ? 'yes' : 'no');
    box.querySelector<HTMLElement>('.again')!.focus({ preventScroll: true });
  };
  if (!yes || calm.matches) return settle();
  box.querySelector('.sweep')!.animate(
    [{ transform: 'translateX(101%)' }, { transform: 'none', offset: 0.44 }, { transform: 'none', offset: 0.56 }, { transform: 'translateX(-101%)' }],
    { duration: 720, easing: 'cubic-bezier(0.65, 0, 0.1, 1)' },
  );
  setTimeout(settle, 350);
});
