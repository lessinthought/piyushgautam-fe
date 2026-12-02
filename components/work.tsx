import Link from "next/link";
import { projects } from "@/lib/data";

export function Work() {
  const [featured, ...rest] = projects;

  return (
    <section id="work" className="section border-t border-line">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title">Selected work</h2>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Seven projects, 2023 to now. Client work is anonymised where an NDA requires it.
          </p>
        </div>

        <Link
          href={`/work/${featured.id}/`}
          className="group grid grid-cols-1 gap-8 border border-ink bg-panel p-6 transition-colors hover:border-accent sm:p-8 md:grid-cols-[1fr_17rem]"
        >
          <div className="min-w-0">
            <p className="label flex items-center gap-2">
              <span aria-hidden className="h-2 w-2 bg-accent" />
              Building now · {featured.year}
            </p>
            <h3 className="display mt-4 text-4xl transition-colors group-hover:text-accent sm:text-5xl">
              {featured.title}
            </h3>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{featured.body}</p>
          </div>
          <div className="flex flex-col justify-between gap-6">
            <ul className="flex flex-wrap gap-1.5">
              {featured.stack.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
            <span className="font-mono text-xs uppercase tracking-[0.12em]">
              Case study <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </span>
          </div>
        </Link>

        <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <li key={p.id} className="min-w-0">
              <Link
                href={`/work/${p.id}/`}
                className="group flex h-full flex-col border border-line bg-panel p-6 transition-colors hover:border-ink"
              >
                <p className="label flex justify-between gap-4">
                  <span>{p.client}</span>
                  <span className="tabular-nums">{p.year}</span>
                </p>
                <h3 className="display mt-5 text-2xl transition-colors group-hover:text-accent">
                  {p.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.blurb}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-6">
                  {p.stack.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
