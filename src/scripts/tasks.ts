/** Les cinq démonstrations de la page « Sur mesure ». */
import type { Custom } from '../content/fr/custom.ts';

type Text = Pick<Custom['tasks'], 'check' | 'complete' | 'watch'>;
const text = JSON.parse(document.getElementById('tasks-text')!.textContent!) as Text;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const all = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const one = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k: string) => String(v[k] ?? ''));

/* Panneaux */
const panels = all('#tasks > .task');
const open = (i: number, focus = false) => {
  panels.forEach((p, k) => {
    p.classList.toggle('on', k === i);
    one('.tab', p).setAttribute('aria-expanded', String(k === i));
  });
  if (focus) one('h3', panels[i]).focus({ preventScroll: true });
};
panels.forEach((p, i) => one('.tab', p).addEventListener('click', () => open(i, true)));
const fromHash = () => {
  const i = panels.findIndex((p) => `#${p.id}` === location.hash);
  if (i >= 0) open(i);
};
addEventListener('hashchange', fromHash);
fromHash();

/* Trier */
{
  const root = one('#sort');
  const buttons = all('button', root);
  const paths = all<SVGPathElement>('path', root);
  const desks = all('ul:last-of-type > li', root);
  const dot = one('.dot', root);
  const svg = one<SVGElement>('svg', root);
  let run = 0;
  const send = (i: number) => {
    const mine = ++run;
    const to = Number(buttons[i]!.dataset.to);
    const you = to === desks.length - 1;
    buttons.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    desks.forEach((d) => d.classList.remove('got'));
    paths.forEach((p, k) => {
      p.classList.toggle('on', k === i);
      p.classList.toggle('you', you);
    });
    dot.style.background = you ? 'var(--cobalt)' : 'var(--ink)';
    const arrive = () => {
      dot.style.opacity = '0';
      desks[to]!.classList.add('got');
    };
    if (calm.matches) return arrive();
    const path = paths[i]!;
    const length = path.getTotalLength();
    const t0 = performance.now();
    dot.style.opacity = '1';
    const step = (now: number) => {
      if (mine !== run) return;
      const k = Math.min(1, Math.max(0, (now - t0) / 850));
      const e = k < 0.5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2;
      const p = path.getPointAtLength(length * e);
      const s = svg.getBoundingClientRect();
      const o = root.getBoundingClientRect();
      dot.style.transform = `translate(${s.left - o.left + (p.x * s.width) / 100}px, ${s.top - o.top + (p.y * s.height) / 400}px)`;
      if (k < 1) requestAnimationFrame(step);
      else arrive();
    };
    requestAnimationFrame(step);
  };
  buttons.forEach((b, i) => b.addEventListener('click', () => send(i)));
  new IntersectionObserver((entries, io) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    if (!run) send(0);
  }, { threshold: 0.4 }).observe(root);
}

/* Vérifier */
{
  const input = one<HTMLInputElement>('#limit');
  const bars = all('#gaps i');
  const lines = all('#gaps u');
  const show = () => {
    const limit = Number(input.value);
    const n = bars.filter((b) => {
      const over = Number(b.dataset.v) > limit;
      b.classList.toggle('x', over);
      return over;
    }).length;
    const label = `${input.value.replace('.', text.check.decimal)}\u00a0%`;
    one('#limit-out').textContent = label;
    input.setAttribute('aria-valuetext', label);
    lines[0]!.style.top = `${50 - limit * 4.7}%`;
    lines[1]!.style.top = `${50 + limit * 4.7}%`;
    one('#limit-say').innerHTML = n === 0 ? text.check.none : n === 1 ? text.check.one : fill(text.check.many, { n, r: bars.length - n });
  };
  input.addEventListener('input', show);
  show();
}

/* Compléter */
{
  const root = one('#stack');
  const button = one('button', root);
  button.addEventListener('click', () => {
    const full = root.classList.toggle('full');
    one('p', root).textContent = full ? text.complete.full : text.complete.missing;
    button.textContent = full ? text.complete.again : text.complete.ask;
  });
}

/* Retrouver */
{
  const buttons = all('#find button');
  const answers = all('#find .answers > div');
  buttons.forEach((b, i) =>
    b.addEventListener('click', () => {
      buttons.forEach((x, k) => x.setAttribute('aria-pressed', String(k === i)));
      answers.forEach((x, k) => (x.hidden = k !== i));
    }));
}

/* Surveiller */
{
  const root = one('#watch');
  const input = one<HTMLInputElement>('input', root);
  const days = all('.days i', root);
  const box = one('.alert', root);
  const [head, sub] = all('p', box);
  const { events, now, soon1, soon, nothing, next, last } = text.watch;
  const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  const show = () => {
    const d = Number(input.value);
    const hot = events.find((e) => e.day >= d && e.day - d <= 15);
    days.forEach((x, i) => {
      const kind = hot?.day === i ? 'x' : events.some((e) => e.day === i) ? 'e' : i === d ? 'here' : '';
      x.className = `${kind}${i < d ? ' past' : ''}`;
    });
    box.classList.toggle('x', !!hot);
    if (hot) {
      const n = hot.day - d;
      head!.textContent = capital(fill(n === 0 ? now : n === 1 ? soon1 : soon, { n, what: hot.what, does: hot.does }));
      sub!.textContent = hot.ask;
    } else {
      const e = events.find((x) => x.day > d);
      head!.textContent = nothing;
      sub!.textContent = e ? fill(next, { n: e.day - d, what: e.what }) : last;
    }
    input.setAttribute('aria-valuetext', `${head!.textContent} ${sub!.textContent}`);
  };
  input.addEventListener('input', show);
  show();
}
