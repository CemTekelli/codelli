/** Le film de l'accueil : joué une fois après le chargement. Le nombre et les étiquettes suivent l'image. */
import marks from '../assets/film/reperes.json';

const film = document.getElementById('film')!;
const video = film.querySelector('video')!;
const number = film.querySelector<HTMLElement>('[data-count]')!;
const replay = film.querySelector<HTMLButtonElement>('button')!;
const [from, to] = number.dataset.count!.split('-').map(Number) as [number, number];

const tags = [...film.querySelectorAll<HTMLElement>('.tags:not(.done) li')];
/** Place de chaque étiquette à l'image `f` (24 par seconde), entre deux repères. */
const stick = (f: number) =>
  tags.forEach((tag, i) => {
    const path = marks[i]!;
    const a = path[Math.floor(f)];
    const b = path[Math.floor(f) + 1] ?? a;
    tag.hidden = !a;
    if (!a || !b) return;
    const t = f % 1;
    tag.style.left = `${a[0]! + (b[0]! - a[0]!) * t}%`;
    const top = a[1]! + (b[1]! - a[1]!) * t;
    tag.style.top = `${top}%`;
    tag.style.opacity = String(Math.min(1, Math.max(0, (top - 3) / 9))); // s'efface avant l'en-tête
  });

const follow = () => {
  stick(video.currentTime * 24);
  const k = video.duration ? Math.min(1, video.currentTime / (video.duration * 0.94)) : 0;
  number.textContent = String(Math.round(from + (to - from) * k));
  if (k === 1) film.classList.add('one');
  if (!video.paused && !video.ended) requestAnimationFrame(follow);
};
const finish = () => {
  film.classList.add('on', 'one', 'end');
  replay.hidden = false;
};
const start = async (wait: number) => {
  film.classList.remove('one', 'end');
  replay.hidden = true;
  number.textContent = String(from);
  video.currentTime = 0;
  stick(0);
  await new Promise((r) => setTimeout(r, wait));
  try {
    await video.play();
    film.classList.add('on');
    follow();
  } catch {
    finish(); // lecture refusée (économie d'énergie) : on montre directement la fin
  }
};
video.addEventListener('ended', finish);
replay.addEventListener('click', () => void start(900));

const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
if (saveData) finish();
else if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  // La grande image d'abord, le film ensuite : il ne doit rien ralentir.
  const go = () => {
    video.preload = 'auto';
    video.load();
    new IntersectionObserver((entries, io) => {
      if (!entries.some((x) => x.isIntersecting)) return;
      io.disconnect();
      if (video.readyState >= 4) void start(1900);
      else video.addEventListener('canplaythrough', () => void start(1500), { once: true });
    }, { threshold: 0.3 }).observe(film);
  };
  if (document.readyState === 'complete') go();
  else addEventListener('load', go, { once: true });
}

export {};
