export interface SdlcStage {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  phase: string;
  summary: string;
  activities: string[];
  technologies: string[];
  beamShift: { x: string; y: string; tilt: string };
}

export interface ConceptualPipelineNode {
  id: string;
  index: string;
  label: string;
  role: string;
  examples: string;
}

export const DELIVERY_SECTION_COPY = {
  eyebrow: "08 // COMPLETE PRODUCT DELIVERY LIFECYCLE",
  heading: "FROM IDEA TO PRODUCTION.",
  supportingStatement:
    "Engineering complete digital solutions through architecture, technology, design and deployment.",
  disclaimer:
    "These stages represent end-to-end engineering capabilities and workflows understood and practiced across projects—not a claim that every stage was independently executed across all 30+ works.",
} as const;

export const SDLC_STAGES: SdlcStage[] = [
  {
    id: "discovery",
    index: "01",
    title: "Discovery & Planning",
    shortTitle: "Discovery",
    phase: "STAGE 01 // DEFINITION",
    summary:
      "Clarifying user pain points, defining product scope, evaluating technical feasibility, and structuring clear deliverable milestones before writing code.",
    activities: [
      "Understanding requirements",
      "Problem identification",
      "Feature planning",
      "Technical feasibility",
      "Product structure",
    ],
    technologies: ["Requirements Mapping", "System Scoping", "Workflow Planning"],
    beamShift: { x: "62%", y: "26%", tilt: "-20deg" },
  },
  {
    id: "design",
    index: "02",
    title: "UI/UX & Product Design",
    shortTitle: "UI/UX Design",
    phase: "STAGE 02 // EXPERIENCE",
    summary:
      "Designing cohesive visual hierarchy, responsive breakpoints, design tokens, and tactile interactive flows anchored around usability.",
    activities: [
      "User experience planning",
      "Interface architecture",
      "Responsive layouts",
      "Design systems",
      "Interaction design",
    ],
    technologies: ["Figma", "Design Tokens", "CSS3", "Tailwind CSS"],
    beamShift: { x: "54%", y: "32%", tilt: "-24deg" },
  },
  {
    id: "architecture",
    index: "03",
    title: "System Architecture",
    shortTitle: "Architecture",
    phase: "STAGE 03 // BLUEPRINT",
    summary:
      "Selecting fit-for-purpose technologies, structuring modular component boundaries, and planning maintainable data and application workflows.",
    activities: [
      "Application architecture",
      "Technology selection",
      "Component structure",
      "System workflows",
      "Scalability considerations",
    ],
    technologies: ["Modular Architecture", "State Design", "API Contracts"],
    beamShift: { x: "68%", y: "34%", tilt: "-18deg" },
  },
  {
    id: "database",
    index: "04",
    title: "Database Engineering",
    shortTitle: "Database",
    phase: "STAGE 04 // PERSISTENCE",
    summary:
      "Modeling relational schemas, cloud document stores, and caching structures to keep application state structured and dependable.",
    activities: [
      "Database modelling",
      "Data structure planning",
      "Relational & NoSQL schema design",
      "Real-time sync workflows",
    ],
    technologies: ["PostgreSQL", "Supabase", "Redis", "Firebase"],
    beamShift: { x: "48%", y: "30%", tilt: "-22deg" },
  },
  {
    id: "backend",
    index: "05",
    title: "Backend Engineering",
    shortTitle: "Backend",
    phase: "STAGE 05 // SERVICES",
    summary:
      "Implementing application business logic, REST API integrations, authentication flows, and third-party service connections such as payment gateways.",
    activities: [
      "Business logic",
      "REST APIs",
      "Authentication integration",
      "Third-party integrations",
    ],
    technologies: ["Node.js", "REST APIs", "Firebase", "Supabase", "Razorpay"],
    beamShift: { x: "64%", y: "38%", tilt: "-19deg" },
  },
  {
    id: "frontend",
    index: "06",
    title: "Frontend Engineering",
    shortTitle: "Frontend",
    phase: "STAGE 06 // CLIENT BUILD",
    summary:
      "Crafting responsive, accessible web and cross-platform mobile interfaces with clean state management and fluid kinetic motion.",
    activities: [
      "Responsive interfaces",
      "Component-driven web UI",
      "Cross-platform mobile UI",
      "Interactive motion & 3D scenes",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Flutter", "React Native"],
    beamShift: { x: "56%", y: "36%", tilt: "-26deg" },
  },
  {
    id: "testing",
    index: "07",
    title: "Software Testing",
    shortTitle: "Testing",
    phase: "STAGE 07 // QUALITY",
    summary:
      "Validating functional behavior, UI layout integrity across devices, API contracts, bug reproduction, and runtime performance prior to release.",
    activities: [
      "Functional testing",
      "UI testing",
      "Integration testing",
      "Bug identification",
      "Performance checks",
    ],
    technologies: ["Functional QA", "Postman", "Responsive Audits", "TypeScript"],
    beamShift: { x: "70%", y: "28%", tilt: "-17deg" },
  },
  {
    id: "deployment",
    index: "08",
    title: "Deployment & Infrastructure",
    shortTitle: "Deployment",
    phase: "STAGE 08 // DELIVERY",
    summary:
      "Configuring servers, containers, automated CI/CD checks, and cloud hosting platforms to publish verified builds into live environments.",
    activities: [
      "Environment & server setup",
      "Containerized packaging",
      "Automated CI/CD pipelines",
      "Cloud & store deployment",
    ],
    technologies: [
      "Linux",
      "VPS",
      "Docker",
      "Vercel",
      "Render",
      "GitHub Actions",
      "CI/CD",
    ],
    beamShift: { x: "52%", y: "26%", tilt: "-23deg" },
  },
  {
    id: "production",
    index: "09",
    title: "Production & Maintenance",
    shortTitle: "Production",
    phase: "STAGE 09 // RELIABILITY",
    summary:
      "Maintaining live stability after launch—resolving reported issues, rolling out iterative updates, and continuously refining product quality.",
    activities: [
      "Production readiness",
      "Application monitoring",
      "Issue resolution",
      "Updates",
      "Maintenance",
      "Continuous improvement",
    ],
    technologies: ["Release Updates", "Issue Triage", "Iterative Refinement"],
    beamShift: { x: "66%", y: "40%", tilt: "-21deg" },
  },
];

export const PRODUCT_DELIVERY_CATEGORIES = [
  "Mobile Applications",
  "Web Platforms",
  "Business Websites",
  "Admin Dashboards",
  "CRM Systems",
  "ERP Systems",
  "Custom Business Software",
  "Management Systems",
  "AI-Powered Applications",
  "Automation Solutions",
  "2D Games",
  "3D Games",
] as const;

export const CONCEPTUAL_PIPELINE_NODES: ConceptualPipelineNode[] = [
  {
    id: "db",
    index: "01",
    label: "DATABASE",
    role: "Structured schema modeling, persistence, and caching.",
    examples: "PostgreSQL · Supabase · Redis · Firebase",
  },
  {
    id: "backend",
    index: "02",
    label: "BACKEND",
    role: "Business logic, authentication, and API endpoints.",
    examples: "Node.js · REST APIs · Auth Services",
  },
  {
    id: "frontend",
    index: "03",
    label: "FRONTEND",
    role: "Responsive UI components, design systems, and state.",
    examples: "React · Next.js · TypeScript · Flutter",
  },
  {
    id: "application",
    index: "04",
    label: "APPLICATION",
    role: "Integrated web, mobile, or desktop user workflows.",
    examples: "Web Apps · Mobile Apps · Dashboards",
  },
  {
    id: "testing",
    index: "05",
    label: "TESTING",
    role: "Functional, UI, integration, and responsive validation.",
    examples: "Functional QA · API Checks · Type & Lint",
  },
  {
    id: "deployment",
    index: "06",
    label: "DEPLOYMENT",
    role: "Automated build pipelines, containers, and cloud hosting.",
    examples: "Docker · GitHub Actions · Vercel · Render · VPS",
  },
  {
    id: "production",
    index: "07",
    label: "PRODUCTION",
    role: "Live user availability, monitoring, updates, and maintenance.",
    examples: "Live Releases · Issue Resolution · Iteration",
  },
];

export const AI_DELIVERY_WORKFLOW = [
  {
    name: "AI Agents",
    role: "Agent-assisted workflows",
    detail:
      "Coordinating multi-step repository tasks, structured code scaffolding, and verification checks.",
  },
  {
    name: "Claude",
    role: "Architecture exploration & code analysis",
    detail:
      "Reviewing complex logic, evaluating system trade-offs, and debugging subtle edge cases.",
  },
  {
    name: "Cursor",
    role: "Code assistance & development productivity",
    detail:
      "Accelerating day-to-day component authoring, refactoring, and contextual codebase edits.",
  },
  {
    name: "Google Antigravity",
    role: "Agent-assisted engineering environment",
    detail:
      "Supporting structured planning, implementation, automated verification, and iterative debugging.",
  },
] as const;

export const GAME_ENGINEERING_DATA = {
  twoD: {
    label: "2D Game Development",
    summary:
      "Interactive 2D mechanics, turn/collision rules, responsive controls, and frame-based animations—explored hands-on through Java offline games integrated inside OGI.",
    pillars: [
      "Game mechanics",
      "Game logic",
      "UI and interactions",
      "Animation",
      "Collision systems",
    ],
  },
  threeD: {
    label: "3D Game Development",
    summary:
      "Real-time spatial environments, pointer/camera interaction, lighting setups, shader/material reflections, and continuous frame loops—explored hands-on with Three.js / WebGL.",
    pillars: [
      "3D environments",
      "Object interaction",
      "Movement and physics",
      "Lighting",
      "Rendering",
      "Game mechanics",
    ],
  },
  personalExperienceStack: [
    { name: "Three.js / WebGL", note: "Hands-on real-time 3D web scenes, lighting & reflections" },
    { name: "Java (2D Games)", note: "Hands-on offline 2D game logic integrated in OGI" },
  ],
  broaderEcosystem: [
    "Unity",
    "Unreal Engine",
    "Godot",
    "Flutter Flame",
    "Blender",
  ],
} as const;
