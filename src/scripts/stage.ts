/** Les exemples à essayer : onglets, déroulé, décision. */
const stage = document.getElementById('stage')!;
const tabs = [...document.querySelectorAll<HTMLElement>('#exemples [role=tab]')];
const scenes = [...stage.querySelectorAll<HTMLElement>('.scene')];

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
const open = (i: number, focus = false) => {
  tabs.forEach((t, k) => {
    t.setAttribute('aria-selected', String(k === i));
    t.tabIndex = k === i ? 0 : -1;
    scenes[k]!.hidden = k !== i;
  });
  reset(scenes[i]!);
  play(scenes[i]!);
  if (focus) tabs[i]!.focus();
};
tabs.forEach((t, i) => {
  t.addEventListener('click', () => open(i));
  t.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (step) open((i + step + tabs.length) % tabs.length, true);
  });
});
stage.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('button');
  const call = b?.closest<HTMLElement>('.call');
  if (!b || !call) return;
  const scene = call.closest<HTMLElement>('.scene')!;
  const again = call.querySelector<HTMLElement>('.again')!;
  if (b === again) {
    reset(scene);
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
  stage.classList.add('seen');
  play(scenes.find((s) => !s.hidden)!);
}, { threshold: 0.25 }).observe(stage);

export {};
