"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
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
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  APP_CONFIG,
  withBasePath,
  type ApkVariantId,
  type FeatureItem,
} from "@/config/app";
import { useLiveReleases } from "@/hooks/useLiveReleases";
import type { ReleasesSummary } from "@/lib/github";

interface NavigatorUAData {
  platform?: string;
  getHighEntropyValues?: (hints: string[]) => Promise<{
    architecture?: string;
    bitness?: string;
    platform?: string;
  }>;
}

interface DetectedDevice {
  variant: ApkVariantId;
  reason: "android" | "desktop";
}

async function detectRecommendedVariant(): Promise<DetectedDevice | null> {
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent.toLowerCase();
  const isAndroid = ua.includes("android");
  const isIos = /iphone|ipad|ipod/.test(ua);

  const uaData = (navigator as Navigator & { userAgentData?: NavigatorUAData })
    .userAgentData;
  if (uaData?.getHighEntropyValues) {
    try {
      const info = await uaData.getHighEntropyValues([
        "architecture",
        "bitness",
        "platform",
      ]);
      const plat = (info.platform || uaData.platform || "").toLowerCase();
      const arch = (info.architecture || "").toLowerCase();
      const bits = info.bitness || "";

      if (plat === "android" || isAndroid) {
        if (arch.includes("x86")) return { variant: "x86_64", reason: "android" };
        if (arch.includes("arm") && bits === "64") {
          return { variant: "arm64", reason: "android" };
        }
        if (arch.includes("arm") && bits === "32") {
          return { variant: "armeabi", reason: "android" };
        }
      }

      if (plat === "windows" || plat === "linux" || plat === "macos") {
        return { variant: "x86_64", reason: "desktop" };
      }
    } catch {
      // Abaikan jika browser membatasi high-entropy hints
    }
  }

  if (isAndroid) {
    if (ua.includes("x86_64") || ua.includes("x86-64")) {
      return { variant: "x86_64", reason: "android" };
    }
    if (ua.includes("aarch64") || ua.includes("arm64")) {
      return { variant: "arm64", reason: "android" };
    }
    if (ua.includes("armv7") || ua.includes("armeabi")) {
      return { variant: "armeabi", reason: "android" };
    }
  }

  if (!isAndroid && !isIos && /(windows|macintosh|linux x86_64|x86_64|win64)/.test(ua)) {
    return { variant: "x86_64", reason: "desktop" };
  }

  return null;
}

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

  const [selectedVariantId, setSelectedVariantId] =
    useState<ApkVariantId>("universal");
  const [detectedDevice, setDetectedDevice] = useState<DetectedDevice | null>(
    null
  );
  const userPickedRef = useRef(false);

  useEffect(() => {
    let active = true;
    detectRecommendedVariant().then((detected) => {
      if (!active || !detected) return;
      setDetectedDevice(detected);
      if (!userPickedRef.current) {
        setSelectedVariantId(detected.variant);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const availableVariants = latest?.variants ?? [];
  const visibleVariants =
    availableVariants.length > 0
      ? APP_CONFIG.variants.filter((meta) =>
          availableVariants.some((asset) => asset.id === meta.id)
        )
      : APP_CONFIG.variants;

  const activeVariantMeta =
    visibleVariants.find((v) => v.id === selectedVariantId) ??
    visibleVariants[0] ??
    APP_CONFIG.variants[0];

  const activeAsset =
    availableVariants.find((v) => v.id === activeVariantMeta.id) ??
    availableVariants.find((v) => v.id === "universal") ??
    availableVariants[0] ??
    null;

  const backdropSlides = [
    ...APP_CONFIG.brand.heroBackdrops,
    ...APP_CONFIG.brand.heroBackdrops,
  ];

  const recommendedVariantId = detectedDevice?.variant ?? null;
  const getVariantApkName = (id: ApkVariantId): string => {
    const live = availableVariants.find((a) => a.id === id)?.apkName;
    if (live) return live;
    return (
      APP_CONFIG.variants.find((v) => v.id === id)?.defaultApkName ??
      "Komora.apk"
    );
  };

  const activeApkName = activeAsset?.apkName ?? activeVariantMeta.defaultApkName;

  const variantHintText = detectedDevice
    ? detectedDevice.reason === "desktop"
      ? `Terdeteksi PC — pilih ${getVariantApkName("x86_64")} untuk emulator, atau ${getVariantApkName("universal")} untuk HP.`
      : `Disarankan ${getVariantApkName(recommendedVariantId ?? "arm64")} untuk perangkatmu.`
    : `Bingung? Pakai ${getVariantApkName("universal")}, atau ${getVariantApkName("arm64")} untuk HP baru.`;

  const requirementCards = [
    { label: "Cocok untuk", value: activeVariantMeta.suitableFor },
    { label: "Sistem operasi", value: activeVariantMeta.androidRequirement },
    {
      label: "Arsitektur",
      value: activeAsset
        ? `${activeVariantMeta.architectureLabel} · ${activeAsset.sizeFormatted}`
        : activeVariantMeta.architectureLabel,
    },
    { label: "Penyimpanan", value: APP_CONFIG.sharedRequirements.storage },
    { label: "Internet", value: APP_CONFIG.sharedRequirements.internet },
  ];

  return (
    <div className="min-h-screen bg-[#120E0D] text-zinc-100">
      <Navbar />

      {/* Hero Wrapper dengan Background Komik + Gradasi Hilang ke Bawah */}
      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 select-none overflow-hidden"
        >
          <div className="animate-comic-drift grid h-full w-full grid-cols-2 gap-3 opacity-30 sm:opacity-25 md:grid-cols-4">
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

          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(18,14,13,0.62) 0%, rgba(18,14,13,0.78) 52%, rgba(18,14,13,0.95) 84%, #120E0D 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 22% 35%, rgba(18,14,13,0.58) 0%, transparent 65%)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pt-10">
          {!APP_CONFIG.app.downloadLocked && summary.source === "fallback" && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#F2C14E]/30 bg-[#1C1513]/90 px-4 py-2.5 text-xs text-[#FDE68A] backdrop-blur-md">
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

          <section
            id="tentang"
            className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]"
          >
            <div className="space-y-6">
              {/* Maskot + Headline */}
              <div className="space-y-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={withBasePath(APP_CONFIG.brand.mascot)}
                  alt={`Maskot ${APP_CONFIG.app.name}`}
                  className="animate-mora-float h-20 w-auto rounded-2xl object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.65)] sm:h-24"
                />

                <div className="space-y-2.5">
                  <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                    Baca komik,{" "}
                    <span style={{ color: "var(--brand-primary)" }}>
                      tanpa iklan.
                    </span>
                  </h1>
                  <p className="max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {APP_CONFIG.app.description}
                  </p>
                </div>
              </div>

              {/* Pemilih Varian APK */}
              <div className="space-y-2.5">
                <div className="space-y-0.5">
                  <h2 className="text-sm font-bold text-white sm:text-base">
                    Pilih versi APK
                  </h2>
                  <p className="text-xs text-zinc-400">{variantHintText}</p>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {visibleVariants.map((variant) => {
                    const isSelected = variant.id === activeVariantMeta.id;
                    const isRecommended = variant.id === recommendedVariantId;
                    const assetInfo = availableVariants.find(
                      (a) => a.id === variant.id
                    );
                    const apkDisplayName =
                      assetInfo?.apkName ?? variant.defaultApkName;

                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => {
                          userPickedRef.current = true;
                          setSelectedVariantId(variant.id);
                        }}
                        className={`flex min-w-0 flex-col justify-between rounded-2xl border px-3 py-3 text-left transition-all ${
                          isSelected
                            ? "border-[#F58A2A] bg-[#F58A2A]/12 text-white shadow-[0_0_0_1px_rgba(245,138,42,0.25)]"
                            : "border-[#2E231F] bg-[#1C1513]/90 text-zinc-300 hover:border-[#4A3832] hover:bg-[#221917]"
                        }`}
                      >
                        <div className="w-full">
                          <div className="flex w-full items-start justify-between gap-1.5">
                            <span className="min-w-0 break-normal text-xs font-bold leading-snug text-white">
                              {apkDisplayName.replace(/-/g, "-\u200B")}
                            </span>
                            {isSelected ? (
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0"
                                style={{ color: "var(--brand-primary)" }}
                              />
                            ) : isRecommended ? (
                              <span
                                className="shrink-0 rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#1A110F]"
                                style={{ backgroundColor: "var(--brand-primary)" }}
                              >
                                Pas
                              </span>
                            ) : null}
                          </div>

                          <span className="mt-1 block text-xs text-zinc-400">
                            {variant.shortHint}
                          </span>
                        </div>

                        {assetInfo && (
                          <span
                            className="mt-2.5 font-mono text-xs font-bold sm:text-sm"
                            style={{ color: "var(--brand-primary)" }}
                          >
                            {assetInfo.sizeFormatted}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tombol Download Utama Dinamis */}
              <div className="space-y-2.5">
                <div>
                  {APP_CONFIG.app.downloadLocked ? (
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full border border-[#2E231F] bg-[#1C1513]/90 px-6 py-3.5 text-sm font-semibold text-zinc-400 sm:w-auto sm:min-w-[320px]"
                    >
                      <Lock className="h-4 w-4 text-zinc-500" />
                      <span>{APP_CONFIG.app.downloadLockedText}</span>
                    </button>
                  ) : latest ? (
                    <button
                      type="button"
                      onClick={() => {
                        const url = activeAsset?.downloadUrl ?? latest.downloadUrl;
                        if (!url) return;
                        const link = document.createElement("a");
                        link.href = url;
                        link.rel = "noopener noreferrer";
                        document.body.appendChild(link);
                        link.click();
                        link.remove();
                      }}
                      className="group relative inline-flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-bold text-[#1A110F] shadow-lg shadow-black/35 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 sm:w-auto sm:min-w-[340px]"
                      style={{ backgroundColor: "var(--brand-primary)" }}
                    >
                      <span
                        aria-hidden="true"
                        className="animate-cta-sheen pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                      />
                      <Download className="relative h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5" />
                      <span className="relative">
                        Download {activeApkName} ({latest.tagName}) ·{" "}
                        {activeAsset?.sizeFormatted ?? latest.apkSizeFormatted}
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full border border-[#2E231F] bg-[#1C1513]/90 px-6 py-3.5 text-sm font-semibold text-zinc-400 sm:w-auto"
                    >
                      <span>Belum Ada Rilis APK</span>
                    </button>
                  )}
                </div>

                {!APP_CONFIG.app.downloadLocked && (
                  <p className="text-xs text-zinc-400">
                    Gagal dipasang? Coba{" "}
                    <button
                      type="button"
                      onClick={() => {
                        userPickedRef.current = true;
                        setSelectedVariantId("universal");
                      }}
                      className="font-semibold text-zinc-200 underline decoration-zinc-600 underline-offset-2 hover:text-white"
                    >
                      {getVariantApkName("universal")}
                    </button>
                    , atau{" "}
                    <button
                      type="button"
                      onClick={() => {
                        userPickedRef.current = true;
                        setSelectedVariantId("armeabi");
                      }}
                      className="font-semibold text-zinc-200 underline decoration-zinc-600 underline-offset-2 hover:text-white"
                    >
                      {getVariantApkName("armeabi")}
                    </button>{" "}
                    untuk HP lama.
                  </p>
                )}
              </div>
            </div>

            {/* Mockup HP dengan Screenshot Baru (Swipe & Tombol) */}
            <div className="flex justify-center lg:justify-end">
              <ScreenshotShowcase
                screenshots={APP_CONFIG.screenshots}
                appName={APP_CONFIG.app.name}
              />
            </div>
          </section>

          {/* 5 Kartu Requirement Sejajar di Bawah Hero */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {requirementCards.map((item, idx) => (
              <div
                key={item.label}
                className={`rounded-2xl border border-[#2E231F] bg-[#1C1513]/90 p-4 backdrop-blur-sm ${
                  idx === 4 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <p className="text-xs font-bold text-white">{item.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {activeVariantMeta.note && (
            <p className="mt-2.5 text-xs text-amber-300/90">
              {activeVariantMeta.note}
            </p>
          )}
        </div>
      </div>

      {/* Konten Utama Berkolom */}
      <div className="relative overflow-hidden">
        <ComicBackdropShapes />

        <main className="relative mx-auto max-w-6xl px-4 pb-16 pt-4 sm:px-6">
          {/* Kenapa Komora? (4 Kolom) */}
          <ScrollReveal>
            <section id="fitur" className="scroll-mt-20">
              <h2 className="mb-4 text-lg font-bold tracking-tight text-white sm:text-xl">
                Kenapa {APP_CONFIG.app.name}?
              </h2>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                {APP_CONFIG.features.map((feature) => {
                  const Icon = FEATURE_ICONS[feature.icon];

                  return (
                    <div
                      key={feature.id}
                      className="group rounded-2xl border border-[#2E231F] bg-[#1C1513]/90 p-5 transition-colors duration-200 hover:border-[#4A3832] hover:bg-[#221917]"
                    >
                      <div className="flex items-center gap-2">
                        <Icon
                          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
                          style={{ color: FEATURE_ACCENT_TEXT[feature.tone] }}
                        />
                        <h3 className="text-sm font-bold text-white">
                          {feature.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                        {feature.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          </ScrollReveal>

          {/* Riwayat Patch (3 Kolom + Lihat Semua Modal) */}
          <ScrollReveal>
            <PatchTimeline releases={summary.releases} />
          </ScrollReveal>

          {/* Cara Install (3 Kolom) */}
          <ScrollReveal>
            <section id="install" className="mt-12 scroll-mt-20 sm:mt-14">
              <h2 className="mb-4 text-lg font-bold tracking-tight text-white sm:text-xl">
                Cara install
              </h2>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {APP_CONFIG.installSteps.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-[#2E231F] bg-[#1C1513]/90 p-5 transition-colors duration-200 hover:border-[#4A3832] hover:bg-[#221917]"
                  >
                    <h3 className="text-sm font-bold text-white">
                      {item.step}. {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </ScrollReveal>
        </main>
      </div>

      <footer className="border-t border-[#2E231F]/80 bg-[#120E0D]">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="leading-relaxed text-zinc-400">
            <span className="font-semibold text-zinc-200">
              {APP_CONFIG.app.name}
            </span>{" "}
            adalah aplikasi Android gratis dan bebas iklan untuk membaca manhwa,
            manhua, dan manga yang dikembangkan oleh{" "}
            <a
              href={APP_CONFIG.github.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-zinc-200 underline decoration-zinc-700 underline-offset-2 hover:text-white"
            >
              {APP_CONFIG.app.developerName}
            </a>
            .
          </p>
          <p className="shrink-0 text-zinc-500">
            {APP_CONFIG.app.name} · {APP_CONFIG.app.developerName}
          </p>
        </div>
      </footer>
    </div>
  );
}
