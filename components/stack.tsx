import { layers } from "@/lib/data";

export function Stack() {
  return (
    <section id="stack" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title">The stack</h2>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Every layer I&apos;ve shipped at. Read it from the bottom: each one runs on the one
            beneath it.
          </p>
        </div>

        <ol reversed className="border border-ink bg-panel">
          {layers.map((l, i) => {
            const top = i === 0;
            return (
              <li
                key={l.level}
                className={`grid grid-cols-[3.25rem_1fr] gap-x-4 gap-y-1 border-line px-4 py-5 sm:grid-cols-[4rem_15rem_1fr_auto] sm:items-baseline sm:gap-x-6 sm:px-6 ${
                  i > 0 ? "border-t" : ""
                } ${top ? "bg-ink text-paper" : ""}`}
              >
                <span
                  className={`font-mono text-sm tabular-nums ${top ? "text-paper" : "text-accent"}`}
                  aria-label={`Layer ${l.level}`}
                >
                  L{l.level}
                </span>
                <h3 className="display text-xl sm:text-2xl">{l.name}</h3>
                <p
                  className={`col-start-2 text-[15px] leading-relaxed sm:col-start-3 ${
                    top ? "text-paper/80" : "text-muted"
                  }`}
                >
                  {l.built}
                </p>
                <span
                  className={`col-start-2 font-mono text-[11px] uppercase tracking-[0.12em] sm:col-start-4 sm:text-right ${
                    top ? "text-paper/70" : "text-muted"
                  }`}
                >
                  {l.where}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
