/** La démonstration des cinq courriers. */
const desk = document.getElementById('desk')!;
const all = (s: string, r: ParentNode = desk) => [...r.querySelectorAll<HTMLElement>(s)];
const tabs = all('[data-case]');
const cases = all('.case');
const legends = all('[data-legend]');
const slots = new Map(all('[data-day-slot]').map((x) => [x.dataset.daySlot, x]));
const made: (string | undefined)[] = cases.map(() => undefined);
const seen = new Set([0]);
let here = 0;

const draw = () => {
  tabs.forEach((t, i) => {
    t.setAttribute('aria-current', String(i === here));
    t.classList.toggle('ok', made[i] !== undefined || (seen.has(i) && !cases[i]!.querySelector('.ask')));
  });
  cases.forEach((c, i) => {
    c.hidden = i !== here;
    const { slot, keep } = c.dataset;
    if (slot === undefined) return;
    const undone = made[i] === undefined;
    const written = made[i] === '0' || (made[i] === '1' && keep !== undefined);
    // Une réunion déjà inscrite reste visible, une date refusée disparaît.
    slots.get(slot)!.classList.toggle('open', undone && i === here);
    slots.get(slot)!.classList.toggle('set', written);
  });
  legends.forEach((l) => (l.hidden = Number(l.dataset.legend) !== here || (made[here] === '1' && cases[here]!.dataset.keep === undefined)));
};
const open = (i: number) => {
  here = i;
  cases[i]!.classList.toggle('fresh', !seen.has(i));
  seen.add(i);
  draw();
  cases[i]!.querySelector<HTMLElement>('h3')!.focus({ preventScroll: true });
};
desk.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('button');
  if (!b) return;
  const { act } = b.dataset;
  if (b.dataset.case) return open(Number(b.dataset.case));
  if (act === 'next') return open((here + 1) % cases.length);
  if (!act) return;
  made[here] = act;
  const c = cases[here]!;
  c.querySelector<HTMLElement>('.ask')!.hidden = true;
  c.querySelector('.fate')!.classList.add('ok');
  const r = c.querySelector<HTMLElement>(`[data-result="${act}"]`)!;
  r.hidden = false;
  draw();
  r.querySelector('button')!.focus({ preventScroll: true });
});
draw();
export {};
