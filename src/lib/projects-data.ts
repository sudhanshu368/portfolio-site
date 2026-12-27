export type ProjectFilterCategory =
  | "all"
  | "flutter"
  | "kotlin"
  | "commerce"
  | "enterprise"
  | "games"
  | "ai"
  | "systems";

export type ProjectClassification =
  | "Mobile Application"
  | "Enterprise Software"
  | "Puzzle Game"
  | "Desktop AI Application"
  | "Systems Software";

export interface ProjectLinkItem {
  label: string;
  href: string;
  kind: "playstore" | "github";
}

export interface ProjectModule {
  id: string;
  label: string;
  image: string;
  summary: string;
  githubUrl: string;
}

export interface ArchitectureLayerGroup {
  frontend?: string[];
  backend?: string[];
  database?: string[];
  integrations?: string[];
  deployment?: string[];
}

export interface ArchitectureDiagramNode {
  id: string;
  label: string;
  layer: string;
  detail: string;
}

export interface FeaturedProject {
  id: string;
  slug: string;
  index: string;
  name: string;
  subtitle: string;
  filterCategory: Exclude<ProjectFilterCategory, "all">;
  projectType: ProjectClassification;
  categoryLabel: string;
  year: string;
  platform: string;
  status: string;
  purpose: string;
  involvement: string;
  shortDescription: string;
  problemStatement: string;
  solutionSummary: string;
  contribution: string;
  outcome: string;
  technologies: string[];
  architectureStack: ArchitectureLayerGroup;
  architectureDiagram: {
    classification: "Actual Implemented Architecture" | "Conceptual System Flow";
    title: string;
    note: string;
    nodes: ArchitectureDiagramNode[];
  };
  features: string[];
  image: string;
  imageStyle: "widescreen" | "square" | "emblem" | "terminal";
  isConceptVisual?: boolean;
  visualCaption: string;
  links: ProjectLinkItem[];
  modules?: ProjectModule[];
  layoutVariant:
    | "editorial-right"
    | "editorial-left"
    | "suite-switcher"
    | "spotlight-split";
  beamShift: { x: string; y: string; tilt: string };
}

export const SELECTED_WORKS_COPY = {
  eyebrow: "06 // EXHIBITION & CASE STUDIES",
  heading: "SELECTED WORKS",
  supportingStatement: "Engineering ideas into functional digital products.",
  experienceCalloutTitle: "30+ SOFTWARE PROJECTS",
  experienceCalloutText:
    "Worked across 30+ software projects, applications and digital products. The works below span live mobile releases, commerce platforms, healthcare enterprise software, puzzle games, and core utilities across my portfolio.",
} as const;

export const PROJECT_FILTER_TABS: {
  id: ProjectFilterCategory;
  label: string;
}[] = [
  { id: "all", label: "All Works (14)" },
  { id: "flutter", label: "Flutter & Mobile" },
  { id: "commerce", label: "Food & Retail" },
  { id: "kotlin", label: "Kotlin & Android" },
  { id: "enterprise", label: "ERP & Operations" },
  { id: "games", label: "Puzzle Games" },
  { id: "ai", label: "AI & Python" },
  { id: "systems", label: "C++ Systems" },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "libsoar",
    slug: "libsoar",
    index: "01",
    name: "LibSoar",
    subtitle: "Multi-Branch Library Management Platform",
    filterCategory: "flutter",
    projectType: "Mobile Application",
    categoryLabel: "FLUTTER & API // PRODUCTION MOBILE",
    year: "2026",
    platform: "Android & iOS (Google Play Store)",
    status: "Live on Play Store",
    purpose:
      "Digitize multi-branch study library operations—replacing manual attendance registers, seat charts, and fee notebooks with unified mobile workflows.",
    involvement: "Mobile App Engineer (Flutter) @ CodeSoar Technologies",
    shortDescription:
      "A multi-branch library management application built with Flutter supporting student attendance, admissions, payments, seat and shift allocation, revenue tracking, and staff management.",
    problemStatement:
      "Study libraries operating across multiple shifts and physical branches struggle with fragmented manual registers for seat allocation, student admissions, fee due dates, attendance tracking, and staff coordination.",
    solutionSummary:
      "LibSoar unifies multi-branch operations into a cross-platform Flutter application with dedicated workflows for student onboarding, shift and seat assignment, attendance logs, fee payments, revenue tracking, and staff management.",
    contribution:
      "Contributed as a Mobile App Engineer (Flutter) at CodeSoar Technologies — implementing cross-platform UI workflows, REST API integrations, state management, and production release refinements.",
    outcome:
      "Shipped as a live production mobile application published on the Google Play Store with active multi-branch management capabilities.",
    technologies: ["Flutter", "Dart", "REST APIs", "Firebase", "Play Store"],
    architectureStack: {
      frontend: ["Flutter", "Dart"],
      integrations: ["REST APIs"],
      backend: ["Firebase Services"],
      deployment: ["Google Play Store"],
    },
    architectureDiagram: {
      classification: "Actual Implemented Architecture",
      title: "Multi-Branch Mobile Client & API Integration Flow",
      note: "Illustrates how the Flutter mobile interface connects student, seat, and staff workflows to REST APIs and Firebase services.",
      nodes: [
        {
          id: "client",
          label: "Flutter Client UI",
          layer: "MOBILE INTERFACE",
          detail:
            "Cross-platform Dart screens for branch switching, seat maps, admissions, attendance, and staff modules.",
        },
        {
          id: "state",
          label: "State & Validation",
          layer: "CLIENT LOGIC",
          detail:
            "Structured state management coordinating shift conflicts, fee status updates, and form validation.",
        },
        {
          id: "apis",
          label: "REST APIs & Firebase",
          layer: "INTEGRATION",
          detail:
            "Handles branch records, student profiles, payment entries, and real-time operational updates.",
        },
        {
          id: "release",
          label: "Google Play Store",
          layer: "DISTRIBUTION",
          detail:
            "Packaged and published production Android application distributed via Google Play Store.",
        },
      ],
    },
    features: [
      "Multi-branch library operations support",
      "Student admissions, attendance & fee management",
      "Seat and shift allocation workflows",
      "Revenue tracking & staff management analytics",
    ],
    image: "/images/libsoar.png",
    imageStyle: "widescreen",
    visualCaption:
      "Promotional showcase depicting LibSoar mobile interface for student records, seat tracking, and revenue overview.",
    links: [
      {
        label: "Google Play Store",
        href: "https://play.google.com/store/apps/details?id=com.codesoar.libsoar&pcampaignid=web_share",
        kind: "playstore",
      },
      {
        label: "GitHub Repo",
        href: "https://github.com/codesoarHQ/libsoar-app",
        kind: "github",
      },
    ],
    layoutVariant: "editorial-right",
    beamShift: { x: "64%", y: "28%", tilt: "-20deg" },
  },
  {
    id: "glowdew",
    slug: "glowdew",
    index: "02",
    name: "GlowDew",
    subtitle: "Salon Discovery & Appointment Booking Platform",
    filterCategory: "flutter",
    projectType: "Mobile Application",
    categoryLabel: "FLUTTER & COMMERCE // BOOKING ECOSYSTEM",
    year: "2026",
    platform: "Android & iOS (Google Play Store)",
    status: "Live on Play Store",
    purpose:
      "Connect salon customers with nearby service providers while giving salon owners a mobile workspace for appointment scheduling and payments.",
    involvement: "Mobile App Engineer (Flutter) @ CodeSoar Technologies",
    shortDescription:
      "Customer and Partner mobile applications enabling nearby salon discovery, appointment booking, online payments, and operational management for salon owners.",
    problemStatement:
      "Customers lack transparent slot visibility and instant booking for local salons, while salon owners frequently manage appointments and walk-ins manually without unified digital payment tracking.",
    solutionSummary:
      "GlowDew delivers paired Customer and Partner Flutter apps supporting location-based salon discovery, instant appointment booking, owner schedule management, and integrated Razorpay checkout.",
    contribution:
      "Contributed as a Mobile App Engineer (Flutter) at CodeSoar Technologies — building Customer & Partner app interfaces, Firebase flows, REST API integrations, and Razorpay checkout.",
    outcome:
      "Delivered and published live on the Google Play Store as a functional consumer and partner booking experience.",
    technologies: ["Flutter", "Dart", "Firebase", "REST APIs", "Razorpay"],
    architectureStack: {
      frontend: ["Flutter", "Dart"],
      backend: ["Firebase"],
      integrations: ["REST APIs", "Razorpay Payment Gateway"],
      deployment: ["Google Play Store"],
    },
    architectureDiagram: {
      classification: "Actual Implemented Architecture",
      title: "Customer & Partner App Integration Architecture",
      note: "Shows verified connections across the Flutter client apps, Firebase services, REST APIs, and Razorpay checkout.",
      nodes: [
        {
          id: "apps",
          label: "Customer & Partner Apps",
          layer: "FLUTTER CLIENTS",
          detail:
            "Dual Flutter interfaces for nearby salon discovery, slot selection, and salon owner booking management.",
        },
        {
          id: "firebase",
          label: "Firebase Layer",
          layer: "AUTH & SYNC",
          detail:
            "Supports user authentication state and synchronized booking updates.",
        },
        {
          id: "rest-razorpay",
          label: "REST APIs & Razorpay",
          layer: "COMMERCE & PAYMENTS",
          detail:
            "Connects service catalogs and appointment states with Razorpay online payment processing.",
        },
        {
          id: "playstore",
          label: "Play Store Release",
          layer: "PRODUCTION",
          detail:
            "Live consumer build published on Google Play Store (`com.codesoar.glowdewcustomer`).",
        },
      ],
    },
    features: [
      "Nearby salon discovery and service browsing",
      "Instant appointment scheduling and booking management",
      "Companion Customer & Partner mobile experiences",
      "Razorpay online payment integration",
    ],
    image: "/images/glowdew.png",
    imageStyle: "widescreen",
    visualCaption:
      "GlowDew mobile showcase highlighting nearby salon discovery, service filters, and booking UI.",
    links: [
      {
        label: "Google Play Store",
        href: "https://play.google.com/store/apps/details?id=com.codesoar.glowdewcustomer&pcampaignid=web_share",
        kind: "playstore",
      },
      {
        label: "GitHub Repo",
        href: "https://github.com/codesoarHQ/glowdew",
        kind: "github",
      },
    ],
    layoutVariant: "editorial-left",
    beamShift: { x: "52%", y: "36%", tilt: "-25deg" },
  },
  {
    id: "milkosys",
    slug: "milkosys",
    index: "03",
    name: "MilkoSys Suite",
    subtitle: "Three-App Dairy Operations, Ordering & Delivery Ecosystem",
    filterCategory: "kotlin",
    projectType: "Mobile Application",
    categoryLabel: "KOTLIN & FIREBASE // MULTI-APP SUITE",
    year: "2025",
    platform: "Android (Dairy Owner, Customer & Delivery Hero Apps)",
    status: "Completed",
    purpose:
      "Modernize local dairy operations by coordinating milk collection, fat/SNF pricing, customer ordering, and delivery execution across three dedicated Android apps.",
    involvement: "Android Engineer (Kotlin & Firebase)",
    shortDescription:
      "An interconnected three-app Android dairy management ecosystem connecting dairy owners, end customers, and milk suppliers/delivery partners with real-time Firebase synchronization.",
    problemStatement:
      "Local dairies rely heavily on paper registers for fat/SNF milk calculations, supplier contributions, dairy product stock, customer orders, and delivery boy coordination—leading to calculation errors and delayed billing.",
    solutionSummary:
      "Built a coordinated three-app Android system in Kotlin: MilkoSys Dairy for owners, MilkoSys Customer for retail ordering and Razorpay/COD payments, and MilkoSys Hero for supplier/delivery operations.",
    contribution:
      "Designed and built the Android application suite in Kotlin with Firebase integration, automated fat/SNF rate calculation, digital billing, and Razorpay ordering flows.",
    outcome:
      "Completed all three interconnected Android repositories with real-time Firebase synchronization across owner, customer, and supplier workflows.",
    technologies: ["Kotlin", "Firebase", "Android", "Razorpay"],
    architectureStack: {
      frontend: ["Kotlin (Android Native)"],
      backend: ["Firebase"],
      database: ["Firebase Realtime / Cloud Store"],
      integrations: ["Razorpay"],
    },
    architectureDiagram: {
      classification: "Actual Implemented Architecture",
      title: "Three-App Synchronized Firebase Ecosystem",
      note: "Verified interaction among the Dairy Owner, Customer, and Delivery Hero Android apps sharing Firebase state.",
      nodes: [
        {
          id: "dairy-app",
          label: "MilkoSys Dairy",
          layer: "OWNER CONSOLE",
          detail:
            "Records shift/fat/SNF milk entries, manages Paneer/Ghee/Curd/Lassi stock, and assigns deliveries.",
        },
        {
          id: "firebase-sync",
          label: "Firebase Sync Engine",
          layer: "REAL-TIME DATA",
          detail:
            "Synchronizes product catalogs, customer orders, supplier logs, and digital bills across apps.",
        },
        {
          id: "customer-app",
          label: "MilkoSys Customer",
          layer: "ORDERING & PAY",
          detail:
            "Discovers local dairies, manages cart and order history, and processes Razorpay or COD payments.",
        },
        {
          id: "hero-app",
          label: "MilkoSys Hero",
          layer: "SUPPLIER & DELIVERY",
          detail:
            "Tracks supplier contributions, fat/SNF rates, transaction history, and digital supplier billing.",
        },
      ],
    },
    features: [
      "Automated milk quantity, fat, SNF & payment rate calculations",
      "Dairy product inventory (Milk, Paneer, Ghee, Curd, Lassi) & digital billing",
      "Customer ordering with Razorpay online payments and Cash on Delivery",
      "Supplier & delivery assignment tracking via MilkoSys Hero",
    ],
    image: "/images/milkosys.png",
    imageStyle: "square",
    visualCaption:
      "Interactive visual suite across MilkoSys Customer, MilkoSys Dairy, and MilkoSys Hero Android applications.",
    links: [
      {
        label: "Customer App Repo",
        href: "https://github.com/sudhanshu368/MilkoSys",
        kind: "github",
      },
      {
        label: "Dairy Owner Repo",
        href: "https://github.com/sudhanshu368/MilkoSys-Dairy",
        kind: "github",
      },
      {
        label: "Delivery Hero Repo",
        href: "https://github.com/sudhanshu368/MilkoSys-Hero",
        kind: "github",
      },
    ],
    modules: [
      {
        id: "customer",
        label: "Customer App",
        image: "/images/milkosys.png",
        summary:
          "Enables customers to discover nearby dairies, order milk and dairy products, track history, and pay via Razorpay or COD.",
        githubUrl: "https://github.com/sudhanshu368/MilkoSys",
      },
      {
        id: "dairy",
        label: "Dairy Owner",
        image: "/images/milkosys-dairy.png",
        summary:
          "Manages daily milk collection entries (shift, fat, SNF), dairy inventory, customer orders, digital billing, and delivery assignment.",
        githubUrl: "https://github.com/sudhanshu368/MilkoSys-Dairy",
      },
      {
        id: "hero",
        label: "Delivery Hero",
        image: "/images/milkosys-hero.png",
        summary:
          "Streamlines supplier/delivery partner tracking, daily contribution logs, automated rate checks, and supplier-wise digital bills.",
        githubUrl: "https://github.com/sudhanshu368/MilkoSys-Hero",
      },
    ],
    layoutVariant: "suite-switcher",
    beamShift: { x: "68%", y: "34%", tilt: "-18deg" },
  },
  {
    id: "kisan-app",
    slug: "kisan-app",
    index: "04",
    name: "Kisan App",
    subtitle: "Agri-Commerce & Automated Inventory Management",
    filterCategory: "flutter",
    projectType: "Mobile Application",
    categoryLabel: "FLUTTER & SUPABASE // AGRI-TECH",
    year: "2026",
    platform: "Cross-Platform Mobile (Android / iOS)",
    status: "Completed",
    purpose:
      "Equip agricultural product sellers with digital sales tracking, customer credit/due visibility, and automated stock alert workflows.",
    involvement: "Mobile App Engineer (Flutter & Supabase)",
    shortDescription:
      "A mobile platform tailored for agricultural commerce and store operations—combining product sales, customer due tracking, automated stock alerts, and business reports.",
    problemStatement:
      "Agri-retail stores often manage credit purchases (due amounts) and fast-moving stock items manually, resulting in unexpected stockouts and inaccurate revenue reporting.",
    solutionSummary:
      "Developed a Flutter mobile platform backed by Supabase that centralizes product sales, tracks customer due balances, surfaces automated low/out-of-stock alerts, and generates structured business reports.",
    contribution:
      "Engineered Flutter client workflows integrated with Supabase for inventory alerts, customer ledger balances, and sales/revenue reporting.",
    outcome:
      "Completed a full-featured agri-commerce and inventory application repository published on GitHub.",
    technologies: ["Flutter", "Dart", "Supabase"],
    architectureStack: {
      frontend: ["Flutter", "Dart"],
      backend: ["Supabase"],
      database: ["Supabase Database (PostgreSQL)"],
    },
    architectureDiagram: {
      classification: "Actual Implemented Architecture",
      title: "Flutter + Supabase Agri-Commerce Data Flow",
      note: "Illustrates how sales, customer dues, inventory alerts, and reporting connect to Supabase.",
      nodes: [
        {
          id: "kisan-ui",
          label: "Flutter Mobile App",
          layer: "CLIENT UI",
          detail:
            "Screens for product catalog, sales checkout, customer due tracking, and multi-category reports.",
        },
        {
          id: "stock-alerts",
          label: "Inventory Alert Logic",
          layer: "AUTOMATION",
          detail:
            "Monitors stock thresholds and surfaces low-stock and out-of-stock alerts automatically.",
        },
        {
          id: "supabase-core",
          label: "Supabase Backend & DB",
          layer: "DATA LAYER",
          detail:
            "Persists products, stock levels, customer due ledgers, payment records, and revenue summaries.",
        },
      ],
    },
    features: [
      "Agricultural product catalog and sales tracking",
      "Customer management with due amount tracking",
      "Automated low-stock and out-of-stock inventory alerts",
      "Reporting across Products, Stock, Sales, Payments & Revenue",
    ],
    image: "/images/kisan-seva.png",
    imageStyle: "emblem",
    visualCaption:
      "Kisan App brand emblem (app UI screenshots pending addition to visual archive).",
    links: [
      {
        label: "GitHub Repo",
        href: "https://github.com/sudhanshu368/KisanApp",
        kind: "github",
      },
    ],
    layoutVariant: "spotlight-split",
    beamShift: { x: "48%", y: "32%", tilt: "-24deg" },
  },
  {
    id: "yummyra",
    slug: "yummyra",
    index: "05",
    name: "Yummyra",
    subtitle: "Food Delivery & Ordering Experience",
    filterCategory: "commerce",
    projectType: "Mobile Application",
    categoryLabel: "FOOD DELIVERY // MOBILE APPLICATION",
    year: "2026",
    platform: "Mobile Application [Editable Platform Details]",
    status: "Portfolio Showcase",
    purpose:
      "Provide a clean, responsive food discovery, menu customization, and doorstep delivery tracking workflow tailored for hungry mobile shoppers.",
    involvement: "Mobile App Engineer [Editable Role Scope Placeholder]",
    shortDescription:
      "A food delivery application concept focused on restaurant discovery, categorized menus, cart flow, and order dispatch status visibility.",
    problemStatement:
      "Customers ordering local meals need intuitive dish filtering, transparent customization choices, and reliable order progress feedback without cluttered interfaces.",
    solutionSummary:
      "Designed as a streamlined food ordering workflow covering category browsing, restaurant menu selection, cart review, and order lifecycle status cues.",
    contribution:
      "Contributed to mobile interface engineering and food-ordering flow implementation. [Editable Contribution Placeholder — update with specific repositories or release milestones when ready.]",
    outcome:
      "Represented in the portfolio archive as part of multi-project mobile product delivery experience across food-tech workflows.",
    technologies: ["Mobile UI", "Cart & Checkout Flow", "Order Tracking UX"],
    architectureStack: {
      frontend: ["Cross-Platform Mobile Client [Editable Stack Placeholder]"],
      integrations: ["Menu Catalog & Dispatch Workflow [Editable Placeholder]"],
    },
    architectureDiagram: {
      classification: "Conceptual System Flow",
      title: "Food Ordering & Delivery Workflow Concept",
      note: "Conceptual illustration of consumer food discovery, menu cart construction, and delivery dispatch flow.",
      nodes: [
        {
          id: "yummyra-menu",
          label: "Menu Discovery UI",
          layer: "MOBILE CLIENT",
          detail: "Visual restaurant & dish browsing with dietary filters and item customization.",
        },
        {
          id: "yummyra-cart",
          label: "Cart & Order Dispatch",
          layer: "ORDER FLOW",
          detail: "Coordinates dish quantities, address selection, and kitchen order submission.",
        },
        {
          id: "yummyra-track",
          label: "Delivery Status Feedback",
          layer: "FULFILLMENT",
          detail: "Keeps the customer informed through preparation, pickup, and doorstep arrival.",
        },
      ],
    },
    features: [
      "Restaurant & dish category exploration",
      "Cart review and checkout workflow design",
      "Delivery status tracking presentation",
    ],
    image: "/images/banners/yummyra-banner.webp",
    imageStyle: "widescreen",
    isConceptVisual: true,
    visualCaption:
      "Conceptual product illustration depicting Yummyra food delivery experience (illustrative visual banner; not an actual captured screenshot).",
    links: [],
    layoutVariant: "editorial-right",
    beamShift: { x: "60%", y: "32%", tilt: "-21deg" },
  },
  {
    id: "sainikmart",
    slug: "sainikmart",
    index: "06",
    name: "SainikMart",
    subtitle: "Grocery Delivery Ecosystem (Customer + Driver Apps)",
    filterCategory: "commerce",
    projectType: "Mobile Application",
    categoryLabel: "GROCERY DELIVERY // FLUTTER & GPS",
    year: "2026",
    platform: "Mobile Applications (Customer + Driver)",
    status: "Portfolio Showcase",
    purpose:
      "Simplify everyday grocery shopping and delivery coordination with paired Customer & Driver mobile apps powered by Flutter, Flutter Map, and GPS tracking.",
    involvement: "Mobile Application Engineer (Flutter)",
    shortDescription:
      "Developed paired customer and driver grocery applications with fresh catalog ordering, delivery management workflows, Flutter Map integration, and live GPS location tracking.",
    problemStatement:
      "Local grocery fulfillment needs synchronized visibility between shopper basket creation on the customer side and route/GPS tracking on the driver app.",
    solutionSummary:
      "SainikMart connects customer produce and pantry ordering with driver delivery management and GPS tracking built in Flutter with Flutter Map.",
    contribution:
      "Developed paired Customer and Driver apps supporting grocery ordering, delivery management, Flutter Map rendering, and GPS location tracking.",
    outcome:
      "Shipped across mobile grocery commerce workflows within the broader multi-application delivery portfolio.",
    technologies: ["Flutter", "Dart", "Flutter Map", "GPS Location Tracking"],
    architectureStack: {
      frontend: ["Flutter", "Dart", "Flutter Map"],
      integrations: ["GPS Location Tracking", "Order & Delivery APIs"],
    },
    architectureDiagram: {
      classification: "Conceptual System Flow",
      title: "Grocery Catalog & Basket Replenishment Flow",
      note: "Conceptual illustration showing how category browsing feeds multi-item cart state and order scheduling.",
      nodes: [
        {
          id: "sainik-aisle",
          label: "Fresh & Pantry Aisles",
          layer: "CATALOG VIEW",
          detail: "Category-grouped essentials enabling quick scanning across staples and produce.",
        },
        {
          id: "sainik-cart",
          label: "Dynamic Basket State",
          layer: "COMMERCE LOGIC",
          detail: "Handles unit steppers, quantity totals, and multi-item basket validation.",
        },
        {
          id: "sainik-dispatch",
          label: "Slot & Order Fulfillment",
          layer: "DELIVERY",
          detail: "Connects confirmed grocery baskets with local delivery execution.",
        },
      ],
    },
    features: [
      "Category-first produce & pantry exploration",
      "Multi-item basket quantity adjustments",
      "Scheduled daily household delivery UX",
    ],
    image: "/images/banners/sainikmart-banner.webp",
    imageStyle: "widescreen",
    isConceptVisual: true,
    visualCaption:
      "Conceptual product illustration depicting SainikMart grocery commerce identity (illustrative concept banner; not an actual screenshot).",
    links: [],
    layoutVariant: "editorial-left",
    beamShift: { x: "46%", y: "34%", tilt: "-22deg" },
  },
  {
    id: "flashdrop",
    slug: "flashdrop",
    index: "07",
    name: "FlashDrop",
    subtitle: "E-Commerce Shopping & Order Management App",
    filterCategory: "commerce",
    projectType: "Mobile Application",
    categoryLabel: "E-COMMERCE APP // FLUTTER & DART",
    year: "2026",
    platform: "Mobile Application (Flutter & Dart)",
    status: "Portfolio Showcase",
    purpose:
      "Deliver a responsive digital commerce shopping experience featuring product browsing, search, cart management, and end-to-end order API integration.",
    involvement: "Mobile Application Engineer (Flutter & Dart)",
    shortDescription:
      "Built a full e-commerce shopping application using Flutter and Dart with product browsing, instant search, cart state management, order workflows, and REST API integration.",
    problemStatement:
      "Modern retail shoppers expect fast product search, smooth cart updates, and reliable API-backed order tracking from browsing through checkout.",
    solutionSummary:
      "FlashDrop combines clean category browsing, real-time search filtering, structured cart workflows, and API-integrated order management in Flutter.",
    contribution:
      "Built product browsing, search, cart management, order tracking screens, and API integrations using Flutter and Dart.",
    outcome:
      "Delivered an end-to-end e-commerce shopping client across mobile form factors.",
    technologies: ["Flutter", "Dart", "REST APIs", "Cart & Search UX"],
    architectureStack: {
      frontend: ["Flutter", "Dart"],
      integrations: ["Product Catalog & Order REST APIs"],
    },
    architectureDiagram: {
      classification: "Conceptual System Flow",
      title: "Curated E-Commerce & Dispatch Pipeline",
      note: "Conceptual illustration covering storefront browsing, cart state, and order confirmation.",
      nodes: [
        {
          id: "flash-browse",
          label: "Curated Product Feed",
          layer: "STOREFRONT",
          detail: "High-contrast product presentation cards with variant and category filters.",
        },
        {
          id: "flash-cart",
          label: "Checkout & Payment Flow",
          layer: "TRANSACTION UX",
          detail: "Manages cart summary, shipping inputs, and order confirmation state.",
        },
        {
          id: "flash-ship",
          label: "Order Dispatch Tracking",
          layer: "FULFILLMENT",
          detail: "Provides clear order confirmation and dispatch progress to buyers.",
        },
      ],
    },
    features: [
      "Curated multi-category product showcase",
      "Responsive product variant & size controls",
      "Streamlined cart review and checkout flow",
    ],
    image: "/images/banners/flashdrop-banner.webp",
    imageStyle: "widescreen",
    isConceptVisual: true,
    visualCaption:
      "Conceptual product illustration depicting FlashDrop e-commerce presentation (illustrative banner; not a captured screenshot).",
    links: [],
    layoutVariant: "editorial-right",
    beamShift: { x: "66%", y: "30%", tilt: "-19deg" },
  },
  {
    id: "employment-rojgar",
    slug: "employment-rojgar",
    index: "08",
    name: "Employment Rojgar",
    subtitle: "Job Search, Candidate Profile & Application App",
    filterCategory: "flutter",
    projectType: "Mobile Application",
    categoryLabel: "CAREER PLATFORM // MOBILE APPLICATION",
    year: "2026",
    platform: "Mobile / Web Job Portal [Editable Platform Details]",
    status: "Portfolio Showcase",
    purpose:
      "Help candidates discover verified job opportunities, organize application profiles, and track application status in one accessible platform.",
    involvement: "Application Engineer [Editable Role Scope Placeholder]",
    shortDescription:
      "A job search and application platform presentation centered around role discovery, candidate profile preparation, recruitment filters, and application tracking.",
    problemStatement:
      "Job seekers often navigate fragmented listings and multi-step forms without clear visibility into saved opportunities or application stages.",
    solutionSummary:
      "Employment Rojgar unifies role search filters, structured candidate profiles, saved job bookmarks, and straightforward application submission workflows.",
    contribution:
      "Contributed to search filtering UI, candidate profile forms, and application workflow views. [Editable Contribution Placeholder.]",
    outcome:
      "Demonstrates practical experience designing employment and recruitment application interfaces.",
    technologies: ["Recruitment Search UI", "Profile Workflows", "Application Tracking"],
    architectureStack: {
      frontend: ["Candidate Search & Profile UI [Editable Stack Placeholder]"],
      backend: ["Listings & Application Records [Editable Placeholder]"],
    },
    architectureDiagram: {
      classification: "Conceptual System Flow",
      title: "Candidate Discovery & Application Flow",
      note: "Conceptual illustration mapping job discovery, filtering, profile reuse, and submission tracking.",
      nodes: [
        {
          id: "rojgar-search",
          label: "Role Search & Filters",
          layer: "DISCOVERY",
          detail: "Location, role type, and qualification filtering across open listings.",
        },
        {
          id: "rojgar-profile",
          label: "Candidate Profile Builder",
          layer: "APPLICANT DATA",
          detail: "Structured education, skills, and resume readiness fields for fast applying.",
        },
        {
          id: "rojgar-track",
          label: "Application Status Log",
          layer: "TRACKING",
          detail: "Centralized view of submitted applications and saved roles.",
        },
      ],
    },
    features: [
      "Category & qualification job search filtering",
      "Structured candidate profile management",
      "Direct job application & saved listing workflows",
    ],
    image: "/images/banners/employment-rojgar-banner.webp",
    imageStyle: "widescreen",
    isConceptVisual: true,
    visualCaption:
      "Conceptual illustration depicting Employment Rojgar recruitment & job search platform (illustrative visual; not an actual screenshot).",
    links: [],
    layoutVariant: "editorial-left",
    beamShift: { x: "54%", y: "36%", tilt: "-23deg" },
  },
  {
    id: "aruzcon",
    slug: "aruzcon",
    index: "09",
    name: "Aruzcon",
    subtitle: "Dual-Service Jewellery Shopping & Medicine Booking App",
    filterCategory: "commerce",
    projectType: "Mobile Application",
    categoryLabel: "JEWELLERY & MEDICINE BOOKING // DUAL-SERVICE APP",
    year: "2026",
    platform: "Mobile Application [Editable Platform Details]",
    status: "Portfolio Showcase",
    purpose:
      "Provide dedicated, clearly separated mobile experiences for BOTH fine jewellery shopping and healthcare medicine booking inside one dual-service application.",
    involvement: "Mobile Application Engineer [Editable Role Scope Placeholder]",
    shortDescription:
      "A dual-category application cleanly unifying two distinct customer journeys: fine jewellery browsing & purchasing on one side, and pharmacy/medicine booking workflows on the other.",
    problemStatement:
      "Combining luxury jewellery shopping with health/medicine booking in a single ecosystem requires crisp service separation so neither luxury merchandising nor clinical utility confuses the user.",
    solutionSummary:
      "Aruzcon preserves distinct visual contexts and workflows for both verticals—curated product showcases for jewellery collections alongside organized pharmacy cataloging and medicine booking slots.",
    contribution:
      "Worked on dual-vertical UI flows keeping jewellery shopping modules and medicine booking journeys clearly structured. [Editable Contribution Placeholder.]",
    outcome:
      "Showcases architectural versatility handling contrasting consumer commerce and healthcare booking experiences within one app.",
    technologies: [
      "Dual-Vertical Mobile UI",
      "Jewellery Commerce Flow",
      "Medicine Booking Flow",
    ],
    architectureStack: {
      frontend: ["Segmented Multi-Service Client [Editable Stack Placeholder]"],
      backend: ["Catalog & Booking State [Editable Placeholder]"],
    },
    architectureDiagram: {
      classification: "Conceptual System Flow",
      title: "Separated Dual-Service Navigation Architecture",
      note: "Conceptual illustration showing independent Jewellery Commerce and Medicine Booking workflows within Aruzcon.",
      nodes: [
        {
          id: "aruzcon-hub",
          label: "Service Mode Switcher",
          layer: "ENTRY ROUTING",
          detail: "Cleanly routes the user into Jewellery Shopping or Medicine Booking.",
        },
        {
          id: "aruzcon-jewel",
          label: "Jewellery Storefront",
          layer: "LUXURY RETAIL",
          detail: "Fine jewellery collections, detailed previews, and retail purchase flow.",
        },
        {
          id: "aruzcon-med",
          label: "Medicine Booking Module",
          layer: "PHARMACY BOOKING",
          detail: "Structured medicine catalog, dosage/prescription slots, and order booking.",
        },
      ],
    },
    features: [
      "Dedicated jewellery collection browsing & order workflow",
      "Separate structured medicine catalog & booking flow",
      "Clear dual-vertical navigation avoiding service overlap",
    ],
    image: "/images/banners/aruzcon-banner.webp",
    imageStyle: "widescreen",
    isConceptVisual: true,
    visualCaption:
      "Conceptual diptych illustration highlighting both Aruzcon verticals—Jewellery Shopping (left) and Medicine Booking (right).",
    links: [],
    layoutVariant: "editorial-right",
    beamShift: { x: "62%", y: "34%", tilt: "-20deg" },
  },
  {
    id: "liquid-sort",
    slug: "liquid-sort",
    index: "10",
    name: "Liquid Sort",
    subtitle: "Stratified Color-Pouring Puzzle Game",
    filterCategory: "games",
    projectType: "Puzzle Game",
    categoryLabel: "2D PUZZLE GAME // GAME DEVELOPMENT",
    year: "2026",
    platform: "Mobile Game [Editable Engine / Platform Details]",
    status: "Game Development Project",
    purpose:
      "Deliver an engaging, tactile color-sorting logic game built around fluid pouring animations, tube capacity validation, and progressive level logic.",
    involvement: "Game & Mobile Developer [Editable Engine Placeholder]",
    shortDescription:
      "A colorful liquid-sorting puzzle game featuring translucent tubes, layered colored liquids, deterministic pour validation, undo state tracking, and smooth pour feedback.",
    problemStatement:
      "Sorting puzzle games feel sluggish unless liquid pour rules, layer stack matching, and multi-tube transition animations run at smooth frame rates on mobile devices.",
    solutionSummary:
      "Engineered core stack-based sorting logic, valid-pour rules checking top colors and remaining capacity, undo move stacks, and clean liquid fill animation states.",
    contribution:
      "Built puzzle state rules, stack validation logic, move-history undo mechanics, and tactile tube-pouring interactions. [Editable Engine / Repository Placeholder.]",
    outcome:
      "Represents hands-on 2D game mechanics and interactive puzzle development within the broader engineering portfolio.",
    technologies: ["Game Mechanics", "Stack Sorting Logic", "2D Animation & Physics"],
    architectureStack: {
      frontend: ["2D Game Rendering & Touch Interaction [Editable Engine Placeholder]"],
      backend: ["Level & Move State Stack Logic [Editable Placeholder]"],
    },
    architectureDiagram: {
      classification: "Conceptual System Flow",
      title: "Puzzle State Machine & Liquid Pour Pipeline",
      note: "Conceptual illustration of stack validation, move undo tracking, and 2D pour animation states.",
      nodes: [
        {
          id: "ls-input",
          label: "Tube Touch Input",
          layer: "GAME INPUT",
          detail: "Captures source tube selection and validates target tube capacity/color match.",
        },
        {
          id: "ls-rules",
          label: "Stack & Undo Engine",
          layer: "PUZZLE LOGIC",
          detail: "Executes LIFO color layer transfers, records undo snapshots, and checks win state.",
        },
        {
          id: "ls-anim",
          label: "2D Fluid Animation",
          layer: "RENDER LOOP",
          detail: "Interpolates tilt, pour stream, and layer fill levels smoothly each frame.",
        },
      ],
    },
    features: [
      "Deterministic LIFO color-layer pouring validation",
      "Smooth tube selection, tilt & pour transition states",
      "Undo move stack & progressive puzzle challenge",
    ],
    image: "/images/banners/liquid-sort-banner.webp",
    imageStyle: "widescreen",
    isConceptVisual: true,
    visualCaption:
      "Conceptual game key art illustrating Liquid Sort glass tubes and layered liquid sorting mechanics.",
    links: [],
    layoutVariant: "editorial-left",
    beamShift: { x: "50%", y: "30%", tilt: "-24deg" },
  },
  {
    id: "medical-billing-erp",
    slug: "medical-billing-erp",
    index: "11",
    name: "Medical Billing ERP",
    subtitle: "Healthcare Billing Software & Backend APIs",
    filterCategory: "enterprise",
    projectType: "Enterprise Software",
    categoryLabel: "HEALTHCARE ERP // PYTHON & FASTAPI",
    year: "2026",
    platform: "Backend Service & Enterprise Dashboard (Python & FastAPI)",
    status: "Enterprise Software Showcase",
    purpose:
      "Power medical billing workflows, itemized healthcare invoice generation, and structured backend data handling using Python and FastAPI.",
    involvement: "Software Engineer (Python & FastAPI Backend)",
    shortDescription:
      "Developed backend functionality for healthcare medical billing workflows using Python and FastAPI, supporting invoice processing, batch records, and ERP management endpoints.",
    problemStatement:
      "Medical stores and healthcare providers require dependable backend billing validation, accurate line-item calculations, and fast API responses across invoices.",
    solutionSummary:
      "Engineered FastAPI backend services handling medical billing calculations, invoice records, and structured operational workflows.",
    contribution:
      "Developed backend functionality and REST endpoints for medical billing workflows using Python and FastAPI.",
    outcome:
      "Delivered reliable backend medical billing services supporting healthcare operational workflows.",
    technologies: ["Python", "FastAPI", "REST APIs", "Billing Workflows"],
    architectureStack: {
      backend: ["Python", "FastAPI", "REST APIs"],
      database: ["Relational Medical & Invoice Schema"],
    },
    architectureDiagram: {
      classification: "Conceptual System Flow",
      title: "Healthcare Billing & Inventory ERP Workflow",
      note: "Conceptual illustration showing point-of-billing lookup, stock deduction, and reporting ledgers.",
      nodes: [
        {
          id: "erp-billing",
          label: "POS & Patient Billing",
          layer: "BILLING UI",
          detail: "Rapid medicine/service lookup, invoice line items, and tax calculation.",
        },
        {
          id: "erp-stock",
          label: "Inventory & Batch Ledger",
          layer: "STOCK CONTROL",
          detail: "Updates stock counts and highlights low inventory or expiry status.",
        },
        {
          id: "erp-reports",
          label: "Management Dashboards",
          layer: "REPORTING",
          detail: "Compiles structured daily billing summaries and operational audits.",
        },
      ],
    },
    features: [
      "Healthcare invoice generation & itemized billing",
      "Medical inventory and stock oversight dashboards",
      "Structured reporting views for daily operations",
    ],
    image: "/images/banners/medical-billing-erp-banner.webp",
    imageStyle: "widescreen",
    isConceptVisual: true,
    visualCaption:
      "Conceptual enterprise UI visual representing Medical Billing ERP dashboard and healthcare invoicing workflows.",
    links: [],
    layoutVariant: "editorial-right",
    beamShift: { x: "66%", y: "36%", tilt: "-18deg" },
  },
  {
    id: "calling-agent-app",
    slug: "calling-agent-app",
    index: "12",
    name: "Calling Agent App",
    subtitle: "Calling Agent Backend & Operations System",
    filterCategory: "enterprise",
    projectType: "Enterprise Software",
    categoryLabel: "CALL MANAGEMENT // JAVA & SPRING BOOT",
    year: "2026",
    platform: "Backend & Operations Console (Java & Spring Boot)",
    status: "Portfolio Showcase",
    purpose:
      "Support calling agent workflows, lead queue coordination, call disposition logging, and structured follow-up scheduling via a Java Spring Boot backend.",
    involvement: "Backend & Application Engineer (Java & Spring Boot)",
    shortDescription:
      "Developed a Spring Boot backend supporting calling agent workflows—coordinating agent queues, call states, outcome logging, and follow-up tracking.",
    problemStatement:
      "Field and desk calling teams lose context between manual phone logs, unprioritized callback lists, and disconnected agent activity records.",
    solutionSummary:
      "Built a structured Spring Boot backend supporting outbound/inbound agent calling queues, disposition state APIs, and follow-up tracking.",
    contribution:
      "Developed the Spring Boot backend architecture and endpoints supporting calling agent workflows.",
    outcome:
      "Delivered dependable backend APIs powering calling agent coordination and operational follow-up.",
    technologies: ["Java", "Spring Boot", "REST APIs", "Call Workflow Backend"],
    architectureStack: {
      backend: ["Java", "Spring Boot", "REST APIs"],
      integrations: ["Agent Queue & Call Disposition APIs"],
    },
    architectureDiagram: {
      classification: "Conceptual System Flow",
      title: "Agent Queue & Call Disposition Flow",
      note: "Conceptual illustration depicting prioritized queues, active call controls, and structured disposition logging.",
      nodes: [
        {
          id: "ca-queue",
          label: "Prioritized Call Queue",
          layer: "AGENT QUEUE",
          detail: "Surfaces assigned contacts, callback times, and context notes.",
        },
        {
          id: "ca-session",
          label: "Active Call Workflow",
          layer: "CALL CONTROLS",
          detail: "Tracks call status, agent availability, and quick outcome tags.",
        },
        {
          id: "ca-log",
          label: "Follow-Up & CRM Sync",
          layer: "ACTIVITY LOG",
          detail: "Saves timestamps, agent remarks, and scheduled next callbacks.",
        },
      ],
    },
    features: [
      "Structured agent call queue and lead list interface",
      "Active call workflow and outcome tagging",
      "Follow-up scheduling & activity logging",
    ],
    image: "/images/banners/calling-agent-app-banner.webp",
    imageStyle: "widescreen",
    isConceptVisual: true,
    visualCaption:
      "Conceptual interface illustration depicting Calling Agent App call queues and acoustic workflow UI.",
    links: [],
    layoutVariant: "editorial-left",
    beamShift: { x: "58%", y: "32%", tilt: "-22deg" },
  },
  {
    id: "ogi-jarvis",
    slug: "ogi-jarvis",
    index: "13",
    name: "OGI / JARVIS",
    subtitle: "Cross-Platform AI Voice Assistant",
    filterCategory: "ai",
    projectType: "Desktop AI Application",
    categoryLabel: "PYTHON & JYTHON // VOICE AI",
    year: "2023",
    platform: "Desktop Application (Tkinter + Jython)",
    status: "Completed",
    purpose:
      "Create a responsive desktop voice assistant combining online speech/NLP commands with resilient offline Java functionality.",
    involvement: "Creator & Software Engineer",
    shortDescription:
      "A cross-platform desktop voice assistant powered by Python and Java (Jython), combining speech recognition, NLP commands, web scraping, API modules, and offline fallback games.",
    problemStatement:
      "Traditional simple voice scripts fail completely when internet connectivity drops and lack unified desktop interaction across Python automation and Java components.",
    solutionSummary:
      "Engineered OGI (JARVIS) using Python and Java (Jython) with a Tkinter desktop interface—supporting speech recognition, web scraping, stock/knowledge lookups online, and automatic switching to Java offline games when disconnected.",
    contribution:
      "Built the voice recognition pipeline, Tkinter interface, API/scraping modules, and automatic offline Java game switching logic.",
    outcome:
      "Completed and published as an open-source cross-platform assistant repository on GitHub.",
    technologies: ["Python", "Java (Jython)", "Speech Recognition", "NLP", "Tkinter"],
    architectureStack: {
      frontend: ["Tkinter Desktop UI"],
      backend: ["Python", "Java (Jython)"],
      integrations: ["Speech Recognition", "NLP", "Web Scraping & APIs"],
    },
    architectureDiagram: {
      classification: "Actual Implemented Architecture",
      title: "Hybrid Online/Offline Voice Assistant Execution Flow",
      note: "Shows verified runtime branching between online Python assistant modules and offline Java game fallback.",
      nodes: [
        {
          id: "tk-ui",
          label: "Tkinter Interface",
          layer: "DESKTOP UI",
          detail:
            "Desktop window handling assistant interactions, status display, and user triggers.",
        },
        {
          id: "voice-nlp",
          label: "Speech & NLP Engine",
          layer: "PYTHON CORE",
          detail:
            "Captures spoken commands and resolves intent for knowledge, stocks, or system tasks.",
        },
        {
          id: "online-branch",
          label: "Online API & Scraping",
          layer: "CONNECTED MODE",
          detail:
            "Fetches real-time stock and knowledge responses via APIs and web scraping when online.",
        },
        {
          id: "offline-branch",
          label: "Java (Jython) Games",
          layer: "OFFLINE FALLBACK",
          detail:
            "Automatically switches to Java-based offline games when internet connectivity is unavailable.",
        },
      ],
    },
    features: [
      "Voice command recognition and natural language processing",
      "Real-time stock, web scraping, and API knowledge modules",
      "Tkinter-based desktop control interface",
      "Automatic switch to Java offline games without internet",
    ],
    image: "/images/ogi.png",
    imageStyle: "widescreen",
    visualCaption: "OGI Voice Assistant visual identity artwork.",
    links: [
      {
        label: "GitHub Repo",
        href: "https://github.com/sudhanshu368/OGI",
        kind: "github",
      },
    ],
    layoutVariant: "editorial-right",
    beamShift: { x: "70%", y: "38%", tilt: "-19deg" },
  },
  {
    id: "restaurant-management-system",
    slug: "restaurant-management-system",
    index: "14",
    name: "Restaurant Management System",
    subtitle: "Core Operations Engine in C++",
    filterCategory: "systems",
    projectType: "Systems Software",
    categoryLabel: "C++ // CONSOLE SYSTEMS",
    year: "2023",
    platform: "Console / CLI System",
    status: "Completed",
    purpose:
      "Model core restaurant menu selection, order entry, and billing calculations cleanly in pure C++.",
    involvement: "Creator & Software Engineer",
    shortDescription:
      "A structured restaurant operations management system written purely in C++ without a graphical user interface, focusing on core procedural/OOP execution.",
    problemStatement:
      "Early systems engineering requires understanding memory-light control flow, menu state, and billing logic directly without relying on visual UI frameworks.",
    solutionSummary:
      "Implemented a deterministic C++ console workflow managing restaurant menu categories, item quantities, and billing output entirely through standard terminal I/O.",
    contribution:
      "Implemented menu handling, order calculation, and restaurant workflow logic directly in C++.",
    outcome:
      "Published as a clean foundational C++ systems repository on GitHub.",
    technologies: ["C++"],
    architectureStack: {
      frontend: ["Console / CLI I/O (No GUI)"],
      backend: ["C++ Core Execution Logic"],
    },
    architectureDiagram: {
      classification: "Actual Implemented Architecture",
      title: "Pure C++ Console Execution Flow",
      note: "Reflects the lightweight single-process terminal execution with no GUI or external database.",
      nodes: [
        {
          id: "cli-in",
          label: "Terminal Menu Prompt",
          layer: "CLI INPUT",
          detail:
            "Receives dish selections and item quantities directly from standard console input.",
        },
        {
          id: "cpp-engine",
          label: "C++ Order Logic",
          layer: "CORE ENGINE",
          detail:
            "Processes item pricing, subtotals, and order state in memory without GUI overhead.",
        },
        {
          id: "cli-out",
          label: "Console Bill Output",
          layer: "CLI OUTPUT",
          detail:
            "Prints structured itemized order summary and final bill to the terminal.",
        },
      ],
    },
    features: [
      "Pure C++ execution without GUI overhead",
      "Structured menu & order calculation workflows",
      "Clean console-driven interaction model",
    ],
    image: "/images/restaurant.png",
    imageStyle: "terminal",
    visualCaption:
      "Project banner artwork (system runs directly as a C++ terminal/CLI application with no GUI).",
    links: [
      {
        label: "GitHub Repo",
        href: "https://github.com/sudhanshu368/Restaurant-Management",
        kind: "github",
      },
    ],
    layoutVariant: "editorial-left",
    beamShift: { x: "56%", y: "40%", tilt: "-26deg" },
  },
];

export function getProjectBySlug(slug: string): FeaturedProject | undefined {
  return FEATURED_PROJECTS.find((p) => p.slug === slug);
}
