import type { ApkRelease } from "@/lib/github";

interface PatchTimelineProps {
  releases: ApkRelease[];
}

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
          badgeColors[tag] ?? "border-zinc-700 bg-zinc-800 text-zinc-300"
        }`}
      >
        {tag}
      </span>
      <span>{content}</span>
    </li>
  );
}

export function PatchTimeline({ releases }: PatchTimelineProps) {
  if (releases.length === 0) {
    return (
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/75 p-6 text-sm text-zinc-400 shadow-[4px_4px_0_0_#27272a]">
        <p className="font-semibold text-zinc-200">
          Belum ada catatan patch yang dipublikasikan.
        </p>
        <p className="mt-1 text-xs text-zinc-500">
          Riwayat pembaruan tiap versi akan tampil di sini setelah rilis APK
          tersedia.
        </p>
      </div>
    );
  }

  return (
    <div className="relative divide-y divide-zinc-800 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/75 shadow-[4px_4px_0_0_#27272a]">
      {releases.map((release) => (
        <article
          key={release.id}
          className="grid gap-4 p-5 sm:p-6 md:grid-cols-[180px_1fr]"
        >
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-sm font-bold text-zinc-100">
                {release.tagName}
              </span>
              {release.isLatest && (
                <span
                  className="rounded px-1.5 py-0.5 text-[10px] font-bold text-zinc-950"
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

            <p className="text-xs text-zinc-500">
              {formatDate(release.publishedAt)}
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-zinc-100">
              {release.title}
            </h3>

            <ul className="space-y-2">
              {release.notes.map((note, idx) => (
                <NoteLine key={`${release.id}-note-${idx}`} line={note} />
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
