/** Page de rendez-vous : le calendrier se charge au clic, le formulaire s'envoie sans quitter la page. */
import type { Booking } from '../content/fr/booking.ts';
import { track } from './track.ts';


/* Calendrier */
const link = document.getElementById('open-calendar') as HTMLAnchorElement;
link.addEventListener('click', (e) => {
  if (e.metaKey || e.ctrlKey) return;
  e.preventDefault();
  track('calendly_open');
  const frame = document.createElement('iframe');
  frame.src = link.dataset.frame!;
  frame.title = link.dataset.title!;
  document.querySelector<HTMLElement>('.outside')!.hidden = false;
  link.closest('.sheet')!.replaceWith(frame);
  frame.focus();
});
addEventListener('message', (e) => {
  if (e.origin === 'https://calendly.com' && (e.data as { event?: string })?.event === 'calendly.event_scheduled') track('calendly_booked');
});

/* Formulaire */
const form = document.getElementById('contact') as HTMLFormElement;
const errors = JSON.parse(form.dataset.errors!) as Booking['form']['errors'];
const sent = document.getElementById('message-envoye')!;
const failed = form.querySelector<HTMLElement>('.failed')!;
const button = form.querySelector<HTMLButtonElement>('[type=submit]')!;
const fields = (Object.keys(errors) as (keyof typeof errors)[]).map((k) => form.elements.namedItem(k) as HTMLInputElement);
form.noValidate = true;

const check = (f: HTMLInputElement): boolean => {
  const value = f.value.trim();
  const ok = f.name === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) : value.length > 1;
  document.getElementById(`${f.id}-error`)!.textContent = ok ? '' : errors[f.name as keyof typeof errors];
  if (ok) f.removeAttribute('aria-invalid');
  else f.setAttribute('aria-invalid', 'true');
  return ok;
};
// On signale une erreur à l'envoi, puis on la retire dès qu'elle est corrigée.
fields.forEach((f) => f.addEventListener('input', () => f.hasAttribute('aria-invalid') && check(f)));

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const wrong = fields.filter((f) => !check(f));
  if (wrong.length) return wrong[0]!.focus();
  const label = button.querySelector('span')!;
  const text = label.textContent;
  button.setAttribute('aria-disabled', 'true');
  label.textContent = form.dataset.sending!;
  failed.hidden = true;
  try {
    // Netlify retire cet attribut quand il gère le formulaire. S'il est encore là, le message se perdrait : on propose l'e-mail.
    if ('netlify' in form.dataset) throw new Error('Netlify Forms inactif');
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form) as unknown as Record<string, string>).toString(),
    });
    if (!res.ok) throw new Error(String(res.status));
    form.hidden = true;
    sent.classList.add('on');
    sent.focus();
    track('contact_sent');
  } catch {
    // Le texte n'est jamais perdu : le lien ouvre un e-mail déjà rempli.
    const text = fields.map((f) => f.value.trim());
    failed.querySelector('a')!.search = new URLSearchParams({ subject: `Codelli - ${text[0]}`, body: `${text[2]}\n\n${text[0]}\n${text[1]}` }).toString().replace(/\+/g, '%20');
    failed.hidden = false;
  } finally {
    button.removeAttribute('aria-disabled');
    label.textContent = text;
  }
});
