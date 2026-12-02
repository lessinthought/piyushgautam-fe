"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { clsx } from "clsx";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = links.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Primary"
      className="fixed left-0 right-0 top-0 z-40 border-b-2 border-ink bg-bone/85 backdrop-blur-sm"
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-3 md:px-8">
        <a
          href="#home"
          aria-label="Piyush Gautam — home"
          className="group flex cursor-pointer items-center gap-2 md:gap-3"
        >
          <Image
            src="/mark.png"
            alt=""
            width={36}
            height={36}
            className="brut-border h-8 w-8 transition-transform group-hover:rotate-[-6deg] md:h-9 md:w-9"
            priority
          />
          <span className="font-display text-xl uppercase tracking-tight md:text-2xl">
            PIYUSH<span className="text-coral">.</span>GAUTAM
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={clsx(
                  "block cursor-pointer brut-border px-3 py-2 font-mono text-xs uppercase transition",
                  active === l.id ? "bg-ink text-zap" : "bg-bone text-ink hover:bg-zap",
                )}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex cursor-pointer items-center gap-2 brut-border bg-ink px-3 py-2 font-mono text-xs uppercase text-zap md:hidden"
        >
          <span className="inline-block h-2 w-2 bg-zap" />
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <ul className="grid grid-cols-2 gap-2 border-t-2 border-ink bg-bone p-3 md:hidden [&>li:last-child:nth-child(odd)]:col-span-2">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className={clsx(
                  "block cursor-pointer brut-border px-3 py-3 font-mono text-xs uppercase",
                  active === l.id ? "bg-ink text-zap" : "bg-bone text-ink",
                )}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
