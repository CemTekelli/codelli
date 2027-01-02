/** Le calcul suit le problème choisi dans la section précédente, et les deux curseurs. */
import type { Lang } from '../i18n/routes.ts';
import type { Cost } from '../cost.ts';
import { price } from '../i18n/text.ts';
import { yearly } from '../cost.ts';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const form = $<HTMLFormElement>('cost');
const which = $<HTMLSelectElement>('which');
const amount = $<HTMLInputElement>('amount');
const value = $<HTMLInputElement>('value');
const lang = form.dataset.lang as Lang;
const fix = Number(form.dataset.price);
const items = JSON.parse(form.dataset.items!) as (Cost & { amountLabel: string; valueLabel: string })[];
const words = JSON.parse(form.dataset.words!) as Record<'h' | 'month' | 'week' | 'worth' | 'not' | 'note' | 'rate', string>;
const radios = [...document.querySelectorAll<HTMLInputElement>('[name=probleme]')];
const [lostBar, fixBar] = [...form.querySelectorAll<HTMLElement>('i')] as [HTMLElement, HTMLElement];
const verdict = $('verdict');
/** La part déjà montrée du montant : il monte de zéro quand on arrive à lui. */
let part = 1;

const update = () => {
  const item = items[Number(which.value)]!;
  const [a, v] = [Number(amount.value), Number(value.value)];
  const shown = item.hours ? `${a}\u00a0${words.h}` : String(a);
  form.querySelector('output[for=amount]')!.textContent = shown;
  form.querySelector('output[for=value]')!.textContent = price(v, lang);
  const lost = yearly(a, v, item.every);
  const max = Math.max(lost, fix);
  $('lost').textContent = price(part < 1 ? Math.round((lost * part) / 100) * 100 : lost, lang);
  $('lost').style.setProperty('--c', String(price(lost, lang).length));
  for (const input of [amount, value]) input.style.setProperty('--p', String((Number(input.value) - Number(input.min)) / (Number(input.max) - Number(input.min))));
  $('sum').textContent = `${shown} × ${price(v, lang)} × ${words[item.every]}`;
  lostBar.style.setProperty('--w', String((lost * part) / max));
  fixBar.style.setProperty('--w', String((fix * part) / max));
  const say = lost < fix ? words.not : words.worth;
  if (verdict.textContent !== say) verdict.textContent = say;
};
/** Chaque problème a ses deux curseurs. */
const choose = (i: number) => {
  const item = items[i]!;
  which.value = String(i);
  for (const [input, s, label] of [[amount, item.amount, item.amountLabel], [value, item.value, item.valueLabel]] as const) {
    input.min = String(s.min);
    input.max = String(s.max);
    input.step = String(s.step);
    input.value = String(s.start);
    form.querySelector(`label[for=${input.id}]`)!.textContent = label;
  }
  $('cost-note').textContent = item.every === 'week' ? `${words.note} ${words.rate}` : words.note;
  update();
};
radios.forEach((r, i) => r.addEventListener('change', () => choose(i)));
which.addEventListener('change', () => {
  const r = radios[Number(which.value)]!;
  r.checked = true;
  r.dispatchEvent(new Event('change'));
});
for (const input of [amount, value]) input.addEventListener('input', update);
if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  new IntersectionObserver((entries, io) => {
    const seen = entries.some((x) => x.isIntersecting);
    if (!seen && part === 1) {
      part = 0;
      update();
    }
    if (!seen || part === 1) return seen ? io.disconnect() : undefined;
    io.disconnect();
    const start = performance.now();
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / 900);
      part = 1 - (1 - k) ** 4;
      update();
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, { threshold: 0.6 }).observe($('lost'));
}
form.addEventListener('submit', (e) => e.preventDefault());
