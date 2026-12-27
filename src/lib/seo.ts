import { BRAND_IDENTITY } from "@/lib/design-system";
import type { FeaturedProject } from "@/lib/projects-data";

const VERIFIED_DEFAULT_ORIGIN = "https://sudhanshu368.github.io/portfolio-site";

export function getSiteOrigin(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  return VERIFIED_DEFAULT_ORIGIN;
}

export function getMetadataBase(): URL {
  return new URL(`${getSiteOrigin()}/`);
}

export function getCanonicalUrl(routePath: string): string {
  const origin = getSiteOrigin();
  const normalized = routePath.startsWith("/") ? routePath : `/${routePath}`;
  if (normalized === "/") {
    return `${origin}/`;
  }
  return normalized.endsWith("/")
    ? `${origin}${normalized}`
    : `${origin}${normalized}/`;
}

export function getAssetAbsoluteUrl(assetPath: string): string {
  const origin = getSiteOrigin();
  const normalized = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
  return `${origin}${normalized}`;
}

export function getPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: BRAND_IDENTITY.name,
    jobTitle: "Software Engineer",
    description: BRAND_IDENTITY.positioning,
    url: getCanonicalUrl("/"),
    image: getAssetAbsoluteUrl(BRAND_IDENTITY.portraitPath),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressCountry: "IN",
    },
    sameAs: [BRAND_IDENTITY.github],
    knowsAbout: [
      "Software Engineering",
      "Flutter",
      "React",
      "Next.js",
      "TypeScript",
      "Kotlin",
      "PostgreSQL",
      "Supabase",
      "Firebase",
      "Docker",
    ],
  };
}

export function getWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${BRAND_IDENTITY.name} — ${BRAND_IDENTITY.title}`,
    description: BRAND_IDENTITY.supportingTagline,
    url: getCanonicalUrl("/"),
    author: {
      "@type": "Person",
      name: BRAND_IDENTITY.name,
    },
  };
}

export function getProjectJsonLd(project: FeaturedProject) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.name,
    description: project.shortDescription,
    url: getCanonicalUrl(`/projects/${project.slug}`),
    image: getAssetAbsoluteUrl(project.image),
    programmingLanguage: project.technologies,
    runtimePlatform: project.platform,
    author: {
      "@type": "Person",
      name: BRAND_IDENTITY.name,
    },
  };
}
