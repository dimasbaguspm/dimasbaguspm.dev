import { idContent } from "./site.id";
// English content + shared types. Indonesian translations live in site.id.ts.
// Edit here; every page and the /cv PDF are rebuilt from these files.

export interface Link {
  label: string;
  href: string;
}

export interface Service {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  deliverables: string[];
  audience: string;
  relatedProjectSlugs: string[];
  relatedTags: string[];
}

export interface ExperienceRole {
  title: string;
  period: string;
  current?: boolean;
  bullets: string[];
}

export interface Experience {
  company: string;
  context?: string;
  location: string;
  period: string;
  roles: ExperienceRole[];
}

export type ProjectKind = "saas" | "self-hosted" | "private";

export interface Project {
  slug: string;
  name: string;
  summary: string;
  stack: string[];
  links: Link[];
  kinds: ProjectKind[];
  highlights?: string[];
  featured: boolean;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export const site = {
  url: "https://dimasbaguspm.dev",
  description:
    "Dimas Bagus Prayogo Mukti - Product Engineer in Yogyakarta. Web apps, backend systems, and self-hosted tools for growing businesses.",
  ogImage: "/og/home.png",
};

export const identity = {
  name: "Dimas Bagus Prayogo Mukti",
  shortName: "Dimas Mukti",
  handle: "dimasbaguspm",
  role: "Professional Product Engineer",
  headline:
    "Helping businesses grow through digital solutions that run faster, work better, and bring real results - from performance tuning to revenue-focused product improvements.",
  location: "Yogyakarta, Indonesia",
  timezone: "Asia/Jakarta",
  availability: "Open for freelance projects and consulting",
  email: "dimas.bagus.pm@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/dimasbaguspm" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dimasbaguspm" },
    { label: "X", href: "https://x.com/dimasbaguspm" },
  ],
  summary:
    "Software developer with 6 years of experience helping teams build web apps, backends, and tools they can rely on. Leads a team of 10+ developers, from junior to senior, through mentoring, assisting, directing, and supporting. Strong focus on clear communication, honest collaboration, and steady follow-through.",
};

export const services: Service[] = [
  {
    slug: "web-apps",
    title: "Web Apps & Dashboards",
    tagline: "Turn ideas into tools people can actually use.",
    summary: "Build web apps and dashboards that help teams work faster and make better decisions.",
    deliverables: [
      "Business dashboards and internal tools",
      "Customer-facing web apps",
      "Clean interfaces that are easy to use",
    ],
    audience: "Teams that need a practical digital product to support daily work or customers.",
    relatedProjectSlugs: ["spenicle", "noxis", "manhes"],
    relatedTags: ["astro", "writing"],
  },
  {
    slug: "backend-apis",
    title: "Backend & API Engineering",
    tagline: "Keep your product running smoothly behind the scenes.",
    summary: "Build the systems, APIs, and data flows that keep a product stable as it grows.",
    deliverables: [
      "APIs and system integrations",
      "Data and workflow automation",
      "A solid base for new features",
    ],
    audience: "Businesses that need a reliable system behind their product.",
    relatedProjectSlugs: ["noxis", "spenicle", "manhes"],
    relatedTags: ["astro"],
  },
  {
    slug: "performance-growth",
    title: "Performance Assessment",
    tagline: "Find what slows the product down and what blocks growth.",
    summary:
      "Review speed, user flow, and technical bottlenecks to improve performance and support better business results.",
    deliverables: [
      "Speed and performance review",
      "Conversion and user-flow improvements",
      "Clear recommendations for digital growth",
    ],
    audience: "Teams losing users to slow pages, clunky flows, or missed digital opportunities.",
    relatedProjectSlugs: ["uncover64", "syntaxdiff"],
    relatedTags: ["review"],
  },
  {
    slug: "team-leadership",
    title: "Developer Team Leadership",
    tagline: "Help a team move in the same direction.",
    summary: "Hands-on leadership for developers, with clear communication and steady delivery.",
    deliverables: [
      "Leading 10+ junior to senior developers",
      "Mentoring, assisting, directing, and supporting",
      "Planning, reviews, and team coordination",
    ],
    audience: "Teams that need clearer direction and healthier collaboration.",
    relatedProjectSlugs: ["versaur"],
    relatedTags: ["life"],
  },
  {
    slug: "mentorship",
    title: "Mentorship",
    tagline: "Help developers grow with practical guidance.",
    summary:
      "Support developers with real-world guidance, feedback, and confidence to take on bigger work.",
    deliverables: [
      "One-on-one or team mentoring",
      "Code review and learning guidance",
      "Career and skill growth support",
    ],
    audience: "Developers or teams who want to grow faster with the right support.",
    relatedProjectSlugs: ["versaur", "syntaxdiff"],
    relatedTags: ["writing"],
  },
  {
    slug: "monitoring-reliability",
    title: "Monitoring & Reliability",
    tagline: "Catch problems before users feel them.",
    summary: "Set up monitoring and checks so issues are found early and fixed with confidence.",
    deliverables: [
      "Monitoring and alert setup",
      "Error tracking and health checks",
      "Better release confidence",
    ],
    audience: "Products that need fewer surprises after launch.",
    relatedProjectSlugs: ["noxis", "bundlestate"],
    relatedTags: ["review"],
  },
  {
    slug: "qa-engineering",
    title: "QA Engineering",
    tagline: "Ship with fewer bugs and more confidence.",
    summary: "Set up a practical testing process so issues are caught before customers see them.",
    deliverables: [
      "Test plans and regression checks",
      "Manual and automated QA flows",
      "Release-ready quality checks",
    ],
    audience: "Teams that want to move fast without breaking trust.",
    relatedProjectSlugs: ["syntaxdiff", "bundlestate"],
    relatedTags: ["writing"],
  },
  {
    slug: "security-review",
    title: "Security & Penetration Review",
    tagline: "Spot weak points before they become real problems.",
    summary: "Review common security risks and help tighten the product before issues reach users.",
    deliverables: [
      "Penetration testing and risk review",
      "Vulnerability checks and fix guidance",
      "Safer release practices",
    ],
    audience: "Businesses that handle user data and want peace of mind.",
    relatedProjectSlugs: ["syntaxdiff", "uncover64"],
    relatedTags: ["review"],
  },
  {
    slug: "deployment-care",
    title: "Deployment & Website Care",
    tagline: "Launch it, then let us keep it online and healthy.",
    summary:
      "Website care & VPS deployment service: secure, backed up, and online from Rp 50.000/month.",
    deliverables: [
      "VPS setup, domain, SSL, and environment",
      "Monitoring, security updates, and daily backups",
      "Small changes help and WhatsApp support",
    ],
    audience:
      "Product teams that need deployment help and small businesses that want their website looked after.",
    relatedProjectSlugs: ["noxis", "spenicle"],
    relatedTags: ["review", "writing"],
  },
];

export const differentiators = [
  {
    title: "Leadership that keeps work moving",
    text: "Experience leading 10+ developers, from junior to senior, through mentoring, assisting, directing, and supporting.",
  },
  {
    title: "Clear communication",
    text: "Comfortable working with clients, teammates, and stakeholders so everyone stays aligned.",
  },
  {
    title: "Comfortable working in English",
    text: "Can collaborate and communicate clearly in English with local and international teams.",
  },
  {
    title: "Easy to plug into existing work",
    text: "Can continue an ongoing project or jump into an older codebase and make it better.",
  },
  {
    title: "Built for real business use",
    text: "Focus on solutions that improve performance, support growth, and solve the right problem.",
  },
  {
    title: "Hands-on from start to finish",
    text: "From planning and building to release and follow-up, the work stays practical and dependable.",
  },
];

export const skills = [
  {
    group: "Frontend",
    items: [
      "React",
      "Angular",
      "TypeScript",
      "CSS",
      "Accessibility (a11y)",
      "Internationalization (i18n)",
      "Module federation",
    ],
  },
  {
    group: "Backend",
    items: ["Node.js", "PHP", "Go", "REST APIs", "Data workflows"],
  },
  {
    group: "Mobile",
    items: ["React Native", "Flutter", "Kotlin"],
  },
  {
    group: "DevOps",
    items: [
      "Docker",
      "Terraform",
      "Jenkins",
      "CI/CD",
      "Docker Swarm",
      "Dokploy",
      "Coolify",
      "Cloudflare Tunnel",
    ],
  },
  {
    group: "Monitoring",
    items: ["Grafana", "Kibana", "Prometheus", "Loki", "Alloy", "pprof"],
  },
  {
    group: "Database",
    items: ["MySQL", "MariaDB", "PostgreSQL", "MongoDB", "DuckDB"],
  },
];

export const experience: Experience[] = [
  {
    company: "Grab",
    context: "Contractor via SoftwareSeni",
    location: "Indonesia",
    period: "Feb 2026 – Present",
    roles: [
      {
        title: "Senior Software Developer",
        period: "Feb 2026 – Present",
        current: true,
        bullets: [
          "Build and improve software solutions used at scale.",
          "Work closely with product and engineering teams to deliver reliable features.",
        ],
      },
    ],
  },
  {
    company: "SoftwareSeni",
    location: "Yogyakarta, Indonesia",
    period: "Dec 2021 - Present",
    roles: [
      {
        title: "Lead Software Developer",
        period: "Mar 2025 - Present",
        current: true,
        bullets: [
          "Lead a team of 10+ developers, from junior to senior, through mentoring, assisting, directing, and supporting.",
          "Own technical planning and day-to-day development for web projects.",
          "Collaborate with stakeholders to turn requirements into shipped features.",
        ],
      },
      {
        title: "Software Developer",
        period: "Dec 2024 – Feb 2025",
        bullets: [
          "Built and maintained web application features with React and Node.",
          "Worked closely with the team to deliver client requirements.",
        ],
      },
      {
        title: "Software Developer",
        period: "Dec 2021 – Nov 2024",
        bullets: [
          "Developed features for Reapit's real-estate software as part of a full-time augmented team in the UK.",
          "Maintained shared frontend libraries and internal developer tooling.",
        ],
      },
    ],
  },
  {
    company: "Reapit",
    context: "Contractor via SoftwareSeni",
    location: "United Kingdom (remote)",
    period: "Dec 2021 – Feb 2026 · 4 yrs 3 mo",
    roles: [
      {
        title: "Senior Software Developer",
        period: "Dec 2021 – Feb 2026",
        bullets: [
          "Rebuilt the CMS desktop app into a responsive web experience with accessibility and internationalization as priorities.",
          "Scaled the codebase from a monolith to a monorepo, standalone repositories, and module federation.",
          "Conducted research, developed features, and ran regular product demos with UK stakeholders.",
          "Led a frontend team, split tasks, and mentored other developers.",
          "Maintained internal developer experience tools, including a shared UI library and API explorer.",
          "Performed post-deployment monitoring and debugged browser-specific issues.",
        ],
      },
    ],
  },
  {
    company: "dimasbaguspm",
    context: "Independent B2B SaaS and open-source tools",
    location: "Yogyakarta, Indonesia",
    period: "Sep 2026 – Present",
    roles: [
      {
        title: "Founder & Indie Developer",
        period: "Sep 2026 – Present",
        current: true,
        bullets: [
          "Building and operating independent B2B SaaS APIs and open-source developer tools.",
          "Handle architecture, backend systems, deployment, and operations end to end.",
        ],
      },
    ],
  },
  {
    company: "ZonaPendidikan",
    context: "Platform for promoting education events such as contests, webinars, and discussions",
    location: "Sleman, Indonesia",
    period: "Mar 2020 – Nov 2021 · 1 yr 9 mo",
    roles: [
      {
        title: "Full Stack Engineer",
        period: "Mar 2020 – Nov 2021",
        bullets: [
          "Built and maintained the full-stack platform for promoting education events.",
          "Owned features end to end across frontend and backend.",
        ],
      },
    ],
  },
];

export const education = [
  {
    institution: "Yogyakarta State University",
    degree: "Bachelor's Degree",
    field: "Geography and Cartography",
    period: "Jan 2018 – Nov 2021",
  },
];

export const certifications = [
  "Front End Development Libraries",
  "JavaScript Algorithms and Data Structures",
  "What's Working in the COVID-19 Response Using GIS",
  "CSS Certificate",
  "React (Basic) Certificate",
];

export const languages = [
  { name: "English", level: "Full Professional" },
  { name: "Bahasa Indonesia", level: "Native or Bilingual" },
  { name: "Chinese", level: "Elementary" },
];

export const projects: Project[] = [
  {
    slug: "snaptojson",
    name: "SnapToJSON",
    summary:
      "Turns receipts, invoices, bank statements, and PDFs into structured JSON you can use in your app - with a console to manage projects, schemas, and prepaid credits.",
    stack: ["Go", "React", "MySQL"],

    kinds: ["saas", "private"],
    links: [{ label: "Website", href: "https://snaptojson.com" }],
    highlights: [
      "Credits never expire; packs give one project a 30-day budget",
      "First project gets a free 14-day trial: 100 credits ($0.10); paid packs replace the trial",
      "Start a project from a preset, or add a preset to an existing project",
      "Playground only shows presets added to that project",
      "Edit schemas in a visual editor; admins can change a project's cover",
    ],
    featured: true,
  },
  {
    slug: "spenicle",
    name: "Spenicle",
    summary:
      "A self-hosted Go expense tracker: one binary, one SQLite file, one container. Capture fast, organize later with a double-entry ledger, budgets, and reports.",
    stack: ["Go", "SQLite"],

    kinds: ["self-hosted"],
    links: [
      { label: "GitHub", href: "https://github.com/dimasbaguspm/spenicle" },
      { label: "Demo", href: "http://dimasbaguspm.github.io/spenicle/" },
    ],
    highlights: [
      "Go expense tracker: one binary, one database file, one container",
      "Capture by typing, photo, voice, statement, or email - organize later",
      "Double-entry ledger with exact amounts; no deletes, only reverse or correct",
      "Cards, paylater, loans, budgets, recurring plans, and reports",
      "Mobile app, multiple databases, and agent support via MCP/OpenAPI",
    ],
    featured: true,
  },
  {
    slug: "zonapublikasi",
    name: "ZonaPublikasi",
    summary:
      "No-code AI builder that turns a short brief into a complete static website - for businesses, events, invitations, and personal pages.",
    stack: ["Go", "React", "MySQL", "S3"],

    kinds: ["saas", "private"],
    links: [{ label: "Website", href: "https://zonapublikasi.com" }],
    highlights: [
      "AI site builder for small businesses, events, and wedding invitations",
      "8 themes, 40 section layouts, 7 starter templates, and optional animated backgrounds",
      "AI writes the content; the layout engine picks a fresh valid design each time, and reroll works without calling AI again",
      "Never invents prices or addresses; up to 6 photos; reference links only inspire style, never copy code",
      "Safe, self-contained static sites with admin template editing and live previews",
    ],
    featured: true,
  },
  {
    slug: "noxis",
    name: "Noxis",
    summary: "Unified database governance and operations.",
    stack: ["Go"],

    kinds: ["self-hosted"],
    links: [{ label: "GitHub", href: "https://github.com/dimasbaguspm/noxis" }],
    featured: true,
  },
  {
    slug: "manhes",
    name: "Manhes",
    summary:
      "A self-hosted manga library that scrapes metadata and chapters from multiple sources.",
    stack: ["Go"],

    kinds: ["self-hosted"],
    links: [{ label: "GitHub", href: "https://github.com/dimasbaguspm/manhes" }],
    featured: true,
  },
  {
    slug: "murahga",
    name: "murahga?",
    summary:
      "An Indonesian price tracker that answers 'murah gak sih?' before checkout - showing whether today's price is the lowest in 30 days, fair, or worth waiting for.",
    stack: ["React Router", "TypeScript", "SQLite"],
    kinds: ["saas", "private"],
    links: [{ label: "Website", href: "https://murahga.dimasbaguspm.dev" }],
    highlights: [
      "Answers 'murah gak sih?' with 30-day low, fair, or wait-for-lower price signals",
      "Daily WIB prices, 30-day charts, categories, and curated collections",
      "Searchable product pages with short SKU codes and cached Shopee images",
      "Private admin console for prices, catalog, collections, and TikTok-ready Studio cards",
      "SSR React app with SQLite, Better Auth admin login, and instant public cache refresh",
    ],
    featured: false,
  },
  {
    slug: "syntaxdiff",
    name: "SyntaxDiff",
    summary:
      "Privacy-first, client-side syntax-aware diff for 36 languages. Diffs structure, not bytes - nothing leaves your machine.",
    stack: ["TypeScript", "Developer tools"],

    kinds: ["self-hosted"],
    links: [
      { label: "GitHub", href: "https://github.com/dimasbaguspm/syntaxdiff" },
      { label: "Website", href: "https://syntaxdiff.dimasbaguspm.dev" },
    ],
    featured: false,
  },
  {
    slug: "uncover64",
    name: "Uncover64",
    summary:
      "Zero-knowledge Base64 toolkit - encode, decode, compress, and diff entirely in your browser.",
    stack: ["TypeScript", "Privacy-first"],

    kinds: ["self-hosted"],
    links: [{ label: "GitHub", href: "https://github.com/dimasbaguspm/uncover64" }],
    featured: false,
  },
  {
    slug: "versaur",
    name: "Versaur",
    summary: "Framework-agnostic UI component library.",
    stack: ["TypeScript", "Design system"],

    kinds: ["self-hosted"],
    links: [{ label: "GitHub", href: "https://github.com/dimasbaguspm/versaur" }],
    featured: false,
  },
  {
    slug: "bundlestate",
    name: "BundleState",
    summary:
      "Zero-config, client-side SPA diagnostic dashboard for JavaScript and TypeScript bundles.",
    stack: ["TypeScript", "Developer tools"],

    kinds: ["self-hosted"],
    links: [{ label: "GitHub", href: "https://github.com/dimasbaguspm/bundlestate" }],
    featured: false,
  },
];

// Curated only; shown when non-empty.
export const testimonials: Testimonial[] = [];

export const featuredProjects = projects.filter((p) => p.featured);

export type Lang = "en" | "id";

export const LANGS: Lang[] = ["en", "id"];
export const DEFAULT_LANG: Lang = "en";

export function normalizeLang(value: unknown): Lang {
  return value === "id" ? "id" : "en";
}

export function localePath(lang: Lang, path = "/"): string {
  if (!path || path === "/") return `/${lang}`;
  return `/${lang}${path.startsWith("/") ? path : `/${path}`}`;
}

export interface Content {
  site: typeof site;
  identity: typeof identity;
  services: Service[];
  differentiators: { title: string; text: string }[];
  skills: { group: string; items: string[] }[];
  experience: Experience[];
  education: typeof education;
  certifications: string[];
  languages: typeof languages;
  projects: Project[];
  testimonials: Testimonial[];
}

const enContent: Content = {
  site,
  identity,
  services,
  differentiators,
  skills,
  experience,
  education,
  certifications,
  languages,
  projects,
  testimonials,
};

export function getContent(lang: Lang): Content {
  return lang === "id" ? idContent : enContent;
}
