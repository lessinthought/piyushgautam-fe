/**
 * Single source of truth for the canonical site URL.
 * Set NEXT_PUBLIC_SITE_URL in Vercel if a custom domain is added later.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://piyushgautam.vercel.app"
).replace(/\/$/, "");

export const SITE_NAME = "Piyush Gautam";

export const SITE_TITLE = "Piyush Gautam — Co-founder & CTO of Cernis, AI Engineer";

export const SITE_DESCRIPTION =
  "Piyush Gautam is the co-founder and CTO of Cernis, a hiring company for seed to Series A startups, based in Bengaluru. He builds agentic AI and multi-agent systems; earlier, computer vision and real-time 3D at Flam and LLM tooling at Piramal Finance. IIT Kharagpur, 2024.";

export const absoluteUrl = (path = "/") =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
