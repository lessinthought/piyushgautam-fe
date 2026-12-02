import { aboutBio, expertise, faqs, profile, projects } from "@/lib/data";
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
    "- Previously: SigmaRed, Piramal Capital, Flam (Flying Flamingos)",
    `- Focus: ${expertise.join(", ")}`,
    "- Availability: building Cernis full time; open to consulting and select senior roles",
    `- Book a call: ${profile.booking.url}`,
    `- Contact: ${profile.email}`,
    `- GitHub: ${profile.socials.github.url}`,
    `- LinkedIn: ${profile.socials.linkedin.url}`,
    "",
    "## About",
    "",
    ...aboutBio.flatMap((p) => [p, ""]),
    "## Work",
    "",
    ...projects.map(
      (p) =>
        `- [${p.title}](${absoluteUrl(`/work/${p.id}/`)}): ${p.type}, ${p.client}, ${p.year}. ${p.body} Stack: ${p.stack.join(", ")}.`,
    ),
    "",
    "## FAQ",
    "",
    ...faqs.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    "## Pages",
    "",
    `- [Home](${absoluteUrl("/")}): profile, about, selected work, FAQ, contact`,
    `- [Sitemap](${absoluteUrl("/sitemap.xml")})`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
