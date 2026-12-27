export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceDeliverable {
  title: string;
  detail: string;
}

export interface ServiceOffering {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  heroSummary: string;
  overview: string;
  idealFor: string[];
  capabilities: string[];
  deliverables: ServiceDeliverable[];
  technologies: string[];
  relatedProjectSlugs: string[];
  relatedInsightSlugs: string[];
  enquiryCategory: string;
  faqs: ServiceFaqItem[];
}

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    slug: "mobile-app-development",
    title: "Mobile App Development Services",
    shortTitle: "Mobile App Development",
    eyebrow: "SERVICE 01 · ANDROID & CROSS-PLATFORM",
    seoTitle: "Mobile App Development Services | Sudhanshu Shekhar — Software Engineer",
    seoDescription:
      "End-to-end mobile application engineering by Sudhanshu Shekhar in Bengaluru & India using Flutter, Dart, React Native, Firebase, and REST APIs for startups and businesses.",
    keywords: [
      "Mobile App Development India",
      "Mobile App Development Bengaluru",
      "Hire Mobile App Developer",
      "Business Mobile Application Development",
      "Custom Android Application",
      "Cross Platform App Development",
    ],
    heroSummary:
      "Production-focused mobile applications engineered for consumer commerce, bookings, workforce workflows, and operations.",
    overview:
      "Working across food delivery, grocery commerce, multi-category marketplaces, job portals, and business calling workflows, I engineer structured mobile applications with clear state architecture, responsive UI, authentication, and backend API integration.",
    idealFor: [
      "Startups launching Android or cross-platform MVP applications",
      "Local and growing businesses digitizing ordering or booking workflows",
      "Teams replacing spreadsheets with field-ready mobile apps",
      "Founders needing clean product UI connected to scalable APIs",
    ],
    capabilities: [
      "Cross-platform Flutter and React Native UI engineering",
      "Authentication flows with Firebase, Supabase, or REST tokens",
      "Real-time order, booking, and job status tracking",
      "Push notifications, offline resilience, and form validation",
      "Admin dashboard and backend database integration",
    ],
    deliverables: [
      {
        title: "Structured Application Architecture",
        detail: "Modular screen navigation, state management, and predictable API service layers.",
      },
      {
        title: "Responsive Mobile UI System",
        detail: "Adaptive layouts tested across compact smartphones and large-screen Android devices.",
      },
      {
        title: "Backend & Data Synchronization",
        detail: "Clean REST API contracts, database persistence, and secure role-based user flows.",
      },
    ],
    technologies: ["Flutter", "Dart", "React Native", "Firebase", "Supabase", "REST APIs", "Android Studio"],
    relatedProjectSlugs: ["yummyra", "sainikmart", "aruzcon", "employment-rojgar", "calling-agent-app"],
    relatedInsightSlugs: [
      "choosing-flutter-vs-react-native-for-startups",
      "how-custom-erp-software-streamlines-operations",
    ],
    enquiryCategory: "Mobile App Development",
    faqs: [
      {
        question: "Which platforms can be targeted for a business mobile application?",
        answer:
          "Cross-platform builds using Flutter or React Native target Android and iOS from a shared codebase, prioritizing Android release pipelines when rapid startup rollout is needed.",
      },
      {
        question: "Can the mobile application include an admin web dashboard?",
        answer:
          "Yes. Mobile applications are routinely paired with a Next.js or React admin portal connected to the same backend and database layer for managing orders, users, and listings.",
      },
      {
        question: "Do you work on existing mobile apps that need fixes or new modules?",
        answer:
          "Yes. Existing codebases can be audited, refactored for performance and stability, or extended with new features and API integrations.",
      },
    ],
  },
  {
    slug: "flutter-app-development",
    title: "Flutter App Development",
    shortTitle: "Flutter App Development",
    eyebrow: "SERVICE 02 · DART & FLUTTER ENGINEERING",
    seoTitle: "Flutter App Development | Hire Flutter Software Engineer — Sudhanshu Shekhar",
    seoDescription:
      "Cross-platform Flutter and Dart application engineering by Sudhanshu Shekhar for commerce, SaaS, healthcare, and 2D interactive mobile experiences.",
    keywords: [
      "Flutter App Development",
      "Flutter Developer for Hire",
      "Hire Flutter Developer",
      "Dart Mobile Engineer",
      "Flutter Firebase App Development",
    ],
    heroSummary:
      "High-craft Flutter and Dart applications combining smooth 60fps UI, clean state separation, and production backend integration.",
    overview:
      "Flutter enables unified visual consistency across devices without maintaining fragmented mobile codebases. Having engineered consumer apps, utility systems, and puzzle game experiences with Flutter & Dart, I focus on maintainable widget architecture and reliable data synchronization.",
    idealFor: [
      "Startups seeking one codebase for Android and iOS",
      "Commerce, delivery, and service booking applications",
      "Interactive mobile products and 2D Flutter Flame games",
      "Businesses upgrading legacy hybrid mobile apps",
    ],
    capabilities: [
      "Custom Flutter widget libraries and theme systems",
      "Clean state architecture and modular feature folders",
      "Firebase Auth, Firestore, Cloud Messaging, and storage wiring",
      "REST API integration with pagination, caching, and error states",
      "2D gameplay mechanics and animation using Flutter Flame",
    ],
    deliverables: [
      {
        title: "Cross-Platform Flutter Codebase",
        detail: "Strongly typed Dart architecture organized cleanly by feature, state, and service layer.",
      },
      {
        title: "Design-Accurate Interface",
        detail: "Adaptive dark/light themes, custom transitions, and responsive touch targets.",
      },
      {
        title: "Production Build Pipeline",
        detail: "Release-ready Android APK/AAB configurations and structured environment handling.",
      },
    ],
    technologies: ["Flutter", "Dart", "Flutter Flame", "Firebase", "REST APIs", "Android Studio", "GitHub Actions"],
    relatedProjectSlugs: ["libsoar", "yummyra", "flashdrop", "liquid-sort", "kisan-app"],
    relatedInsightSlugs: [
      "choosing-flutter-vs-react-native-for-startups",
      "designing-2d-and-3d-interactive-games-for-mobile-and-web",
    ],
    enquiryCategory: "Mobile App Development",
    faqs: [
      {
        question: "Why choose Flutter for startup mobile apps?",
        answer:
          "Flutter renders consistently across Android and iOS hardware, accelerates UI iteration, and keeps business logic unified in typed Dart code.",
      },
      {
        question: "Can Flutter connect to PostgreSQL or custom Node.js APIs instead of Firebase?",
        answer:
          "Yes. Flutter integrates cleanly with custom Node.js REST APIs, Supabase, or PostgreSQL backends as well as Firebase services.",
      },
    ],
  },
  {
    slug: "web-development",
    title: "Website Development Services",
    shortTitle: "Website Development",
    eyebrow: "SERVICE 03 · MODERN WEB & SEO ARCHITECTURE",
    seoTitle: "Website Development Services Bengaluru & India | Sudhanshu Shekhar",
    seoDescription:
      "Fast, responsive, SEO-ready business websites and custom web platforms engineered with Next.js, React, TypeScript, and Tailwind CSS by Sudhanshu Shekhar.",
    keywords: [
      "Website Development Services",
      "Website Developer Bengaluru",
      "Business Website Development",
      "Custom Website Development",
      "Next.js Developer India",
      "Hire Website Developer",
    ],
    heroSummary:
      "Custom-engineered websites built for brand credibility, responsive clarity, clean semantics, and organic search performance.",
    overview:
      "Rather than relying on generic templates, I engineer bespoke web experiences using semantic HTML, Next.js, React, TypeScript, and refined motion systems so businesses stand out online and convert visitors into direct enquiries.",
    idealFor: [
      "Founders, startups, and studios needing a credible digital presence",
      "Businesses replacing slow legacy websites with Next.js",
      "Service providers focused on Google organic visibility and lead capture",
      "Product teams launching high-clarity marketing sites",
    ],
    capabilities: [
      "Responsive layout engineering from 320px mobile to 1920px desktop",
      "Technical SEO: clean headings, metadata, JSON-LD, sitemap, and Core Web Vitals",
      "Dark and light design systems with accessible contrast",
      "Resend transactional contact forms with validation and anti-spam protection",
      "Deployment to Vercel, VPS, Docker, or Render",
    ],
    deliverables: [
      {
        title: "Custom Frontend Engineering",
        detail: "Accessible TypeScript components styled cleanly without bloated page-builder overhead.",
      },
      {
        title: "Search & Indexing Foundation",
        detail: "Canonical tags, Open Graph cards, structured schema, and fast static route rendering.",
      },
      {
        title: "Enquiry & Lead Capture Flow",
        detail: "Validated contact workflows connected reliably to email notification pipelines.",
      },
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML5", "CSS3", "Vercel"],
    relatedProjectSlugs: ["glowdew", "libsoar", "flashdrop"],
    relatedInsightSlugs: [
      "nextjs-seo-technical-checklist-for-service-websites",
      "from-idea-to-production-software-architecture-guide",
    ],
    enquiryCategory: "Website Development",
    faqs: [
      {
        question: "Are the websites built with SEO and Google indexing in mind?",
        answer:
          "Yes. Every website is built with semantic HTML hierarchy, unique page metadata, clean canonical URLs, JSON-LD schema, and mobile-first responsiveness.",
      },
      {
        question: "Do you deploy and configure custom domains too?",
        answer:
          "Yes. I assist with production deployment on Vercel, Render, or Linux VPS environments along with SSL and DNS setup.",
      },
    ],
  },
  {
    slug: "web-application-development",
    title: "Web Application Development",
    shortTitle: "Web App Development",
    eyebrow: "SERVICE 04 · FULL-STACK SAAS & PORTALS",
    seoTitle: "Web Application Development India | React & Next.js Software Engineer",
    seoDescription:
      "Scalable web applications, portals, and SaaS dashboards engineered with React, Next.js, TypeScript, Node.js, PostgreSQL, Supabase, and Redis.",
    keywords: [
      "Web Application Development India",
      "SaaS Application Development",
      "Hire React Developer",
      "Hire Next.js Developer",
      "Hire Web Application Developer",
      "Web Portal Development",
    ],
    heroSummary:
      "Interactive, database-backed web applications designed for multi-role portals, operational software, and digital platforms.",
    overview:
      "From library resource systems like LibSoar to recruitment portals and operational web dashboards, I engineer structured frontend and backend layers with relational schema modeling, clean API boundaries, and predictable deployment workflows.",
    idealFor: [
      "Startups building SaaS MVPs or internal operational portals",
      "Organizations moving manual browser or sheet workflows into a web platform",
      "Multi-role platforms requiring authentication, search, and reporting",
    ],
    capabilities: [
      "Next.js & React TypeScript frontend architecture",
      "Node.js REST API engineering and role-based access control",
      "PostgreSQL and Supabase relational database design",
      "Redis caching and fast search/filtering experiences",
      "Automated CI/CD deployment and containerization with Docker",
    ],
    deliverables: [
      {
        title: "End-to-End Portal Architecture",
        detail: "Structured frontend views paired with clean API endpoints and validation rules.",
      },
      {
        title: "Relational Data Model",
        detail: "Indexed PostgreSQL tables, migrations, and clear foreign-key integrity.",
      },
      {
        title: "Production Hosting Setup",
        detail: "Environment configuration, SSL deployment, and CI/CD build verification.",
      },
    ],
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Supabase", "Redis", "Docker"],
    relatedProjectSlugs: ["libsoar", "employment-rojgar", "milkosys", "medical-billing-erp"],
    relatedInsightSlugs: [
      "from-idea-to-production-software-architecture-guide",
      "how-custom-erp-software-streamlines-operations",
    ],
    enquiryCategory: "Custom Software Development",
    faqs: [
      {
        question: "What stack do you use for full-stack web applications?",
        answer:
          "Typically Next.js, React, and TypeScript on the frontend, paired with Node.js REST APIs, PostgreSQL or Supabase for relational persistence, and Redis when caching is needed.",
      },
      {
        question: "Can existing web portals be integrated with third-party services?",
        answer:
          "Yes. REST APIs, email providers like Resend, cloud storage, and payment or notification integrations can be wired directly into the application workflow.",
      },
    ],
  },
  {
    slug: "ecommerce-development",
    title: "E-Commerce App & Website Development",
    shortTitle: "E-Commerce Development",
    eyebrow: "SERVICE 05 · DIGITAL COMMERCE PLATFORMS",
    seoTitle: "E-Commerce App & Website Development | Sudhanshu Shekhar — Software Engineer",
    seoDescription:
      "Custom e-commerce apps and storefronts for grocery, retail, jewellery, food ordering, and multi-category commerce built with Flutter, Next.js, and Node.js.",
    keywords: [
      "Hire E-commerce Developer",
      "E-commerce App Development",
      "E-commerce Website Development",
      "Grocery App Development",
      "Food Delivery App Development",
    ],
    heroSummary:
      "Frictionless digital commerce applications across food delivery, grocery shopping, retail drops, and dual-category marketplaces.",
    overview:
      "Having worked on consumer commerce applications such as Yummyra (food delivery), SainikMart (grocery shopping), FlashDrop (e-commerce), and Aruzcon (jewellery & medicine booking), I design shopping experiences focused on catalog clarity, cart precision, and order visibility.",
    idealFor: [
      "Retail stores launching branded mobile or web storefronts",
      "Local food delivery and grocery aggregators",
      "Niche D2C and booking-based commerce businesses",
    ],
    capabilities: [
      "Fast catalog browsing, category filters, and variant selection",
      "Cart state synchronization and checkout workflow engineering",
      "Order lifecycle tracking and admin inventory controls",
      "Customer accounts, saved addresses, and order history",
      "Responsive storefront UI optimized for mobile buyers",
    ],
    deliverables: [
      {
        title: "Buyer Web or Mobile Experience",
        detail: "Clean discovery, product showcase, cart management, and checkout UI.",
      },
      {
        title: "Merchant Order & Catalog Panel",
        detail: "Structured administrative interface for stock updates, pricing, and fulfillment.",
      },
      {
        title: "Scalable Commerce Schema",
        detail: "Database tables engineered for products, variants, orders, and status transitions.",
      },
    ],
    technologies: ["Next.js", "Flutter", "React Native", "TypeScript", "Node.js", "PostgreSQL", "Firebase"],
    relatedProjectSlugs: ["flashdrop", "sainikmart", "yummyra", "aruzcon", "glowdew"],
    relatedInsightSlugs: [
      "ecommerce-app-architecture-for-growing-brands",
      "choosing-flutter-vs-react-native-for-startups",
    ],
    enquiryCategory: "E-commerce Application",
    faqs: [
      {
        question: "Do you build both mobile e-commerce apps and web storefronts?",
        answer:
          "Yes. Depending on your audience, we can start with a fast Next.js web store, a Flutter mobile application, or a unified system sharing the same product and order backend.",
      },
      {
        question: "Can custom business rules like local delivery zones or booking slots be added?",
        answer:
          "Yes. Custom software architecture makes it straightforward to model delivery windows, slot bookings, or dual-service workflows like Aruzcon.",
      },
    ],
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    eyebrow: "SERVICE 06 · TAILORED BUSINESS PLATFORMS",
    seoTitle: "Custom Software Development India | Sudhanshu Shekhar — Software Engineer",
    seoDescription:
      "Tailored software applications built around your exact business operations—inventory, billing, learning management, restaurant ops, and industry workflows.",
    keywords: [
      "Custom Software Development",
      "Custom Application Development",
      "Software Project Development Services",
      "End-to-End Software Development",
      "Software Development for Small Businesses",
    ],
    heroSummary:
      "Bespoke software engineered when off-the-shelf tools force awkward workarounds across your daily operations.",
    overview:
      "Every business operates with unique approvals, pricing rules, billing formats, and reporting needs. Across projects like MilkoSys, Medical Billing ERP, LibSoar, and Restaurant Management System, I translate complex operational workflows into clean, reliable custom software.",
    idealFor: [
      "Growing businesses outgrowing spreadsheets and fragmented tools",
      "Industry teams needing bespoke billing, stock, or dispatch flows",
      "Organizations wanting full ownership of their software architecture",
    ],
    capabilities: [
      "Requirements discovery and business workflow modeling",
      "Role-based access permissions for staff, managers, and operators",
      "PostgreSQL schema design and transactional integrity",
      "Invoice generation, ledger calculation, and audit trails",
      "Long-term maintainability and Linux/VPS/Docker deployment",
    ],
    deliverables: [
      {
        title: "Workflow-Aligned Software",
        detail: "Interfaces and rules shaped directly around how your team actually operates.",
      },
      {
        title: "Clean Schema & API Documentation",
        detail: "Transparent relational structure so your software remains easy to extend.",
      },
      {
        title: "Deployment & Handover",
        detail: "Hosted production setup with source repository documentation.",
      },
    ],
    technologies: ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "Python", "Docker", "Linux"],
    relatedProjectSlugs: ["milkosys", "medical-billing-erp", "restaurant-management-system", "libsoar"],
    relatedInsightSlugs: [
      "from-idea-to-production-software-architecture-guide",
      "how-custom-erp-software-streamlines-operations",
    ],
    enquiryCategory: "Custom Software Development",
    faqs: [
      {
        question: "How is custom software scoped before engineering starts?",
        answer:
          "We begin with a clear discovery phase mapping user roles, key entities, screen flows, and critical deliverables before writing implementation code.",
      },
      {
        question: "Is the source code maintainable by an internal team later?",
        answer:
          "Yes. Projects use standard TypeScript, React/Next.js, Flutter, Node.js, and PostgreSQL conventions with clear folder boundaries.",
      },
    ],
  },
  {
    slug: "erp-software-development",
    title: "ERP Software Development",
    shortTitle: "ERP Software",
    eyebrow: "SERVICE 07 · ENTERPRISE RESOURCE PLANNING",
    seoTitle: "ERP Software Development | Custom ERP Engineer — Sudhanshu Shekhar",
    seoDescription:
      "Custom ERP systems, medical billing ERP, dairy & inventory management, and enterprise reporting dashboards engineered by Sudhanshu Shekhar.",
    keywords: [
      "ERP Software Development",
      "Custom ERP Development",
      "Hire ERP Developer",
      "Healthcare Billing ERP",
      "Inventory and Billing Software Development",
    ],
    heroSummary:
      "Unified ERP platforms connecting billing, stock inventory, supplier records, staff roles, and operational reporting.",
    overview:
      "From healthcare billing workflows in Medical Billing ERP to agricultural supply operations in MilkoSys and Kisan workflows, I engineer domain-specific ERP interfaces backed by structured relational databases and accurate state calculations.",
    idealFor: [
      "Clinics, pharmacies, and medical centers requiring billing & stock ERP",
      "Distributors, dairy, and retail networks tracking stock and payouts",
      "SMEs consolidating billing, inventory, and staff portals",
    ],
    capabilities: [
      "Billing and invoice modules with tax, discount, and ledger clarity",
      "Batch/inventory tracking and low-stock alert workflows",
      "Multi-branch or multi-role staff access dashboards",
      "Structured CSV/printable reporting interfaces",
      "Transactional PostgreSQL data modeling",
    ],
    deliverables: [
      {
        title: "Role-Based ERP Dashboard",
        detail: "Fast operational tables, keyboard-friendly forms, and clear daily summaries.",
      },
      {
        title: "Billing & Inventory Engine",
        detail: "Reliable arithmetic, validation guards, and clear audit histories.",
      },
      {
        title: "Secure Production Environment",
        detail: "Isolated database backups, VPS/cloud hosting, and access controls.",
      },
    ],
    technologies: ["React", "Next.js", "TypeScript", "PostgreSQL", "Node.js", "Redis", "Docker"],
    relatedProjectSlugs: ["medical-billing-erp", "milkosys", "restaurant-management-system"],
    relatedInsightSlugs: [
      "how-custom-erp-software-streamlines-operations",
      "database-design-fundamentals-postgresql-redis-firebase",
    ],
    enquiryCategory: "ERP / CRM Software",
    faqs: [
      {
        question: "Why build a custom ERP instead of buying generic enterprise software?",
        answer:
          "Generic ERP suites often impose steep per-seat licensing fees and rigid workflows. Custom ERP fits your exact billing, inventory, and regional operational model without excess bloat.",
      },
      {
        question: "Can data from existing spreadsheets be imported cleanly?",
        answer:
          "Yes. Onboarding scripts can map and validate historical product, customer, or inventory records into the new relational database.",
      },
    ],
  },
  {
    slug: "crm-software-development",
    title: "CRM Software Development",
    shortTitle: "CRM Software",
    eyebrow: "SERVICE 08 · LEADS, CALLING & PIPELINE SYSTEMS",
    seoTitle: "CRM Software Development | Hire CRM Software Engineer — Sudhanshu Shekhar",
    seoDescription:
      "Custom CRM platforms, calling agent management workflows, lead tracking pipelines, and sales dashboards engineered with React, Next.js, Flutter, and PostgreSQL.",
    keywords: [
      "CRM Software Development",
      "Hire CRM Developer",
      "Custom CRM Application",
      "Lead Management Software Development",
      "Calling Agent CRM",
    ],
    heroSummary:
      "Purpose-built CRM pipelines and agent management applications designed around real follow-ups, call logs, and team visibility.",
    overview:
      "Off-the-shelf CRMs frequently clutter sales and support teams with unused tabs. Drawing on experience building calling agent management workflows and business portals, I engineer focused CRM interfaces that keep follow-ups fast and structured.",
    idealFor: [
      "Inside sales and tele-calling teams managing structured follow-ups",
      "Service businesses tracking enquiries from capture to closure",
      "Founders wanting unified mobile + web CRM visibility",
    ],
    capabilities: [
      "Lead capture forms wired directly into CRM pipelines",
      "Agent assignment, call outcome logging, and follow-up reminders",
      "Pipeline stage views and manager activity overviews",
      "Webhooks and automated email alerts via Resend or APIs",
    ],
    deliverables: [
      {
        title: "Lead & Pipeline Workspace",
        detail: "Fast filtering by stage, agent, date, and follow-up priority.",
      },
      {
        title: "Mobile & Web Agent Access",
        detail: "Responsive dashboards and field-ready mobile interfaces where required.",
      },
      {
        title: "Automated Notifications",
        detail: "Instant lead alerts and status triggers connected to your communication stack.",
      },
    ],
    technologies: ["Next.js", "React", "Flutter", "TypeScript", "PostgreSQL", "Supabase", "REST APIs"],
    relatedProjectSlugs: ["calling-agent-app", "employment-rojgar"],
    relatedInsightSlugs: [
      "how-custom-erp-software-streamlines-operations",
      "from-idea-to-production-software-architecture-guide",
    ],
    enquiryCategory: "ERP / CRM Software",
    faqs: [
      {
        question: "Can a custom CRM connect directly to my website contact form?",
        answer:
          "Yes. Website enquiries can flow directly into your CRM lead queue, trigger confirmation emails, and assign follow-up ownership automatically.",
      },
    ],
  },
  {
    slug: "ai-automation",
    title: "AI Integration & Workflow Automation",
    shortTitle: "AI & Automation",
    eyebrow: "SERVICE 09 · VOICE ASSISTANTS & WORKFLOW AUTOMATION",
    seoTitle: "AI Integration & Workflow Automation | Sudhanshu Shekhar — Software Engineer",
    seoDescription:
      "Practical AI integrations, desktop/voice automation tools, and LLM API workflows engineered by Sudhanshu Shekhar without hype.",
    keywords: [
      "AI Automation",
      "AI Integration Software Engineer",
      "Workflow Automation Developer",
      "Python Automation Engineer",
      "Voice Assistant Software",
    ],
    heroSummary:
      "Practical automation tools, LLM API integrations, and voice-driven utilities built to remove repetitive manual work.",
    overview:
      "Building on automation experiences such as OGI / JARVIS Voice Assistant in Python alongside modern LLM-assisted software workflows, I integrate established AI APIs and deterministic automation scripts into real business software where measurable efficiency exists.",
    idealFor: [
      "Teams automating repetitive data sorting, alerts, or reporting",
      "Web and mobile apps integrating structured AI assistance features",
      "Founders building practical productivity or internal agent tools",
    ],
    capabilities: [
      "LLM API integration with structured output parsing and safeguards",
      "Python automation scripts and voice/command interfaces",
      "Webhook-triggered workflows and automated email pipelines",
      "Rate limiting, validation, and human-in-the-loop controls",
    ],
    deliverables: [
      {
        title: "Integrated Automation Module",
        detail: "Clean backend endpoints or scripts connecting triggers, APIs, and destinations.",
      },
      {
        title: "Reliable Fallback Handling",
        detail: "Validation and deterministic error paths so automation fails safely.",
      },
    ],
    technologies: ["Python", "Node.js", "TypeScript", "REST APIs", "Next.js", "PostgreSQL"],
    relatedProjectSlugs: ["ogi-jarvis", "calling-agent-app"],
    relatedInsightSlugs: [
      "ai-assisted-engineering-practical-software-workflows",
      "from-idea-to-production-software-architecture-guide",
    ],
    enquiryCategory: "AI Automation",
    faqs: [
      {
        question: "Do you train custom foundation AI models from scratch?",
        answer:
          "No. I focus on software engineering: integrating proven LLM APIs, building voice/automation scripts, and engineering reliable agentic application workflows.",
      },
    ],
  },
  {
    slug: "game-development",
    title: "2D & 3D Game Development",
    shortTitle: "Game Development",
    eyebrow: "SERVICE 10 · INTERACTIVE & GAME ENGINEERING",
    seoTitle: "2D & 3D Game Development Services | Sudhanshu Shekhar — Software Engineer",
    seoDescription:
      "2D mobile puzzle games and interactive 3D browser environments using Flutter Flame, React Three Fiber, Three.js, Unity, and Godot.",
    keywords: [
      "Game Development Services",
      "2D Puzzle Game Development",
      "Flutter Flame Game Developer",
      "Three.js Interactive 3D Developer",
      "3D Web Experience Developer",
    ],
    heroSummary:
      "Responsive 2D mobile puzzle games and real-time interactive 3D web experiences engineered for smooth frame pacing.",
    overview:
      "Combining software engineering discipline with creative physics, shaders, and interactive state rules—demonstrated in projects like the Liquid Sort puzzle game and this portfolio's real-time Three.js environment—I build engaging interactive games and 3D showcases.",
    idealFor: [
      "Mobile puzzle, logic, and casual 2D game concepts",
      "Brands wanting interactive Three.js 3D product showcases on the web",
      "Cross-platform prototypes testing core game loops quickly",
    ],
    capabilities: [
      "Game loop state management, level progression, and undo/hint mechanics",
      "Smooth animations, particle feedback, and touch-friendly controls",
      "Real-time WebGL / Three.js & React Three Fiber lighting and shaders",
      "Performance tuning to maintain crisp frame rates on mobile devices",
    ],
    deliverables: [
      {
        title: "Playable Game Build",
        detail: "Complete core loop, level progression, sound/haptic hooks, and UI screens.",
      },
      {
        title: "WebGL / 3D Interactive Scene",
        detail: "Single-context 3D scene optimized with adaptive quality and fallback handling.",
      },
    ],
    technologies: ["Flutter Flame", "Dart", "Three.js", "React Three Fiber", "Unity", "Godot"],
    relatedProjectSlugs: ["liquid-sort"],
    relatedInsightSlugs: [
      "designing-2d-and-3d-interactive-games-for-mobile-and-web",
    ],
    enquiryCategory: "Game Development",
    faqs: [
      {
        question: "What types of games or 3D experiences do you take on?",
        answer:
          "2D logic/puzzle mobile games (such as Liquid Sort), casual mobile games, and interactive 3D web experiences powered by Three.js / React Three Fiber.",
      },
    ],
  },
  {
    slug: "business-management-software",
    title: "Business Management Software",
    shortTitle: "Business Software",
    eyebrow: "SERVICE 11 · ADMIN DASHBOARDS & OPERATIONS",
    seoTitle: "Business Management Software & Admin Dashboards | Sudhanshu Shekhar",
    seoDescription:
      "Centralized admin dashboards, hospitality POS/management, inventory, and team portals engineered for clarity and speed.",
    keywords: [
      "Business Management Software",
      "Admin Dashboard Development",
      "Restaurant Management Software",
      "Inventory Management System",
      "Management Software Engineer",
    ],
    heroSummary:
      "Clarity-first management software turning fragmented spreadsheets, billing sheets, and manual logs into one reliable dashboard.",
    overview:
      "Built for day-to-day operational speed across hospitality, supply chains, libraries, and clinics, my management dashboards focus on clean data tables, dependable validation, fast filtering, and mobile-accessible oversight.",
    idealFor: [
      "Restaurants, retail outlets, and local institutions",
      "Operations teams tracking inventory, orders, and staff actions",
      "Founders needing clean executive KPI summaries without visual clutter",
    ],
    capabilities: [
      "Multi-role admin interfaces and staff workflow permissions",
      "Inventory, order, table, or resource state tracking",
      "Fast server-backed search, pagination, and CSV export",
      "Reliable PostgreSQL + Redis data architecture",
    ],
    deliverables: [
      {
        title: "Operational Admin Web Portal",
        detail: "Focused workspaces for managers, cashiers, and administrators.",
      },
      {
        title: "Clean Data & Backup Discipline",
        detail: "Structured database migrations and repeatable deployment scripts.",
      },
    ],
    technologies: ["Next.js", "React", "TypeScript", "PostgreSQL", "Node.js", "Redis", "Tailwind CSS"],
    relatedProjectSlugs: ["restaurant-management-system", "libsoar", "milkosys", "medical-billing-erp"],
    relatedInsightSlugs: [
      "how-custom-erp-software-streamlines-operations",
      "database-design-fundamentals-postgresql-redis-firebase",
    ],
    enquiryCategory: "ERP / CRM Software",
    faqs: [
      {
        question: "Can multiple staff roles have restricted permissions in the dashboard?",
        answer:
          "Yes. Role-based permission layers control whether operators, cashiers, or administrators can edit pricing, delete records, or export reports.",
      },
    ],
  },
  {
    slug: "software-consulting",
    title: "Software Consulting & Technical Architecture",
    shortTitle: "Software Consulting",
    eyebrow: "SERVICE 12 · ARCHITECTURE, AUDITS & MVP ROADMAPS",
    seoTitle: "Software Consulting & Architecture | Freelance Engineer — Sudhanshu Shekhar",
    seoDescription:
      "Practical technical consulting, stack selection, MVP scoping, database schema review, and deployment guidance for founders and teams.",
    keywords: [
      "Freelance IT Consultant",
      "Software Architecture Consulting",
      "Startup MVP Technical Advisor",
      "Software Development for Startups",
      "Hire Software Engineer in Bengaluru",
    ],
    heroSummary:
      "Clear technical guidance before you invest heavily—covering stack choices, database design, scope realism, and deployment plans.",
    overview:
      "Early architectural choices often determine whether an application scales cleanly or stalls six months later. Drawing on experience across 30+ software projects spanning mobile, web, ERP, and cloud deployment, I help founders scope realistically and select pragmatic technologies.",
    idealFor: [
      "Non-technical founders validating feasibility before hiring a build team",
      "Startups choosing between Flutter, React Native, Next.js, or custom APIs",
      "Teams auditing slow queries, messy schemas, or fragile deployments",
    ],
    capabilities: [
      "Pragmatic stack & database selection tailored to budget and scale",
      "MVP feature prioritization and phased delivery planning",
      "Relational schema & REST API design review",
      "Hosting, VPS, Docker, and CI/CD cost-efficiency assessment",
    ],
    deliverables: [
      {
        title: "Technical Blueprint Summary",
        detail: "Recommended stack, entity relationships, hosting plan, and phased milestones.",
      },
      {
        title: "Actionable Code or Architecture Audit",
        detail: "Clear list of bottlenecks, tech-debt risks, and high-leverage fixes.",
      },
    ],
    technologies: ["Next.js", "Flutter", "PostgreSQL", "Node.js", "Docker", "Linux", "GitHub Actions"],
    relatedProjectSlugs: ["libsoar", "milkosys", "medical-billing-erp"],
    relatedInsightSlugs: [
      "from-idea-to-production-software-architecture-guide",
      "database-design-fundamentals-postgresql-redis-firebase",
    ],
    enquiryCategory: "Software Consultation",
    faqs: [
      {
        question: "Can a consultation transition directly into product implementation?",
        answer:
          "Yes. Many clients start with an architecture and scope review before moving directly into full application development.",
      },
    ],
  },
];

export const SERVICE_CATEGORY_MAP = new Map<string, ServiceOffering>(
  SERVICE_OFFERINGS.map((service) => [service.slug, service])
);

export function getServiceBySlug(slug: string): ServiceOffering | undefined {
  return SERVICE_CATEGORY_MAP.get(slug);
}

export function getServicesForProject(projectSlug: string): ServiceOffering[] {
  return SERVICE_OFFERINGS.filter((service) =>
    service.relatedProjectSlugs.includes(projectSlug)
  );
}
