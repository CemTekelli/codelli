/** Le dossier bleu de l'accueil : il se lève au chargement, se range quand on a tranché. */
const photo = document.getElementById('photo')!;
const lift = photo.querySelector<HTMLElement>('.lift')!;
const card = photo.querySelector<HTMLElement>('.card')!;
const ask = card.querySelector<HTMLElement>('.ask')!;
const said = card.querySelector<HTMLElement>('.said')!;
const text = said.querySelector<HTMLElement>('.q')!;
const live = card.querySelector<HTMLElement>('[aria-live]')!;
const calm = matchMedia('(prefers-reduced-motion: reduce)');

const sheet = new Image();
const load = async () => {
  for (const src of [photo.dataset.lift!, photo.dataset.liftWebp!]) {
    try {
      sheet.src = src;
      await sheet.decode();
      lift.style.backgroundImage = `url("${src}")`;
      return true;
    } catch {
      /* format inconnu : on essaie le suivant */
    }
  }
  return false;
};

let film = false;
const move = (name: 'rising' | 'falling') => {
  photo.classList.remove('rising', 'falling', 'raised');
  if (calm.matches || !film) return void photo.classList.toggle('raised', name === 'rising');
  void lift.offsetWidth;
  photo.classList.add(name);
};
lift.addEventListener('animationend', () => {
  const up = photo.classList.contains('rising');
  photo.classList.remove('rising', 'falling');
  photo.classList.toggle('raised', up);
});

// La grande photo d'abord : l'animation ne doit rien ralentir.
const start = async () => {
  if (!calm.matches) film = await load();
  move('rising');
  photo.classList.add('ready');
};
if (document.readyState === 'complete') void start();
else addEventListener('load', () => void start(), { once: true });

const settle = (done: boolean) => {
  card.classList.toggle('settled', done);
  ask.hidden = done;
  said.hidden = !done;
  move(done ? 'falling' : 'rising');
};
card.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest('button');
  if (!b) return;
  if (b.dataset.say) {
    text.textContent = live.textContent = b.dataset.say;
    settle(true);
    said.querySelector('button')!.focus({ preventScroll: true });
  } else {
    settle(false);
    live.textContent = '';
    ask.querySelector('button')!.focus({ preventScroll: true });
  }
});
export {};
