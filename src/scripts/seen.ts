/** Appelle `then` une fois, quand une part de l'élément est à l'écran. */
export const whenSeen = (el: Element, part: number, then: () => void) =>
  new IntersectionObserver(
    (entries, io) => {
      if (!entries.some((x) => x.isIntersecting)) return;
      io.disconnect();
      then();
    },
    { threshold: part },
  ).observe(el);
