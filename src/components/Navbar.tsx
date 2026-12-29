"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { APP_CONFIG } from "@/config/app";

export function Navbar() {
  function handleScrollTop(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#2E231F]/80 bg-[#120E0D]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          onClick={handleScrollTop}
          aria-label={`${APP_CONFIG.app.name} — Kembali ke atas`}
          className="text-sm font-extrabold tracking-wider transition-opacity hover:opacity-85 sm:text-base"
          style={{ color: "var(--brand-primary)" }}
        >
          {APP_CONFIG.app.name.toUpperCase()}
        </Link>

        <nav className="flex items-center gap-4 text-xs font-medium text-zinc-400 sm:gap-6 sm:text-sm">
          <a href="#fitur" className="transition-colors hover:text-white">
            Fitur
          </a>
          <a
            href="#patch-notes"
            className="transition-colors hover:text-white"
          >
            Riwayat Patch
          </a>
          <a href="#install" className="transition-colors hover:text-white">
            Cara Install
          </a>
        </nav>
      </div>
    </header>
  );
}
