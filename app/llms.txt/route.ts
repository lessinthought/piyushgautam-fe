import { aboutBio, experience, expertise, faqs, profile, projects, writing } from "@/lib/data";
import { SITE_DESCRIPTION, absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

/**
 * /llms.txt — a plain-markdown summary of the site for AI assistants.
 * Generated from lib/data.ts so it never drifts from the pages.
 */
export function GET() {
  const body = [
    `# ${profile.name}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "## Facts",
    "",
    `- Role: ${profile.role} at ${profile.building.name} (${profile.building.url}) — "${profile.building.tagline}"`,
    `- Location: ${profile.location} (IST)`,
    `- Education: ${profile.educationLong}`,
    "- Previously: Piramal Finance, Flam, Inovoid (co-founder), Stock Register",
    `- Focus: ${expertise.join(", ")}`,
    "- Availability: works on Cernis full time; reachable for hiring help and conversations about agentic AI",
    `- Book a call: ${profile.booking.url}`,
    `- Contact: ${profile.email}`,
    `- GitHub: ${profile.socials.github.url}`,
    `- LinkedIn: ${profile.socials.linkedin.url}`,
    `- Writing: ${profile.socials.medium.url}`,
    "",
    "## About",
    "",
    ...aboutBio.flatMap((p) => [p, ""]),
    "## Experience",
    "",
    ...experience.map((r) => `- ${r.title}, ${r.org} (${r.period}, ${r.place}). ${r.note}`),
    "",
    "## Work",
    "",
    ...projects.map(
      (p) =>
        `- [${p.title}](${absoluteUrl(`/work/${p.id}/`)}): ${p.type}, ${p.client}, ${p.year}. ${p.body} Stack: ${p.stack.join(", ")}.`,
    ),
    "",
    "## Writing",
    "",
    ...writing.map((w) => `- [${w.title}](${w.href}) (Medium, ${w.year})`),
    "",
    "## Questions visitors ask (answered by Piyush, in the first person)",
    "",
    ...faqs.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    "## Pages",
    "",
    `- [Home](${absoluteUrl("/")}): profile, experience, selected work, FAQ, contact`,
    `- [Sitemap](${absoluteUrl("/sitemap.xml")})`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
