/** Une question et ses boutons : on tranche, la barre passe du bleu au noir, on peut revenir en arrière. */
export function settleOnClick(root: HTMLElement) {
  const q = root.querySelector<HTMLElement>('.q')!;
  const acts = root.querySelector<HTMLElement>('.acts')!;
  const again = root.querySelector<HTMLButtonElement>('.again')!;
  root.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    const say = b.dataset.say;
    q.textContent = say ?? q.dataset.question!;
    root.classList.toggle('settled', !!say);
    acts.hidden = !!say;
    again.hidden = !say;
    (say ? again : acts.querySelector('button')!).focus({ preventScroll: true });
  });
}
