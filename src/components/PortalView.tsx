"use client";

import {
  Download,
  ExternalLink,
  Info,
  Lock,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { ComicBackdropShapes } from "@/components/ComicAccents";
import { Navbar } from "@/components/Navbar";
import { PatchTimeline } from "@/components/PatchTimeline";
import { ScreenshotShowcase } from "@/components/ScreenshotShowcase";
import { APP_CONFIG, withBasePath, type FeatureItem } from "@/config/app";
import { useLiveReleases } from "@/hooks/useLiveReleases";
import type { ReleasesSummary } from "@/lib/github";

const FEATURE_ICONS = {
  zap: Zap,
  refresh: RefreshCw,
  shield: ShieldCheck,
  sparkles: Sparkles,
} as const;

const FEATURE_ACCENT_TEXT: Record<FeatureItem["tone"], string> = {
  primary: "var(--brand-primary)",
  secondary: "var(--brand-secondary)",
  accent: "var(--brand-accent)",
  warm: "var(--brand-warm)",
};

export function PortalView({
  initialSummary,
}: {
  initialSummary: ReleasesSummary;
}) {
  const summary = useLiveReleases(initialSummary);
  const latest = summary.latest;
  const backdropSlides = [
    ...APP_CONFIG.brand.heroBackdrops,
    ...APP_CONFIG.brand.heroBackdrops,
  ];

  return (
    <div className="min-h-screen bg-[#111113] text-zinc-100">
      <Navbar />

      {/* Top Hero Wrapper dengan Background Gambar Komik + Gradasi Hilang ke Bawah */}
      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 select-none overflow-hidden"
        >
          <div className="grid h-full w-full grid-cols-2 gap-3 opacity-35 sm:opacity-30 md:grid-cols-4">
            {backdropSlides.map((src, idx) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={`${src}-${idx}`}
                src={withBasePath(src)}
                alt=""
                className="h-full w-full scale-105 object-cover object-top"
              />
            ))}
          </div>

          {/* Overlay gelap agar teks hero tetap tajam + gradasi hilang mulus ke #111113 di bawah */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(17,17,19,0.58) 0%, rgba(17,17,19,0.72) 48%, rgba(17,17,19,0.94) 82%, #111113 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 25% 35%, rgba(17,17,19,0.55) 0%, transparent 65%)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-5xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
          {!APP_CONFIG.app.downloadLocked && summary.source === "fallback" && (
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#F2C14E]/30 bg-[#18181B]/85 px-4 py-2.5 text-xs text-[#FDE68A] backdrop-blur-md">
              <div className="flex items-center gap-2">
                <Info className="h-4 w-4 shrink-0 text-[#F2C14E]" />
                <span>{summary.statusMessage}</span>
              </div>
              <a
                href={APP_CONFIG.github.releasesUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-semibold underline underline-offset-2 hover:text-white"
              >
                <span>GitHub Releases</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          )}

          {/* Section 1: Pengenalan Aplikasi, Download & Requirement Device */}
          <section
            id="tentang"
            className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]"
          >
            <div className="space-y-6">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={withBasePath(APP_CONFIG.brand.mascot)}
                  alt={`Maskot ${APP_CONFIG.app.name}`}
                  className="h-28 w-auto shrink-0 self-start object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.65)] sm:h-32"
                />
                <div className="space-y-2.5">
                  <h1 className="text-3xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-4xl">
                    {APP_CONFIG.app.name}
                  </h1>
                  <p className="max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {APP_CONFIG.app.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {APP_CONFIG.app.downloadLocked ? (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-zinc-700/80 bg-zinc-900/90 px-5 py-3 text-sm font-semibold text-zinc-400 shadow-lg shadow-black/25 backdrop-blur-sm"
                  >
                    <Lock className="h-4 w-4 text-zinc-500" />
                    <span>{APP_CONFIG.app.downloadLockedText}</span>
                  </button>
                ) : latest ? (
                  <>
                    <a
                      href={latest.downloadUrl}
                      className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-zinc-950 shadow-lg shadow-black/30 transition-opacity hover:opacity-90"
                      style={{ backgroundColor: "var(--brand-primary)" }}
                    >
                      <Download className="h-4 w-4" />
                      <span>Download APK ({latest.tagName})</span>
                      <span className="rounded bg-black/15 px-1.5 py-0.5 font-mono text-[11px] font-semibold">
                        {latest.apkSizeFormatted}
                      </span>
                    </a>

                    <a
                      href={latest.releaseUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700/80 bg-zinc-900/85 px-4 py-3 text-sm font-semibold text-zinc-100 backdrop-blur-sm transition-colors hover:border-zinc-600 hover:bg-zinc-800"
                    >
                      <span>GitHub Release</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-zinc-700/80 bg-zinc-900/90 px-5 py-3 text-sm font-semibold text-zinc-400"
                  >
                    <span>Belum Ada Rilis APK</span>
                  </button>
                )}
              </div>

              {/* Requirement Device di bawah tombol download */}
              <div className="rounded-xl border border-zinc-800/90 bg-zinc-900/85 p-4 backdrop-blur-md">
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Requirement Device
                </p>
                <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {APP_CONFIG.deviceRequirements.map((req) => (
                    <div key={req.label} className="text-xs">
                      <dt className="text-zinc-500">{req.label}</dt>
                      <dd className="mt-0.5 font-semibold text-zinc-200">
                        {req.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <ScreenshotShowcase
                screenshots={APP_CONFIG.screenshots}
                appName={APP_CONFIG.app.name}
              />
            </div>
          </section>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <ComicBackdropShapes />

        <main className="relative mx-auto max-w-5xl px-4 pb-20 pt-4 sm:px-6">
          {/* Section 2: Fitur Aplikasi */}
          <section id="fitur" className="mt-6">
            <div className="mb-6">
              <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                Tentang Aplikasi
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                Gambaran singkat fungsi dan keunggulan {APP_CONFIG.app.name}.
              </p>
            </div>

            <div className="grid divide-y divide-zinc-800 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/75 shadow-[4px_4px_0_0_#27272a] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              {APP_CONFIG.features.map((feature, index) => {
                const Icon = FEATURE_ICONS[feature.icon];
                const borderTop =
                  index >= 2 ? "sm:border-t sm:border-zinc-800" : "";

                return (
                  <div
                    key={feature.id}
                    className={`relative overflow-hidden p-6 ${borderTop}`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 top-3 font-mono text-[10px] font-bold text-zinc-700"
                    >
                      0{index + 1}
                    </span>
                    <div className="flex items-center gap-2.5">
                      <Icon
                        className="h-4 w-4 shrink-0"
                        style={{ color: FEATURE_ACCENT_TEXT[feature.tone] }}
                      />
                      <h3 className="text-sm font-bold text-zinc-100">
                        {feature.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Section 3: Riwayat Patch & Changelog (hanya versi & perubahan) */}
          <section id="patch-notes" className="mt-16">
            <div className="mb-6">
              <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                Riwayat Patch
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                Catatan versi dan apa saja yang berubah pada tiap pembaruan.
              </p>
            </div>

            <PatchTimeline releases={summary.releases} />
          </section>

          {/* Section 4: Panduan Install */}
          <section id="install" className="mt-16">
            <div className="mb-6">
              <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                Cara Install APK
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {APP_CONFIG.installSteps.map((item) => (
                <div
                  key={item.step}
                  className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/75 p-5 shadow-[4px_4px_0_0_#27272a]"
                >
                  <div
                    aria-hidden="true"
                    className="manga-halftone pointer-events-none absolute -right-5 -top-5 h-20 w-20 rounded-full opacity-45"
                  />
                  <span
                    className="inline-block rounded border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] font-bold"
                    style={{ color: "var(--brand-primary)" }}
                  >
                    CH. 0{item.step}
                  </span>
                  <h3 className="mt-3 text-sm font-bold text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>

      <footer className="border-t border-zinc-800 bg-[#111113]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5 text-xs text-zinc-500 sm:px-6">
          <p>
            <span className="font-semibold text-zinc-300">
              {APP_CONFIG.app.name}
            </span>{" "}
            • {APP_CONFIG.app.developerName}
          </p>
        </div>
      </footer>
    </div>
  );
}
