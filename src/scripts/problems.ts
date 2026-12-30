/** Le problème choisi : son exemple se joue, et la décision répond. */
const section = document.getElementById('problemes')!;
const box = document.getElementById('scenes')!;
const scenes = [...box.querySelectorAll<HTMLElement>('.scene')];
const radios = [...section.querySelectorAll<HTMLInputElement>('[name=probleme]')];
const narrow = matchMedia('(max-width: 1000px)');

const reset = (scene: HTMLElement) => {
  const call = scene.querySelector<HTMLElement>('.call')!;
  call.classList.remove('done');
  call.querySelector('p')!.textContent = call.dataset.ask!;
  call.querySelector<HTMLElement>('.choice')!.hidden = false;
  call.querySelector<HTMLElement>('.again')!.hidden = true;
};
const play = (scene: HTMLElement) => {
  scene.classList.remove('play');
  void scene.offsetWidth;
  scene.classList.add('play');
};

/** Où se trouvait la réponse sous le doigt : en se fermant, l'exemple d'avant ne doit pas la déplacer. */
let place: number | undefined;
section.addEventListener('pointerdown', (e) => (place = (e.target as HTMLElement).closest('.pick p')?.getBoundingClientRect().top));
section.addEventListener('keydown', () => (place = undefined));
radios.forEach((r, i) =>
  r.addEventListener('change', () => {
    const scene = scenes[i]!;
    reset(scene);
    play(scene);
    if (!narrow.matches || place === undefined) return;
    const line = r.closest('p')!;
    scrollBy({ top: line.getBoundingClientRect().top - place, behavior: 'instant' });
    line.scrollIntoView();
    place = undefined;
  }),
);

box.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('button');
  const call = b?.closest<HTMLElement>('.call');
  if (!b || !call) return;
  const again = call.querySelector<HTMLElement>('.again')!;
  if (b === again) {
    reset(call.closest<HTMLElement>('.scene')!);
    call.querySelector<HTMLElement>('.choice button')!.focus({ preventScroll: true });
    return;
  }
  call.classList.add('done');
  call.querySelector('p')!.textContent = b.dataset.say!;
  call.querySelector<HTMLElement>('.choice')!.hidden = true;
  again.hidden = false;
  again.focus({ preventScroll: true });
});
// Les photos des autres problèmes se chargent avant qu'on les demande : au choix, elles sont déjà là.
new IntersectionObserver((entries, io) => {
  if (!entries.some((x) => x.isIntersecting)) return;
  io.disconnect();
  box.querySelectorAll('img').forEach((img) => (img.loading = 'eager'));
}, { rootMargin: '700px' }).observe(section);

export {};
