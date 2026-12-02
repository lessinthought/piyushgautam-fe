import Link from "next/link";
import { profile } from "@/lib/data";

const links = [
  { href: "/#stack", label: "Stack" },
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="wrap flex min-h-16 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2">
        <Link href="/" className="flex items-center gap-3 py-2" aria-label={`${profile.name}, home`}>
          <GateMark />
          <span className="display text-lg">{profile.name}</span>
        </Link>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-5 font-mono text-xs uppercase tracking-[0.12em] text-muted sm:gap-7">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-3 transition-colors hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

/** A NAND gate symbol, used as the site's mark. */
export function GateMark({ className = "h-5 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 28" className={className} fill="none" aria-hidden>
      <path d="M2 8h9M2 20h9M38 14h5" stroke="currentColor" strokeWidth="2" />
      <path d="M11 2h9a12 12 0 0 1 0 24h-9z" stroke="currentColor" strokeWidth="2" />
      <circle cx="35" cy="14" r="3" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
