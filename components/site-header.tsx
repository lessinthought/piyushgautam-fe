import Link from "next/link";
import { profile } from "@/lib/data";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-md">
      <div className="wrap flex min-h-16 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3">
        <Link href="/" className="font-serif text-2xl leading-none tracking-tight">
          {profile.name}
        </Link>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-5 text-sm text-muted sm:gap-7">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-2 transition-colors hover:text-ink">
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
