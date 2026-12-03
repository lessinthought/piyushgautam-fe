import { expertise, faqs, profile, projects, type Project } from "./data";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, absoluteUrl } from "./site";

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: profile.name,
  url: absoluteUrl("/"),
  image: absoluteUrl("/avatar.jpg"),
  email: `mailto:${profile.email}`,
  jobTitle: profile.role,
  description: SITE_DESCRIPTION,
  hasOccupation: {
    "@type": "Occupation",
    name: "Software Engineer",
    skills: expertise.join(", "),
  },
  worksFor: {
    "@type": "Organization",
    name: profile.building.name,
    url: profile.building.url,
  },
  knowsLanguage: ["en", "hi", "ja"],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Indian Institute of Technology Kharagpur",
    sameAs: "https://www.iitkgp.ac.in",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  knowsAbout: expertise,
  sameAs: Object.values(profile.socials).map((s) => s.url),
};

export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    person,
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: absoluteUrl("/"),
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: absoluteUrl("/"),
      name: `${profile.name} — portfolio`,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": PERSON_ID },
      mainEntity: { "@id": PERSON_ID },
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#work`,
      name: "Selected work",
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.title,
        url: absoluteUrl(`/work/${p.id}/`),
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export const projectSchema = (p: Project) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CreativeWork",
      "@id": `${absoluteUrl(`/work/${p.id}/`)}#work`,
      name: p.title,
      headline: p.blurb,
      description: p.body,
      url: absoluteUrl(`/work/${p.id}/`),
      dateCreated: p.year,
      keywords: p.stack.join(", "),
      genre: p.type,
      creator: { "@id": PERSON_ID, "@type": "Person", name: profile.name, url: absoluteUrl("/") },
      ...(p.link ? { sameAs: p.link.url } : {}),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Index", item: absoluteUrl("/#index") },
        { "@type": "ListItem", position: 3, name: p.title, item: absoluteUrl(`/work/${p.id}/`) },
      ],
    },
  ],
});
