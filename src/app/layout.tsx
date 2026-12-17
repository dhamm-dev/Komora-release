import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { APP_CONFIG } from "@/config/app";
import "./globals.css";

export const metadata: Metadata = {
  title: `${APP_CONFIG.app.name} — Download APK & Patch Updates`,
  description: APP_CONFIG.app.description,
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
