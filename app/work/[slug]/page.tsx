import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { ProjectMockup } from "@/components/project-mockup";
import { profile, projects } from "@/lib/data";
import { projectSchema } from "@/lib/schema";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);
  if (!project) return {};
  const description = `${project.blurb} ${project.body}`;
  return {
    title: project.title,
    description,
    alternates: { canonical: `/work/${project.id}/` },
    openGraph: {
      type: "article",
      url: `/work/${project.id}/`,
      title: `${project.title} — ${profile.name}`,
      description,
      authors: [profile.name],
      images: [{ url: "/og.png", width: 1200, height: 630, alt: project.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${profile.name}`,
      description,
      images: ["/og.png"],
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.id === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  const facts = [
    { k: "Type", v: project.type },
    { k: "For", v: project.client },
    { k: "Year", v: project.year },
    { k: "Built by", v: profile.name },
  ];

  return (
    <main className="relative min-h-[100svh] bg-bone">
      <JsonLd data={projectSchema(project)} />

      <header className="border-b-2 border-ink bg-bone">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-3 md:px-8">
          <Link href="/" aria-label="Piyush Gautam — home" className="group flex items-center gap-2 md:gap-3">
            <Image
              src="/mark.png"
              alt=""
              width={36}
              height={36}
              className="brut-border h-8 w-8 transition-transform group-hover:rotate-[-6deg] md:h-9 md:w-9"
            />
            <span className="font-display text-xl uppercase tracking-tight md:text-2xl">
              PIYUSH<span className="text-coral">.</span>GAUTAM
            </span>
          </Link>
          <Link
            href="/#work"
            className="flex items-center brut-border bg-ink px-3 py-2 font-mono text-xs uppercase text-zap transition hover:bg-coral hover:text-ink"
          >
            ← All work
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-[1200px] px-4 py-10 md:px-8 md:py-16">
        <nav aria-label="Breadcrumb" className="font-mono text-xs uppercase opacity-70">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="inline-flex items-center underline-offset-4 hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/#work" className="inline-flex items-center underline-offset-4 hover:underline">
                Work
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page">{project.number}</li>
          </ol>
        </nav>

        <div className="mt-6 grid grid-cols-12 gap-6 md:gap-10">
          <div className="col-span-12 lg:col-span-7">
            <div className="font-display text-6xl leading-none text-coral md:text-7xl">
              {project.number}
            </div>
            <h1 className="mt-3 font-display uppercase text-7xl md:text-8xl">{project.title}</h1>
            <p className="mt-6 text-xl leading-relaxed md:text-2xl">{project.blurb}</p>
            <p className="mt-5 text-lg leading-relaxed opacity-90">{project.body}</p>

            <h2 className="mt-10 border-b-2 border-ink pb-2 font-mono text-xs uppercase">
              Stack
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <li
                  key={s}
                  className="brut-border bg-bone px-3 py-1.5 font-mono text-xs uppercase tracking-tight"
                >
                  {s}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
              {project.link && (
                <a
                  href={project.link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center brut-border bg-zap px-5 py-3 font-mono text-sm uppercase tracking-tight text-ink brut-shadow hover:bg-ink hover:text-zap"
                >
                  Visit {project.link.label} ↗
                </a>
              )}
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent(project.title)}`}
                className="flex items-center brut-border bg-ink px-5 py-3 font-mono text-sm uppercase tracking-tight text-zap brut-shadow-coral transition hover:bg-coral hover:text-ink"
              >
                Ask me about this →
              </a>
            </div>
          </div>

          <aside className="col-span-12 lg:col-span-5">
            <ProjectMockup project={project} />
            <dl className="mt-6 grid grid-cols-2 gap-3">
              {facts.map((f) => (
                <div key={f.k} className="brut-border bg-bone p-4">
                  <dt className="font-mono text-[10px] uppercase opacity-60">{f.k}</dt>
                  <dd className="mt-1 text-sm leading-snug md:text-base">{f.v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        <nav
          aria-label="More work"
          className="mt-14 grid grid-cols-1 gap-3 border-t-2 border-ink pt-6 md:grid-cols-2"
        >
          <Link href={`/work/${prev.id}/`} className="block brut-border bg-bone p-4 transition hover:bg-zap">
            <div className="font-mono text-[10px] uppercase opacity-60">← Previous</div>
            <div className="mt-1 font-display text-2xl uppercase leading-tight">{prev.title}</div>
          </Link>
          <Link
            href={`/work/${next.id}/`}
            className="block brut-border bg-bone p-4 transition hover:bg-zap md:text-right"
          >
            <div className="font-mono text-[10px] uppercase opacity-60">Next →</div>
            <div className="mt-1 font-display text-2xl uppercase leading-tight">{next.title}</div>
          </Link>
        </nav>
      </article>

      <footer className="border-t-2 border-ink bg-ink px-4 py-6 font-mono text-xs uppercase text-bone md:px-8">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <span className="opacity-70">
            © 2026 {profile.name} · {profile.role}, {profile.company}
          </span>
          <Link href="/#contact" className="inline-flex items-center text-zap underline-offset-4 hover:underline">
            Get in touch →
          </Link>
        </div>
      </footer>
    </main>
  );
}
