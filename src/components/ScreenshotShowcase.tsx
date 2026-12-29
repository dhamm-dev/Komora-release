"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { withBasePath, type ScreenshotSlot } from "@/config/app";

interface ScreenshotShowcaseProps {
  screenshots: readonly ScreenshotSlot[];
  appName: string;
}

const SWIPE_THRESHOLD_PX = 40;
const DRAG_ACTIVATION_PX = 6;

export function ScreenshotShowcase({
  screenshots,
  appName,
}: ScreenshotShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const pointerRef = useRef<{
    id: number;
    startX: number;
    startY: number;
    axis: "pending" | "horizontal" | "vertical";
  } | null>(null);

  const count = screenshots.length;

  if (count === 0) return null;

  function goTo(index: number) {
    setIsDragging(false);
    setDragOffsetX(0);
    setActiveIndex(((index % count) + count) % count);
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    pointerRef.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      axis: "pending",
    };
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const state = pointerRef.current;
    if (!state || state.id !== event.pointerId) return;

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
      const atStart = activeIndex === 0 && dx > 0;
      const atEnd = activeIndex === count - 1 && dx < 0;
      setDragOffsetX(atStart || atEnd ? Math.round(dx * 0.25) : Math.round(dx));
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

    if (!wasHorizontal) return;

    if (dx <= -SWIPE_THRESHOLD_PX && activeIndex < count - 1) {
      setActiveIndex((prev) => prev + 1);
    } else if (dx >= SWIPE_THRESHOLD_PX && activeIndex > 0) {
      setActiveIndex((prev) => prev - 1);
    }
  }

  const trackTransform =
    dragOffsetX !== 0
      ? `translate3d(calc(-${activeIndex * 100}% + ${dragOffsetX}px), 0, 0)`
      : `translate3d(-${activeIndex * 100}%, 0, 0)`;

  return (
    <div className="flex flex-col items-center">
      <div className="relative flex items-center gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={() => goTo(activeIndex - 1)}
          aria-label="Layar sebelumnya"
          className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#2E231F] bg-[#1C1513]/90 text-zinc-300 transition-colors hover:border-[#FF7D6B]/60 hover:text-white sm:inline-flex"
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

          <div className="relative aspect-[83/180] w-full overflow-hidden rounded-[1.55rem] bg-[#140F0E]">
            <div
              className={`flex h-full w-full ${
                isDragging
                  ? "transition-none"
                  : "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              }`}
              style={{ transform: trackTransform }}
            >
              {screenshots.map((shot) => (
                <div
                  key={shot.id}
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
          onClick={() => goTo(activeIndex + 1)}
          aria-label="Layar berikutnya"
          className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#2E231F] bg-[#1C1513]/90 text-zinc-300 transition-colors hover:border-[#FF7D6B]/60 hover:text-white sm:inline-flex"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Tombol navigasi + switcher layar di bawah mockup */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
        <button
          type="button"
          onClick={() => goTo(activeIndex - 1)}
          aria-label="Layar sebelumnya"
          className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#2E231F] bg-[#1C1513] text-zinc-300 transition-colors hover:border-[#FF7D6B]/60 hover:text-white sm:hidden"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>

        {screenshots.map((shot, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={shot.id}
              type="button"
              onClick={() => goTo(idx)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors duration-150 ${isActive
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
          onClick={() => goTo(activeIndex + 1)}
          aria-label="Layar berikutnya"
          className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#2E231F] bg-[#1C1513] text-zinc-300 transition-colors hover:border-[#FF7D6B]/60 hover:text-white sm:hidden"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
