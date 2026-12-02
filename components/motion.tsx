"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { scroll } from "@/lib/scroll";

/**
 * Smooth scrolling and scroll-triggered reveals for the whole site.
 * Both are skipped when the visitor prefers reduced motion.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.105, wheelMultiplier: 0.95 });
    scroll.lenis = lenis;
    let raf = 0;
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); scroll.lenis = null; };
  }, []);

  useEffect(() => {
    // A new page starts at the top unless the URL points somewhere inside it.
    if (!window.location.hash) scroll.lenis?.scrollTo(0, { immediate: true, force: true });

    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-rv]:not(.is-in)"));
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-in")); return; }
    // A masked line starts fully clipped by its parent, so it can never
    // intersect on its own; watch the mask instead.
    const watched = new Map<Element, HTMLElement[]>();
    for (const el of els) {
      const target = el.dataset.rv === "up" && el.parentElement ? el.parentElement : el;
      watched.set(target, [...(watched.get(target) || []), el]);
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          watched.get(e.target)?.forEach((el) => el.classList.add("is-in"));
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.01 },
    );
    watched.forEach((_, target) => io.observe(target));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
