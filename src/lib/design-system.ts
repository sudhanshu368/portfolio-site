export type ThemeMode = "dark" | "light";

export const BRAND_IDENTITY = {
  name: "Sudhanshu Shekhar",
  firstName: "SUDHANSHU",
  lastName: "SHEKHAR",
  monogram: "S",
  title: "SOFTWARE ENGINEER",
  dob: "06 September 2004",
  dobShort: "06 SEP 2004",
  location: "Bengaluru, India",
  locationFull: "Bengaluru, Karnataka, India",
  homeRegion: "Muzaffarpur, Bihar, India",
  education: "B.Tech Computer Science Engineering",
  educationShort: "B.Tech CSE",
  college: "Amritsar Group of Colleges (AGC)",
  collegeLocation: "Amritsar, Punjab, India",
  projectExperienceBadge: "30+ Software Projects",
  positioning:
    "A Software Engineer working across mobile applications, web platforms, e-commerce applications, enterprise software, custom digital products, AI-assisted engineering and game development.",
  aboutStatement:
    "I don't just write code. I engineer digital experiences, solve complex problems and transform ideas into functional software products.",
  mainTagline: "ENGINEERING DIGITAL EXPERIENCES.",
  supportingTagline:
    "I Engineer Scalable, Reliable and Impactful Digital Solutions from Concept to Production.",
  email: "sudhanshushekhar692004@gmail.com",
  phone: "+91 8228958397",
  phoneHref: "tel:+918228958397",
  github: "https://github.com/sudhanshu368",
  resumePath: "/Sudhanshu_Shekhar_Resume.pdf",
  portraitPath: "/images/portrait/sudhanshu-profile.webp",
} as const;

export const BREAKPOINTS = {
  xs: 320,
  smMobile: 360,
  mdMobile: 390,
  lgMobile: 430,
  tablet: 768,
  laptop: 1024,
  desktopSm: 1366,
  desktop: 1440,
  desktopXl: 1920,
} as const;

export const MOTION_PRINCIPLES = {
  easeCinematic: [0.16, 1, 0.3, 1] as const,
  easePrecision: [0.22, 1, 0.36, 1] as const,
  durationFast: 0.22,
  durationBase: 0.45,
  durationSlow: 0.85,
  charStagger: 0.024,
  wordStagger: 0.055,
} as const;

export const FLOATING_TECH_NODES = [
  { id: "ts", label: "TypeScript", domain: "SYSTEMS" },
  { id: "next", label: "Next.js", domain: "ARCHITECTURE" },
  { id: "flutter", label: "Flutter", domain: "CROSS-PLATFORM" },
  { id: "three", label: "Three.js", domain: "WEBGL / 3D" },
  { id: "ai", label: "AI / ML", domain: "INTELLIGENCE" },
  { id: "cloud", label: "Cloud Native", domain: "PRODUCTION" },
] as const;

export interface NavItem {
  id: string;
  index: string;
  label: string;
  href: string;
  kind: "section" | "route";
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: "hero", index: "01", label: "Hero", href: "#hero", kind: "section" },
  { id: "about", index: "02", label: "About", href: "#about", kind: "section" },
  { id: "capabilities", index: "03", label: "Capabilities", href: "#capabilities", kind: "section" },
  { id: "projects", index: "04", label: "Projects", href: "#projects", kind: "section" },
  { id: "journey", index: "05", label: "Journey", href: "#journey", kind: "section" },
  { id: "services", index: "06", label: "Services", href: "/services", kind: "route" },
  { id: "insights", index: "07", label: "Insights", href: "/insights", kind: "route" },
  { id: "hire-me", index: "08", label: "Hire Me", href: "/hire-me", kind: "route" },
  { id: "contact", index: "09", label: "Contact", href: "#contact", kind: "section" },
];

export const SECTION_ANCHOR_ITEMS = [
  { id: "hero", index: "01", label: "Hero", href: "#hero" },
  { id: "about", index: "02", label: "About", href: "#about" },
  { id: "philosophy", index: "03", label: "Philosophy", href: "#philosophy" },
  { id: "capabilities", index: "04", label: "Capabilities", href: "#capabilities" },
  { id: "ecosystem", index: "05", label: "Ecosystem", href: "#ecosystem" },
  { id: "projects", index: "06", label: "Projects", href: "#projects" },
  { id: "journey", index: "07", label: "Journey", href: "#journey" },
  { id: "delivery", index: "08", label: "Delivery", href: "#delivery" },
  { id: "contact", index: "09", label: "Contact", href: "#contact" },
] as const;

export const SOFTWARE_EXPOSURE_CATEGORIES = [
  {
    index: "01",
    id: "mobile",
    title: "Mobile Applications",
    scope: "CLIENT & PRODUCTION APPS",
    summary:
      "Cross-platform and native mobile product workflows spanning state architecture, offline resilience, and release cycles.",
  },
  {
    index: "02",
    id: "web",
    title: "Web Applications",
    scope: "INTERACTIVE PLATFORMS",
    summary:
      "Responsive, component-driven web software engineered for clarity, speed, and dependable user interaction.",
  },
  {
    index: "03",
    id: "websites",
    title: "Business Websites",
    scope: "BRAND & DIGITAL PRESENCE",
    summary:
      "High-craft digital storefronts and brand experiences designed around clear hierarchy and conversion usability.",
  },
  {
    index: "04",
    id: "dashboards",
    title: "Enterprise Dashboards",
    scope: "DATA & OPERATIONS VISIBILITY",
    summary:
      "Structured interfaces translating complex operational workflows, tables, and controls into actionable clarity.",
  },
  {
    index: "05",
    id: "crm",
    title: "CRM Systems",
    scope: "CUSTOMER LIFECYCLE",
    summary:
      "Workflow modules supporting customer records, interaction tracking, pipeline stages, and team coordination.",
  },
  {
    index: "06",
    id: "erp",
    title: "ERP Systems",
    scope: "RESOURCE ARCHITECTURE",
    summary:
      "Multi-module enterprise software integrating inventory, roles, approvals, and structured operational flows.",
  },
  {
    index: "07",
    id: "management",
    title: "Management Software",
    scope: "DOMAIN OPERATIONS",
    summary:
      "Practical day-to-day management tools built to organize records, schedules, billing, and administrative tasks.",
  },
  {
    index: "08",
    id: "custom",
    title: "Custom Business Solutions",
    scope: "TAILORED WORKFLOWS",
    summary:
      "Purpose-built software adapting around unique operational constraints rather than forcing generic templates.",
  },
  {
    index: "09",
    id: "ai-automation",
    title: "AI and Automation Solutions",
    scope: "INTELLIGENT WORKFLOWS",
    summary:
      "Assistant interfaces and automation pipelines that reduce repetitive manual steps and accelerate execution.",
  },
] as const;

export const ENGINEERING_PHILOSOPHY_PILLARS = [
  {
    index: "01",
    title: "Engineering with purpose.",
    lens: "INTENT",
    detail:
      "Every architectural choice begins with the user problem and real operational context—never complexity for its own sake.",
  },
  {
    index: "02",
    title: "Building practical digital solutions.",
    lens: "EXECUTION",
    detail:
      "Software earns its value when people can rely on it daily. Clarity, stability, and usability remain non-negotiable.",
  },
  {
    index: "03",
    title: "Understanding complete software architecture.",
    lens: "SYSTEMS",
    detail:
      "Looking beyond isolated screens to understand how UI state, data models, integrations, and deployment edges work together.",
  },
  {
    index: "04",
    title: "Solving real-world business problems.",
    lens: "IMPACT",
    detail:
      "Translating messy manual processes and real domain constraints into structured, dependable software workflows.",
  },
  {
    index: "05",
    title: "Continuous learning and technical improvement.",
    lens: "CRAFT",
    detail:
      "Refining code structure, exploring modern tooling, and sharpening engineering judgment with every project cycle.",
  },
  {
    index: "06",
    title: "Taking ideas from concept to production.",
    lens: "DELIVERY",
    detail:
      "Bridging early discovery, interface craft, iterative testing, and final deployment into cohesive, shippable products.",
  },
] as const;
