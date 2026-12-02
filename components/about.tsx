import { aboutBio, expertise, principle } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="section">
      <div className="wrap section-grid">
        <h2 className="eyebrow">About</h2>
        <div className="max-w-2xl">
          <p className="font-serif text-3xl leading-snug tracking-tight sm:text-4xl">{aboutBio[0]}</p>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
            {aboutBio.slice(1).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <blockquote className="mt-10 border-l-2 border-accent pl-6">
            <p className="font-serif text-2xl italic leading-snug sm:text-3xl">{principle}</p>
          </blockquote>

          <h3 className="eyebrow mt-12">Works with</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {expertise.map((s) => (
              <li key={s} className="rounded-full border border-line px-3 py-1.5 text-sm text-muted">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
