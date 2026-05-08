"use client";

import { clsx } from "clsx";

type Props = {
  items: string[];
  reverse?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
};

export function Marquee({ items, reverse, className, size = "md" }: Props) {
  const repeated = [...items, ...items, ...items, ...items];
  const sizeClass = {
    sm: "text-base md:text-lg",
    md: "text-2xl md:text-4xl",
    lg: "text-5xl md:text-7xl",
  }[size];

  return (
    <div className={clsx("relative w-full overflow-hidden no-scrollbar", className)}>
      <div
        className={clsx(
          "flex w-max whitespace-nowrap font-display uppercase tracking-tight",
          sizeClass,
          reverse ? "animate-marquee-rev" : "animate-marquee",
        )}
      >
        {repeated.map((item, i) => (
          <span key={i} className="mx-6 inline-flex items-center gap-6">
            <span>{item}</span>
            <span aria-hidden className="text-coral">
              ◆
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
