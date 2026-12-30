/** Le bureau du matin : choisir un dossier, trancher, annuler, passer au suivant. */
const app = document.getElementById('app')!;
const all = (s: string) => [...app.querySelectorAll<HTMLElement>(s)];
const items = all('.item');
const rows = all('[data-item]');
const slots = all('[data-slot]');
const tabs = all('[role=tab]');
const lists = all('[role=tabpanel]');
const end = app.querySelector<HTMLElement>('.end')!;
const drafts = all('textarea') as HTMLTextAreaElement[];
const first = drafts.map((d) => d.value);
const TOTAL = 42;
let made: (string | null)[] = items.map(() => null);
let here = 0;

const tab = (i: number, focus = false) => {
  tabs.forEach((t, k) => {
    t.setAttribute('aria-selected', String(k === i));
    t.tabIndex = k === i ? 0 : -1;
    lists[k]!.hidden = k !== i;
  });
  if (focus) tabs[i]!.focus();
};
const draw = (focus = false, finished = false) => {
  const left = made.filter((x) => x === null).length;
  app.querySelector('[data-left]')!.textContent = String(left);
  app.querySelector('[data-settled]')!.textContent = String(TOTAL - left);
  end.hidden = !finished;
  items.forEach((x, i) => {
    x.hidden = finished || i !== here;
    const done = made[i] !== null;
    x.querySelector<HTMLElement>('.ask')!.hidden = done;
    x.querySelector<HTMLElement>('.settled')!.hidden = !done;
    drafts[i]!.readOnly = done;
  });
  rows.forEach((r, i) => {
    const why = r.querySelector<HTMLElement>('span')!;
    const m = made[i];
    r.setAttribute('aria-current', String(i === here && !finished));
    r.classList.toggle('ok', m !== null);
    why.textContent = m === null ? why.dataset.why! : m === '0' ? app.dataset.done!.replace('{what}', why.dataset.as!) : app.dataset.other!;
  });
  slots.forEach((s, i) => {
    s.classList.toggle('ok', made[i] !== null);
    s.classList.toggle('here', i === here && made[i] === null && !finished);
  });
  if (focus) (finished ? end : items[here]!).querySelector('h3')!.focus({ preventScroll: true });
};
const forward = () => {
  const next = made.indexOf(null);
  if (next >= 0) here = next;
  draw(true, next < 0);
};

app.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('button');
  if (!b) return;
  const { item, act } = b.dataset;
  if (b.role === 'tab') tab(tabs.indexOf(b));
  else if (item) {
    here = Number(item);
    draw(true);
  } else if (act === 'reset') {
    made = items.map(() => null);
    drafts.forEach((d, i) => (d.value = first[i]!));
    here = 0;
    tab(0);
    draw(true);
  } else if (act === 'undo') {
    made[here] = null;
    draw(true);
  } else if (act === 'next') forward();
  else if (act) {
    made[here] = act;
    forward();
  }
});
app.querySelector('[role=tablist]')!.addEventListener('keydown', (e) => {
  if (!/^Arrow(Left|Right)$/.test((e as KeyboardEvent).key)) return;
  tab(tabs[0]!.getAttribute('aria-selected') === 'true' ? 1 : 0, true);
});
export {};
