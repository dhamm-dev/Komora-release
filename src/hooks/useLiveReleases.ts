"use client";

import { useEffect, useState } from "react";
import { APP_CONFIG } from "@/config/app";
import { getKomoraReleases, type ReleasesSummary } from "@/lib/github";

/**
 * Sinkronisasi data rilis APK langsung di sisi client agar static export
 * (GitHub Pages) tetap menampilkan patch terbaru tanpa menunggu rebuild.
 */
export function useLiveReleases(initialSummary: ReleasesSummary): ReleasesSummary {
  const [summary, setSummary] = useState<ReleasesSummary>(initialSummary);

  useEffect(() => {
    let active = true;

    try {
      sessionStorage.removeItem("komora_chunk_reloaded");
    } catch {
      // Abaikan jika sessionStorage tidak tersedia
    }

    if (APP_CONFIG.app.downloadLocked) {
      return () => {
        active = false;
      };
    }

    getKomoraReleases()
      .then((fresh) => {
        if (active && fresh.source === "github") {
          setSummary(fresh);
        }
      })
      .catch(() => {
        // Pertahankan data static build jika browser gagal menghubungi GitHub API
      });

    return () => {
      active = false;
    };
  }, []);

  return summary;
}
