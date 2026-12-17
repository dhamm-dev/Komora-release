"use client";

import Link from "next/link";
import { Github } from "lucide-react";
import type { MouseEvent } from "react";
import { APP_CONFIG, withBasePath } from "@/config/app";

export function Navbar() {
  function handleScrollTop(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800 bg-[#111113]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href="/"
          onClick={handleScrollTop}
          aria-label={`${APP_CONFIG.app.name} — Kembali ke atas`}
          className="flex items-center transition-opacity hover:opacity-90"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={withBasePath(APP_CONFIG.brand.wordmark)}
            alt={APP_CONFIG.app.name}
            className="h-7 w-auto object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-6 text-xs font-medium text-zinc-400 md:flex">
          <a href="#tentang" className="transition-colors hover:text-zinc-100">
            Tentang
          </a>
          <a href="#fitur" className="transition-colors hover:text-zinc-100">
            Fitur
          </a>
          <a
            href="#patch-notes"
            className="transition-colors hover:text-zinc-100"
          >
            Riwayat Patch
          </a>
          <a href="#install" className="transition-colors hover:text-zinc-100">
            Cara Install
          </a>
        </nav>

        <a
          href={APP_CONFIG.github.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800"
        >
          <Github className="h-3.5 w-3.5" />
          <span>GitHub</span>
        </a>
      </div>
    </header>
  );
}
