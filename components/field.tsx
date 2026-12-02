"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { fieldBus } from "@/lib/field/bus";
import { FieldEngine } from "@/lib/field/engine";

type StageEl = {
  el: HTMLElement;
  id: string;
  label: string;
  top: number;
  mid: number;
  /** On small screens the figure scrolls with its section instead of staying fixed. */
  flow: boolean;
  /** Desktop: keep the figure above this y (px from the section top), if set. */
  fit: number | null;
  d: [number, number, number]; // desktop: x, y as viewport fractions, scale
  m: [number, number, number]; // mobile
  o: [number, number, number] | null; // where an override formation sits
};

const num = (v: string | undefined, fallback: number) => (v === undefined || v === "" ? fallback : Number(v));
const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/**
 * The fixed point field behind every page, and the detection box that names
 * whatever it has formed. Sections opt in with data-field="<formation>".
 */
export function Field() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const detRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    // Sections change with the route; re-measure once the new page has laid out.
    const id = requestAnimationFrame(() => { fieldBus.dirty++; });
    fieldBus.override = null;
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const det = detRef.current;
    if (!canvas || !det) return;
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const small = window.matchMedia("(max-width: 767px)");
    const coarse = window.matchMedia("(pointer: coarse)");

    let engine: FieldEngine;
    try {
      engine = new FieldEngine(canvas, small.matches || coarse.matches ? 8000 : 16000);
    } catch {
      root.classList.add("no-gl");
      return;
    }
    engine.reduced = reduce.matches;
    const onReduce = () => { engine.reduced = reduce.matches; };
    reduce.addEventListener("change", onReduce);

    const family = getComputedStyle(document.body).fontFamily || "sans-serif";
    engine.setFont(family);
    document.fonts?.ready.then(() => engine.clearGlyphs()).catch(() => {});

    let introAt = 0;
    const startIntro = () => { if (!introAt) introAt = performance.now(); };
    const load = (file: string) => fetch(file).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject()));
    const isLight = () => root.dataset.theme === "light";
    load(isLight() ? "/field/portrait-light.bin" : "/field/portrait.bin")
      .then((buf) => { engine.setPortrait(isLight() ? "portrait-light" : "portrait", new Uint8Array(buf)); startIntro(); })
      .catch(startIntro)
      .then(() => load(isLight() ? "/field/portrait.bin" : "/field/portrait-light.bin"))
      .then((buf) => { if (buf) engine.setPortrait(isLight() ? "portrait" : "portrait-light", new Uint8Array(buf)); })
      .catch(() => {});
    // The portrait is toned for its ground: one set of points for dark, one for light.
    const themed = (id: string) => (id === "portrait" && isLight() ? "portrait-light" : id);
    const introFallback = window.setTimeout(startIntro, 1200);

    // ── stages ──
    let stages: StageEl[] = [];
    let seen = -1;
    let vw = window.innerWidth, vh = window.innerHeight;
    const measure = () => {
      vw = window.innerWidth; vh = window.innerHeight;
      const docH = document.documentElement.scrollHeight;
      const y = window.scrollY;
      stages = Array.from(document.querySelectorAll<HTMLElement>("[data-field]")).map((el) => {
        const r = el.getBoundingClientRect();
        const s = el.dataset;
        const mid = Math.min(Math.max(r.top + y + r.height / 2, vh / 2), Math.max(docH - vh / 2, vh / 2));
        const d: [number, number, number] = [num(s.fx, 0.5), num(s.fy, 0.5), num(s.fs, 0.5)];
        const fitEl = s.fit ? el.querySelector(s.fit) : null;
        return {
          el, id: s.field || "dust", label: s.label || "", top: r.top + y, mid, d, flow: s.mflow !== undefined,
          fit: fitEl ? fitEl.getBoundingClientRect().top - r.top : null,
          m: [num(s.mx, d[0]), num(s.my, d[1]), num(s.ms, d[2])],
          o: s.ox ? [num(s.ox, 0.5), num(s.oy, 0.5), num(s.os, 0.3)] : null,
        };
      });
      stages.sort((a, b) => a.mid - b.mid);
    };
    const layoutOf = (v: [number, number, number], flowTop?: number) => {
      const unit = small.matches ? Math.min(vh, vw * 1.9) : Math.min(vh, vw * 0.8);
      const cy = flowTop === undefined ? v[1] * vh : flowTop - window.scrollY + v[1] * vh;
      return { cx: v[0] * vw, cy, scale: v[2] * unit };
    };
    const stageLayout = (st: StageEl) => {
      if (small.matches) return layoutOf(st.m, st.flow ? st.top : undefined);
      const l = layoutOf(st.d);
      if (st.fit !== null) {
        // The portrait must clear the name below it on a short window: shrink
        // it to the room there is and tuck it under the top bar.
        const TOP = 84;
        l.scale = Math.max(120, Math.min(l.scale, (st.fit - TOP + 20) / 1.24));
        l.cy = Math.min(l.cy, TOP + 0.84 * l.scale);
      }
      return l;
    };
    const onResize = () => { engine.resize(); fieldBus.dirty++; };
    window.addEventListener("resize", onResize);
    const ro = new ResizeObserver(() => { fieldBus.dirty++; });
    ro.observe(document.body);

    // ── pointer ──
    const onMove = (e: PointerEvent) => { if (e.pointerType === "mouse") engine.setPointer(e.clientX, e.clientY, true); };
    const onLeave = () => engine.setPointer(-9999, -9999, false);
    const onDown = (e: PointerEvent) => {
      // a press on empty space disturbs the field; controls keep their own behaviour
      if ((e.target as Element | null)?.closest?.("a, button, summary, input, textarea, select")) return;
      engine.impulse(e.clientX, e.clientY);
    };
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    // ── HUD readouts (written directly; no React state at 60fps) ──
    const hud = (name: string) => document.querySelector<HTMLElement>(`[data-hud="${name}"]`);
    let lastLabel = "", lastFps = 0, lastConf = 0, lastPts = false;
    const tag = det.querySelector<HTMLElement>("[data-det-label]");
    const conf = det.querySelector<HTMLElement>("[data-det-conf]");

    let raf = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (seen !== fieldBus.dirty) { seen = fieldBus.dirty; measure(); }
      if (!stages.length) return;

      const y = window.scrollY + vh / 2;
      let i = 0;
      while (i < stages.length - 2 && y > stages[i + 1].mid) i++;
      const A = stages[i], B = stages[Math.min(i + 1, stages.length - 1)];
      const span = B.mid - A.mid;
      const mix = span > 1 ? smooth(0.2, 0.8, (y - A.mid) / span) : 0;
      const la = stageLayout(A), lb = stageLayout(B);
      let a = themed(A.id), b = themed(B.id), m = mix;

      // cold start: gather the first formation out of scattered dust
      const intro = introAt ? Math.min(1, (now - introAt) / 2200) : 0;
      if (intro < 1 && !engine.reduced) {
        const near = mix < 0.5 ? A : B;
        a = "dust"; b = themed(near.id); m = intro * intro * (3 - 2 * intro);
      }
      engine.stage = {
        a, b, mix: m,
        cx: la.cx + (lb.cx - la.cx) * mix,
        cy: la.cy + (lb.cy - la.cy) * mix,
        scale: la.scale + (lb.scale - la.scale) * mix,
      };

      const near = mix < 0.5 ? A : B;
      const ov = fieldBus.override;
      if (ov && near.o && !small.matches) engine.override = { id: ov.id, ...layoutOf(near.o) };
      else engine.override = null;

      engine.frame(now);

      // detection box
      const bx = engine.box;
      if (bx.lock > 0.01) {
        det.style.opacity = String(Math.min(1, bx.lock * 1.4));
        const grow = (1 - bx.lock) * 14;
        det.style.transform = `translate3d(${(bx.x - grow).toFixed(1)}px, ${(bx.y - grow).toFixed(1)}px, 0)`;
        det.style.width = `${(bx.w + grow * 2).toFixed(1)}px`;
        det.style.height = `${(bx.h + grow * 2).toFixed(1)}px`;
        if (tag && tag.textContent !== bx.label) tag.textContent = bx.label;
        if (conf && now - lastConf > 480) {
          lastConf = now;
          conf.textContent = bx.lock < 1 ? "LOCKING" : (0.96 + Math.random() * 0.035).toFixed(2);
        }
      } else if (det.style.opacity !== "0") det.style.opacity = "0";

      // HUD
      if (near.label !== lastLabel) {
        lastLabel = near.label;
        const el = hud("chapter");
        if (el) el.textContent = near.label;
      }
      const prog = hud("progress");
      if (prog) {
        const max = Math.max(1, document.documentElement.scrollHeight - vh);
        prog.style.transform = `scaleX(${Math.min(1, window.scrollY / max).toFixed(4)})`;
      }
      if (now - lastFps > 500) {
        lastFps = now;
        const f = hud("fps");
        if (f) f.textContent = `${String(Math.min(engine.fps, 240)).padStart(2, "0")} FPS`;
        if (!lastPts) {
          const p = hud("pts");
          if (p) { p.textContent = `${engine.n.toLocaleString("en-US")} PTS`; lastPts = true; }
        }
      }
    };
    raf = requestAnimationFrame(tick);
    root.classList.add("has-field");

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(introFallback);
      reduce.removeEventListener("change", onReduce);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      ro.disconnect();
      root.classList.remove("has-field");
      engine.destroy();
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="field" aria-hidden="true" />
      <div ref={detRef} className="det" aria-hidden="true">
        <i className="tl" /><i className="tr" /><i className="bl" /><i className="br" />
        <span className="det-tag">
          <b data-det-label /> <span data-det-conf />
        </span>
      </div>
    </>
  );
}
