"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { profile } from "@/lib/data";
import { scrollToId } from "@/lib/scroll";
import { BookButton } from "./book-button";

const NAV = [
  { id: "index", label: "Index" },
  { id: "profile", label: "Profile" },
  { id: "contact", label: "Contact" },
];

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: profile.timeZone, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
});

/**
 * The fixed frame around every page: name, local time, section readout,
 * navigation, the invert switch and the field's live numbers.
 */
export function Hud() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [time, setTime] = useState("--:--:--");
  const [light, setLight] = useState(false);

  useEffect(() => {
    const tick = () => setTime(clock.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    setLight(document.documentElement.dataset.theme === "light");
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "i" || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      toggle();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    setLight(next === "light");
    try { localStorage.setItem("theme", next); } catch {}
  }

  const go = (id: string) => (e: MouseEvent) => {
    if (!home) return; // let the link navigate home, then the hash takes over
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <header className="hud">
      <div className="hud-progress" aria-hidden="true"><i data-hud="progress" /></div>

      <Link href="/" className="hud-item hud-name" aria-label={`${profile.name}, home`}>
        <span>{profile.name}</span>
        <span className="hud-faint">©26</span>
      </Link>

      <p className="hud-item hud-clock" aria-hidden="true">
        <span className="hud-faint">BLR</span> <span suppressHydrationWarning>{time}</span> <span className="hud-faint">IST</span>
      </p>

      <p className="hud-item hud-chapter" aria-hidden="true">
        <span className="hud-rec" /> <span data-hud="chapter">00 Intro</span>
      </p>

      <nav className="hud-item hud-nav" aria-label="Primary">
        {NAV.map((n) => (
          <Link key={n.id} href={`/#${n.id}`} onClick={go(n.id)}>{n.label}</Link>
        ))}
      </nav>

      <button type="button" className="hud-item hud-invert" onClick={toggle} aria-pressed={light}>
        Invert <span className="hud-faint">[{light ? "on" : "off"}]</span>
      </button>

      <p className="hud-item hud-stats" aria-hidden="true">
        <span data-hud="pts">— PTS</span> <span className="hud-faint" data-hud="fps">— FPS</span>
      </p>

      <BookButton className="hud-item hud-book">Book a call <span aria-hidden="true">↗</span></BookButton>
    </header>
  );
}
