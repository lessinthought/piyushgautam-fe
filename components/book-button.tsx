"use client";

import type { ReactNode } from "react";
import { profile } from "@/lib/data";
import { CAL_LINK, CAL_NAMESPACE } from "./cal-embed";

/**
 * Opens the Cal.com booking popup. If the embed script has not loaded (slow
 * network, blocked script), it behaves as a normal link to the booking page.
 */
export function BookButton({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <a
      href={profile.booking.url}
      target="_blank"
      rel="noreferrer"
      data-cal-link={CAL_LINK}
      data-cal-namespace={CAL_NAMESPACE}
      data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
      onClick={(e) => {
        // Set by CalEmbed once Cal's script has loaded; the popup takes over from here.
        if ((window as unknown as { __calReady?: boolean }).__calReady) e.preventDefault();
      }}
      className={className}
    >
      {children}
    </a>
  );
}
