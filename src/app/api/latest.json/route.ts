import { NextResponse } from "next/server";
import { APP_CONFIG } from "@/config/app";
import { getKomoraReleases } from "@/lib/github";

export const dynamic = "force-static";

export async function GET() {
  const summary = await getKomoraReleases();
  const latest = summary.latest;

  if (!latest) {
    return NextResponse.json(
      {
        error: "Belum ada rilis APK yang tersedia.",
        source: summary.source,
      },
      { status: 404 }
    );
  }

  return NextResponse.json({
    appName: APP_CONFIG.app.name,
    packageName: APP_CONFIG.app.packageName,
    minAndroid: APP_CONFIG.app.minAndroid,
    source: summary.source,
    fetchedAt: summary.fetchedAt,
    versionName: latest.versionName,
    tagName: latest.tagName,
    title: latest.title,
    publishedAt: latest.publishedAt,
    isPreRelease: latest.isPreRelease,
    apkName: latest.apkName,
    apkSizeBytes: latest.apkSizeBytes,
    apkSizeFormatted: latest.apkSizeFormatted,
    downloadUrl: latest.downloadUrl,
    releaseUrl: latest.releaseUrl,
    sha256: latest.sha256,
    releaseNotes: latest.notes,
  });
}
