"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** A ring that trails the pointer and opens up over anything clickable. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Whatever was under the pointer on the last page is gone.
  useEffect(() => { ref.current?.classList.remove("is-over", "has-label"); }, [pathname]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = -100, y = -100, tx = -100, ty = -100, raf = 0, shown = false;
    const label = el.querySelector<HTMLElement>("span");
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX; ty = e.clientY;
      if (!shown) { shown = true; x = tx; y = ty; el.classList.add("is-on"); }
      const hit = (e.target as Element | null)?.closest?.("a, button, summary, [data-cursor]");
      el.classList.toggle("is-over", !!hit);
      const text = hit?.getAttribute("data-cursor") || "";
      if (label && label.textContent !== text) label.textContent = text;
      el.classList.toggle("has-label", !!text);
    };
    const onOut = () => { shown = false; el.classList.remove("is-on"); };
    const loop = () => {
      x += (tx - x) * 0.2; y += (ty - y) * 0.2;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onOut);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onOut);
    };
  }, []);

  return (
    <div ref={ref} className="cursor" aria-hidden="true">
      <i />
      <span />
    </div>
  );
}
