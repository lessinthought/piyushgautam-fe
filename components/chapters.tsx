import Link from "next/link";
import { chapters } from "@/lib/data";

/**
 * The four periods of work. Each section pins for a moment while the point
 * field holds the figure that belongs to it.
 */
export function Chapters() {
  return (
    <>
      {chapters.map((c, i) => {
        const left = i % 2 === 0; // text on the left, figure on the right
        return (
          <section
            key={c.id}
            id={c.id}
            className={`chapter ${left ? "is-left" : "is-right"}`}
            data-field={c.field}
            data-label={`${c.number} ${c.verb}`}
            data-fx={left ? "0.74" : "0.26"} data-fy="0.5" data-fs="0.33"
            data-mx="0.5" data-my="0.27" data-ms="0.19" data-mflow=""
          >
            <div className="chapter-pin">
              <header className="chapter-head mono">
                <span className="dotm chapter-num">{c.number}</span>
                <span>{c.org}<span className="dim"> · {c.role}</span></span>
                <span className="dim">{c.period}</span>
              </header>

              <div className="chapter-text">
                <p className="lead" data-rv>{c.lead}</p>
                <p className="body dim" data-rv style={{ "--d": "80ms" } as React.CSSProperties}>{c.body}</p>
                <ul className="tags mono" data-rv style={{ "--d": "140ms" } as React.CSSProperties}>
                  {c.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <p className="chapter-links mono" data-rv style={{ "--d": "200ms" } as React.CSSProperties}>
                  {c.links.map((l) =>
                    l.external ? (
                      <a key={l.href} className="link" href={l.href} target="_blank" rel="noreferrer">
                        {l.label} <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <Link key={l.href} className="link" href={l.href} data-cursor="Open">
                        {l.label} <span aria-hidden="true">→</span>
                      </Link>
                    ),
                  )}
                </p>
              </div>

              <p className="chapter-fig mono dim">
                <span>Fig. {c.number}</span> {c.figure}
              </p>

              <h2 className="mega chapter-verb">
                <span className="sr-only">{c.org}, {c.period}: </span>
                <span className="line"><span data-rv="up">{c.verb}<span className="signal">.</span></span></span>
              </h2>
            </div>
          </section>
        );
      })}
    </>
  );
}
