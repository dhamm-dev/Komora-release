"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { withBasePath, type ScreenshotSlot } from "@/config/app";

interface ScreenshotShowcaseProps {
  screenshots: readonly ScreenshotSlot[];
  appName: string;
}

const SWIPE_THRESHOLD_PX = 40;
const DRAG_ACTIVATION_PX = 6;
const TRANSITION_DURATION_MS = 300;

export function ScreenshotShowcase({
  screenshots,
  appName,
}: ScreenshotShowcaseProps) {
  const count = screenshots.length;
  // Indeks pada track dengan clone di ujung: [terakhir, ...asli, pertama]
  const [trackIndex, setTrackIndex] = useState(count > 1 ? 1 : 0);
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [enableTransition, setEnableTransition] = useState(true);

  const pointerRef = useRef<{
    id: number;
    startX: number;
    startY: number;
    axis: "pending" | "horizontal" | "vertical";
  } | null>(null);

  const activeIndex =
    count <= 1
      ? 0
      : trackIndex === 0
        ? count - 1
        : trackIndex === count + 1
          ? 0
          : trackIndex - 1;

  // Jaga agar clone ujung selalu tersinkron kembali ke indeks asli meski transitionend terlewat
  useEffect(() => {
    if (count <= 1) return;
    if (trackIndex !== 0 && trackIndex !== count + 1) return;

    const timer = window.setTimeout(() => {
      setEnableTransition(false);
      setTrackIndex(trackIndex === 0 ? count : 1);
    }, TRANSITION_DURATION_MS + 40);

    return () => window.clearTimeout(timer);
  }, [trackIndex, count]);

  useEffect(() => {
    if (enableTransition) return;
    const raf = window.requestAnimationFrame(() => {
      setEnableTransition(true);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [enableTransition]);

  if (count === 0) return null;

  const slides =
    count > 1
      ? [screenshots[count - 1], ...screenshots, screenshots[0]]
      : [...screenshots];

  function normalizeEdgeTrackIndex(current: number): number {
    if (count <= 1) return 0;
    if (current <= 0) return count;
    if (current >= count + 1) return 1;
    return current;
  }

  function stepBy(delta: -1 | 1) {
    if (count <= 1) return;
    setIsDragging(false);
    setDragOffsetX(0);
    setEnableTransition(true);
    setTrackIndex((prev) => {
      const base = normalizeEdgeTrackIndex(prev);
      return base + delta;
    });
  }

  function goToTab(index: number) {
    if (count <= 1) return;
    setIsDragging(false);
    setDragOffsetX(0);
    setEnableTransition(true);
    setTrackIndex(index + 1);
  }

  function handleTrackTransitionEnd(event: React.TransitionEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget || count <= 1) return;
    if (trackIndex === 0) {
      setEnableTransition(false);
      setTrackIndex(count);
    } else if (trackIndex === count + 1) {
      setEnableTransition(false);
      setTrackIndex(1);
    }
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    if (count > 1 && (trackIndex === 0 || trackIndex === count + 1)) {
      setEnableTransition(false);
      setTrackIndex(normalizeEdgeTrackIndex(trackIndex));
    }
    pointerRef.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      axis: "pending",
    };
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const state = pointerRef.current;
    if (!state || state.id !== event.pointerId || count <= 1) return;

    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;

    if (state.axis === "pending") {
      if (Math.abs(dx) < DRAG_ACTIVATION_PX && Math.abs(dy) < DRAG_ACTIVATION_PX) {
        return;
      }
      if (Math.abs(dy) > Math.abs(dx)) {
        state.axis = "vertical";
        return;
      }
      state.axis = "horizontal";
      setIsDragging(true);
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Abaikan jika browser membatasi pointer capture
      }
    }

    if (state.axis === "horizontal") {
      const clamped = Math.max(-249, Math.min(249, Math.round(dx)));
      setDragOffsetX(clamped);
    }
  }

  function finishDrag(event: React.PointerEvent<HTMLDivElement>) {
    const state = pointerRef.current;
    if (!state || state.id !== event.pointerId) return;

    const dx = event.clientX - state.startX;
    const wasHorizontal = state.axis === "horizontal";

    pointerRef.current = null;
    setIsDragging(false);
    setDragOffsetX(0);

    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Abaikan
    }

    if (!wasHorizontal || count <= 1) return;

    setEnableTransition(true);
    if (dx <= -SWIPE_THRESHOLD_PX) {
      setTrackIndex((prev) => normalizeEdgeTrackIndex(prev) + 1);
    } else if (dx >= SWIPE_THRESHOLD_PX) {
      setTrackIndex((prev) => normalizeEdgeTrackIndex(prev) - 1);
    }
  }

  const trackTransform =
    dragOffsetX !== 0
      ? `translate3d(calc(-${trackIndex * 100}% + ${dragOffsetX}px), 0, 0)`
      : `translate3d(-${trackIndex * 100}%, 0, 0)`;

  return (
    <div className="flex flex-col items-center">
      <div className="relative flex items-center gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={() => stepBy(-1)}
          aria-label="Layar sebelumnya"
          className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#2E231F] bg-[#1C1513]/90 text-zinc-300 transition-colors hover:border-[#F58A2A]/60 hover:text-white sm:inline-flex"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onDragStart={(event) => event.preventDefault()}
          role="region"
          aria-label={`Preview layar ${appName} — geser atau pakai tombol`}
          className="w-[254px] cursor-grab touch-pan-y select-none rounded-[2.2rem] border border-[#2E231F] bg-[#0B0808] p-[10px] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)] active:cursor-grabbing sm:w-[271px]"
        >
          <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-[#2A201C]" />

          <div className="relative aspect-[923/2000] w-full overflow-hidden rounded-[1.55rem] bg-[#140F0E]">
            <div
              onTransitionEnd={handleTrackTransitionEnd}
              className={`flex h-full w-full ${
                isDragging || !enableTransition
                  ? "transition-none"
                  : "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              }`}
              style={{ transform: trackTransform }}
            >
              {slides.map((shot, idx) => (
                <div
                  key={`${shot.id}-${idx}`}
                  className="h-full w-full shrink-0 select-none"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={withBasePath(shot.src)}
                    alt={`${appName} - ${shot.title}`}
                    loading="eager"
                    decoding="async"
                    draggable={false}
                    className="pointer-events-none block h-full w-full select-none object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => stepBy(1)}
          aria-label="Layar berikutnya"
          className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#2E231F] bg-[#1C1513]/90 text-zinc-300 transition-colors hover:border-[#F58A2A]/60 hover:text-white sm:inline-flex"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Tombol navigasi + switcher layar di bawah mockup */}
      <div className="mt-4 flex max-w-[330px] flex-wrap items-center justify-center gap-1.5 sm:max-w-[360px]">
        <button
          type="button"
          onClick={() => stepBy(-1)}
          aria-label="Layar sebelumnya"
          className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#2E231F] bg-[#1C1513] text-zinc-300 transition-colors hover:border-[#F58A2A]/60 hover:text-white sm:hidden"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>

        {screenshots.map((shot, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={shot.id}
              type="button"
              onClick={() => goToTab(idx)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors duration-150 ${
                isActive
                  ? "border-transparent text-[#1A110F] shadow-sm"
                  : "border-[#2E231F] bg-[#1C1513]/90 text-zinc-400 hover:border-[#4A3832] hover:text-zinc-100"
              }`}
              style={
                isActive
                  ? { backgroundColor: "var(--brand-primary)" }
                  : undefined
              }
            >
              {shot.title}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => stepBy(1)}
          aria-label="Layar berikutnya"
          className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#2E231F] bg-[#1C1513] text-zinc-300 transition-colors hover:border-[#F58A2A]/60 hover:text-white sm:hidden"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Penjelasan halaman aktif persis di bawah semua tombol */}
      <div className="mt-3 flex min-h-[68px] w-full max-w-[330px] items-center justify-center rounded-2xl border border-[#2E231F] bg-[#1C1513]/85 px-4 py-2.5 text-center sm:max-w-[360px]">
        <p className="text-xs leading-relaxed text-zinc-300">
          {screenshots[activeIndex]?.caption}
        </p>
      </div>
    </div>
  );
}
