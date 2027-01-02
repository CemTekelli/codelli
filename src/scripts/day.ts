/**
 * La journée : le défilement est l'heure. Il fait avancer la caméra, accroche les contrôles aux objets, pose la question,
 * puis le bleu de la décision prend l'écran. Répondre fait le même chemin tout seul, à la bonne vitesse.
 */
import type { Lang } from '../i18n/routes.ts';
import type { Mark, Side } from '../day.ts';
import type { Camera, Frame, Light, Look } from './relief.ts';
import { DAY, END, LIVE, SPAN, STEP } from '../day.ts';
import { clock } from '../i18n/text.ts';
import { place, relief } from './relief.ts';

const section = document.getElementById('journee')!;
const stage = section.querySelector<HTMLElement>('.stage')!;
const lang = section.dataset.lang as Lang;
const open = section.querySelector<HTMLElement>('.open')!;
const end = section.querySelector<HTMLElement>('.end')!;
const hours = [...section.querySelectorAll<HTMLElement>('.hour')];
const shade = section.querySelector<HTMLElement>('.shade')!;
const time = section.querySelector<HTMLElement>('.clock')!;
const marks = [...section.querySelectorAll<HTMLElement>('.rail li i')];
const LAST = DAY.length - 1;
const EVENING = SPAN.hero + DAY.length * SPAN.hour;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ramp = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/* ── Les réponses ─────────────────────────────────────────────────────────── */
/** Le temps que le visiteur met vraiment à décider, heure par heure. */
const asked = new Map<number, number>();
const took = new Map<number, number>();
const say = (i: number, text: string) => {
  hours[i]!.querySelector('.said')!.textContent = text;
  if (asked.has(i) && !took.has(i)) took.set(i, performance.now() - asked.get(i)!);
  if (took.size < DAY.length) return;
  const seconds = Math.max(1, Math.round([...took.values()].reduce((a, b) => a + b) / 1000));
  end.querySelector('#bilan')!.textContent = section.dataset.timed!.replace('{n}', String(seconds));
};

/* ── Le mouvement ─────────────────────────────────────────────────────────── */
const live = () => {
  const height = () => stage.offsetHeight;
  const top = () => section.getBoundingClientRect().top + scrollY;
  const now = () => (scrollY - top()) / height();
  const go = (p: number) => scrollTo({ top: top() + p * height(), behavior: 'instant' });

  // Les contrôles quittent le texte pour la photo.
  const pins = hours.map((hour) => {
    const list = hour.querySelector<HTMLElement>('.checks')!;
    hour.append(list);
    return [...list.children] as HTMLElement[];
  });
  hours.forEach((hour) => {
    hour.classList.add('later');
    hour.dataset.step = '0';
    hour.querySelector('.said')!.textContent = hour.querySelector<HTMLElement>('.said')!.dataset.yes!;
  });
  end.classList.add('later');

  const canvas = section.querySelector('canvas')!;
  let gl: ReturnType<typeof relief> = null;
  const box = { w: 0, h: 0, photo: 0, ratio: 1 };
  const measure = () => {
    box.w = stage.offsetWidth;
    box.h = stage.offsetHeight;
    box.photo = open.querySelector<HTMLElement>('.photo')!.offsetHeight;
    box.ratio = Math.min(devicePixelRatio, 1.5, 2200 / box.w) * thrift;
    gl?.resize(box.w, box.h, box.ratio);
    hours.forEach((_, i) => arrange(i));
  };
  /** Un appareil lent dessine moins de points, jamais moins d'images. */
  let thrift = 1;
  /** La photo couvre son cadre comme le fait le CSS. */
  const frame = (narrow: number): Frame => {
    const k = Math.max(box.w / 16, box.photo / 9);
    const [w, h] = [16 * k, 9 * k];
    const [x, y] = [(box.w - w) * narrow, (box.photo - h) / 2];
    return { x: box.w / 2 + (x - box.w / 2) * 1.03, y: box.photo / 2 + (y - box.photo / 2) * 1.03, w: w * 1.03, h: h * 1.03, bottom: box.photo };
  };
  /** Sur ordinateur, la souris déplace un peu l'œil et porte une lampe. */
  const mouse = { x: 0, y: 0, tx: 0, ty: 0, lamp: 0, on: 0 };
  const center: Mark = { x: 0.5, y: 0.5, z: 0.5 };
  const camera = (i: number, q: number): Camera => {
    const h = DAY[i]!;
    const first = i === 0;
    const t = ramp(first ? -SPAN.hero : 0, STEP.turn, q);
    const aim = ramp(first ? -SPAN.hero : 0, STEP.ask, q);
    return {
      push: mix(first ? 0 : 0.05, box.w > 900 ? 0.22 : 0.14, t),
      x: (first ? 0 : 0.012) - 0.02 * t + mouse.x * 0.009,
      y: mouse.y * 0.006,
      focus: { x: mix(center.x, h.blue.x, aim), y: mix(center.y, h.blue.y, aim), z: h.blue.z },
    };
  };
  /** Chaque étiquette prend le premier côté libre : ni sur un texte, ni sur une autre, ni hors de l'écran. */
  const sides: Side[] = ['up', 'right', 'down', 'left'];
  const starts = [0, STEP.first, STEP.second, STEP.draft, STEP.ask, STEP.turn];
  const arrange = (i: number) => {
    const phone = box.w <= 900;
    const step = Number(hours[i]!.dataset.step);
    const at = stage.getBoundingClientRect();
    const range = document.createRange();
    // Le texte est peut-être encore en train de glisser : on compte d'où il s'arrêtera.
    const words = hours[i]!.querySelector<HTMLElement>('.words')!;
    const slip = words.getBoundingClientRect().bottom - at.top - (box.h - parseFloat(getComputedStyle(words).bottom));
    const taken = [...hours[i]!.querySelectorAll<HTMLElement>('.where, h2, h3, .msg, dl, .draft, .ask, .choice')].flatMap((el) => {
      if (!el.offsetParent) return [];
      range.selectNodeContents(el);
      const r = range.getBoundingClientRect();
      return [[r.left - at.left, r.top - at.top - slip, r.right - at.left, r.bottom - at.top - slip]];
    });
    // Ni sur l'objet bleu : c'est lui qu'on vient décider.
    const [bx, by] = place(DAY[i]!.blue, frame(DAY[i]!.narrow), camera(i, starts[step]!));
    const texts = taken.length;
    taken.push([bx - 20, by - 26, bx + 20, by + 26]);
    const moments = phone ? [starts[step]!, starts[step + 1]!] : [STEP.first, STEP.turn];
    const long = pins[i]![0]!.querySelector('i')!;
    const reach = 6 + Math.max(long.offsetWidth, long.offsetHeight);
    const rough = (rects: number[][]) => rects.some((r) => r[1]! < 4 || taken.slice(0, texts).some((t) => r[0]! < t[2]! && t[0]! < r[2]! && r[1]! < t[3]! && t[1]! < r[3]!));
    pins[i]!.forEach((pin, j) => {
      const c = DAY[i]!.checks[j]!;
      const label = pin.querySelector('span')!;
      const [w, h] = [label.offsetWidth, label.offsetHeight];
      const spots = moments.map((q) => place(c, frame(DAY[i]!.narrow), camera(i, q)));
      const under = spots.some(([x, y]) => taken.slice(0, texts).some((t) => x > t[0]! - 8 && x < t[2]! + 8 && y > t[1]! - 8 && y < t[3]! + 8));
      const now = sides.find((s) => pin.classList.contains(s));
      let best: { side: Side; cost: number; rects: number[][] } | undefined;
      for (const side of [...(phone && now && pin.classList.contains('on') ? [now] : []), c.to, ...sides]) {
        const rects = spots.map(([x, y]) => {
          const l = side === 'right' ? x + reach : side === 'left' ? x - reach - w : clamp(x - 22, 12, box.w - 12 - w);
          const t = side === 'up' ? y - reach - h : side === 'down' ? y + reach : y - h / 2;
          return [l, t, l + w, t + h];
        });
        const floor = box.h - 64;
        const cost = rects.reduce((sum, r) => {
          const out = Math.max(0, 8 - r[0]!) + Math.max(0, r[2]! - box.w + 8) + Math.max(0, 8 - r[1]!) + Math.max(0, r[3]! - floor);
          const hit = taken.reduce((a, t) => a + Math.max(0, Math.min(r[2]!, t[2]! + 12) - Math.max(r[0]!, t[0]! - 12)) * Math.max(0, Math.min(r[3]!, t[3]! + 8) - Math.max(r[1]!, t[1]! - 8)), 0);
          return sum + out * 300 + hit;
        }, 0);
        if (!best || cost < best.cost) best = { side, cost, rects };
        if (cost === 0) break;
      }
      pin.classList.remove(...sides);
      pin.classList.add(best!.side);
      // Plus de place pour elle : on l'a déjà lue, elle laisse la décision seule.
      pin.classList.toggle('quiet', step > 2 && (under || rough(best!.rects)));
      taken.push(...best!.rects);
    });
  };
  /** Sur téléphone le texte grandit vers le haut : il y glisse, au lieu de sauter. */
  const advance = (hour: HTMLElement, i: number, step: number) => {
    const words = hour.querySelector<HTMLElement>('.words')!;
    const title = words.querySelector('h2')!;
    const before = title.getBoundingClientRect().top;
    hour.dataset.step = String(step);
    const gap = before - title.getBoundingClientRect().top;
    arrange(i); // avant de glisser : on mesure la place d'arrivée
    if (gap && hour.classList.contains('now')) words.animate([{ translate: `0 ${gap}px` }, { translate: '0 0' }], { duration: 380, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' });
  };
  const still: Camera = { push: 0.02, x: 0, y: 0, focus: center };

  let shown = -2;
  const show = (i: number) => {
    if (i === shown) return;
    shown = i;
    open.classList.toggle('now', i === -1);
    hours.forEach((h, j) => {
      h.classList.toggle('now', i === j);
      h.classList.toggle('later', i < j);
    });
    end.classList.toggle('now', i === DAY.length);
    end.classList.toggle('later', i < DAY.length);
  };
  /** Sans WebGL : les photos fixes se remplacent sous un fondu bleu. */
  const plain = (i: number, wave: number, opened: number) => {
    const photo = opened > 0 ? i + 1 : i;
    hours.forEach((h, j) => h.classList.toggle('shown', j === photo));
    end.classList.toggle('shown', photo > LAST);
    stage.style.setProperty('background', 'var(--cobalt)');
    stage.querySelectorAll<HTMLElement>('.shown > .photo').forEach((el) => (el.style.opacity = String(opened > 0 ? opened : 1 - wave)));
    open.querySelector<HTMLElement>('.photo')!.style.opacity = photo === 0 ? String(1 - wave) : '0';
  };

  const draw = (p: number) => {
    const evening = p >= EVENING;
    const i = clamp(Math.floor((p - SPAN.hero) / SPAN.hour), 0, LAST);
    const q = p - SPAN.hero - i * SPAN.hour;
    const hour = DAY[i]!;
    const turn = evening ? 1 : clamp((q - STEP.turn) / (SPAN.hour - STEP.turn));
    const wave = evening ? 0 : ramp(0, 0.4, turn);
    const opened = evening ? 0 : ramp(0.66, 1, turn);
    const day = evening ? ramp(EVENING + 0.05, EVENING + 0.75, p) : 0;

    // Ce qu'on lit
    const step = q < STEP.first ? 0 : q < STEP.second ? 1 : q < STEP.draft ? 2 : q < STEP.ask ? 3 : 4;
    show(p < SPAN.hero * 0.42 ? -1 : evening ? (day > 0.55 ? DAY.length : -3) : q < -0.12 ? -3 : turn > 0.06 ? (turn > 0.9 && i < LAST ? i + 1 : -3) : i);
    hours.forEach((h, j) => h.classList.toggle('says', !evening && j === i && wave > 0.8 && opened === 0));
    if (!evening && hours[i]!.dataset.step !== String(step)) advance(hours[i]!, i, step);
    if (!evening && step === 4 && turn === 0 && !asked.has(i)) asked.set(i, performance.now());
    const next = i < LAST ? DAY[i + 1]!.time : END.time;
    const text = clock(evening ? END.time : mix(hour.time, next, ramp(0.1, 0.9, turn)), lang);
    if (time.textContent !== text) time.textContent = text;
    marks.forEach((m, j) => m.style.setProperty('--f', String(evening || j < i ? 1 : j > i || q < 0 ? 0 : clamp(q / STEP.turn))));
    const blue = Math.max(wave - 0.1, 0) * (1 - ramp(0.5, 1, opened));
    shade.style.opacity = String(clamp(1 - blue * 2.2));

    // Ce qu'on voit
    const view = evening ? { ...still, push: 0.02 + 0.05 * ramp(0, 1, (p - EVENING) / SPAN.end), x: mouse.x * 0.006 } : camera(i, q);
    const f = frame(evening ? END.narrow : hour.narrow);
    pins[i]!.forEach((pin, j) => {
      pin.classList.toggle('on', !evening && turn === 0 && step > j);
      const c = hour.checks[j]!;
      const [x, y] = place(c, f, view);
      pin.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      // Une étiquette ne sort jamais de l'écran.
      if (pin.classList.contains('up') || pin.classList.contains('down')) {
        const wide = pin.querySelector('span')!.offsetWidth;
        pin.style.setProperty('--slide', `${Math.round(clamp(x - 22, 12, box.w - 12 - wide) - (x - 22))}px`);
      }
    });
    pins.forEach((list, j) => j !== i && list.forEach((pin) => pin.classList.remove('on')));
    if (!gl) return plain(evening ? DAY.length : i, wave, evening ? 1 : opened);
    const on = (m: Mark, power: number): Light => ({ ...m, power });
    const ask = ramp(STEP.draft, STEP.ask + 0.1, q);
    const look: Look = {
      photo: evening ? 'cles' : hour.photo,
      frame: f,
      camera: view,
      ambient: evening ? 0.9 : mix(mix(1, 0.42, ramp(-0.35, 0.1, q)), 0.13, ask),
      lights: evening
        ? []
        : [
            on(hour.source, 0.75 * ramp(-0.3, 0.1, q) * (1 - ramp(STEP.first, STEP.second, q))),
            on(step < 2 ? hour.checks[0] : hour.checks[1], 0.6 * (step < 2 ? ramp(STEP.first - 0.06, STEP.first + 0.1, q) * (1 - ramp(STEP.second - 0.08, STEP.second, q)) : ramp(STEP.second, STEP.second + 0.12, q) * (1 - ramp(STEP.draft, STEP.ask, q)))),
            on(hour.blue, 1.15 * ask),
            { x: (mouse.x * 0.5 + 0.5) * (box.w / f.w) - f.x / f.w, y: (mouse.y * 0.5 + 0.5) * (box.h / f.h) - f.y / f.h, z: 0.9, power: 0.42 * mouse.lamp },
          ],
      wave,
      blue: hour.blue,
    };
    if (evening) look.next = { photo: 'jour', frame: f, camera: view, ambient: 1.55, open: day, how: 'day' };
    else if (opened > 0) {
      const last = i === LAST;
      look.next = { photo: last ? 'cles' : DAY[i + 1]!.photo, frame: frame(last ? END.narrow : DAY[i + 1]!.narrow), camera: last ? { ...still, x: mouse.x * 0.006 } : camera(i + 1, (turn - 1) * (SPAN.hour - STEP.turn)), ambient: last ? 0.9 : mix(1, 0.42, ramp(-0.35, 0.1, (turn - 1) * (SPAN.hour - STEP.turn))), open: opened, how: 'logo' };
    }
    gl.draw(look);
  };

  /* Les films donnent vie à une photo : la vapeur, les phares d'une voiture. Ils ne tournent que quand on les voit. */
  const films = new Map<number, HTMLVideoElement>();
  const thrifty = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  let visible = true;
  const roll = (i: number) => {
    const src = (i === 0 ? open : hours[i])?.dataset.film;
    if (!gl || !src || thrifty) return films.forEach((v) => v.pause());
    let video = films.get(i);
    if (!video) {
      video = Object.assign(document.createElement('video'), { muted: true, loop: true, playsInline: true, preload: 'auto', src });
      films.set(i, video);
      const v = video;
      const frame = () => {
        gl!.film(DAY[i]!.photo, v);
        wake();
        v.requestVideoFrameCallback(frame);
      };
      if ('requestVideoFrameCallback' in v) v.requestVideoFrameCallback(frame);
    }
    films.forEach((v, j) => j !== i && v.pause());
    if (visible && video.paused) void video.play().catch(() => films.set(i, video)); // lecture refusée : la photo suffit
    if (!visible) video.pause();
  };
  new IntersectionObserver(([e]) => {
    visible = e!.isIntersecting;
    wake();
  }).observe(stage);

  /* L'image suit le défilement avec un peu de souplesse, et se repose quand rien ne bouge. */
  let p = now();
  let last = 0;
  let running = false;
  let slow = 0;
  const loop = (t: number) => {
    const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
    if (last && t - last > 34 && t - last < 400) slow += 1;
    last = t;
    if (slow > 14 && thrift > 0.55) {
      thrift *= 0.75;
      slow = 0;
      measure();
    }
    const target = clamp(now(), 0, EVENING + SPAN.end);
    p = Math.abs(target - p) > 1.2 ? target : p + (target - p) * (1 - Math.exp(-dt * 13));
    mouse.x += (mouse.tx - mouse.x) * (1 - Math.exp(-dt * 6));
    mouse.y += (mouse.ty - mouse.y) * (1 - Math.exp(-dt * 6));
    mouse.lamp += (mouse.on - mouse.lamp) * (1 - Math.exp(-dt * 4));
    draw(p);
    roll(p >= EVENING ? -1 : clamp(Math.floor((p - SPAN.hero) / SPAN.hour), 0, LAST));
    const moving = Math.abs(target - p) > 0.0004 || Math.abs(mouse.tx - mouse.x) + Math.abs(mouse.ty - mouse.y) > 0.003 || Math.abs(mouse.on - mouse.lamp) > 0.01;
    if (moving) requestAnimationFrame(loop);
    else {
      running = false;
      last = 0;
    }
  };
  const wake = () => {
    if (running) return;
    running = true;
    requestAnimationFrame(loop);
  };
  addEventListener('scroll', wake, { passive: true });
  new ResizeObserver(() => {
    measure();
    wake();
  }).observe(stage);
  measure();
  draw(p);

  /* Les photos entrent dans l'image une par une. La première suffit pour commencer. */
  const load = async () => {
    const canvasOk = relief(canvas);
    if (!canvasOk) return;
    for (const el of [open, ...hours.slice(1), end]) {
      const image = el.querySelector('img')!;
      const map = new Image();
      map.src = el.dataset.relief!;
      image.loading = 'eager';
      try {
        await Promise.all([image.decode(), map.decode()]);
      } catch {
        continue;
      }
      canvasOk.add(el.dataset.photo!, { image, relief: map });
      if (!gl) {
        gl = canvasOk;
        measure();
        draw(p);
        stage.classList.add('ready');
      }
      wake();
      await new Promise((r) => setTimeout(r, 60));
    }
  };
  let asleep = true;
  const begin = () => {
    if (!asleep) return;
    asleep = false;
    void load();
  };
  for (const e of ['pointermove', 'touchstart', 'wheel', 'keydown', 'scroll'] as const) addEventListener(e, begin, { once: true, passive: true });
  if (scrollY > 0) begin();
  else if (document.readyState === 'complete') setTimeout(begin, 2500);
  else addEventListener('load', () => setTimeout(begin, 2500), { once: true });

  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    stage.addEventListener('pointermove', (e) => {
      mouse.tx = (e.clientX / innerWidth) * 2 - 1;
      mouse.ty = (e.clientY / innerHeight) * 2 - 1;
      mouse.on = 1;
      wake();
    });
    stage.addEventListener('pointerleave', () => {
      mouse.on = mouse.tx = mouse.ty = 0;
      wake();
    });
  }

  /* Répondre : le bleu part, la réponse se lit, l'heure suivante s'ouvre. Le moindre geste reprend la main. */
  let trip = 0;
  const stop = () => (trip += 1);
  for (const e of ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const) addEventListener(e, stop, { passive: true });
  const travel = (legs: [to: number, ms: number][], done?: () => void) => {
    const mine = (trip += 1);
    let from = now();
    let leg = 0;
    let began = performance.now();
    const tick = (t: number) => {
      if (mine !== trip) return;
      const [to, ms] = legs[leg]!;
      const k = clamp((t - began) / ms);
      go(mix(from, to, k < 0.5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k)));
      if (k === 1) {
        from = to;
        leg += 1;
        began = t;
      }
      if (leg < legs.length) requestAnimationFrame(tick);
      else done?.();
    };
    requestAnimationFrame(tick);
  };
  const startOf = (i: number) => SPAN.hero + i * SPAN.hour;
  section.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const button = target.closest<HTMLElement>('[data-say]');
    if (button) {
      const i = Number(button.closest<HTMLElement>('.hour')!.dataset.hour);
      say(i, button.dataset.say!);
      const full = startOf(i) + STEP.turn + (SPAN.hour - STEP.turn) * 0.46;
      travel([[full, 620], [full + 0.02, 950], [startOf(i + 1) + (i < LAST ? 0.16 : 0.8), i < LAST ? 760 : 1900]], () => {
        // Au clavier, la main passe à la question suivante.
        if (e.detail === 0) hours[i + 1]?.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
      });
      return;
    }
    const link = target.closest<HTMLElement>('[data-go]');
    if (!link) return;
    e.preventDefault();
    const i = Number(link.dataset.go);
    const to = startOf(i) + 0.16;
    if (Math.abs(to - now()) > 1.2) {
      go(to - 0.3);
      p = now();
    }
    travel([[to, i === 0 ? 900 : 700]]);
  });
  // Au clavier, on arrive toujours à la question dont le bouton prend le focus.
  hours.forEach((h, i) =>
    h.addEventListener('focusin', (e) => {
      if (!(e.target as HTMLElement).matches('button')) return;
      const q = now() - startOf(i);
      if (q < STEP.ask || q > STEP.turn) go(startOf(i) + STEP.ask + 0.15);
    }),
  );
};

const wide = matchMedia(LIVE);
// Un téléphone qu'on tourne change de version : on repart proprement.
wide.addEventListener('change', () => location.reload());
if (wide.matches) live();
else {
  section.addEventListener('click', (e) => {
    const button = (e.target as HTMLElement).closest<HTMLElement>('[data-say]');
    if (button) say(Number(button.closest<HTMLElement>('.hour')!.dataset.hour), button.dataset.say!);
  });
}
