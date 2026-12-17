"use client";

import { useEffect } from "react";

interface ErrorRecoveryProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const RELOAD_FLAG = "komora_chunk_reloaded";

function isChunkError(err: Error): boolean {
  const msg = `${err.name} ${err.message}`.toLowerCase();
  return (
    msg.includes("chunkloaderror") ||
    msg.includes("loading chunk") ||
    msg.includes("dynamically imported module") ||
    msg.includes("failed to fetch")
  );
}

export function ErrorRecovery({ error, reset }: ErrorRecoveryProps) {
  useEffect(() => {
    if (!isChunkError(error)) return;
    try {
      const alreadyReloaded = sessionStorage.getItem(RELOAD_FLAG) === "1";
      if (!alreadyReloaded) {
        sessionStorage.setItem(RELOAD_FLAG, "1");
        window.location.reload();
      }
    } catch {
      // Abaikan jika sessionStorage diblokir mode incognito/webview
    }
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#111113] px-4 text-center text-zinc-100">
      <div className="max-w-sm rounded-2xl border border-zinc-800 bg-zinc-900/90 p-6">
        <h2 className="text-base font-bold text-white">
          Halaman perlu dimuat ulang
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-zinc-400">
          Ada pembaruan tampilan baru atau koneksi terputus saat memuat halaman.
        </p>
        <div className="mt-4 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-xl bg-[#F28C38] px-4 py-2 text-xs font-bold text-zinc-950"
          >
            Muat Ulang
          </button>
          <button
            type="button"
            onClick={reset}
            className="rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-2 text-xs font-semibold text-zinc-200"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    </div>
  );
}
