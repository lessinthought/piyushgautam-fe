import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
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
    { k: "For", v: project.client },
    { k: "Year", v: project.year },
    { k: "Built by", v: profile.name },
  ];

  return (
    <>
      <JsonLd data={projectSchema(project)} />
      <SiteHeader />
      <main id="main">
        <article className="wrap pb-16 pt-10 sm:pb-24 sm:pt-16">
          <nav aria-label="Breadcrumb" className="font-mono text-xs text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="link inline-block py-2">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/#work" className="link inline-block py-2">
                  Work
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page">{project.number}</li>
            </ol>
          </nav>

          <p className="eyebrow mt-10">{project.type}</p>
          <h1 className="mt-4 max-w-4xl font-serif text-[2.75rem] leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
            {project.title}
          </h1>

          <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-[1fr_260px] md:gap-16">
            <div className="max-w-2xl">
              <p className="font-serif text-2xl leading-snug sm:text-3xl">{project.blurb}</p>
              <p className="mt-6 text-lg leading-relaxed text-muted">{project.body}</p>

              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
                {project.link && (
                  <a
                    href={project.link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center rounded-full bg-ink px-6 text-sm font-medium text-paper transition-opacity hover:opacity-85"
                  >
                    Visit {project.link.label} ↗
                  </a>
                )}
                <a
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(project.title)}`}
                  className="link inline-flex min-h-11 items-center text-sm font-medium"
                >
                  Ask me about this project →
                </a>
              </div>
            </div>

            <aside>
              <dl className="border-b border-line">
                {facts.map((f) => (
                  <div key={f.k} className="border-t border-line py-4">
                    <dt className="eyebrow">{f.k}</dt>
                    <dd className="mt-1.5 text-[15px] leading-snug">{f.v}</dd>
                  </div>
                ))}
                <div className="border-t border-line py-4">
                  <dt className="eyebrow">Stack</dt>
                  <dd className="mt-3">
                    <ul className="flex flex-wrap gap-2">
                      {project.stack.map((s) => (
                        <li key={s} className="rounded-full border border-line px-3 py-1 text-sm text-muted">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>

          <nav
            aria-label="More work"
            className="mt-20 grid grid-cols-1 gap-x-8 border-t border-line sm:grid-cols-2"
          >
            <Link href={`/work/${prev.id}/`} className="group block border-b border-line py-6 sm:border-b-0">
              <div className="eyebrow">← Previous</div>
              <div className="mt-2 font-serif text-2xl leading-tight transition-colors group-hover:text-accent">
                {prev.title}
              </div>
            </Link>
            <Link href={`/work/${next.id}/`} className="group block py-6 sm:text-right">
              <div className="eyebrow">Next →</div>
              <div className="mt-2 font-serif text-2xl leading-tight transition-colors group-hover:text-accent">
                {next.title}
              </div>
            </Link>
          </nav>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
