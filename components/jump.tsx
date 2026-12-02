"use client";

import type { ReactNode } from "react";
import { scrollToId } from "@/lib/scroll";

/** An in-page link that glides to its target when smooth scrolling is on. */
export function Jump({ to, className, children }: { to: string; className?: string; children: ReactNode }) {
  return (
    <a
      href={`#${to}`}
      className={className}
      onClick={(e) => { e.preventDefault(); scrollToId(to); }}
    >
      {children}
    </a>
  );
}
