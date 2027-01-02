/** Le problème choisi et ses deux curseurs : le montant, la part à récupérer, et l'exemple qui se joue quand on le voit. */
import type { Lang } from '../i18n/routes.ts';
import type { Cost } from '../cost.ts';
import { price } from '../i18n/text.ts';
import { FIRST_YEAR, judge, yearly } from '../cost.ts';
import { whenSeen } from './seen.ts';
import { track } from './track.ts';

const section = document.getElementById('problemes')!;
const lang = section.dataset.lang as Lang;
const words = JSON.parse(section.dataset.words!) as Record<'h' | 'lost' | 'need' | 'hard' | 'not', string>;
const radios = [...section.querySelectorAll<HTMLInputElement>('[name=cout]')];
const say = document.getElementById('cost-say')!;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const percent = (n: number) => `${n}${lang === 'fr' ? '\u00a0' : ''}%`;

const cases = [...section.querySelectorAll<HTMLElement>('.case')].map((box) => {
  const $ = <T extends HTMLElement>(s: string) => box.querySelector<T>(s)!;
  const [amount, value] = [...box.querySelectorAll<HTMLInputElement>('[type=range]')] as [HTMLInputElement, HTMLInputElement];
  const [lostBar, fixBar] = [...box.querySelectorAll<HTMLElement>('.bar i')] as [HTMLElement, HTMLElement];
  return { box, amount, value, lostBar, fixBar, outputs: [...box.querySelectorAll('output')], lost: $('.lost b'), need: $('.need'), share: $('.need strong'), text: $('.say'), example: $('.example') };
});
type Case = (typeof cases)[number];

const total = (c: Case) => yearly(Number(c.amount.value), Number(c.value.value), c.box.dataset.every as Cost['every']);
/** Le montant affiché. `part` : où en est la barre, de 0 à 1. */
let shown = total(cases[0]!);
const paint = (c: Case, n: number, part = 1) => {
  shown = n;
  c.lost.textContent = price(n, lang);
  c.lostBar.style.setProperty('--w', String(Math.min(1, total(c) / FIRST_YEAR) * part));
  c.fixBar.style.setProperty('--w', String(Math.min(1, FIRST_YEAR / total(c)) * part));
};
const update = (c: Case) => {
  const lost = total(c);
  const { share, say: verdict } = judge(lost);
  for (const s of [c.amount, c.value]) s.style.setProperty('--p', String((Number(s.value) - Number(s.min)) / (Number(s.max) - Number(s.min))));
  const texts = ['hours' in c.box.dataset ? `${c.amount.value}\u00a0${words.h}` : c.amount.value, price(Number(c.value.value), lang)];
  [c.amount, c.value].forEach((s, i) => {
    c.outputs[i]!.textContent = texts[i]!;
    s.setAttribute('aria-valuetext', texts[i]!);
  });
  c.lost.style.setProperty('--c', String(price(lost, lang).length));
  c.need.className = `need ${verdict}`;
  c.share.textContent = verdict === 'not' ? '' : percent(share);
  c.text.textContent = words[verdict];
  return lost;
};

/** Le montant file de l'ancien au nouveau. */
let run = 0;
const count = (c: Case, from: number) => {
  cancelAnimationFrame(run);
  const to = total(c);
  if (calm.matches) return paint(c, to);
  const start = performance.now();
  const grow = from === 0;
  const tick = (now: number) => {
    const k = 1 - (1 - Math.min(1, (now - start) / (grow ? 1000 : 600))) ** 4;
    paint(c, Math.round((from + (to - from) * k) / 100) * 100, grow ? k : 1);
    if (k < 1) run = requestAnimationFrame(tick);
  };
  run = requestAnimationFrame(tick);
};

let told = 0;
const tell = (c: Case) => {
  clearTimeout(told);
  told = window.setTimeout(() => (say.textContent = `${c.lost.textContent} ${words.lost}. ${c.share.textContent} ${c.text.textContent}`), 700);
};
/** L'exemple attend d'être à l'écran pour se jouer. */
const play = (c: Case) => {
  c.example.classList.remove('play');
  void c.example.offsetWidth;
  c.example.classList.add('play', 'wait');
  whenSeen(c.example, 0.4, () => c.example.classList.remove('wait'));
};

radios.forEach((r, i) =>
  r.addEventListener('change', () => {
    count(cases[i]!, shown);
    play(cases[i]!);
    tell(cases[i]!);
    track('problem_chosen', { problem: i + 1 });
  }),
);
for (const c of cases) {
  for (const s of [c.amount, c.value]) {
    s.addEventListener('input', () => {
      cancelAnimationFrame(run);
      paint(c, update(c));
      tell(c);
    });
    s.addEventListener('change', () => track('cost_changed', { problem: cases.indexOf(c) + 1, lost: total(c) }));
  }
}

const now = cases[radios.findIndex((r) => r.checked)]!;
play(now);
if (!calm.matches && now.lost.getBoundingClientRect().top > innerHeight) {
  paint(now, 0, 0);
  whenSeen(now.lost, 0.6, () => count(cases[radios.findIndex((r) => r.checked)]!, 0));
}
