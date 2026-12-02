import { profile } from "@/lib/data";

export function Contact() {
  const channels = [
    { label: "LinkedIn", value: `in/${profile.socials.linkedin.handle}`, href: profile.socials.linkedin.url },
    { label: "GitHub", value: `@${profile.socials.github.handle}`, href: profile.socials.github.url },
    { label: "Cernis", value: "cernis.ai", href: profile.building.url },
    { label: "Calendar", value: "15-minute call", href: profile.booking.url },
  ];

  return (
    <section id="contact" className="bg-ink text-paper">
      <div className="wrap py-16 sm:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/60">Contact</p>
        <h2 className="display mt-5 max-w-4xl text-4xl sm:text-6xl">
          Building with AI, or hiring for it? Let&apos;s talk.
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/75">
          I&apos;m on Cernis full time, and I take on consulting and a few senior roles from
          Bengaluru.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a
            href={profile.booking.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center gap-2 bg-paper px-5 text-sm font-medium text-ink transition-colors hover:bg-accent hover:text-accent-ink"
          >
            {profile.booking.label} <span aria-hidden>→</span>
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-block break-all border-b border-paper/40 py-2 font-mono text-base transition-colors hover:border-paper sm:text-lg"
          >
            {profile.email}
          </a>
        </div>

        <ul className="mt-14 grid grid-cols-1 border-t border-paper/20 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((c) => (
            <li key={c.label} className="border-b border-paper/20 lg:border-b-0 lg:border-r lg:px-5 lg:first:pl-0 lg:last:border-r-0">
              <a
                href={c.href}
                target="_blank"
                rel="noreferrer me"
                className="group flex min-h-16 flex-col justify-center gap-1 py-4"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/60">
                  {c.label}
                </span>
                <span className="text-[15px] underline-offset-4 group-hover:underline">
                  {c.value} <span aria-hidden>↗</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
