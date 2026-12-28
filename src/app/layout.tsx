import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { APP_CONFIG, SITE_URL, withBasePath } from "@/config/app";
import "./globals.css";

const pageTitle = `${APP_CONFIG.app.name} — Baca Manhwa, Manhua & Manga Bebas Iklan`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: pageTitle,
  description: APP_CONFIG.app.description,
  applicationName: APP_CONFIG.app.name,
  keywords: [
    "Komora",
    "Komora APK",
    "baca manhwa",
    "baca manhua",
    "baca manga",
    "aplikasi baca komik android",
    "baca komik bebas iklan",
  ],
  authors: [{ name: APP_CONFIG.app.developerName }],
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
    description: APP_CONFIG.app.description,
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
    description: APP_CONFIG.app.description,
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
      <body className="min-h-screen overflow-x-hidden antialiased selection:bg-[color-mix(in_srgb,var(--brand-primary)_30%,transparent)]">
        {children}
      </body>
    </html>
  );
}
