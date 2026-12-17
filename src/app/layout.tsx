import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { skills } from "@/data/skills";
import { socialLinks } from "@/data/social-links";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { MouseGlow } from "@/components/layout/mouse-glow";
import { TooltipProvider } from "@/components/ui/tooltip";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://pustamrai.com.np";
const siteTitle = "Pustam Rai - Full Stack Developer";
const siteDescription =
  "Portfolio of Pustam Rai, a full stack developer. I build fast, accessible web apps with React, Next.js, TypeScript, PostgreSQL and the MERN stack.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  applicationName: "Pustam Rai Portfolio",
  authors: [{ name: "Pustam Rai", url: siteUrl }],
  creator: "Pustam Rai",
  publisher: "Pustam Rai",
  keywords: [
    "Pustam Rai",
    "Full Stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "MERN Stack",
  ],
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Pustam Rai",
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    creator: "@RaiPustam",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

const personId = `${siteUrl}/#person`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: "Pustam Rai",
      url: siteUrl,
      image: `${siteUrl}/pustam-professional.jpg`,
      jobTitle: "Full Stack Developer",
      description: siteDescription,
      knowsAbout: skills.flatMap((group) => group.items),
      sameAs: socialLinks.map((link) => link.href),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Pustam Rai",
      description: siteDescription,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeProvider>
          <TooltipProvider>
            <MouseGlow />
            <div className="app-shell flex h-dvh flex-col overflow-hidden">
              <Navbar />
              <div className="app-scroll min-h-0 flex-1 overflow-y-auto">
                {children}
                <Footer />
              </div>
            </div>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
