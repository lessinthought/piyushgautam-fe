import Link from "next/link";
import { projects } from "@/lib/data";

export function Work() {
  return (
    <section id="work" className="section">
      <div className="wrap section-grid">
        <div>
          <h2 className="eyebrow">Selected work</h2>
          <p className="mt-4 max-w-[26ch] text-sm leading-relaxed text-muted">
            Client work is anonymised where NDAs require it.
          </p>
        </div>

        <ol className="border-b border-line">
          {projects.map((p) => (
            <li key={p.id} className="border-t border-line">
              <Link
                href={`/work/${p.id}/`}
                className="group grid grid-cols-1 gap-x-8 gap-y-2 py-7 sm:grid-cols-[1fr_auto]"
              >
                <div>
                  <h3 className="font-serif text-3xl leading-tight tracking-tight transition-colors group-hover:text-accent sm:text-[2rem]">
                    {p.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-base leading-relaxed text-muted">{p.blurb}</p>
                  <p className="mt-3 font-mono text-xs text-muted">{p.stack.join(" · ")}</p>
                </div>
                <div className="flex items-baseline gap-4 font-mono text-xs text-muted sm:flex-col sm:items-end sm:gap-1 sm:pt-2">
                  <span>{p.year}</span>
                  <span className="sm:text-right">{p.client}</span>
                  <span
                    aria-hidden
                    className="ml-auto text-base text-ink transition-transform group-hover:translate-x-1 group-hover:text-accent sm:ml-0 sm:mt-2"
                  >
                    →
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
