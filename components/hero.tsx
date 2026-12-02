import Image from "next/image";
import { aboutFacts, profile } from "@/lib/data";

export function Hero() {
  return (
    <section id="home" className="wrap pb-16 pt-14 sm:pb-24 sm:pt-24">
      <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[1fr_220px] md:gap-16">
        <div>
          <p className="eyebrow">
            {profile.role} · {profile.company} · {profile.location}
          </p>
          <h1 className="mt-6 font-serif text-[2.75rem] leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
            Piyush Gautam builds AI systems, from first principles{" "}
            <em className="text-accent">to production.</em>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            I&apos;m the founder of{" "}
            <a href={profile.building.url} target="_blank" rel="noreferrer" className="link text-ink">
              Cernis
            </a>
            , a hiring platform that takes the funnel off founders&apos; plates. Before that I
            built AI compliance tooling at SigmaRed, multi-agent systems at Piramal, and
            real-time 3D at Flam.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-11 items-center rounded-full bg-ink px-6 text-sm font-medium text-paper transition-opacity hover:opacity-85"
            >
              Get in touch
            </a>
            <a href="#work" className="link inline-flex min-h-11 items-center text-sm font-medium">
              See selected work ↓
            </a>
          </div>
        </div>

        <div className="order-first md:order-none">
          <Image
            src="/avatar.jpg"
            alt="Portrait of Piyush Gautam"
            width={440}
            height={440}
            priority
            sizes="(max-width: 768px) 112px, 220px"
            className="h-28 w-28 rounded-full border border-line object-cover md:h-auto md:w-full md:rounded-2xl"
          />
        </div>
      </div>

      <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 md:grid-cols-4">
        {aboutFacts.map((f) => (
          <div key={f.label}>
            <dt className="eyebrow">{f.label}</dt>
            <dd className="mt-2 text-[15px] leading-snug">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
