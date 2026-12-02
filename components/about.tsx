import Image from "next/image";
import { aboutBio, principle, profile } from "@/lib/data";

export function About() {
  const facts = [
    { k: "Now", v: `${profile.role}, ${profile.company}` },
    { k: "Before", v: "SigmaRed · Piramal Capital · Flam" },
    { k: "Studied", v: profile.educationLong },
    { k: "Based", v: `${profile.location} (IST)` },
    { k: "Reads for fun", v: "Systems, compilers, graphics" },
  ];

  return (
    <section id="about" className="section border-t border-line">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title">About</h2>
        </div>

        <blockquote className="max-w-4xl">
          <p className="display text-3xl leading-[1.05] sm:text-5xl">
            &ldquo;{principle.replace("I don't understand", "I don’t understand").replace("can't", "can’t").replace("I'm", "I’m")}&rdquo;
          </p>
        </blockquote>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-[1fr_22rem] md:gap-14">
          <div className="max-w-[62ch] space-y-5 text-lg leading-relaxed">
            {aboutBio.map((p, i) => (
              <p key={p} className={i === 0 ? "" : "text-muted"}>
                {p}
              </p>
            ))}
          </div>

          <aside className="border border-line bg-panel">
            <div className="flex items-center gap-4 border-b border-line p-4">
              <Image
                src="/avatar.jpg"
                alt="Portrait of Piyush Gautam"
                width={160}
                height={160}
                sizes="72px"
                className="h-[72px] w-[72px] flex-shrink-0 object-cover"
              />
              <div className="min-w-0">
                <p className="display text-xl">{profile.name}</p>
                <p className="mt-1 text-sm text-muted">{profile.location}</p>
              </div>
            </div>
            <dl>
              {facts.map((f, i) => (
                <div
                  key={f.k}
                  className={`grid grid-cols-[6.5rem_1fr] gap-3 px-4 py-3 ${i > 0 ? "border-t border-line" : ""}`}
                >
                  <dt className="label pt-0.5">{f.k}</dt>
                  <dd className="text-sm leading-snug">{f.v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
