import { experience, profile } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap section-grid">
        <h2 className="eyebrow">Experience</h2>
        <div>
          <ul className="border-b border-line">
            {experience.map((e) => (
              <li
                key={e.company}
                className="grid grid-cols-1 gap-x-8 gap-y-2 border-t border-line py-6 sm:grid-cols-[220px_1fr]"
              >
                <div>
                  <h3 className="text-lg font-medium leading-snug">
                    {e.url ? (
                      <a href={e.url} target="_blank" rel="noreferrer" className="link">
                        {e.company}
                      </a>
                    ) : (
                      e.company
                    )}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{e.role}</p>
                  {e.current && (
                    <p className="mt-2 inline-flex items-center gap-2 font-mono text-xs text-accent">
                      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
                      Now
                    </p>
                  )}
                </div>
                <p className="text-base leading-relaxed text-muted">{e.summary}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted">
            <span className="text-ink">Education.</span> {profile.educationLong}
          </p>
        </div>
      </div>
    </section>
  );
}
