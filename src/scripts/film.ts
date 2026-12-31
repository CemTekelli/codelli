/** Le film de l'accueil : joué une fois après le chargement. Le nombre et les étiquettes suivent l'image. */
import marks from '../assets/film/reperes.json';

const film = document.getElementById('film')!;
const video = film.querySelector('video')!;
const number = film.querySelector<HTMLElement>('[data-count]')!;
const replay = film.querySelector<HTMLButtonElement>('button')!;
const [from, to] = number.dataset.count!.split('-').map(Number) as [number, number];

const tags = [...film.querySelectorAll<HTMLElement>('.tags:not(.done) li')];
/** Place de chaque étiquette à l'image `f` (30 par seconde), entre deux repères. */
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
    // Chaque étiquette suit son objet et s'efface quand il se pose. Elles reviennent rangées à la fin.
    tag.style.opacity = String((a[2] ?? 1) + ((b[2] ?? 0) - (a[2] ?? 1)) * t);
  });

const follow = () => {
  stick(video.currentTime * 30);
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
// Safari arrête le film quand il sort de l'écran : au retour, on montre la fin.
video.addEventListener('pause', finish);
replay.addEventListener('click', () => void start(250));

const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
if (saveData) finish();
else if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  // La photo d'abord. Dès qu'elle est là, le film se charge et part : personne n'attend devant une image fixe.
  const photo = film.querySelector<HTMLImageElement>('.full')!;
  const go = () => {
    video.preload = 'auto';
    video.load();
    const play = () =>
      new IntersectionObserver((entries, io) => {
        if (!entries.some((x) => x.isIntersecting)) return;
        io.disconnect();
        void start(80); // l'image fixe ne reste qu'un instant : le film part dès qu'il est prêt
      }, { threshold: 0.15 }).observe(film);
    if (video.readyState >= 3) play();
    else video.addEventListener('canplay', play, { once: true });
  };
  if (photo.complete) go();
  else photo.addEventListener('load', go, { once: true });
}

export {};
