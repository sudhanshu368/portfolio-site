import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Syne } from "next/font/google";
import "./globals.css";
import { BRAND_IDENTITY } from "@/lib/design-system";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import {
  getAssetAbsoluteUrl,
  getCanonicalUrl,
  getMetadataBase,
} from "@/lib/seo";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { MotionProvider, ScrollProgressIndicator } from "@/components/motion/MotionPrimitives";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { GlobalCinematicEnvironment } from "@/components/environment/GlobalCinematicEnvironment";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: `${BRAND_IDENTITY.name} — ${BRAND_IDENTITY.title}`,
    template: `%s | ${BRAND_IDENTITY.name}`,
  },
  description: `${BRAND_IDENTITY.supportingTagline} ${BRAND_IDENTITY.positioning}`,
  keywords: [
    "Sudhanshu Shekhar",
    "Software Engineer",
    "Bengaluru India",
    "B.Tech Computer Science Engineering",
    "Flutter",
    "React",
    "Next.js",
    "TypeScript",
    "Three.js",
    "WebGL",
  ],
  authors: [{ name: BRAND_IDENTITY.name, url: BRAND_IDENTITY.github }],
  creator: BRAND_IDENTITY.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: ["/icon.svg"],
    apple: [{ url: "/icon.svg" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: getCanonicalUrl("/"),
    siteName: `${BRAND_IDENTITY.name} — ${BRAND_IDENTITY.title}`,
    title: `${BRAND_IDENTITY.name} — ${BRAND_IDENTITY.title}`,
    description: BRAND_IDENTITY.supportingTagline,
    images: [
      {
        url: getAssetAbsoluteUrl(BRAND_IDENTITY.portraitPath),
        alt: `${BRAND_IDENTITY.name} — ${BRAND_IDENTITY.title}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND_IDENTITY.name} — ${BRAND_IDENTITY.title}`,
    description: BRAND_IDENTITY.supportingTagline,
    images: [getAssetAbsoluteUrl(BRAND_IDENTITY.portraitPath)],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#040507" },
    { media: "(prefers-color-scheme: light)", color: "#eef0ea" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${syne.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-dvh antialiased selection:bg-[var(--accent-primary)] selection:text-[#050703]">
        <ThemeProvider>
          <MotionProvider>
          <GoogleAnalytics />
            <ScrollProgressIndicator />
            <CustomCursor />
            <GlobalCinematicEnvironment />
            <Navbar />
            <main className="relative z-10">{children}</main>
            <Footer />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
