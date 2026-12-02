"use client";

import Link from "next/link";
import { useState } from "react";
import { projects } from "@/lib/data";
import { fieldBus } from "@/lib/field/bus";

/**
 * Every project as a row. Hovering one makes the point field set its number
 * as a dot matrix, with the one-line summary beside it.
 */
export function IndexList() {
  const [active, setActive] = useState<number | null>(null);
  const on = (i: number) => () => { setActive(i); fieldBus.override = { id: `glyph:${projects[i].number}` }; };
  const off = () => { setActive(null); fieldBus.override = null; };
  const p = active === null ? null : projects[active];

  return (
    <div className="index-grid">
      <ol className="rows" onPointerLeave={off}>
        {projects.map((proj, i) => (
          <li key={proj.id}>
            <Link
              href={`/work/${proj.id}/`}
              className={`row ${active !== null && active !== i ? "is-dim" : ""}`}
              onPointerEnter={on(i)}
              onFocus={on(i)}
              onBlur={off}
              data-cursor="Open"
            >
              <span className="dotm row-num">{proj.number}</span>
              <span className="row-title">{proj.short}</span>
              <span className="row-type mono">{proj.type}</span>
              <span className="row-year mono">{proj.year}</span>
            </Link>
          </li>
        ))}
      </ol>
      <aside className="index-side" aria-hidden="true">
        <div className={`index-card ${p ? "is-on" : ""}`}>
          <p className="mono">{p ? `${p.client} · ${p.year}` : "Hover a row"}</p>
          <p className="lead">{p ? p.blurb : ""}</p>
          <p className="mono dim">{p ? p.stack.join(" · ") : ""}</p>
        </div>
      </aside>
    </div>
  );
}
