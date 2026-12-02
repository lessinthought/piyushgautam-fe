import { profile } from "@/lib/data";
import { GateMark } from "./site-header";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="wrap"><div className="flex flex-col gap-3 border-t border-paper/20 py-7 font-mono text-[11px] uppercase tracking-[0.14em] text-paper/60 sm:flex-row sm:items-center sm:justify-between">
        <span className="flex items-center gap-3">
          <GateMark className="h-4 w-auto" />© {new Date().getFullYear()} {profile.name}
        </span>
        <span>{profile.location}</span>
      </div></div>
    </footer>
  );
}
