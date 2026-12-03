export const profile = {
  name: "Piyush Gautam",
  role: "Co-founder & CTO",
  company: "Cernis",
  location: "Bengaluru, India",
  timeZone: "Asia/Kolkata",
  email: "piyushgautamtg@gmail.com",
  booking: {
    label: "Book a 15-minute call",
    url: "https://cal.com/piyush-gautam-qfft8t/15min",
  },
  building: {
    name: "Cernis",
    url: "https://cernis.ai",
    tagline: "Hiring for seed to Series A companies.",
  },
  socials: {
    github: { handle: "lessinthought", url: "https://github.com/lessinthought" },
    linkedin: { handle: "piyushgautam", url: "https://www.linkedin.com/in/piyushgautam/" },
    medium: { handle: "@piyush_35256", url: "https://medium.com/@piyush_35256" },
    instagram: { handle: "lessinthought", url: "https://instagram.com/lessinthought" },
    facebook: { handle: "lessinthought", url: "https://facebook.com/lessinthought" },
  },
  education: "IIT Kharagpur, 2024",
  educationLong:
    "Integrated Dual Degree (B.Tech + M.Tech) in Engineering Product Design, IIT Kharagpur (2019–2024).",
};

/** Essays, newest first. They live on Medium; the site only points at them. */
export const writing: { title: string; href: string; year: string }[] = [
  {
    title: "A day in the life of a startup CTO in 2026",
    href: "https://medium.com/@piyush_35256/a-day-in-the-life-of-a-startup-cto-in-2026-c3e84c4389c6",
    year: "2026",
  },
];

/** The one-line idea the site is built around. */
export const thesis = {
  line: "Noise in. Signal out.",
  body:
    "Every job I've had was the same job. Take something messy (camera pixels, a dance, a ticket backlog, a pile of CVs) and build the machine that finds the signal in it.",
};

/**
 * The four chapters of the home page. Each one is a period of work, and each
 * names the shape the point field takes while you read it.
 */
export type Chapter = {
  id: string;
  number: string;
  verb: string;
  field: "target" | "dancer" | "graph" | "rank";
  org: string;
  role: string;
  period: string;
  lead: string;
  body: string;
  figure: string;
  tags: string[];
  links: { label: string; href: string; external?: boolean }[];
};

export const chapters: Chapter[] = [
  {
    id: "see",
    number: "01",
    verb: "See",
    field: "target",
    org: "Flam",
    role: "Computer Vision Intern",
    period: "2022",
    lead: "Point a phone at a printed picture. It knows which picture, and plays a video on top of it.",
    body:
      "At Flam I designed the cloud image-recognition architecture behind that moment: match the image in a live camera feed to a video in the database, then pin the video to the print. I also wrote the generator that composes image targets from basic geometric shapes, so the recogniser always has something to lock onto.",
    figure: "An image target built from a circle, a triangle and two squares, tracked as it tilts.",
    tags: ["C++", "OpenCV", "scikit-learn", "Deep learning"],
    links: [{ label: "Case study", href: "/work/image-recognition/" }],
  },
  {
    id: "move",
    number: "02",
    verb: "Move",
    field: "dancer",
    org: "Flam",
    role: "Artificial Intelligence Intern",
    period: "2023",
    lead: "Someone dances in a video. A 3D avatar does the same dance. No suit, no markers.",
    body:
      "MediaPipe finds the pose in each frame; quaternion maths turns those landmarks into joint rotations a rigged avatar can follow. Around it I rebuilt Flam's avatar system in Three.js and Next.js, with body and face shapes, cloth swaps and AI-generated textures, after a Unity-in-an-iframe prototype proved too slow.",
    figure: "A pose skeleton inside a body of points, dancing in real time.",
    tags: ["MediaPipe", "Three.js", "Next.js", "AWS SageMaker"],
    links: [
      { label: "Motion capture", href: "/work/motion/" },
      { label: "Avatar ecosystem", href: "/work/avatar/" },
    ],
  },
  {
    id: "reason",
    number: "03",
    verb: "Reason",
    field: "graph",
    org: "Piramal Finance",
    role: "Software Engineer",
    period: "2024–2026",
    lead: "Assign a Jira ticket to an AI on the way out. Come back to a tested pull request.",
    body:
      "Two years on the backend of a lender, pointing LLMs at the software lifecycle itself: multi-agent frameworks, exploratory data analysis done by models, and the guardrails, bias checks and explainability that let a regulated company trust what comes out.",
    figure: "An orchestrator, six agents and their tools, passing messages.",
    tags: ["Multi-agent systems", "SDLC automation", "Guardrails", "Explainability"],
    links: [{ label: "Case study: WYWA", href: "/work/wywa/" }],
  },
  {
    id: "hire",
    number: "04",
    verb: "Hire",
    field: "rank",
    org: "Cernis",
    role: "Co-founder & CTO",
    period: "2026–Now",
    lead: "A founder needs an engineer. A few days later there is a ranked shortlist on the table.",
    body:
      "Cernis does hiring for seed to Series A companies. I lead engineering: the recruiter, client and candidate portals, and the AI sourcing and ranking pipeline underneath them. The models prepare the shortlist; a human recruiter signs it off.",
    figure: "Every candidate scored and sorted. The first five rows are the shortlist.",
    tags: ["Sourcing", "Ranking pipeline", "Recruiter portals", "Marketplace"],
    links: [
      { label: "Case study", href: "/work/cernis/" },
      { label: "cernis.ai", href: "https://cernis.ai", external: true },
    ],
  },
];

export type Project = {
  id: string;
  number: string;
  short: string;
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
    short: "Cernis",
    title: "Cernis — Hiring, Off Your Plate",
    type: "Recruiting platform",
    client: "Cernis · co-founder",
    year: "2026",
    stack: ["React", "Node · Express", "Bolna (voice)", "ElevenLabs", "GCP"],
    blurb: "Founders don't have a hiring team. Cernis is the hiring team.",
    body:
      "Sources candidates from active and passive pools, runs AI assessments, and puts a ranked top-5 shortlist with full reports in front of the founder in 24–72 hours. A human recruiter reviews every ranking before it ships: AI prepares, a human decides. You only pay when you hire.",
    link: { label: "cernis.ai", url: "https://cernis.ai" },
  },
  {
    id: "wywa",
    number: "02",
    short: "WYWA",
    title: "WYWA — Jira to PR, Autonomously",
    type: "Agentic SDLC pipeline",
    client: "Piramal Finance",
    year: "2025",
    stack: ["n8n", "Claude CLI", "Jira API", "GitHub API"],
    blurb: "Assign a ticket to an AI email user. Wake up to a pull request.",
    body:
      "While You Were Away: an n8n pipeline that watches Jira, dispatches the Claude CLI to a sandboxed worktree, runs tests, opens a PR, and transitions the ticket. Architected the trigger system, repo isolation, and the failure-recovery loop.",
  },
  {
    id: "cyrapid",
    number: "03",
    short: "Cyrapid",
    title: "Cyrapid — AI Compliance Platform",
    type: "Cyber risk and compliance SaaS",
    client: "SigmaRed",
    year: "2024",
    stack: ["Next.js", "FastAPI", "Azure OpenAI", "Prisma"],
    blurb: "AI-driven ISO 27001 / NIS2 assessments with human-in-the-loop review.",
    body:
      "Engineered the assessment workflow: framework selection, policy/workbook ingestion, AI report generation, agent + human review. Wired Azure OpenAI through Vercel AI SDK, designed the Prisma schema for audit history.",
  },
  {
    id: "motion",
    number: "04",
    short: "AI Motion Capture",
    title: "AI Motion Capture",
    type: "2D video to 3D avatar motion",
    client: "Flam",
    year: "2023",
    stack: ["MediaPipe", "Quaternion math", "Python", "OpenCV"],
    blurb: "Dance video in. Live 3D avatar performance out. No mocap suit.",
    body:
      "Built a 2D-to-3D motion pipeline using MediaPipe Pose with quaternion smoothing. Drove a rigged Three.js avatar from a webcam stream and pre-recorded dance video.",
  },
  {
    id: "avatar",
    number: "05",
    short: "Avatar Ecosystem",
    title: "Avatar Ecosystem",
    type: "Real-time 3D avatar platform",
    client: "Flam",
    year: "2023",
    stack: ["Three.js", "Next.js", "AWS S3", "AI textures"],
    blurb: "Customizable 3D avatars in the browser with AI-generated cloth textures.",
    body:
      "Designed a Three.js-based avatar pipeline with body and face shape morphs, cloth swapping, and AI-generated textures. Replaced an unstable Unity+iframe POC with a fast, browser-native ecosystem.",
  },
  {
    id: "image-recognition",
    number: "06",
    short: "Cloud Image Recognition",
    title: "Cloud Image Recognition for AR",
    type: "Computer vision pipeline",
    client: "Flam",
    year: "2022",
    stack: ["C++", "OpenCV", "scikit-learn", "Deep learning"],
    blurb: "Point a camera at a print. The right video plays on top of it.",
    body:
      "Designed a cloud image-recognition architecture that maps the image in a live camera feed to a video in the database and augments it over the print, the way Vuforia does. Also built a pattern-generation algorithm that composes highly recognisable image targets from basic geometric shapes.",
  },
  {
    id: "inovoid",
    number: "07",
    short: "Inovoid",
    title: "Inovoid — Social Metaverse for Mobile VR",
    type: "Startup · co-founder",
    client: "Inovoid · co-founder",
    year: "2022",
    stack: ["Mobile VR", "Body-tracking ML", "Web"],
    blurb: "A social space in VR that needs only a phone, with your body tracked by ML.",
    body:
      "Co-founded Inovoid to build a social metaverse for mobile VR that uses body-tracking machine learning in place of dedicated hardware. Ran concept development, project management, fundraising and marketing, and built the web side.",
  },
  {
    id: "listings",
    number: "08",
    short: "Listing Story Platform",
    title: "Listing Story Platform",
    type: "Real-estate tool · anonymized",
    client: "via SigmaRed (US client)",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Tailwind", "AI Story Engine"],
    blurb: "Turn agent inputs into buyer-ready home stories that move listings.",
    body:
      "Listing-first marketing tool for realtors: agents enter property facts, the system generates verified buyer-facing stories with renovation timelines, roof age, window vintage. Designed onboarding, agent dashboard, and the story generation UX.",
  },
  {
    id: "wellness",
    number: "09",
    short: "Purpose & Wellness Workspace",
    title: "Purpose & Wellness Workspace",
    type: "Coaching SaaS · anonymized",
    client: "via SigmaRed (US client)",
    year: "2026",
    stack: ["Next.js", "Node", "PostgreSQL", "AI Workflows"],
    blurb: "Step-by-step blueprint flow for personal-growth coaching at scale.",
    body:
      "Multi-step purpose blueprint with 16+ guided modules, video gating, accomplishment tracking, and a workspace UI. Built the auth, the module engine, and the assignment flow that gets users from intake to outcome without a coach in the loop.",
  },
];

export const aboutBio = [
  "I'm the co-founder and CTO of Cernis, where we do hiring for seed to Series A companies. I lead engineering across the recruiter, client and candidate portals and the AI pipeline that sources and ranks candidates.",
  "Before Cernis I spent two years at Piramal Finance putting LLMs to work on software development itself: multi-agent frameworks, SDLC automation, and the guardrails and explainability a lender needs before it trusts a model.",
  "Before that it was pixels and bodies. At Flam I built cloud image recognition for AR, a browser-native 3D avatar system, and a pipeline that turns dance videos into avatar motion. In between I co-founded Inovoid, a social metaverse for mobile VR.",
  "I studied Engineering Product Design at IIT Kharagpur, which is probably why I can't leave the product alone even when the task is the backend.",
];

export type Role = { org: string; title: string; period: string; place: string; note: string };

export const experience: Role[] = [
  {
    org: "Cernis",
    title: "Co-founder & CTO",
    period: "2026–Now",
    place: "Bengaluru",
    note: "Hiring for seed to Series A companies. Leads engineering: portals, AI sourcing and ranking, marketplace.",
  },
  {
    org: "Piramal Finance",
    title: "Software Engineer",
    period: "2024–2026",
    place: "Bengaluru",
    note: "LLMs for software development: multi-agent frameworks, EDA with LLMs, guardrails, bias and explainability.",
  },
  {
    org: "Stock Register",
    title: "Back End Developer Intern",
    period: "2023",
    place: "Remote",
    note: "Java Spring Boot on AWS: Redis cluster caching, RDS query and cost work, CI/CD on CodePipeline, ECR and ECS.",
  },
  {
    org: "Piramal Capital & Housing Finance",
    title: "Software Developer Intern",
    period: "2023",
    place: "Bengaluru",
    note: "A full-stack app for AWS Parameter Store with role-based access control, on Spring Boot and Appsmith.",
  },
  {
    org: "Flam",
    title: "Artificial Intelligence Intern",
    period: "2023",
    place: "Bengaluru",
    note: "A Three.js avatar ecosystem, and AI motion capture from dance video with MediaPipe and quaternion maths.",
  },
  {
    org: "Inovoid",
    title: "Co-founder",
    period: "2021–2022",
    place: "Bengaluru",
    note: "A social metaverse for mobile VR built on body-tracking ML. Concept, fundraising, marketing, web.",
  },
  {
    org: "Flam",
    title: "Computer Vision Intern",
    period: "2022",
    place: "Bengaluru",
    note: "Cloud image-recognition architecture for AR, and a generator for highly recognisable image targets.",
  },
  {
    org: "Computer Graphics Lab, IIT Kharagpur",
    title: "Game Developer",
    period: "2019–2020",
    place: "Kharagpur",
    note: "Unity3D games: 3D, 2D platformers and an endless runner. C#, Blender, Illustrator.",
  },
];

export const expertise = [
  "Agentic AI",
  "Multi-agent systems",
  "SDLC automation",
  "LLM guardrails",
  "Backend engineering",
  "Computer vision",
  "Real-time 3D graphics",
  "Three.js",
  "TypeScript",
  "Python",
  "Java · Spring Boot",
  "AWS",
];

export const languages = [
  { name: "English", level: "Full professional" },
  { name: "Hindi", level: "Native" },
  { name: "Japanese", level: "Elementary" },
];

export const certifications = [
  "Advanced Machine Learning",
  "Machine Learning Basics · Kaggle",
  "Build a Modern Computer from First Principles: From Nand to Tetris",
  "Ethical Hacking · Zaid Sabih",
];

/**
 * The questions a visitor is likely to have that the rest of the site does
 * not already answer: how it was made, and what working with me looks like.
 * Rendered on the page, emitted as FAQPage structured data, and in /llms.txt.
 */
export const faqs: { q: string; a: string }[] = [
  {
    q: "How is this site built?",
    a: "Next.js, React and TypeScript, exported as static pages and hosted on Vercel. Everything that moves is one WebGL canvas: 16,000 points (8,000 on a phone), simulated on the CPU and drawn by a single hand-written shader. There is no 3D library behind it. The canvas is blended over the page, so the same points read on the dark sections and the light ones.",
  },
  {
    q: "Is the portrait a real photo?",
    a: "It started as one. A small Python script cuts me out of a photograph, works out where the light falls, and places 16,000 dots so that their density follows the tone, the way a stipple drawing does. Those are the points you see. As you scroll they are reused for every other figure on the page: the image target, the dancer, the agent graph and the ranked shortlist.",
  },
  {
    q: "Why “Noise in. Signal out.”?",
    a: "Because it is the one description that fits every job I have had. Camera pixels became recognised images, a dance video became an avatar’s motion, a ticket backlog became pull requests, and a pile of CVs became a shortlist. The site makes the same move with points: scattered first, then a figure.",
  },
  {
    q: "Did you write all of it by hand?",
    a: "No. I set the direction and reviewed the result, and an AI coding agent wrote most of the code. It is the same idea as WYWA, the pipeline I built at Piramal Finance that turns a Jira ticket into a tested pull request.",
  },
  {
    q: "Can I read the source?",
    a: `Yes. The repository is public at github.com/${profile.socials.github.handle}/piyushgautam-fe, including the field engine and the script that bakes the portrait.`,
  },
  {
    q: "Can Cernis help my company hire?",
    a: "Probably, if you are somewhere between seed and Series A. That is who Cernis hires for. Book fifteen minutes and you will know by the end of the call whether we are a fit.",
  },
  {
    q: "Do you take freelance or consulting work?",
    a: "Not at the moment. Cernis is full time. I am still glad to talk if you are building with agents or setting up hiring for an early team.",
  },
  {
    q: "What is the fastest way to reach you?",
    a: `Book a call at ${profile.booking.url.replace("https://", "")}. It goes straight into my calendar. Email works too: ${profile.email}.`,
  },
];
