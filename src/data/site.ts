export type SocialId = "hudward" | "youtube" | "github" | "linkedin" | "x";

export interface SocialLink {
  id: SocialId;
  label: string;
  handle: string;
  note: string;
  href: string;
  featured?: boolean;
  hoverBg: string;
  badgeBg: string;
}

export interface Course {
  part: string;
  category: string;
  title: string;
  shortTitle: string;
  description: string;
  href: string;
  doi: string;
  publisher: string;
  tags: string[];
  accentBg: string;
  accentText: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  summary: string;
  details: string[];
  stack: string[];
  current?: boolean;
  href?: string;
}

export interface ProjectItem {
  title: string;
  meta: string;
  bullets: string[];
  href: string;
  linkLabel: string;
}

export const SITE = {
  name: "programminglife",
  domain: "programminglife.io",
  author: "Andrei Visan",
  tagline: "Tech renaissance polymath",
  blogTitle: "The future runs locally.",
  location: "Marbella, Spain",
  resumePdfPath: "/Andrei_Visan_SWE_Resume_2025.pdf",
  resumePdfFilename: "Andrei_Visan_SWE_Resume_2025.pdf",
  hudwardUrl: "https://hudward.com/",
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "hudward",
    label: "Hudward",
    handle: "hudward.com",
    note: "Privacy-first smart glasses · in stealth",
    href: "https://hudward.com/",
    featured: true,
    hoverBg: "hover:bg-ink",
    badgeBg: "bg-mint text-ink-deep",
  },
  {
    id: "youtube",
    label: "YouTube",
    handle: "@programminglifeio",
    note: "Free dev tutorials · 30k-view flagship",
    href: "https://www.youtube.com/c/programminglifeio",
    hoverBg: "hover:bg-signal-soft",
    badgeBg: "bg-signal text-white",
  },
  {
    id: "github",
    label: "GitHub",
    handle: "github.com/andreivisan",
    note: "Quantum CLI & weekend rabbit holes",
    href: "https://github.com/andreivisan",
    hoverBg: "hover:bg-stone-soft",
    badgeBg: "bg-ink-deep text-paper",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "in/andreivisan",
    note: "The polite version of my resume",
    href: "https://www.linkedin.com/in/andreivisan/",
    hoverBg: "hover:bg-mint-soft",
    badgeBg: "bg-mint text-ink-deep",
  },
  {
    id: "x",
    label: "X",
    handle: "@andreivisan",
    note: "Software, hardware & shipping",
    href: "https://x.com/andreivisan",
    hoverBg: "hover:bg-signal-soft",
    badgeBg: "bg-surface text-ink",
  },
];

export const COURSES: Course[] = [
  {
    part: "Part 01",
    category: "Backend",
    title: "Creating a Spring Boot REST API with iPad Pro and Raspberry Pi 4",
    shortTitle: "Spring Boot REST API",
    description:
      "Build a production-style REST API from scratch using nothing but an iPad Pro and a Raspberry Pi 4.",
    href: "https://link.springer.com/video/10.1007/978-1-4842-8060-7",
    doi: "978-1-4842-8060-7",
    publisher: "Apress / Springer Link",
    tags: ["Java", "Spring Boot", "REST API"],
    accentBg: "bg-signal",
    accentText: "text-white",
  },
  {
    part: "Part 02",
    category: "Security",
    title: "Securing a Spring Boot REST API Using Spring Security with iPad Pro and Raspberry Pi 4",
    shortTitle: "Spring Security",
    description:
      "Lock down the API from Part 01 with Spring Security — authentication, authorization, and real-world hardening on the same pocket-sized rig.",
    href: "https://link.springer.com/video/10.1007/978-1-4842-8059-1",
    doi: "978-1-4842-8059-1",
    publisher: "Apress / Springer Link",
    tags: ["Spring Security", "Auth", "Backend"],
    accentBg: "bg-mint",
    accentText: "text-ink-deep",
  },
  {
    part: "Part 03",
    category: "Frontend",
    title: "Front-End Development with iPad Pro and Raspberry Pi 4 (React + TailwindCSS)",
    shortTitle: "React + TailwindCSS",
    description:
      "Wire up a clean, modern React and TailwindCSS front end on top of the secured API — closing the full-stack loop with zero laptop required.",
    href: "https://link.springer.com/video/10.1007/978-1-4842-8061-4",
    doi: "978-1-4842-8061-4",
    publisher: "Apress / Springer Link",
    tags: ["React", "TailwindCSS", "Full-Stack"],
    accentBg: "bg-ink-deep",
    accentText: "text-paper",
  },
];

export const RESUME_HIGHLIGHTS: string[] = [
  "Independent founder building privacy-first smart devices (hardware + software)",
  "Cut production defects 90% and sped up release cycles 50%",
  "Led AWS + Kubernetes migrations serving ≈ 1M monthly users",
  "Previously: Swisscom, KPN, Adyen, ING",
];

export const RESUME_SKILLS: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Java", "Python", "Go", "Rust", "TypeScript"] },
  { group: "Cloud & Infra", items: ["AWS", "Kubernetes", "Docker", "CI/CD"] },
  { group: "Frameworks", items: ["Spring Boot", "FastAPI", "Vue", "React", "Android"] },
  { group: "Observability & APIs", items: ["Prometheus", "Grafana", "gRPC", "OpenAPI"] },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Hudward",
    role: "Founder — Independent (Smart Devices)",
    period: "2025 — Present",
    summary: "Hardware + firmware + software · shipped end-to-end.",
    details: [
      "Building privacy-first smart glasses — an on-device perception device that keeps what it sees to itself.",
      "Currently in stealth mode with patent application under review; leading prototype engineering across hardware, firmware, and software.",
    ],
    stack: ["Hardware", "Firmware", "Software", "On-Device AI", "Patent Pending"],
    current: true,
    href: "https://hudward.com/",
  },
  {
    company: "Swisscom",
    role: "Senior Software Engineer / Tech Lead",
    period: "2022 — 2024",
    summary: "Defects −90% · Release cycles −50% · Latency −75%.",
    details: [
      "Led a 6-engineer cross-functional squad delivering B2B analytics products with 99.95% uptime and cut incident MTTR >30% via SLO dashboards (Prometheus, Grafana).",
      "Spearheaded back-end architecture improvements that cut post-release defects 90%, halved release cycles, and reduced latency 75% for 100k monthly users.",
      "Optimized JOOQ-generated SQL queries and modularized the Java service layer, lowering average endpoint latency >35% and feature lead time 40%.",
    ],
    stack: ["Java", "Spring Boot", "jOOQ", "PostgreSQL", "Prometheus", "Grafana"],
  },
  {
    company: "KPN",
    role: "Senior Software Engineer",
    period: "2017 — 2022",
    summary: "KPN.com 2.0 · ~1M daily requests · AWS migration.",
    details: [
      "Launched the greenfield KPN.com 2.0 platform (Python 3, FastAPI, Vue 3, TypeScript) handling ~1M daily requests at a 99.9% SLO.",
      "Helped execute the on-prem to AWS migration (EKS, RDS, CloudFront), saving >€100k/yr and enabling blue-green deployments with <10 min rollback.",
      "Managed an 8-engineer scrum team, embedding TDD and SOLID practices to lift unit test coverage to 85% while keeping legacy Java 11 / Oracle stable (+15% page speed).",
    ],
    stack: ["Python", "FastAPI", "Vue", "TypeScript", "AWS", "Kubernetes", "Java"],
  },
  {
    company: "Adyen",
    role: "Android Expert Engineer",
    period: "2014 — 2017",
    summary: "POS Android app & SDK · Checkout latency −40%.",
    details: [
      "Designed and shipped the Adyen POS Android app and SDK, integrated by 400+ enterprise merchants processing >€40B/yr in transactions.",
      "Built an asynchronous Netty-based HTTP networking layer that cut checkout latency 40% on low-bandwidth links.",
      "Hired and onboarded 4 mobile engineers and established CI/CD release automation to Google Play Private Channel.",
    ],
    stack: ["Android", "Java", "Netty", "Gradle", "CI/CD"],
  },
  {
    company: "ING Bank",
    role: "Lead Software Engineer",
    period: "2011 — 2014",
    summary: "Risk analytics · Reports 60s → 8s · OAuth2 SSO.",
    details: [
      "Headed a 6-engineer full-stack team building an internal risk-analytics portal (Java 8, Spring Boot, Angular), cutting report generation from 60s to 8s.",
      "Partnered with product and compliance to ship OAuth2 SSO and audit logging 3 months ahead of the PSD2 deadline.",
      "Instituted peer code reviews, dropping UAT defects 35% within two quarters.",
    ],
    stack: ["Java", "Spring Boot", "Angular", "OAuth2"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "YouTube — ProgrammingLifeIO",
    meta: "Weekly tutorials · 1k subscribers · Flagship video 30k views",
    bullets: [
      "Technical channel where I publish free software development courses and practical tutorials — the flagship iPad Pro + Raspberry Pi 4 setup video led directly to my 3 Apress courses.",
    ],
    href: "https://www.youtube.com/c/programminglifeio",
    linkLabel: "Open YouTube",
  },
  {
    title: "Quantum CLI",
    meta: "Developer swiss army knife · Offline local LLM chat",
    bullets: [
      "Go-based CLI that brings secure local LLM chat and a growing suite of developer utilities straight into the terminal.",
      "Integrates Ollama and LangChain with a focus on offline availability, speed, and ease of use.",
    ],
    href: "https://github.com/andreivisan/quantum_cli",
    linkLabel: "View on GitHub",
  },
];

export const EDUCATION = {
  degree: "B.A. in Computer Science",
  school: "Faculty of Cybernetics, Statistics and Economic Informatics",
  location: "Bucharest, Romania",
  year: "2007",
} as const;
