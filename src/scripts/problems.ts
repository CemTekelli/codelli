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

let touched = false;
section.addEventListener('pointerdown', () => (touched = true));
section.addEventListener('keydown', () => (touched = false));
radios.forEach((r, i) =>
  r.addEventListener('change', () => {
    const scene = scenes[i]!;
    reset(scene);
    box.classList.add('seen');
    play(scene);
  }),
);
// Sur téléphone, l'exemple est sous la liste : on y amène celui qui vient de choisir du doigt, même si c'était déjà coché.
radios.forEach((r) =>
  r.addEventListener('click', () => {
    if (narrow.matches && touched && box.getBoundingClientRect().top > innerHeight * 0.35) box.scrollIntoView();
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
new IntersectionObserver((entries, io) => {
  if (!entries.some((x) => x.isIntersecting)) return;
  io.disconnect();
  if (box.classList.contains('seen')) return;
  box.classList.add('seen');
  play(scenes[radios.findIndex((r) => r.checked)]!);
}, { threshold: 0.25 }).observe(box);

export {};
