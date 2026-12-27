export interface CareerMilestone {
  id: string;
  index: string;
  period: string;
  badge: string;
  role: string;
  organization: string;
  location: string;
  employmentType: string;
  isPlaceholder?: boolean;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  contributions: string[];
  beamShift: { x: string; y: string; tilt: string };
}

export interface EducationRecord {
  index: string;
  degree: string;
  discipline: string;
  institution: string;
  location: string;
  period: string;
  result: string;
  status: string;
  highlights: string[];
}

export interface GrowthStage {
  index: string;
  id: string;
  title: string;
  theme: string;
  summary: string;
  focusAreas: string[];
}

export interface CertificationRecord {
  id: string;
  index: string;
  year: string;
  kind: "Certification" | "Coding Achievement";
  title: string;
  issuer: string;
  detail: string;
  hasAssetPlaceholder: boolean;
  assetNote: string;
}

export const CAREER_JOURNEY_COPY = {
  eyebrow: "07 // PROFESSIONAL EXPERIENCE & CAREER JOURNEY",
  heading: "CAREER JOURNEY",
  supportingStatement:
    "An ambitious Software Engineer with experience across 30+ software projects, applications and digital products.",
} as const;

export const CAREER_MILESTONES: CareerMilestone[] = [
  {
    id: "codesoar-fulltime",
    index: "01",
    period: "JULY 2026 – PRESENT",
    badge: "FULL-TIME // ACTIVE ROLE",
    role: "Software Engineer — Mobile & Backend Systems",
    organization: "CodeSoar Technologies",
    location: "Bengaluru, India",
    employmentType: "Full-Time Industry Role",
    summary:
      "Developing and maintaining mobile applications, integrating REST APIs, managing production Play Store compliance, and accelerating workflows with AI coding agents.",
    responsibilities: [
      "Develop and maintain production mobile applications, integrate REST APIs, and implement core business features.",
      "Manage production deployments, version updates, debugging, and Google Play Store compliance.",
      "Use AI coding agents to assist implementation clarity, debugging, and architectural refinement.",
      "Collaborate across Flutter, Dart, Firebase, and backend API integrations.",
    ],
    technologies: [
      "Flutter",
      "Dart",
      "REST APIs",
      "Firebase",
      "Play Store Console",
      "AI Coding Agents",
    ],
    contributions: ["LibSoar", "GlowDew", "Production App Releases"],
    beamShift: { x: "64%", y: "28%", tilt: "-20deg" },
  },
  {
    id: "codesoar-internship",
    index: "02",
    period: "JANUARY 2026 – JULY 2026",
    badge: "INTERNSHIP // MOBILE ENGINEERING",
    role: "Mobile Application Engineering Intern",
    organization: "CodeSoar Technologies",
    location: "Bengaluru, India",
    employmentType: "Industry Internship",
    summary:
      "Developed Android and Flutter applications across Java, Kotlin, Dart, and Firebase—integrating authentication, REST APIs, Razorpay payments, and release QA.",
    responsibilities: [
      "Developed native Android and cross-platform Flutter apps using Java, Kotlin, Dart, and Firebase.",
      "Integrated Firebase Authentication, database services, REST APIs, and Razorpay payment gateways.",
      "Performed functional testing, UI/UX refinements, debugging, and production deployment support.",
    ],
    technologies: [
      "Java",
      "Kotlin",
      "Flutter",
      "Dart",
      "Firebase",
      "Razorpay",
      "REST APIs",
    ],
    contributions: ["LibSoar", "GlowDew", "Payment & Auth Modules"],
    beamShift: { x: "52%", y: "36%", tilt: "-25deg" },
  },
  {
    id: "android-systems-2025",
    index: "03",
    period: "2025",
    badge: "INDEPENDENT ENGINEERING & DSA",
    role: "Software Engineering & Multi-App Android Systems",
    organization: "Independent Portfolio & Problem Solving",
    location: "India",
    employmentType: "Systems & Mobile Projects",
    summary:
      "Designed and implemented the three-app MilkoSys Android ecosystem in Kotlin with Firebase while maintaining daily algorithmic problem-solving discipline on LeetCode.",
    responsibilities: [
      "Engineered MilkoSys Dairy, MilkoSys Customer, and MilkoSys Hero Android applications in Kotlin with real-time Firebase synchronization.",
      "Implemented automated dairy fat/SNF rate calculation, inventory logs, digital billing, and Razorpay/COD checkout.",
      "Completed Udemy Android Development with Kotlin training and earned LeetCode 100 Days & DCC March/April 2025 badges.",
    ],
    technologies: ["Kotlin", "Firebase", "Android", "Razorpay", "DSA"],
    contributions: ["MilkoSys Dairy", "MilkoSys Customer", "MilkoSys Hero"],
    beamShift: { x: "48%", y: "38%", tilt: "-22deg" },
  },
  {
    id: "btech-foundation",
    index: "04",
    period: "2022 – 2026",
    badge: "ACADEMIC & FOUNDATIONAL ENGINEERING",
    role: "B.Tech Computer Science Engineering",
    organization: "Amritsar Group of Colleges (AGC)",
    location: "Amritsar, Punjab",
    employmentType: "Undergraduate Engineering Degree",
    summary:
      "Completed B.Tech in Computer Science and Engineering (CGPA: 7.34/10) across DSA, OOP, DBMS, OS, and Computer Networks while building desktop, backend, and C++ systems projects.",
    responsibilities: [
      "Studied core CS fundamentals—DSA, OOP, DBMS, Operating Systems, Computer Networks, and software architecture.",
      "Built OGI / JARVIS Voice Assistant in Python & Java (Jython) and Restaurant Management System in C++.",
      "Completed Udemy Learn Java Programming (2024) training.",
    ],
    technologies: ["Java", "Python", "C++", "SQL", "DSA & DBMS"],
    contributions: ["OGI / JARVIS Voice Assistant", "Restaurant Management System"],
    beamShift: { x: "68%", y: "34%", tilt: "-18deg" },
  },
];

export const EDUCATION_RECORDS: EducationRecord[] = [
  {
    index: "01",
    degree: "Bachelor of Technology (B.Tech)",
    discipline: "Computer Science and Engineering",
    institution: "Amritsar Group of Colleges (AGC)",
    location: "Amritsar, Punjab",
    period: "2022 – 2026",
    result: "CGPA: 7.34/10",
    status: "Graduated",
    highlights: [
      "Core CS fundamentals, algorithms, databases, and systems architecture.",
      "Applied engineering coursework alongside production & independent software builds.",
    ],
  },
  {
    index: "02",
    degree: "Senior Secondary (12th Grade)",
    discipline: "Higher Secondary Education",
    institution: "Lalit Narain Tirhut College",
    location: "Muzaffarpur, Bihar",
    period: "2021",
    result: "70.4%",
    status: "Completed",
    highlights: [
      "Completed senior secondary foundation prior to undergraduate computer science.",
    ],
  },
  {
    index: "03",
    degree: "Secondary School (10th Grade)",
    discipline: "Secondary Education",
    institution: "High School Chhajan Mohini",
    location: "Muzaffarpur, Bihar",
    period: "2019",
    result: "73.6%",
    status: "Completed",
    highlights: [
      "Completed foundational secondary schooling in Muzaffarpur, Bihar.",
    ],
  },
];

export const EXPOSURE_30_DOMAINS = [
  "Mobile applications",
  "Web applications",
  "Business websites",
  "Dashboards",
  "CRM and ERP systems",
  "Custom business software",
  "AI and automation",
  "2D and 3D game development",
] as const;

export const ENGINEERING_GROWTH_STAGES: GrowthStage[] = [
  {
    index: "01",
    id: "fundamentals",
    title: "Programming fundamentals",
    theme: "FOUNDATIONS",
    summary:
      "Built core problem-solving rigor across C++, Java, Python, and daily algorithmic challenges—learning memory control, OOP, and clean logic.",
    focusAreas: ["C++", "Java", "Python", "LeetCode 100 Days & DCC"],
  },
  {
    index: "02",
    id: "software-eng",
    title: "Software engineering",
    theme: "SYSTEM DISCIPLINE",
    summary:
      "Evolved from isolated code scripts into structured software engineering—emphasizing modular design, version control, and systematic functional QA testing.",
    focusAreas: ["Git & GitHub", "Functional Testing", "Code Structure"],
  },
  {
    index: "03",
    id: "mobile-dev",
    title: "Mobile application development",
    theme: "CROSS-PLATFORM & NATIVE",
    summary:
      "Advanced into native Kotlin Android suites (MilkoSys) and cross-platform Flutter & Dart production applications (LibSoar, GlowDew, Kisan App).",
    focusAreas: ["Flutter", "Dart", "Kotlin", "React Native"],
  },
  {
    index: "04",
    id: "web-eng",
    title: "Web engineering",
    theme: "INTERFACES & PLATFORMS",
    summary:
      "Expanded into modern responsive web applications and business interfaces with React, Next.js, TypeScript, HTML5, CSS3, and Tailwind CSS.",
    focusAreas: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    index: "05",
    id: "databases",
    title: "Database technologies",
    theme: "DATA ARCHITECTURE",
    summary:
      "Practiced schema modeling and real-time persistence across relational SQL and cloud data platforms including PostgreSQL, Supabase, Redis, and Firebase.",
    focusAreas: ["PostgreSQL", "Supabase", "Redis", "Firebase Firestore"],
  },
  {
    index: "06",
    id: "custom-software",
    title: "Custom software development",
    theme: "BUSINESS WORKFLOWS",
    summary:
      "Applied engineering skills across multi-branch management, billing, inventory alerts, dashboards, CRM, and ERP operational workflows.",
    focusAreas: ["Dashboards", "CRM & ERP", "Billing & Inventory"],
  },
  {
    index: "07",
    id: "cloud-deploy",
    title: "Cloud and deployment",
    theme: "PRODUCTION DELIVERY",
    summary:
      "Learned server setup, containerization, and automated shipping workflows across Linux, Docker, VPS, GitHub Actions, CI/CD, Vercel, Render, and Play Store.",
    focusAreas: ["Linux", "Docker", "CI/CD", "Vercel & Render"],
  },
  {
    index: "08",
    id: "ai-assisted",
    title: "AI-assisted engineering",
    theme: "MODERN WORKFLOWS",
    summary:
      "Integrated voice automation (OGI/JARVIS) and modern AI engineering companions—Claude, Cursor, AI Agents, and Google Antigravity—into architecture and debugging workflows.",
    focusAreas: ["Voice AI", "Claude & Cursor", "Google Antigravity"],
  },
  {
    index: "09",
    id: "game-dev",
    title: "2D and 3D game development",
    theme: "INTERACTIVE GRAPHICS",
    summary:
      "Explored interactive game logic and real-time 3D rendering—spanning Java-based 2D offline games inside OGI and interactive Three.js / WebGL 3D scenes on the web.",
    focusAreas: ["Java Offline Games", "Three.js / WebGL", "Real-Time 3D"],
  },
];

export const CERTIFICATIONS_AND_ACHIEVEMENTS: CertificationRecord[] = [
  {
    id: "udemy-kotlin",
    index: "01",
    year: "2025",
    kind: "Certification",
    title: "Android Development with Kotlin",
    issuer: "Udemy",
    detail:
      "Structured training covering Kotlin fundamentals, Android UI architecture, and mobile app implementation.",
    hasAssetPlaceholder: true,
    assetNote: "Certificate PDF / Image Asset Placeholder — Upload Verified File",
  },
  {
    id: "udemy-java",
    index: "02",
    year: "2024",
    kind: "Certification",
    title: "Java Full Stack Development (Beginner to Advanced)",
    issuer: "Udemy",
    detail:
      "Comprehensive Java full-stack coursework spanning core Java programming and application architecture.",
    hasAssetPlaceholder: true,
    assetNote: "Certificate PDF / Image Asset Placeholder — Upload Verified File",
  },
  {
    id: "leetcode-100",
    index: "03",
    year: "2025",
    kind: "Coding Achievement",
    title: "100 Days Badge",
    issuer: "LeetCode",
    detail:
      "Achieved the 100 Days of Code challenge on LeetCode through consistent daily algorithmic problem solving.",
    hasAssetPlaceholder: true,
    assetNote: "Achievement Badge Asset Placeholder — Optional Upload",
  },
  {
    id: "leetcode-dcc",
    index: "04",
    year: "2025",
    kind: "Coding Achievement",
    title: "DCC March 2025 & DCC April 2025",
    issuer: "LeetCode",
    detail:
      "Completed consecutive Daily Coding Challenges (DCC) across March 2025 and April 2025 on LeetCode.",
    hasAssetPlaceholder: true,
    assetNote: "Achievement Badge Asset Placeholder — Optional Upload",
  },
];
