export const profile = {
  name: "Piyush Gautam",
  role: "Founder & Engineer",
  company: "Cernis",
  location: "Bengaluru, India",
  email: "piyushgautamtg@gmail.com",
  booking: {
    label: "Book a 15-minute call",
    url: "https://cal.com/piyush-gautam-qfft8t/15min",
  },
  building: {
    name: "Cernis",
    url: "https://cernis.ai",
    tagline: "Hiring, off your plate.",
  },
  socials: {
    github: { handle: "lessinthought", url: "https://github.com/lessinthought" },
    linkedin: { handle: "piyushgautam", url: "https://www.linkedin.com/in/piyushgautam/" },
    instagram: { handle: "lessinthought", url: "https://instagram.com/lessinthought" },
    facebook: { handle: "lessinthought", url: "https://facebook.com/lessinthought" },
  },
  education: "IIT KGP '24",
  educationLong:
    "B.Tech + M.Tech, Industrial & Systems Engineering, IIT Kharagpur (2019–2024).",
};

export type Project = {
  id: string;
  number: string;
  title: string;
  type: string;
  client: string;
  year: string;
  stack: string[];
  blurb: string;
  body: string;
  link?: { label: string; url: string };
};

export const projects: Project[] = [
  {
    id: "cernis",
    number: "01",
    title: "Cernis — Hiring, Off Your Plate",
    type: "Recruiting platform — building now",
    client: "Cernis · my own",
    year: "2026",
    stack: ["React", "Node · Express", "Bolna (voice)", "ElevenLabs", "GCP"],
    blurb: "Founders don't have a hiring team. Cernis is the hiring team.",
    body:
      "Sources candidates from active and passive pools, runs AI assessments, and puts a ranked top-5 shortlist with full reports in front of the founder in 24–72 hours. A human recruiter reviews every ranking before it ships — AI prepares, a human decides. You only pay when you hire.",
    link: { label: "cernis.ai", url: "https://cernis.ai" },
  },
  {
    id: "wellness",
    number: "02",
    title: "Purpose & Wellness Workspace",
    type: "Confidential SaaS — anonymized",
    client: "via SigmaRed (US client)",
    year: "2026",
    stack: ["Next.js", "Node", "PostgreSQL", "AI Workflows"],
    blurb: "Step-by-step blueprint flow for personal-growth coaching at scale.",
    body:
      "Multi-step purpose blueprint with 16+ guided modules, video gating, accomplishment tracking, and a workspace UI. Built the auth, the module engine, and the assignment flow that gets users from intake to outcome without a coach in the loop.",
  },
  {
    id: "listings",
    number: "03",
    title: "Listing Story Platform",
    type: "Confidential Real-Estate Tool — anonymized",
    client: "via SigmaRed (US client)",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Tailwind", "AI Story Engine"],
    blurb: "Turn agent inputs into buyer-ready home stories that move listings.",
    body:
      "Listing-first marketing tool for realtors: agents enter property facts, the system generates verified buyer-facing stories with renovation timelines, roof age, window vintage. Designed onboarding, agent dashboard, and the story generation UX.",
  },
  {
    id: "wywa",
    number: "04",
    title: "WYWA — Jira to PR, Autonomously",
    type: "Internal automation pipeline",
    client: "Piramal Capital",
    year: "2025",
    stack: ["n8n", "Claude CLI", "Jira API", "GitHub API"],
    blurb: "Assign a ticket to an AI email user. Wake up to a pull request.",
    body:
      "While You Were Away: an n8n pipeline that watches Jira, dispatches the Claude CLI to a sandboxed worktree, runs tests, opens a PR, and transitions the ticket. Architected the trigger system, repo isolation, and the failure-recovery loop.",
  },
  {
    id: "avatar",
    number: "05",
    title: "Avatar Ecosystem",
    type: "Real-time 3D avatar platform",
    client: "Flam (Flying Flamingos)",
    year: "2023",
    stack: ["Three.js", "Next.js", "AWS S3", "AI textures"],
    blurb: "Customizable 3D avatars in the browser with AI-generated cloth textures.",
    body:
      "Designed a Three.js-based avatar pipeline with body and face shape morphs, cloth swapping, and AI-generated textures. Replaced an unstable Unity+iframe POC with a fast, browser-native ecosystem.",
  },
  {
    id: "motion",
    number: "06",
    title: "AI Motion Capture",
    type: "2D camera → 3D avatar motion",
    client: "Flam (Flying Flamingos)",
    year: "2023",
    stack: ["MediaPipe", "Quaternion math", "Python", "OpenCV"],
    blurb: "Dance video in. Live 3D avatar performance out. No mocap suit.",
    body:
      "Built a 2D-to-3D motion pipeline using MediaPipe Pose with quaternion smoothing. Drove a rigged Three.js avatar from a webcam stream and pre-recorded dance video.",
  },
  {
    id: "cyrapid",
    number: "07",
    title: "Cyrapid — AI Compliance Platform",
    type: "Cyber risk + compliance SaaS",
    client: "SigmaRed",
    year: "2024",
    stack: ["Next.js", "FastAPI", "Azure OpenAI", "Prisma"],
    blurb: "AI-driven ISO 27001 / NIS2 assessments with human-in-the-loop review.",
    body:
      "Engineered the assessment workflow: framework selection, policy/workbook ingestion, AI report generation, agent + human review. Wired Azure OpenAI through Vercel AI SDK, designed the Prisma schema for audit history.",
  },
];

export const aboutBio = [
  "I built a CPU out of NAND gates once, and I've been working my way up the stack ever since.",
  "Right now I'm building Cernis full time — a hiring platform that takes the funnel off founders' plates: source, assess, shortlist, done.",
  "Before that: AI compliance tooling at SigmaRed, LLM and multi-agent systems at Piramal, real-time 3D avatars and AI motion capture at Flam, and a Vuforia-style cloud image-recognition stack before that.",
  "I care about the parts that are easy to skip — auth that holds, logs you can read at 2am, and frames that land on a mid-range phone. Systems, compilers, and graphics are the things I read about for fun.",
];

export const aboutFacts = [
  { label: "Now", value: "Founder @ Cernis" },
  { label: "Before", value: "SigmaRed · Piramal · Flam" },
  { label: "Based", value: "Bengaluru, India" },
  { label: "Stack", value: "TS · Python · Three.js · AWS" },
];

export const expertise = [
  "AI agents",
  "Multi-agent systems",
  "LLM workflows",
  "Backend engineering",
  "Real-time 3D graphics",
  "Three.js",
  "TypeScript",
  "Python",
  "Next.js",
  "AWS",
];

/**
 * Plain-language Q&A. Rendered on the page and emitted as FAQPage structured
 * data so search engines and AI assistants can quote direct answers.
 */
export const faqs: { q: string; a: string }[] = [
  {
    q: "Who is Piyush Gautam?",
    a: "Piyush Gautam is a founder and software engineer based in Bengaluru, India. He is building Cernis, a hiring platform for founders, and previously worked at SigmaRed, Piramal Capital, and Flam. He graduated from IIT Kharagpur in 2024 with a B.Tech + M.Tech in Industrial & Systems Engineering.",
  },
  {
    q: "What does Piyush Gautam work on?",
    a: "AI agents, multi-agent systems and LLM workflows, the backends behind them, and real-time 3D graphics in the browser. His usual stack is TypeScript, Python, Next.js, Three.js, and AWS.",
  },
  {
    q: "What is Cernis?",
    a: "Cernis (cernis.ai) is the hiring platform Piyush is building full time. It sources candidates from active and passive pools, runs AI assessments, and gives a founder a ranked top-5 shortlist with full reports in 24–72 hours. A human recruiter reviews every ranking before it ships, and you only pay when you hire.",
  },
  {
    q: "What has Piyush Gautam built?",
    a: "Cernis; WYWA, an n8n + Claude CLI pipeline at Piramal Capital that turns a Jira ticket into a tested pull request; Cyrapid, an AI-driven ISO 27001 / NIS2 compliance platform at SigmaRed; and at Flam, a browser-native 3D avatar ecosystem and a webcam-to-3D-avatar motion capture pipeline built on MediaPipe.",
  },
  {
    q: "Where has Piyush Gautam worked?",
    a: "He is the founder of Cernis. Before that he built AI compliance tooling at SigmaRed, LLM and multi-agent systems at Piramal Capital, and real-time 3D avatars and AI motion capture at Flam (Flying Flamingos).",
  },
  {
    q: "Is Piyush Gautam available for hire or consulting?",
    a: "He is building Cernis full time and is open to consulting and select senior AI and software engineering roles, working out of Bengaluru (IST).",
  },
  {
    q: "How can I contact Piyush Gautam?",
    a: `Book a 15-minute call at ${profile.booking.url.replace("https://", "")}, email ${profile.email}, or reach him on LinkedIn at linkedin.com/in/${profile.socials.linkedin.handle} or GitHub at github.com/${profile.socials.github.handle}.`,
  },
];

/**
 * The abstraction layers Piyush has shipped at, bottom (0) to top.
 * Every line restates something from the bio or a project above.
 */
export const layers: { level: number; name: string; built: string; where: string }[] = [
  {
    level: 5,
    name: "Product",
    built: "A hiring platform that hands founders a human-reviewed top-5 shortlist in 24–72 hours.",
    where: "Cernis",
  },
  {
    level: 4,
    name: "Agents & LLM workflows",
    built: "A Jira-ticket-to-pull-request pipeline on n8n and the Claude CLI. AI-written ISO 27001 / NIS2 assessments with human review.",
    where: "Piramal · SigmaRed",
  },
  {
    level: 3,
    name: "Backends & data",
    built: "Auth, module engines and assignment flows for SaaS products. FastAPI services and a Prisma schema for audit history.",
    where: "SigmaRed",
  },
  {
    level: 2,
    name: "Real-time graphics",
    built: "A browser-native Three.js avatar platform with shape morphs, cloth swapping and AI-generated textures.",
    where: "Flam",
  },
  {
    level: 1,
    name: "Vision & motion",
    built: "Webcam to 3D avatar with MediaPipe Pose and quaternion smoothing. A Vuforia-style cloud image-recognition stack.",
    where: "Flam and earlier",
  },
  {
    level: 0,
    name: "Logic",
    built: "A CPU, built up from NAND gates.",
    where: "Where it started",
  },
];

export const principle =
  "If I can't explain the layer below, I don't understand the one I'm in.";
