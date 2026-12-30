/** Le calcul suit les trois curseurs. */
import type { Lang } from '../i18n/routes.ts';
import { price } from '../i18n/text.ts';
import { yearly } from '../cost.ts';

const form = document.getElementById('cost') as HTMLFormElement;
const lang = form.dataset.lang as Lang;
const fix = Number(form.dataset.price);
const inputs = [...form.querySelectorAll('input')];
const [lostBar, fixBar] = [...form.querySelectorAll<HTMLElement>('i')] as [HTMLElement, HTMLElement];
const verdict = document.getElementById('verdict')!;

const update = () => {
  const [people, hours, rate] = inputs.map((x) => Number(x.value)) as [number, number, number];
  for (const x of inputs) {
    const out = x.parentElement!.querySelector('output')!;
    out.textContent = out.dataset.unit === '€' ? price(Number(x.value), lang) : `${x.value}${out.dataset.unit!.replace(' ', '\u00a0')}`;
  }
  const lost = yearly(people, hours, rate);
  const max = Math.max(lost, fix);
  document.getElementById('lost')!.textContent = price(lost, lang);
  lostBar.style.setProperty('--w', String(lost / max));
  fixBar.style.setProperty('--w', String(fix / max));
  const say = lost < fix ? form.dataset.not! : form.dataset.worth!;
  if (verdict.textContent !== say) verdict.textContent = say;
};
form.addEventListener('input', update);
form.addEventListener('submit', (e) => e.preventDefault());
