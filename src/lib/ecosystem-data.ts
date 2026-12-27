export type EcosystemCategoryId =
  | "languages"
  | "frontend"
  | "mobile"
  | "backend"
  | "databases"
  | "infrastructure"
  | "tools";

export interface EcosystemTech {
  id: string;
  name: string;
  tag: string;
  description: string;
}

export interface EcosystemCategory {
  id: EcosystemCategoryId;
  index: string;
  code: string;
  title: string;
  shortTitle: string;
  summary: string;
  technologies: EcosystemTech[];
  beamShift: { x: string; y: string; tilt: string };
}

export const ECOSYSTEM_SECTION_COPY = {
  eyebrow: "05 // INTERACTIVE TECHNOLOGY ECOSYSTEM",
  heading: "TECHNICAL STACK & ARCHITECTURE",
  supportingStatement:
    "Languages, frameworks, databases, infrastructure, and engineering tools arranged as an interconnected ecosystem.",
} as const;

export const ECOSYSTEM_CATEGORIES: EcosystemCategory[] = [
  {
    id: "languages",
    index: "01",
    code: "CORE // LANGUAGES",
    title: "Programming Languages",
    shortTitle: "Languages",
    summary:
      "Core languages used across object-oriented systems, cross-platform mobile apps, scripting, and typed web interfaces.",
    beamShift: { x: "60%", y: "30%", tilt: "-22deg" },
    technologies: [
      {
        id: "java",
        name: "Java",
        tag: "OOP & ANDROID",
        description:
          "Strongly typed object-oriented language applied in core algorithms, desktop systems, and Android application foundations.",
      },
      {
        id: "python",
        name: "Python",
        tag: "AUTOMATION & AI",
        description:
          "Expressive scripting and application language used for automation workflows, voice assistants, and AI-oriented experiments.",
      },
      {
        id: "dart",
        name: "Dart",
        tag: "CLIENT RUNTIME",
        description:
          "Client-optimized, sound-typed language powering Flutter applications with reactive async streams and clean widget trees.",
      },
      {
        id: "javascript",
        name: "JavaScript",
        tag: "WEB RUNTIME",
        description:
          "Dynamic runtime language driving interactive browser experiences, asynchronous API consumption, and modern UI behavior.",
      },
      {
        id: "typescript",
        name: "TypeScript",
        tag: "TYPED ARCHITECTURE",
        description:
          "Typed superset of JavaScript enforcing predictable component contracts, data shapes, and maintainable frontend engineering.",
      },
    ],
  },
  {
    id: "frontend",
    index: "02",
    code: "UI // FRONTEND",
    title: "Frontend Engineering",
    shortTitle: "Frontend",
    summary:
      "Modern browser technologies for responsive layouts, design-token systems, component composition, and interactive interfaces.",
    beamShift: { x: "52%", y: "36%", tilt: "-26deg" },
    technologies: [
      {
        id: "react",
        name: "React",
        tag: "COMPONENT MODEL",
        description:
          "Declarative UI library for structuring reusable components, predictable state flows, and responsive interactive views.",
      },
      {
        id: "nextjs",
        name: "Next.js",
        tag: "APP ARCHITECTURE",
        description:
          "React framework supporting App Router layouts, static optimization, metadata structure, and production web delivery.",
      },
      {
        id: "html5",
        name: "HTML5",
        tag: "SEMANTIC WEB",
        description:
          "Semantic markup foundation supporting accessible document landmarks, structured content, and search clarity.",
      },
      {
        id: "css3",
        name: "CSS3",
        tag: "VISUAL ENGINE",
        description:
          "Modern layout primitives including Grid, Flexbox, container queries, custom tokens, and hardware-accelerated motion.",
      },
      {
        id: "tailwind",
        name: "Tailwind CSS",
        tag: "DESIGN TOKENS",
        description:
          "Utility-first styling architecture paired with CSS custom properties for consistent spacing, responsive control, and themes.",
      },
    ],
  },
  {
    id: "mobile",
    index: "03",
    code: "DEVICES // MOBILE",
    title: "Mobile Engineering",
    shortTitle: "Mobile",
    summary:
      "Cross-platform mobile ecosystems for shipping responsive Android and iOS interfaces with native-feeling motion and device workflows.",
    beamShift: { x: "70%", y: "38%", tilt: "-18deg" },
    technologies: [
      {
        id: "flutter",
        name: "Flutter",
        tag: "CROSS-PLATFORM UI",
        description:
          "Multi-platform UI toolkit used to build production Android and iOS applications from a unified codebase.",
      },
      {
        id: "dart-mobile",
        name: "Dart",
        tag: "APP LOGIC",
        description:
          "Core application language driving Flutter state management, asynchronous data flows, and modular app architecture.",
      },
      {
        id: "react-native",
        name: "React Native",
        tag: "NATIVE BRIDGE",
        description:
          "React-based mobile framework for crafting cross-platform native mobile interfaces with shared JavaScript/TypeScript logic.",
      },
    ],
  },
  {
    id: "backend",
    index: "04",
    code: "SERVICES // BACKEND",
    title: "Backend Technologies",
    shortTitle: "Backend",
    summary:
      "Application service layers, RESTful integration patterns, and cloud-hosted backend platforms connecting client apps to persistent state.",
    beamShift: { x: "64%", y: "28%", tilt: "-20deg" },
    technologies: [
      {
        id: "nodejs",
        name: "Node.js",
        tag: "SERVER RUNTIME",
        description:
          "JavaScript runtime environment used for server-side tooling, build scripts, and lightweight backend services.",
      },
      {
        id: "rest-apis",
        name: "REST APIs",
        tag: "DATA CONTRACTS",
        description:
          "Structured HTTP request/response integration connecting web and mobile interfaces with external and internal services.",
      },
      {
        id: "firebase-backend",
        name: "Firebase",
        tag: "APP PLATFORM",
        description:
          "Cloud application suite supporting authentication flows, cloud messaging, and real-time mobile app integration.",
      },
      {
        id: "supabase-backend",
        name: "Supabase",
        tag: "POSTGRES BaaS",
        description:
          "Open-source backend platform offering Postgres APIs, auth primitives, and real-time data synchronization.",
      },
    ],
  },
  {
    id: "databases",
    index: "05",
    code: "STORAGE // DATABASES",
    title: "Database Technologies",
    shortTitle: "Databases",
    summary:
      "Relational, document, and in-memory data stores chosen according to consistency requirements, query structure, and latency needs.",
    beamShift: { x: "46%", y: "34%", tilt: "-24deg" },
    technologies: [
      {
        id: "postgresql",
        name: "PostgreSQL",
        tag: "RELATIONAL SQL",
        description:
          "Relational database engine suited for structured schemas, data integrity constraints, and analytical SQL queries.",
      },
      {
        id: "supabase-db",
        name: "Supabase Database",
        tag: "MANAGED POSTGRES",
        description:
          "Hosted PostgreSQL environment paired with row-level security concepts and instant client SDK integration.",
      },
      {
        id: "redis",
        name: "Redis",
        tag: "IN-MEMORY STORE",
        description:
          "High-speed key-value store explored for caching patterns, ephemeral state, and low-latency data lookups.",
      },
      {
        id: "firestore",
        name: "Firebase Firestore",
        tag: "DOCUMENT STORE",
        description:
          "Flexible NoSQL document database designed for real-time mobile synchronization and offline-resilient client state.",
      },
    ],
  },
  {
    id: "infrastructure",
    index: "06",
    code: "CLOUD // INFRASTRUCTURE",
    title: "Infrastructure & Deployment",
    shortTitle: "Infrastructure",
    summary:
      "Operating environments, containers, source workflows, and cloud hosting platforms that take tested builds into live production.",
    beamShift: { x: "68%", y: "24%", tilt: "-16deg" },
    technologies: [
      {
        id: "linux",
        name: "Linux",
        tag: "OS & SHELL",
        description:
          "Server operating environment for process management, permissions, networking basics, and automated scripts.",
      },
      {
        id: "docker",
        name: "Docker",
        tag: "CONTAINERS",
        description:
          "Containerization tooling used to package applications and dependencies into reproducible runtime environments.",
      },
      {
        id: "vps",
        name: "VPS",
        tag: "CLOUD SERVERS",
        description:
          "Virtual private server configuration covering domain mapping, reverse proxies, and environment setup.",
      },
      {
        id: "git",
        name: "Git",
        tag: "VERSION CONTROL",
        description:
          "Distributed version control supporting clean commit history, feature branching, and safe collaboration.",
      },
      {
        id: "github-infra",
        name: "GitHub",
        tag: "CODE HOSTING",
        description:
          "Repository platform for pull-request workflows, issue tracking, and static/Pages hosting.",
      },
      {
        id: "github-actions",
        name: "GitHub Actions",
        tag: "AUTOMATION",
        description:
          "Workflow automation pipelines executing typechecks, builds, and deployment steps on repository events.",
      },
      {
        id: "cicd",
        name: "CI/CD",
        tag: "DELIVERY PIPELINE",
        description:
          "Continuous integration and deployment practices ensuring verified, repeatable production releases.",
      },
      {
        id: "vercel",
        name: "Vercel",
        tag: "FRONTEND CLOUD",
        description:
          "Cloud deployment platform optimized for Next.js previews, edge routing, and automated Git deployments.",
      },
      {
        id: "render",
        name: "Render",
        tag: "MANAGED HOSTING",
        description:
          "Cloud hosting platform for deploying web services, background workers, and managed environments.",
      },
    ],
  },
  {
    id: "tools",
    index: "07",
    code: "WORKFLOW // DEV TOOLS",
    title: "Development Tools",
    shortTitle: "Dev Tools",
    summary:
      "Daily engineering environment covering code editors, mobile emulators, API inspection, collaboration, and interface prototyping.",
    beamShift: { x: "56%", y: "40%", tilt: "-25deg" },
    technologies: [
      {
        id: "vscode",
        name: "VS Code",
        tag: "CODE EDITOR",
        description:
          "Primary development environment configured with TypeScript diagnostics, linting, debugging, and Git integration.",
      },
      {
        id: "android-studio",
        name: "Android Studio",
        tag: "MOBILE IDE",
        description:
          "Native mobile IDE and emulator suite used for Android builds, device profiling, and Flutter/Kotlin debugging.",
      },
      {
        id: "postman",
        name: "Postman",
        tag: "API TESTING",
        description:
          "HTTP client workspace for inspecting REST endpoints, validating payloads, and organizing request collections.",
      },
      {
        id: "github-tools",
        name: "GitHub",
        tag: "COLLABORATION",
        description:
          "Daily engineering hub for repository management, code reviews, and release coordination.",
      },
      {
        id: "figma",
        name: "Figma",
        tag: "UI PROTOTYPING",
        description:
          "Interface design and layout inspection tool bridging design systems, spacing specs, and frontend implementation.",
      },
    ],
  },
];

export interface RelationshipStage {
  step: string;
  layer: string;
  technologies: string;
  detail: string;
}

export interface TechnologyRelationshipFlow {
  id: "web-stack" | "mobile-stack" | "delivery-loop";
  label: string;
  title: string;
  note: string;
  stages: RelationshipStage[];
}

export const ILLUSTRATIVE_RELATIONSHIP_FLOWS: TechnologyRelationshipFlow[] = [
  {
    id: "web-stack",
    label: "Web Stack Flow",
    title: "Frontend → Backend → Database → Infrastructure → Deployment",
    note: "Illustrative architectural relationship showing how web interface layers connect through services, persistent storage, and production hosting.",
    stages: [
      {
        step: "01",
        layer: "Frontend",
        technologies: "React · Next.js · TypeScript · Tailwind CSS",
        detail:
          "Renders responsive UI views, enforces client state contracts, and handles user interactions.",
      },
      {
        step: "02",
        layer: "Backend",
        technologies: "Node.js · REST APIs · Supabase",
        detail:
          "Exposes structured endpoints, validates incoming requests, and coordinates business rules.",
      },
      {
        step: "03",
        layer: "Database",
        technologies: "PostgreSQL · Redis",
        detail:
          "Persists relational domain records in PostgreSQL while Redis supports fast ephemeral caching.",
      },
      {
        step: "04",
        layer: "Infrastructure",
        technologies: "Linux · Docker · GitHub Actions · CI/CD",
        detail:
          "Packages runtime environments consistently and automates build verification before release.",
      },
      {
        step: "05",
        layer: "Deployment",
        technologies: "Vercel · Render · VPS",
        detail:
          "Publishes verified builds onto managed cloud platforms or configured virtual servers.",
      },
    ],
  },
  {
    id: "mobile-stack",
    label: "Mobile Delivery Flow",
    title: "Flutter → Firebase → APIs → Application Deployment",
    note: "Illustrative mobile engineering relationship showing how cross-platform client apps integrate cloud services, APIs, and store/build delivery.",
    stages: [
      {
        step: "01",
        layer: "Flutter & Dart",
        technologies: "Flutter · Dart · Android Studio",
        detail:
          "Builds responsive cross-platform mobile interfaces and manages local application state.",
      },
      {
        step: "02",
        layer: "Firebase",
        technologies: "Firebase · Firebase Firestore",
        detail:
          "Handles mobile authentication state, real-time document sync, and cloud notifications.",
      },
      {
        step: "03",
        layer: "APIs",
        technologies: "REST APIs · Postman · Supabase",
        detail:
          "Connects mobile clients to external services and backend endpoints tested via Postman.",
      },
      {
        step: "04",
        layer: "Application Deployment",
        technologies: "GitHub · GitHub Actions · CI/CD",
        detail:
          "Automates release checks, signing artifacts, and shipping verified mobile builds.",
      },
    ],
  },
  {
    id: "delivery-loop",
    label: "Engineering Workflow",
    title: "Design → Implementation → Verification → Production",
    note: "Illustrative daily engineering loop connecting interface design tools, editors, API testing, and automated deployment.",
    stages: [
      {
        step: "01",
        layer: "Design & Spec",
        technologies: "Figma · HTML5 · CSS3",
        detail:
          "Translates visual layouts, spacing tokens, and interaction states into structured specs.",
      },
      {
        step: "02",
        layer: "Implementation",
        technologies: "VS Code · TypeScript · Python · Java",
        detail:
          "Authors modular, type-checked application code and automation scripts.",
      },
      {
        step: "03",
        layer: "API & Version Control",
        technologies: "Postman · Git · GitHub",
        detail:
          "Validates endpoint contracts and tracks changes cleanly across branches.",
      },
      {
        step: "04",
        layer: "CI/CD & Hosting",
        technologies: "Docker · GitHub Actions · Vercel · Render",
        detail:
          "Runs automated build checks and ships containers or static bundles reliably.",
      },
    ],
  },
];
