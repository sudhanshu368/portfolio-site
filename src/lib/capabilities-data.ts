export interface EngineeringNode {
  name: string;
  role: string;
}

export interface EngineeringDomain {
  id:
    | "database"
    | "web"
    | "dashboards"
    | "custom"
    | "cloud"
    | "mobile-ai";
  index: string;
  code: string;
  title: string;
  shortTitle: string;
  summary: string;
  nodeHeading: string;
  technologies: EngineeringNode[];
  capabilities: string[];
  beamShift: { x: string; y: string; tilt: string };
}

export const ENGINEERING_CAPABILITIES_COPY = {
  eyebrow: "04 // ENGINEERING EXPERTISE & ECOSYSTEM",
  heading: "ENGINEERING CAPABILITIES",
  supportingStatement:
    "Engineering complete digital solutions through technology, architecture and creative problem-solving.",
  introNote:
    "Hands-on exposure across multiple software engineering layers—from data modeling and interactive interfaces to custom business logic and production deployment.",
} as const;

export const ENGINEERING_DOMAINS: EngineeringDomain[] = [
  {
    id: "database",
    index: "01",
    code: "DATA // PERSISTENCE",
    title: "Database Engineering",
    shortTitle: "Database",
    summary:
      "Designing structured schemas, relational models, and real-time data pipelines that keep applications consistent, responsive, and reliable.",
    nodeHeading: "Core Data Technologies",
    technologies: [
      {
        name: "PostgreSQL",
        role: "Relational schema modeling, constraints, and structured SQL data architecture.",
      },
      {
        name: "Supabase",
        role: "Managed Postgres workflows, realtime subscriptions, and backend data integration.",
      },
      {
        name: "Redis",
        role: "In-memory state, fast key-value caching patterns, and session coordination.",
      },
      {
        name: "Firebase",
        role: "Document-based synchronization and mobile-ready real-time cloud data stores.",
      },
    ],
    capabilities: [
      "Database design",
      "Schema modelling",
      "Data management",
      "Database integration",
      "Query fundamentals",
      "Data architecture",
    ],
    beamShift: { x: "66%", y: "28%", tilt: "-20deg" },
  },
  {
    id: "web",
    index: "02",
    code: "INTERFACE // WEB",
    title: "Web Engineering",
    shortTitle: "Web Engineering",
    summary:
      "Building responsive, component-driven web platforms and interactive interfaces engineered for architectural clarity, speed, and search readiness.",
    nodeHeading: "Web Engineering Stack",
    technologies: [
      {
        name: "React",
        role: "Composable UI state architecture and modular component systems.",
      },
      {
        name: "Next.js",
        role: "App Router architecture, static/hybrid rendering, and production optimization.",
      },
      {
        name: "TypeScript",
        role: "Type-safe contracts across UI state, domain models, and component APIs.",
      },
      {
        name: "JavaScript",
        role: "Interactive browser logic, DOM orchestration, and asynchronous flows.",
      },
      {
        name: "HTML5",
        role: "Semantic document structure and accessible landmark hierarchy.",
      },
      {
        name: "CSS3",
        role: "Fluid responsive layouts, design tokens, and hardware-accelerated motion.",
      },
    ],
    capabilities: [
      "Responsive websites",
      "Modern web applications",
      "Interactive interfaces",
      "Frontend architecture",
      "SEO-friendly websites",
      "Performance optimization",
    ],
    beamShift: { x: "54%", y: "36%", tilt: "-26deg" },
  },
  {
    id: "dashboards",
    index: "03",
    code: "OPERATIONS // BUSINESS UI",
    title: "Dashboard & Business Applications",
    shortTitle: "Dashboards & Business",
    summary:
      "Structuring operational control surfaces, enterprise views, and multi-role management portals that turn complex business workflows into clarity.",
    nodeHeading: "Application Modules & Architecture",
    technologies: [
      {
        name: "Admin Portals",
        role: "Role-aware operational consoles with structured navigation and entity control.",
      },
      {
        name: "CRM Modules",
        role: "Customer records, follow-up pipelines, and interaction lifecycle interfaces.",
      },
      {
        name: "ERP Workflows",
        role: "Cross-department resource, approval, and operational coordination views.",
      },
      {
        name: "Analytics Views",
        role: "High-density KPI summaries, filtered tables, and reporting interfaces.",
      },
    ],
    capabilities: [
      "Admin dashboards",
      "CRM platforms",
      "ERP systems",
      "Analytics dashboards",
      "Business management systems",
      "Reporting interfaces",
      "Enterprise application interfaces",
    ],
    beamShift: { x: "72%", y: "42%", tilt: "-18deg" },
  },
  {
    id: "custom",
    index: "04",
    code: "DOMAIN // WORKFLOWS",
    title: "Custom Software Engineering",
    shortTitle: "Custom Software",
    summary:
      "Engineering purpose-built operational tools tailored to real domain constraints—replacing fragmented manual processes with cohesive software.",
    nodeHeading: "Custom Solution Primitives",
    technologies: [
      {
        name: "Automation Flows",
        role: "Streamlining repetitive operational steps into predictable software rules.",
      },
      {
        name: "Billing Engines",
        role: "Structured invoicing, ledger tracking, and payment status management.",
      },
      {
        name: "Inventory Systems",
        role: "Stock tracking, batch visibility, and supply workflow coordination.",
      },
      {
        name: "LMS Platforms",
        role: "Course structure, progress tracking, and learner management modules.",
      },
    ],
    capabilities: [
      "Business automation",
      "Billing management systems",
      "Inventory management",
      "Learning management systems",
      "Custom business workflows",
      "Industry-specific software",
    ],
    beamShift: { x: "48%", y: "32%", tilt: "-24deg" },
  },
  {
    id: "cloud",
    index: "05",
    code: "INFRA // DEPLOYMENT",
    title: "Cloud, Infrastructure & Deployment",
    shortTitle: "Cloud & Infra",
    summary:
      "Configuring servers, containers, domains, and automated delivery pipelines to take applications reliably from local builds to production.",
    nodeHeading: "Infrastructure & Delivery Stack",
    technologies: [
      {
        name: "Linux",
        role: "Server administration, shell automation, and production process management.",
      },
      {
        name: "Docker",
        role: "Containerized runtime consistency across development and deployment.",
      },
      {
        name: "VPS",
        role: "Virtual server provisioning, reverse proxy setup, and host configuration.",
      },
      {
        name: "GitHub",
        role: "Source control workflows, branching discipline, and collaborative reviews.",
      },
      {
        name: "GitHub Actions",
        role: "Automated build checks, linting gates, and release pipelines.",
      },
      {
        name: "CI/CD",
        role: "Repeatable integration and continuous deployment delivery workflows.",
      },
      {
        name: "Vercel",
        role: "Zero-config edge previews and production frontend hosting.",
      },
      {
        name: "Render",
        role: "Managed cloud service hosting and environment deployment.",
      },
    ],
    capabilities: [
      "Application deployment",
      "Server configuration",
      "Domain configuration",
      "Hosting management",
      "Production environment setup",
      "Deployment workflows",
    ],
    beamShift: { x: "68%", y: "24%", tilt: "-16deg" },
  },
  {
    id: "mobile-ai",
    index: "06",
    code: "MOBILE // INTELLIGENCE",
    title: "Mobile & AI Engineering",
    shortTitle: "Mobile & AI",
    summary:
      "Shipping cross-platform mobile applications alongside intelligent automation and AI-assisted features built for everyday responsiveness.",
    nodeHeading: "Mobile & AI Technologies",
    technologies: [
      {
        name: "Flutter",
        role: "Cross-platform Android and iOS applications with expressive custom UI.",
      },
      {
        name: "Dart",
        role: "Typed client architecture, async streams, and clean state management.",
      },
      {
        name: "React Native",
        role: "JavaScript/TypeScript native-bridged mobile application development.",
      },
      {
        name: "Firebase",
        role: "Mobile auth integration, cloud messaging, and real-time sync.",
      },
      {
        name: "AI integrations",
        role: "Embedding intelligent assistants, natural language, and smart features.",
      },
      {
        name: "Automation technologies",
        role: "Scripted workflows and task automation connecting software tools.",
      },
    ],
    capabilities: [
      "Cross-platform mobile applications",
      "Mobile UI engineering",
      "API integration",
      "Authentication integration",
      "AI-powered features",
      "Application deployment",
    ],
    beamShift: { x: "58%", y: "38%", tilt: "-28deg" },
  },
];

export interface EcosystemTechItem {
  name: string;
  layer: "frontend-mobile" | "data-ai" | "cloud-cicd";
  domainId: EngineeringDomain["id"];
  domainLabel: string;
}

export const TECHNOLOGY_ECOSYSTEM_ITEMS: EcosystemTechItem[] = [
  // Frontend & Mobile
  { name: "React", layer: "frontend-mobile", domainId: "web", domainLabel: "Web Engineering" },
  { name: "Next.js", layer: "frontend-mobile", domainId: "web", domainLabel: "Web Engineering" },
  { name: "TypeScript", layer: "frontend-mobile", domainId: "web", domainLabel: "Web Engineering" },
  { name: "JavaScript", layer: "frontend-mobile", domainId: "web", domainLabel: "Web Engineering" },
  { name: "HTML5", layer: "frontend-mobile", domainId: "web", domainLabel: "Web Engineering" },
  { name: "CSS3", layer: "frontend-mobile", domainId: "web", domainLabel: "Web Engineering" },
  { name: "Flutter", layer: "frontend-mobile", domainId: "mobile-ai", domainLabel: "Mobile & AI" },
  { name: "Dart", layer: "frontend-mobile", domainId: "mobile-ai", domainLabel: "Mobile & AI" },
  { name: "React Native", layer: "frontend-mobile", domainId: "mobile-ai", domainLabel: "Mobile & AI" },

  // Data & AI
  { name: "PostgreSQL", layer: "data-ai", domainId: "database", domainLabel: "Database Engineering" },
  { name: "Supabase", layer: "data-ai", domainId: "database", domainLabel: "Database Engineering" },
  { name: "Redis", layer: "data-ai", domainId: "database", domainLabel: "Database Engineering" },
  { name: "Firebase", layer: "data-ai", domainId: "database", domainLabel: "Database & Mobile" },
  { name: "AI integrations", layer: "data-ai", domainId: "mobile-ai", domainLabel: "Mobile & AI" },
  { name: "Automation technologies", layer: "data-ai", domainId: "mobile-ai", domainLabel: "Mobile & AI" },

  // Cloud & CI/CD
  { name: "Linux", layer: "cloud-cicd", domainId: "cloud", domainLabel: "Cloud & Infra" },
  { name: "Docker", layer: "cloud-cicd", domainId: "cloud", domainLabel: "Cloud & Infra" },
  { name: "VPS", layer: "cloud-cicd", domainId: "cloud", domainLabel: "Cloud & Infra" },
  { name: "GitHub", layer: "cloud-cicd", domainId: "cloud", domainLabel: "Cloud & Infra" },
  { name: "GitHub Actions", layer: "cloud-cicd", domainId: "cloud", domainLabel: "Cloud & Infra" },
  { name: "CI/CD", layer: "cloud-cicd", domainId: "cloud", domainLabel: "Cloud & Infra" },
  { name: "Vercel", layer: "cloud-cicd", domainId: "cloud", domainLabel: "Cloud & Infra" },
  { name: "Render", layer: "cloud-cicd", domainId: "cloud", domainLabel: "Cloud & Infra" },
];
