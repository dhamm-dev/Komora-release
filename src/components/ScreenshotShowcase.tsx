"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { withBasePath, type ScreenshotSlot } from "@/config/app";

interface ScreenshotShowcaseProps {
  screenshots: readonly ScreenshotSlot[];
  appName: string;
}

const SWIPE_THRESHOLD_PX = 36;

export function ScreenshotShowcase({
  screenshots,
  appName,
}: ScreenshotShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);

  const count = screenshots.length;
  const current = screenshots[activeIndex] ?? screenshots[0];

  if (!current) return null;

  function goTo(index: number) {
    if (count === 0) return;
    setActiveIndex(((index % count) + count) % count);
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    dragStartRef.current = { x: event.clientX, y: event.clientY };
  }

  function handlePointerUp(event: React.PointerEvent<HTMLDivElement>) {
    const start = dragStartRef.current;
    dragStartRef.current = null;
    if (!start) return;

    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (
      Math.abs(deltaX) >= SWIPE_THRESHOLD_PX &&
      Math.abs(deltaX) > Math.abs(deltaY)
    ) {
      if (deltaX < 0) {
        goTo(activeIndex + 1);
      } else {
        goTo(activeIndex - 1);
      }
    }
  }

  function handlePointerCancel() {
    dragStartRef.current = null;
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
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          role="region"
          aria-label={`Preview layar ${appName} — geser atau pakai tombol`}
          className="animate-phone-float w-[256px] cursor-grab touch-pan-y select-none rounded-[2.2rem] border border-[#2E231F] bg-[#0B0808] p-2.5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)] active:cursor-grabbing sm:w-[274px]"
        >
          <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-[#2A201C]" />
          <div className="overflow-hidden rounded-[1.55rem] bg-[#140F0E]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={current.id}
              src={withBasePath(current.src)}
              alt={`${appName} - ${current.title}`}
              draggable={false}
              className="animate-screen-in block h-auto w-full select-none object-cover"
            />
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
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? "text-[#1A110F] shadow-sm"
                  : "border border-[#2E231F] bg-[#1C1513]/90 text-zinc-400 hover:border-[#4A3832] hover:text-zinc-100"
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
