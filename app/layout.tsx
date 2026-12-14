import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  JetBrains_Mono,
  Newsreader,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { LanguageProvider } from "@/lib/language-context";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { SOCIAL_LINKS } from "@/lib/portfolio-data";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://ryudakai-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Benjamín Morales (@RyuDakai) — Ingeniería en Informática & Full-Stack",
    template: "%s | Benjamín Morales",
  },
  description:
    "Portafolio de Benjamín Morales, Ingeniero en Informática en proceso de titulación y Co-Founder en CobreTech (Calama, Chile). Proyecto de título CobreWash, cadocalama.cl, NuamTax y ACG.",
  keywords: [
    "Benjamín Morales",
    "RyuDakai",
    "Ingeniero en Informática",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "Kotlin Multiplatform",
    "CobreTech",
    "CobreWash",
    "Calama",
    "Chile",
  ],
  authors: [{ name: "Benjamín Morales", url: SOCIAL_LINKS.github }],
  creator: "Benjamín Morales",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: SITE_URL,
    siteName: "Benjamín Morales — Portfolio",
    title: "Benjamín Morales (@RyuDakai) — Ingeniería en Informática & Full-Stack",
    description:
      "Sistemas reales en producción: CobreWash (Proyecto de Título), cadocalama.cl, NuamTax y ACG. Next.js 16, TypeScript, PostgreSQL, Kotlin KMP y Flutter.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Benjamín Morales (@RyuDakai) — Full-Stack Developer",
    description:
      "Ingeniería en Informática (En Titulación) · Co-Founder en CobreTech · Calama, Chile.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0B",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  dateModified: "2026-12-14",
  mainEntity: {
    "@type": "Person",
    name: "Benjamín Morales",
    alternateName: "RyuDakai",
    jobTitle: "Full-Stack Developer & Co-Founder at CobreTech",
    description:
      "Ingeniero en Informática en proceso de titulación (INACAP, Calama, Chile). Desarrollador Full-Stack en Next.js, TypeScript, PostgreSQL, Kotlin Multiplatform y Flutter.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Calama",
      addressCountry: "CL",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "INACAP",
    },
    worksFor: {
      "@type": "Organization",
      name: "CobreTech",
      url: SOCIAL_LINKS.cobretech,
    },
    sameAs: [SOCIAL_LINKS.github, SOCIAL_LINKS.cobretech, SOCIAL_LINKS.novacore],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${bricolage.variable} ${newsreader.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="bg-obsidian text-cream antialiased selection:bg-copper selection:text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
