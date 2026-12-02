"use client";

import { useState } from "react";

const ROWS: [0 | 1, 0 | 1][] = [
  [0, 0],
  [0, 1],
  [1, 0],
  [1, 1],
];

/**
 * A working 2-input NAND gate: the part everything else on this page is
 * (eventually) built from. Flip the inputs and the truth table follows.
 */
export function NandGate() {
  const [a, setA] = useState<0 | 1>(1);
  const [b, setB] = useState<0 | 1>(0);
  const out: 0 | 1 = a && b ? 0 : 1;

  const wire = (high: number) => (high ? "var(--accent)" : "var(--muted)");

  return (
    <figure className="border border-ink bg-panel">
      <figcaption className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="label">Fig. 1 · 2-input NAND</span>
        <span className="label">Try it</span>
      </figcaption>

      <div className="px-4 pb-4 pt-5">
        <svg
          viewBox="0 0 320 150"
          className="h-auto w-full"
          role="img"
          aria-label={`NAND gate. A is ${a}, B is ${b}, output is ${out}.`}
        >
          {/* input wires */}
          <path d="M40 48 H118" stroke={wire(a)} strokeWidth="3" fill="none" />
          <path d="M40 102 H118" stroke={wire(b)} strokeWidth="3" fill="none" />
          {/* output wire */}
          <path d="M226 75 H282" stroke={wire(out)} strokeWidth="3" fill="none" />
          {/* gate body */}
          <path
            d="M118 24 H152 A51 51 0 0 1 152 126 H118 Z"
            fill="var(--panel)"
            stroke="var(--ink)"
            strokeWidth="3"
          />
          <circle cx="215" cy="75" r="9" fill="var(--panel)" stroke="var(--ink)" strokeWidth="3" />
          {/* terminals */}
          <circle cx="34" cy="48" r="6" fill={a ? "var(--accent)" : "var(--panel)"} stroke={wire(a)} strokeWidth="3" />
          <circle cx="34" cy="102" r="6" fill={b ? "var(--accent)" : "var(--panel)"} stroke={wire(b)} strokeWidth="3" />
          <circle cx="290" cy="75" r="8" fill={out ? "var(--accent)" : "var(--panel)"} stroke={wire(out)} strokeWidth="3" />
          <g fontFamily="var(--font-mono), monospace" fontSize="13" fill="var(--muted)">
            <text x="28" y="30">A</text>
            <text x="28" y="130">B</text>
            <text x="272" y="52">OUT</text>
          </g>
        </svg>

        <div className="mt-3 grid grid-cols-[1fr_auto] items-start gap-5">
          <div className="flex flex-col gap-2">
            <Toggle id="nand-a" name="A" value={a} onChange={setA} />
            <Toggle id="nand-b" name="B" value={b} onChange={setB} />
            <p className="mt-1 font-mono text-xs text-muted" aria-live="polite">
              OUT = <span className={out ? "font-medium text-accent" : "font-medium text-ink"}>{out}</span>
            </p>
          </div>

          <table className="border-collapse font-mono text-xs tabular-nums">
            <caption className="sr-only">NAND truth table</caption>
            <thead>
              <tr className="text-muted">
                <th scope="col" className="px-2.5 pb-1 font-normal">A</th>
                <th scope="col" className="px-2.5 pb-1 font-normal">B</th>
                <th scope="col" className="px-2.5 pb-1 font-normal">OUT</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([ra, rb]) => {
                const active = ra === a && rb === b;
                return (
                  <tr
                    key={`${ra}${rb}`}
                    className={active ? "bg-accent text-accent-ink" : "text-muted"}
                  >
                    <td className="border-t border-line px-2.5 py-1 text-center">{ra}</td>
                    <td className="border-t border-line px-2.5 py-1 text-center">{rb}</td>
                    <td className="border-t border-line px-2.5 py-1 text-center">{ra && rb ? 0 : 1}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <p className="border-t border-line px-4 py-3 text-sm leading-relaxed text-muted">
        I once built a CPU out of these. Everything further down this page sits on top of it.
      </p>
    </figure>
  );
}

function Toggle({
  id,
  name,
  value,
  onChange,
}: {
  id: string;
  name: string;
  value: 0 | 1;
  onChange: (v: 0 | 1) => void;
}) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={value === 1}
      aria-label={`Input ${name}`}
      onClick={() => onChange(value ? 0 : 1)}
      className="group flex min-h-11 w-full max-w-[11rem] items-center justify-between gap-3 border border-line px-3 font-mono text-xs transition-colors hover:border-ink"
    >
      <span className="text-muted">Input {name}</span>
      <span className="flex items-center gap-2">
        <span
          aria-hidden
          className={`relative h-4 w-8 border transition-colors ${value ? "border-accent bg-accent" : "border-muted bg-transparent"}`}
        >
          <span
            className={`absolute top-0.5 h-2.5 w-2.5 transition-all ${value ? "left-[18px] bg-accent-ink" : "left-0.5 bg-muted"}`}
          />
        </span>
        <span className="w-2 tabular-nums text-ink">{value}</span>
      </span>
    </button>
  );
}
