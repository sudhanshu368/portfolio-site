import type { TechnicalInsight } from "./insights-data";
import { BRAND_IDENTITY } from "./design-system";
import type { FeaturedProject } from "./projects-data";
import type { ServiceOffering } from "./services-data";

const DEFAULT_FALLBACK_ORIGIN = "https://sudhanshu368.github.io/portfolio-site";

export function getSiteOrigin(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  return DEFAULT_FALLBACK_ORIGIN;
}

export function getMetadataBase(): URL {
  return new URL(`${getSiteOrigin()}/`);
}

export function getCanonicalUrl(routePath = "/"): string {
  const origin = getSiteOrigin();
  const normalized = routePath.startsWith("/") ? routePath : `/${routePath}`;
  if (normalized === "/") {
    return `${origin}/`;
  }
  const withSlash = normalized.endsWith("/") ? normalized : `${normalized}/`;
  return `${origin}${withSlash}`;
}

export function getAssetAbsoluteUrl(assetPath: string): string {
  if (/^https?:\/\//i.test(assetPath)) {
    return assetPath;
  }
  const origin = getSiteOrigin();
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim() ?? "";
  const normalizedAsset = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
  if (basePath && origin.endsWith(basePath)) {
    return `${origin}${normalizedAsset}`;
  }
  return `${origin}${basePath}${normalizedAsset}`;
}

export function getPersonId(): string {
  return `${getSiteOrigin()}/#person`;
}

export function getWebSiteId(): string {
  return `${getSiteOrigin()}/#website`;
}

export function getPersonJsonLd() {
  const origin = getSiteOrigin();
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": getPersonId(),
    name: BRAND_IDENTITY.name,
    alternateName: ["Er. Sudhanshu Shekhar", "Er. Sudhanshu"],
    jobTitle: "Software Engineer",
    description: BRAND_IDENTITY.positioning,
    url: `${origin}/`,
    image: getAssetAbsoluteUrl(BRAND_IDENTITY.portraitPath),
    email: `mailto:${BRAND_IDENTITY.email}`,
    telephone: BRAND_IDENTITY.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    homeLocation: {
      "@type": "Place",
      name: BRAND_IDENTITY.homeRegion,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: BRAND_IDENTITY.college,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Amritsar",
        addressRegion: "Punjab",
        addressCountry: "IN",
      },
    },
    sameAs: [BRAND_IDENTITY.github],
    knowsAbout: [
      "Software Engineering",
      "Full Stack Web Development",
      "Mobile Application Development",
      "Flutter & Dart",
      "React Native",
      "React & Next.js",
      "TypeScript",
      "Java",
      "Python",
      "Node.js & REST APIs",
      "PostgreSQL & Supabase",
      "Redis & Firebase",
      "ERP & CRM Software Engineering",
      "E-Commerce Application Development",
      "AI-Assisted Software Engineering",
      "2D & 3D Game Development",
      "Linux, Docker & CI/CD Deployment",
    ],
  };
}

export function getWebSiteJsonLd() {
  const origin = getSiteOrigin();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": getWebSiteId(),
    name: `${BRAND_IDENTITY.name} — Software Engineer Portfolio`,
    description: BRAND_IDENTITY.supportingTagline,
    url: `${origin}/`,
    inLanguage: "en-IN",
    author: { "@id": getPersonId() },
    publisher: { "@id": getPersonId() },
  };
}

export function getProfilePageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${getCanonicalUrl("/")}#profile`,
    url: getCanonicalUrl("/"),
    name: `${BRAND_IDENTITY.name} — Software Engineer | Portfolio & Services`,
    isPartOf: { "@id": getWebSiteId() },
    mainEntity: { "@id": getPersonId() },
  };
}

export function getBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: getCanonicalUrl(item.path),
    })),
  };
}

export function getProjectJsonLd(project: FeaturedProject) {
  const pageUrl = getCanonicalUrl(`/projects/${project.slug}`);
  const isGame =
    project.categoryLabel.toLowerCase().includes("game") ||
    project.projectType === "Puzzle Game" ||
    project.slug === "liquid-sort";

  return {
    "@context": "https://schema.org",
    "@type": isGame ? "VideoGame" : "SoftwareApplication",
    "@id": `${pageUrl}#software`,
    name: project.name,
    description: project.shortDescription,
    applicationCategory: project.categoryLabel,
    operatingSystem: project.platform,
    url: pageUrl,
    image: getAssetAbsoluteUrl(project.image),
    author: { "@id": getPersonId() },
    creator: { "@id": getPersonId() },
    keywords: project.technologies.join(", "),
  };
}

export function getServiceJsonLd(service: ServiceOffering) {
  const pageUrl = getCanonicalUrl(`/services/${service.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: service.title,
    serviceType: service.shortTitle,
    description: service.seoDescription,
    url: pageUrl,
    provider: { "@id": getPersonId() },
    areaServed: [
      { "@type": "City", name: "Bengaluru" },
      { "@type": "State", name: "Karnataka" },
      { "@type": "State", name: "Bihar" },
      { "@type": "Country", name: "India" },
      { "@type": "Place", name: "Worldwide" },
    ],
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: getCanonicalUrl(`/hire-me`),
    },
  };
}

export function getInsightJsonLd(article: TechnicalInsight) {
  const pageUrl = getCanonicalUrl(`/insights/${article.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${pageUrl}#article`,
    headline: article.title,
    description: article.seoDescription,
    url: pageUrl,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    articleSection: article.category,
    inLanguage: "en-IN",
    author: { "@id": getPersonId() },
    publisher: { "@id": getPersonId() },
    keywords: article.keywords.join(", "),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
  };
}
