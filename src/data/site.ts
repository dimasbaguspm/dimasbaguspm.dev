// Single source of truth for personal branding, offers, projects, and CV.
// Edit here; every page and the /cv PDF are rebuilt from this file.

export interface Link {
  label: string;
  href: string;
}

export interface Service {
  slug: string;
  title: string;
  summary: string;
  tagline: string;
  deliverables: string[];
  audience: string;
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

export interface Project {
  slug: string;
  name: string;
  summary: string;
  stack: string[];
  links: Link[];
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
    "Dimas Bagus Prayogo Mukti — Software Developer Team Leader in Yogyakarta. Web apps, backend systems, and self-hosted tools for growing businesses.",
  ogImage: "/og/home.png",
};

export const identity = {
  name: "Dimas Bagus Prayogo Mukti",
  shortName: "Dimas Mukti",
  handle: "dimasbaguspm",
  role: "Software Developer Team Leader",
  headline:
    "Software developer and team leader building web apps, backend systems, and self-hosted tools for growing businesses.",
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
    "Software developer with 6 years of experience building scalable, efficient software with React, Node, PHP, Go, Flutter, and Angular. I lead a development team at SoftwareSeni and build independent B2B SaaS APIs and open-source developer tools. Comfortable working with or without AI-assisted workflows, ready to support your business needs.",
};

export const services: Service[] = [
  {
    slug: "web-apps",
    title: "Web Apps & Dashboards",
    tagline: "Web apps, dashboards, and internal tools.",
    summary:
      "Responsive, accessible web apps and internal tools built with React, Angular, and Node.",
    deliverables: [
      "Responsive web apps and internal dashboards",
      "Accessible, internationalized interfaces",
      "Shared UI libraries and API explorers",
    ],
    audience: "Teams replacing desktop tools or spreadsheets with a reliable web product.",
  },
  {
    slug: "backend-apis",
    title: "Backend & API Engineering",
    tagline: "APIs, integrations, and data workflows.",
    summary:
      "APIs, integrations, and data workflows in Node, Go, and PHP that stay simple to run and own.",
    deliverables: [
      "REST APIs and service integrations",
      "Data workflows and automation",
      "Performance and reliability improvements",
    ],
    audience: "Businesses that need a dependable backend behind their product.",
  },
  {
    slug: "self-hosted-delivery",
    title: "Self-Hosted Tools & Delivery",
    tagline: "Self-hosted apps and delivery support.",
    summary:
      "Self-hosted apps, developer tooling, and practical delivery support from prototype to production.",
    deliverables: [
      "Self-hosted, privacy-first tools",
      "Deployment, monitoring, and production debugging",
      "AI-assisted development where it helps — not by default",
    ],
    audience: "Teams that want to keep control of their data and infrastructure.",
  },
];

export const differentiators = [
  {
    title: "6 years in production",
    text: "Product work and long-running client engagements, including UK stakeholders at Reapit.",
  },
  {
    title: "Lead developer, not just a coder",
    text: "I lead developers, run demos, and keep delivery moving from scope to release.",
  },
  {
    title: "Full-stack with infrastructure sense",
    text: "From React frontends to Go and Node backends, deployment, and monitoring.",
  },
  {
    title: "AI-assisted, not AI-dependent",
    text: "Comfortable with or without LLM tooling, so the workflow fits your codebase.",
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
    items: ["Flutter"],
  },
  {
    group: "AI & Practices",
    items: [
      "Large Language Models (LLM)",
      "AI-assisted development",
      "Forward Deployed Engineering (FDE)",
      "Mentoring",
      "Post-deployment monitoring",
    ],
  },
];

export const experience: Experience[] = [
  {
    company: "SoftwareSeni",
    location: "Yogyakarta, Indonesia",
    period: "Dec 2021 – Present · 5 yrs 1 mo",
    roles: [
      {
        title: "Lead Software Developer",
        period: "Mar 2025 – Present",
        current: true,
        bullets: [
          "Lead a team of software developers across feature delivery, code reviews, and mentoring.",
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
    company: "Reapit",
    context: "Full-time augmented team on behalf of SoftwareSeni",
    location: "United Kingdom (remote)",
    period: "Dec 2021 – Feb 2026 · 4 yrs 3 mo",
    roles: [
      {
        title: "Software Developer",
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
    slug: "spenicle",
    name: "Spenicle",
    summary: "A self-hosted spending diary for tracking personal finances in one place.",
    stack: ["TypeScript", "Self-hosted"],
    links: [
      { label: "GitHub", href: "https://github.com/dimasbaguspm/spenicle" },
      { label: "Demo", href: "http://dimasbaguspm.github.io/spenicle/" },
    ],
    featured: true,
  },
  {
    slug: "manhes",
    name: "Manhes",
    summary:
      "A self-hosted manga library that scrapes metadata and chapters from multiple sources.",
    stack: ["Go", "Self-hosted"],
    links: [{ label: "GitHub", href: "https://github.com/dimasbaguspm/manhes" }],
    featured: true,
  },
  {
    slug: "noxis",
    name: "Noxis",
    summary: "Unified database governance and operations.",
    stack: ["Go", "Self-hosted"],
    links: [{ label: "GitHub", href: "https://github.com/dimasbaguspm/noxis" }],
    featured: true,
  },
  {
    slug: "syntaxdiff",
    name: "SyntaxDiff",
    summary:
      "Privacy-first, client-side syntax-aware diff for 36 languages. Diffs structure, not bytes — nothing leaves your machine.",
    stack: ["TypeScript", "Developer tools"],
    links: [
      { label: "GitHub", href: "https://github.com/dimasbaguspm/syntaxdiff" },
      { label: "Website", href: "https://syntaxdiff.dimasbaguspm.dev" },
    ],
    featured: true,
  },
  {
    slug: "uncover64",
    name: "Uncover64",
    summary:
      "Zero-knowledge Base64 toolkit — encode, decode, compress, and diff entirely in your browser.",
    stack: ["TypeScript", "Privacy-first"],
    links: [{ label: "GitHub", href: "https://github.com/dimasbaguspm/uncover64" }],
    featured: false,
  },
  {
    slug: "versaur",
    name: "Versaur",
    summary: "Framework-agnostic UI component library.",
    stack: ["TypeScript", "Design system"],
    links: [{ label: "GitHub", href: "https://github.com/dimasbaguspm/versaur" }],
    featured: false,
  },
  {
    slug: "bundlestate",
    name: "BundleState",
    summary:
      "Zero-config, client-side SPA diagnostic dashboard for JavaScript and TypeScript bundles.",
    stack: ["TypeScript", "Developer tools"],
    links: [{ label: "GitHub", href: "https://github.com/dimasbaguspm/bundlestate" }],
    featured: false,
  },
];

// Curated only; shown when non-empty.
export const testimonials: Testimonial[] = [];

export const featuredProjects = projects.filter((p) => p.featured);
