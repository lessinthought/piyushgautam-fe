import { profile } from "@/lib/data";
import { BookButton } from "./book-button";
import { NandGate } from "./nand-gate";

export function Hero() {
  return (
    <section id="home" className="dotted border-b border-line">
      <div className="wrap grid grid-cols-1 items-end gap-10 pb-14 pt-12 sm:pb-20 sm:pt-20 lg:grid-cols-[1fr_380px] lg:gap-14">
        <div className="min-w-0">
          <p className="label">
            {profile.role}, {profile.company} · {profile.location}
          </p>
          <h1 className="mt-6">
            <span className="display block text-[clamp(3.25rem,10.5vw,8.25rem)] leading-[0.9]">
              Piyush
              <br />
              Gautam
            </span>
            <span className="mt-6 block max-w-xl text-2xl font-medium leading-snug sm:text-3xl">
              builds AI systems, and understands them{" "}
              <span className="text-accent">down to the logic gate.</span>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Founder of{" "}
            <a href={profile.building.url} target="_blank" rel="noreferrer" className="link text-ink">
              Cernis
            </a>
            , a hiring platform for founders. Before that: AI compliance tooling at SigmaRed,
            multi-agent systems at Piramal, real-time 3D at Flam.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <BookButton className="btn">
              {profile.booking.label} <span aria-hidden>→</span>
            </BookButton>
            <a href="#work" className="btn-quiet">
              Read the case studies
            </a>
          </div>
        </div>

        <div className="w-full max-w-[420px] lg:max-w-none">
          <NandGate />
        </div>
      </div>
    </section>
  );
}
