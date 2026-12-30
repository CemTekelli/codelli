/** La liste des problèmes : un seul ouvert, son exemple se joue, et la décision répond. */
const list = document.getElementById('problems')!;
const items = [...list.querySelectorAll('details')];
const wide = matchMedia('(min-width: 1001px)');
const calm = matchMedia('(prefers-reduced-motion: reduce)');

const reset = (item: HTMLElement) => {
  const call = item.querySelector<HTMLElement>('.call')!;
  call.classList.remove('done');
  call.querySelector('p')!.textContent = call.dataset.ask!;
  call.querySelector<HTMLElement>('.choice')!.hidden = false;
  call.querySelector<HTMLElement>('.again')!.hidden = true;
};
const play = (item: HTMLElement) => {
  item.classList.remove('play');
  void item.offsetWidth;
  item.classList.add('play');
};
/** Sur téléphone, l'exemple du dessus se referme : la ligne touchée ne doit pas bouger sous le doigt. */
const hold = (row: HTMLElement) => {
  const top = row.getBoundingClientRect().top;
  const end = performance.now() + (calm.matches ? 60 : 520);
  const step = () => {
    const d = row.getBoundingClientRect().top - top;
    if (Math.abs(d) > 0.5) scrollBy({ top: d, behavior: 'instant' });
    if (performance.now() < end) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

for (const item of items) {
  const row = item.querySelector('summary')!;
  row.addEventListener('click', (e) => {
    if (item.open) {
      if (wide.matches) e.preventDefault(); // à droite, il y a toujours un exemple
      return;
    }
    reset(item);
    // `name` ferme déjà les autres là où il est connu.
    items.forEach((x) => x !== item && (x.open = false));
    list.classList.add('seen');
    if (!wide.matches) hold(row);
    play(item);
  });
}
wide.addEventListener('change', () => {
  if (wide.matches && !items.some((x) => x.open)) items[0]!.open = true;
});

list.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('button');
  const call = b?.closest<HTMLElement>('.call');
  if (!b || !call) return;
  const again = call.querySelector<HTMLElement>('.again')!;
  if (b === again) {
    reset(call.closest('details')!);
    call.querySelector<HTMLElement>('.choice button')!.focus({ preventScroll: true });
    return;
  }
  call.classList.add('done');
  call.querySelector('p')!.textContent = b.dataset.say!;
  call.querySelector<HTMLElement>('.choice')!.hidden = true;
  again.hidden = false;
  again.focus({ preventScroll: true });
});
new IntersectionObserver((entries, io) => {
  if (!entries.some((x) => x.isIntersecting)) return;
  io.disconnect();
  if (list.classList.contains('seen')) return;
  list.classList.add('seen');
  play(items.find((x) => x.open)!);
}, { threshold: 0.25 }).observe(list);

export {};
