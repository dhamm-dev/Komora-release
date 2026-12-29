"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import type { ApkRelease } from "@/lib/github";

interface PatchTimelineProps {
  releases: ApkRelease[];
}

const PREVIEW_LIMIT = 3;

const MONTHS_ID = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
] as const;

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return `${d.getUTCDate()} ${MONTHS_ID[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

function stripNotePrefix(line: string): string {
  return line.replace(/^\[(New|Fix|Improved|Patch)\]\s*/i, "").trim();
}

function NoteLine({ line }: { line: string }) {
  const match = line.match(/^\[(New|Fix|Improved|Patch)\]\s*(.*)$/i);
  if (!match) {
    return (
      <li className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300">
        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
        <span>{line}</span>
      </li>
    );
  }

  const tag = match[1].toUpperCase();
  const content = match[2];
  const badgeColors: Record<string, string> = {
    NEW: "border-[#F2C14E]/30 bg-[#F2C14E]/10 text-[#F2C14E]",
    FIX: "border-[#E05A47]/35 bg-[#E05A47]/10 text-[#F28C7D]",
    IMPROVED: "border-[#4F9EC4]/35 bg-[#4F9EC4]/10 text-[#7BC2E3]",
    PATCH: "border-[#F28C38]/35 bg-[#F28C38]/10 text-[#F28C38]",
  };

  return (
    <li className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300">
      <span
        className={`mt-0.5 shrink-0 rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
          badgeColors[tag] ?? "border-[#2E231F] bg-[#241B18] text-zinc-300"
        }`}
      >
        {tag}
      </span>
      <span>{content}</span>
    </li>
  );
}

export function PatchTimeline({ releases }: PatchTimelineProps) {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setModalOpen(false);
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [modalOpen]);

  const previewReleases = releases.slice(0, PREVIEW_LIMIT);

  return (
    <section id="patch-notes" className="mt-12 scroll-mt-20 sm:mt-14">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-lg font-bold tracking-tight text-white sm:text-xl">
          Riwayat patch
        </h2>
        {releases.length > 0 && (
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="text-xs font-semibold transition-opacity hover:opacity-80 sm:text-sm"
            style={{ color: "var(--brand-primary)" }}
          >
            Lihat semua
          </button>
        )}
      </div>

      {previewReleases.length === 0 ? (
        <div className="rounded-2xl border border-[#2E231F] bg-[#1C1513]/90 p-5 text-sm text-zinc-400">
          <p className="font-semibold text-zinc-200">
            Belum ada catatan patch yang dipublikasikan.
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            Riwayat pembaruan tiap versi akan tampil di sini setelah rilis APK
            tersedia.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {previewReleases.map((release) => {
            const summaryText =
              release.notes.length > 0
                ? release.notes.slice(0, 2).map(stripNotePrefix).join("; ")
                : release.title;

            return (
              <button
                key={release.id}
                type="button"
                onClick={() => setModalOpen(true)}
                className="group flex flex-col justify-between rounded-2xl border border-[#2E231F] bg-[#1C1513]/90 p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F58A2A]/50 hover:bg-[#221917]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-sm font-bold">
                      <span
                        className="font-mono"
                        style={
                          release.isLatest
                            ? { color: "var(--brand-primary)" }
                            : { color: "#ffffff" }
                        }
                      >
                        {release.tagName}
                      </span>
                      {release.isLatest && (
                        <span
                          className="text-xs font-bold"
                          style={{ color: "var(--brand-primary)" }}
                        >
                          · Terbaru
                        </span>
                      )}
                      {release.isPreRelease && (
                        <span className="rounded border border-[#F2C14E]/35 bg-[#F2C14E]/10 px-1.5 py-0.5 text-[10px] font-semibold text-[#F2C14E]">
                          Beta
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-zinc-500">
                      {formatDate(release.publishedAt)}
                    </span>
                  </div>

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                    {summaryText}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {modalOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="patch-modal-title"
          >
            <div
              className="flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#2E231F] bg-[#16100F] shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-[#2E231F] px-5 py-4 sm:px-6">
                <div>
                  <h3
                    id="patch-modal-title"
                    className="text-base font-bold text-white sm:text-lg"
                  >
                    Semua Riwayat Patch
                  </h3>
                  <p className="text-xs text-zinc-400">
                    Total {releases.length} rilis tercatat
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Tutup riwayat patch"
                  className="rounded-lg border border-[#2E231F] bg-[#1C1513] p-1.5 text-zinc-400 transition-colors hover:border-[#F58A2A]/50 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 divide-y divide-[#2E231F] overflow-y-auto overscroll-contain px-5 py-2 sm:px-6">
                {releases.map((release) => (
                  <article key={release.id} className="py-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-bold text-white">
                          {release.tagName}
                        </span>
                        {release.isLatest && (
                          <span
                            className="rounded px-1.5 py-0.5 text-[10px] font-bold text-[#1A110F]"
                            style={{ backgroundColor: "var(--brand-primary)" }}
                          >
                            Terbaru
                          </span>
                        )}
                        {release.isPreRelease && (
                          <span className="rounded border border-[#F2C14E]/35 bg-[#F2C14E]/10 px-1.5 py-0.5 text-[10px] font-semibold text-[#F2C14E]">
                            Beta
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-zinc-500">
                        {formatDate(release.publishedAt)}
                      </span>
                    </div>

                    <h4 className="mt-2 text-sm font-bold text-zinc-100">
                      {release.title}
                    </h4>

                    <ul className="mt-2.5 space-y-2">
                      {release.notes.map((note, idx) => (
                        <NoteLine
                          key={`${release.id}-modal-note-${idx}`}
                          line={note}
                        />
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
