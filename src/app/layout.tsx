import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { APP_CONFIG, SITE_URL, withBasePath, withSiteUrl } from "@/config/app";
import "./globals.css";

const pageTitle = `${APP_CONFIG.app.name} — Baca Manhwa, Manhua & Manga Bebas Iklan`;
const seoDescription = `${APP_CONFIG.app.name} adalah aplikasi Android gratis dan bebas iklan untuk membaca manhwa, manhua, dan manga yang dikembangkan oleh ${APP_CONFIG.app.developerName}.`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: APP_CONFIG.app.name,
      alternateName: ["Komora Komik", "Komora APK"],
      url: withSiteUrl("/"),
      description: seoDescription,
      inLanguage: "id",
      publisher: {
        "@type": "Person",
        name: APP_CONFIG.app.developerName,
        url: APP_CONFIG.github.profileUrl,
      },
    },
    {
      "@type": "SoftwareApplication",
      name: APP_CONFIG.app.name,
      alternateName: ["Komora Komik", "Komora APK"],
      applicationCategory: "EntertainmentApplication",
      operatingSystem: "Android 7.0+",
      url: withSiteUrl("/"),
      image: withSiteUrl(APP_CONFIG.brand.mascot),
      description: APP_CONFIG.app.description,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "IDR",
      },
      author: {
        "@type": "Person",
        name: APP_CONFIG.app.developerName,
        url: APP_CONFIG.github.profileUrl,
      },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: pageTitle,
  description: seoDescription,
  applicationName: APP_CONFIG.app.name,
  keywords: [
    "Komora",
    "Komora Komik",
    "Komora APK",
    "baca manhwa",
    "baca manhua",
    "baca manga",
    "aplikasi baca komik android",
    "baca komik bebas iklan",
    APP_CONFIG.app.developerName,
  ],
  authors: [
    { name: APP_CONFIG.app.developerName, url: APP_CONFIG.github.profileUrl },
  ],
  alternates: {
    canonical: withBasePath("/"),
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: withBasePath("/"),
    siteName: APP_CONFIG.app.name,
    title: pageTitle,
    description: seoDescription,
    images: [
      {
        url: withBasePath(APP_CONFIG.brand.mascot),
        alt: `${APP_CONFIG.app.name} Mascot`,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: pageTitle,
    description: seoDescription,
    images: [withBasePath(APP_CONFIG.brand.mascot)],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const themeVars = {
    "--brand-primary": APP_CONFIG.theme.primary,
    "--brand-primary-dark": APP_CONFIG.theme.primaryDark,
    "--brand-secondary": APP_CONFIG.theme.secondary,
    "--brand-accent": APP_CONFIG.theme.accent,
    "--brand-warm": APP_CONFIG.theme.warm,
    "--brand-surface": APP_CONFIG.theme.surface,
  } as CSSProperties;

  return (
    <html lang="id" className="dark" style={themeVars}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-screen overflow-x-hidden antialiased selection:bg-[color-mix(in_srgb,var(--brand-primary)_30%,transparent)]">
        {children}
      </body>
    </html>
  );
}
