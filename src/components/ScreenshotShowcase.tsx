"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { withBasePath, type ScreenshotSlot } from "@/config/app";

interface ScreenshotShowcaseProps {
  screenshots: readonly ScreenshotSlot[];
  appName: string;
}

const SWIPE_THRESHOLD_PX = 36;
const DRAG_ACTIVATION_PX = 8;

export function ScreenshotShowcase({
  screenshots,
  appName,
}: ScreenshotShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const pointerRef = useRef<{
    id: number;
    startX: number;
    startY: number;
    axis: "pending" | "horizontal" | "vertical";
  } | null>(null);

  const count = screenshots.length;

  if (count === 0) return null;

  function goTo(index: number) {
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
    if (!state || state.id !== event.pointerId || state.axis !== "pending") {
      return;
    }

    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    if (Math.abs(dx) < DRAG_ACTIVATION_PX && Math.abs(dy) < DRAG_ACTIVATION_PX) {
      return;
    }

    state.axis = Math.abs(dy) > Math.abs(dx) ? "vertical" : "horizontal";
  }

  function finishDrag(event: React.PointerEvent<HTMLDivElement>) {
    const state = pointerRef.current;
    if (!state || state.id !== event.pointerId) return;

    const dx = event.clientX - state.startX;
    const wasHorizontal = state.axis === "horizontal";
    pointerRef.current = null;

    if (!wasHorizontal) return;

    if (dx <= -SWIPE_THRESHOLD_PX) {
      goTo(activeIndex + 1);
    } else if (dx >= SWIPE_THRESHOLD_PX) {
      goTo(activeIndex - 1);
    }
  }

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
          onPointerCancel={() => {
            pointerRef.current = null;
          }}
          role="region"
          aria-label={`Preview layar ${appName} — geser atau pakai tombol`}
          className="w-[254px] cursor-grab touch-pan-y select-none rounded-[2.2rem] border border-[#2E231F] bg-[#0B0808] p-2.5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)] active:cursor-grabbing sm:w-[272px]"
        >
          <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-[#2A201C]" />

          <div className="relative aspect-[996/2160] w-full overflow-hidden rounded-[1.55rem] bg-[#140F0E]">
            {screenshots.map((shot, idx) => {
              const isActive = idx === activeIndex;
              return (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={shot.id}
                  src={withBasePath(shot.src)}
                  alt={`${appName} - ${shot.title}`}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                  aria-hidden={!isActive}
                  className={`pointer-events-none absolute inset-0 block h-full w-full select-none object-cover transition-opacity duration-200 ease-out ${
                    isActive ? "z-10 opacity-100" : "z-0 opacity-0"
                  }`}
                />
              );
            })}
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
