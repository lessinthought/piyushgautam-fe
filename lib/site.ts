/**
 * Single source of truth for the canonical site URL.
 * Set NEXT_PUBLIC_SITE_URL in Vercel if a custom domain is added later.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://piyushgautam.vercel.app"
).replace(/\/$/, "");

export const SITE_NAME = "Piyush Gautam";

export const SITE_TITLE = "Piyush Gautam — Founder & AI Engineer in Bengaluru";

export const SITE_DESCRIPTION =
  "Piyush Gautam is a founder and engineer in Bengaluru, India, building Cernis. He works on AI agents, LLM workflows, backends, and real-time 3D graphics. IIT Kharagpur '24; previously SigmaRed, Piramal, and Flam.";

export const absoluteUrl = (path = "/") =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
