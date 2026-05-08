export const profile = {
  name: "Piyush Gautam",
  role: "Senior Software Engineer",
  company: "SigmaRed",
  location: "Bengaluru, India",
  relocation: "Bengaluru → New York · 2026",
  email: "piyushgautamtg@gmail.com",
  phone: "+91 98201 97246",
  phoneRaw: "+919820197246",
  socials: {
    github: { handle: "lessinthought", url: "https://github.com/lessinthought" },
    linkedin: { handle: "piyushgautam-tg", url: "https://www.linkedin.com/in/piyushgautam-tg" },
    instagram: { handle: "lessinthought", url: "https://instagram.com/lessinthought" },
    facebook: { handle: "lessinthought", url: "https://facebook.com/lessinthought" },
  },
  education: "IIT KGP '24 → NYU MSCS '26",
  educationLong:
    "B.Tech + M.Tech, Industrial & Systems Engineering, IIT Kharagpur (2019–2024). Incoming MSCS, NYU (2026).",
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
  palette: { bg: string; ink: string; accent: string };
  shape: "stack" | "wave" | "grid" | "orbit" | "scan" | "node";
};

export const projects: Project[] = [
  {
    id: "wellness",
    number: "01",
    title: "Purpose & Wellness Workspace",
    type: "Confidential SaaS — anonymized",
    client: "via SigmaRed (US client)",
    year: "2026",
    stack: ["Next.js", "Node", "PostgreSQL", "AI Workflows"],
    blurb: "Step-by-step blueprint flow for personal-growth coaching at scale.",
    body:
      "Multi-step purpose blueprint with 16+ guided modules, video gating, accomplishment tracking, and a workspace UI. Built the auth, the module engine, and the assignment flow that gets users from intake to outcome without a coach in the loop.",
    palette: { bg: "#1B0F2E", ink: "#F2EFE6", accent: "#A66BFF" },
    shape: "stack",
  },
  {
    id: "listings",
    number: "02",
    title: "Listing Story Platform",
    type: "Confidential Real-Estate Tool — anonymized",
    client: "via SigmaRed (US client)",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Tailwind", "AI Story Engine"],
    blurb: "Turn agent inputs into buyer-ready home stories that move listings.",
    body:
      "Listing-first marketing tool for realtors: agents enter property facts, the system generates verified buyer-facing stories with renovation timelines, roof age, window vintage. Designed onboarding, agent dashboard, and the story generation UX.",
    palette: { bg: "#FFEAD2", ink: "#1A0D00", accent: "#FF6A1A" },
    shape: "wave",
  },
  {
    id: "wywa",
    number: "03",
    title: "WYWA — Jira to PR, Autonomously",
    type: "Internal automation pipeline",
    client: "Piramal Capital",
    year: "2025",
    stack: ["n8n", "Claude CLI", "Jira API", "GitHub API"],
    blurb: "Assign a ticket to an AI email user. Wake up to a pull request.",
    body:
      "While You Were Away: an n8n pipeline that watches Jira, dispatches the Claude CLI to a sandboxed worktree, runs tests, opens a PR, and transitions the ticket. Architected the trigger system, repo isolation, and the failure-recovery loop.",
    palette: { bg: "#0A0A0A", ink: "#F0FF00", accent: "#F0FF00" },
    shape: "node",
  },
  {
    id: "avatar",
    number: "04",
    title: "Avatar Ecosystem",
    type: "Real-time 3D avatar platform",
    client: "Flam (Flying Flamingos)",
    year: "2023",
    stack: ["Three.js", "Next.js", "AWS S3", "AI textures"],
    blurb: "Customizable 3D avatars in the browser with AI-generated cloth textures.",
    body:
      "Designed a Three.js-based avatar pipeline with body and face shape morphs, cloth swapping, and AI-generated textures. Replaced an unstable Unity+iframe POC with a fast, browser-native ecosystem.",
    palette: { bg: "#00121C", ink: "#E0F7FF", accent: "#00E0FF" },
    shape: "orbit",
  },
  {
    id: "motion",
    number: "05",
    title: "AI Motion Capture",
    type: "2D camera → 3D avatar motion",
    client: "Flam (Flying Flamingos)",
    year: "2023",
    stack: ["MediaPipe", "Quaternion math", "Python", "OpenCV"],
    blurb: "Dance video in. Live 3D avatar performance out. No mocap suit.",
    body:
      "Built a 2D-to-3D motion pipeline using MediaPipe Pose with quaternion smoothing. Drove a rigged Three.js avatar from a webcam stream and pre-recorded dance video.",
    palette: { bg: "#FF3D2E", ink: "#0A0A0A", accent: "#FFFFFF" },
    shape: "scan",
  },
  {
    id: "cyrapid",
    number: "06",
    title: "Cyrapid — AI Compliance Platform",
    type: "Cyber risk + compliance SaaS",
    client: "SigmaRed",
    year: "2024",
    stack: ["Next.js", "FastAPI", "Azure OpenAI", "Prisma"],
    blurb: "AI-driven ISO 27001 / NIS2 assessments with human-in-the-loop review.",
    body:
      "Engineered the assessment workflow: framework selection, policy/workbook ingestion, AI report generation, agent + human review. Wired Azure OpenAI through Vercel AI SDK, designed the Prisma schema for audit history.",
    palette: { bg: "#F2EFE6", ink: "#0A0A0A", accent: "#2E36FF" },
    shape: "grid",
  },
];

export const aboutBio = [
  "I started by building a CPU from NAND gates. I'm still chasing the same question: how does the layer below actually work?",
  "Currently a Senior Software Engineer at SigmaRed. Previously shipped LLM and multi-agent systems at Piramal, real-time 3D avatars and AI motion capture at Flam, and a Vuforia-style cloud image-recognition stack before that.",
  "Incoming MSCS at NYU later this year — relocating to New York. Drawn to systems, compilers, graphics, and the weird seams where machine learning meets production engineering.",
  "I like systems that survive contact with production: secure, observable, fast. I like graphics that survive contact with a phone: small, beautiful, real-time. And I read papers on the train.",
];

export const aboutFacts = [
  { label: "Now", value: "Senior SWE @ SigmaRed" },
  { label: "Based", value: "Bengaluru → NYC '26" },
  { label: "School", value: "IIT KGP '24 · NYU '26" },
  { label: "Stack", value: "TS · Python · Three.js · AWS" },
];
