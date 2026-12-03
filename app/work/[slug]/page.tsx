import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { BookButton } from "@/components/book-button";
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
  const [name, ...rest] = project.title.split(" — ");
  const subtitle = rest.join(" — ");

  const facts = [
    { k: "For", v: project.client },
    { k: "Year", v: project.year },
    { k: "Kind", v: project.type },
    { k: "Built by", v: profile.name },
  ];

  return (
    <>
      <JsonLd data={projectSchema(project)} />
      <main id="main" className="case">
        <section
          className="case-hero"
          data-field={`glyph:${project.number}`}
          data-label={`${project.number} ${project.short}`}
          data-fx="0.76" data-fy="0.4" data-fs="0.27"
          data-mx="0.5" data-my="0.22" data-ms="0.12" data-mflow=""
        >
          <nav className="mono case-crumb" aria-label="Breadcrumb">
            <Link className="link" href="/">Home</Link>
            <span className="dim"> / </span>
            <Link className="link" href="/#index">Index</Link>
            <span className="dim"> / </span>
            <span aria-current="page">{project.short}</span>
          </nav>
          <div className="case-title">
            <p className="mono dim" data-rv>Case {project.number} of {String(projects.length).padStart(2, "0")}</p>
            <h1 className="h-xxl">
              <span className="line"><span data-rv="up">{name}</span></span>
              {subtitle ? <span className="sr-only"> — {subtitle}</span> : null}
            </h1>
            {subtitle ? <p className="lead dim case-sub" data-rv style={{ "--d": "80ms" } as React.CSSProperties}>{subtitle}</p> : null}
          </div>
          <dl className="case-facts mono" data-rv style={{ "--d": "140ms" } as React.CSSProperties}>
            {facts.map((f) => (
              <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>
            ))}
          </dl>
        </section>

        <section className="sec case-body" data-field="trace" data-label={`${project.number} ${project.short}`} data-fx="0.5" data-fy="0.915" data-fs="0.5" data-mx="0.5" data-my="0.9" data-ms="0.22">
          <div className="case-grid">
            <p className="mono case-k">[In one line]</p>
            <p className="h-lg case-blurb" data-rv>{project.blurb}</p>

            <p className="mono case-k">[What I built]</p>
            <p className="lead case-text" data-rv>{project.body}</p>

            <p className="mono case-k">[Stack]</p>
            <ul className="tags mono case-stack" data-rv>
              {project.stack.map((s) => <li key={s}>{s}</li>)}
            </ul>

            {project.link ? (
              <>
                <p className="mono case-k">[Live]</p>
                <p data-rv>
                  <a className="btn" href={project.link.url} target="_blank" rel="noreferrer">
                    {project.link.label} <span aria-hidden="true">↗</span>
                  </a>
                </p>
              </>
            ) : null}
          </div>
        </section>

        <nav className="sec case-next flip" aria-label="More work" data-field="ring" data-label="More work"
          data-fx="0.76" data-fy="0.58" data-fs="0.3" data-mx="0.5" data-my="0.23" data-ms="0.15" data-mflow="">
          <Link className="case-jump" href={`/work/${prev.id}/`} data-cursor="Open">
            <span className="mono dim">← Previous · {prev.number}</span>
            <span className="h-lg">{prev.short}</span>
          </Link>
          <Link className="case-jump is-next" href={`/work/${next.id}/`} data-cursor="Open">
            <span className="mono dim">Next · {next.number} →</span>
            <span className="h-lg">{next.short}</span>
          </Link>
          <div className="case-cta">
            <BookButton className="btn btn-lg">
              {profile.booking.label} <span aria-hidden="true">↗</span>
            </BookButton>
            <Link className="link mono" href="/#index">Back to the index</Link>
          </div>
          <footer className="foot mono">
            <span>© 2026 {profile.name}</span>
            <span className="dim">{profile.role}, {profile.company}</span>
            <span><a className="link" href={`mailto:${profile.email}`}>Email</a> · <a className="link" href={profile.socials.linkedin.url} target="_blank" rel="noreferrer">LinkedIn</a></span>
          </footer>
        </nav>
      </main>
    </>
  );
}
