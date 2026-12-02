import type Lenis from "lenis";

/** The page's smooth-scroll instance, when motion is allowed. */
export const scroll: { lenis: Lenis | null } = { lenis: null };

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (scroll.lenis) scroll.lenis.scrollTo(el, { duration: 1.4 });
  else el.scrollIntoView();
  history.replaceState(null, "", `#${id}`);
}
