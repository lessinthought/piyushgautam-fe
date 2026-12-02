import { profile } from "@/lib/data";

export function Contact() {
  const channels = [
    { label: "LinkedIn", value: `in/${profile.socials.linkedin.handle}`, href: profile.socials.linkedin.url },
    { label: "GitHub", value: `@${profile.socials.github.handle}`, href: profile.socials.github.url },
    { label: "Cernis", value: "cernis.ai", href: profile.building.url },
    {
      label: "WhatsApp",
      value: profile.phone,
      href: `https://wa.me/${profile.phoneRaw.replace("+", "")}`,
    },
  ];

  return (
    <section id="contact" className="section">
      <div className="wrap section-grid">
        <h2 className="eyebrow">Contact</h2>
        <div>
          <p className="max-w-2xl font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
            Building something with AI, or hiring for it? <em className="text-accent">Let&apos;s talk.</em>
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            I&apos;m building Cernis full time and take on consulting and select senior roles
            out of Bengaluru.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="link mt-8 inline-block break-all text-xl font-medium sm:text-2xl"
          >
            {profile.email}
          </a>

          <ul className="mt-12 grid grid-cols-1 gap-x-8 border-b border-line sm:grid-cols-2">
            {channels.map((c) => (
              <li key={c.label} className="border-t border-line">
                <a
                  href={c.href}
                  target="_blank"
                  rel="noreferrer me"
                  className="group flex min-h-14 items-center justify-between gap-4 py-3"
                >
                  <span className="eyebrow">{c.label}</span>
                  <span className="text-[15px] transition-colors group-hover:text-accent">
                    {c.value} <span aria-hidden>↗</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
