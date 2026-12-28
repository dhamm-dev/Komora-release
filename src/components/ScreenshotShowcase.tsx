"use client";

import { useState } from "react";
import { withBasePath, type ScreenshotSlot } from "@/config/app";

interface ScreenshotShowcaseProps {
  screenshots: readonly ScreenshotSlot[];
  appName: string;
}

export function ScreenshotShowcase({
  screenshots,
  appName,
}: ScreenshotShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = screenshots[activeIndex] ?? screenshots[0];

  if (!current) return null;

  return (
    <div className="flex flex-col items-center">
      <div className="animate-phone-float w-[248px] rounded-[2rem] border border-zinc-800 bg-zinc-950 p-2.5 shadow-xl shadow-black/40 sm:w-[264px]">
        <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-zinc-800" />
        <div className="overflow-hidden rounded-[1.45rem] bg-[#1B130F]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={current.id}
            src={withBasePath(current.src)}
            alt={`${appName} - ${current.title}`}
            className="animate-screen-in aspect-[9/18] w-full object-contain"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
        {screenshots.map((shot, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={shot.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
                isActive
                  ? "text-zinc-950 shadow-sm"
                  : "border border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
              }`}
              style={
                isActive ? { backgroundColor: "var(--brand-primary)" } : undefined
              }
            >
              {shot.title}
            </button>
          );
        })}
      </div>
    </div>
  );
}
