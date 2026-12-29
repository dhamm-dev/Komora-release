import { APP_CONFIG, type ApkVariantId } from "@/config/app";

export interface ApkVariantAsset {
  id: ApkVariantId;
  apkName: string;
  sizeBytes: number;
  sizeFormatted: string;
  downloadUrl: string;
  downloadCount: number;
}

export interface ApkRelease {
  id: number;
  tagName: string;
  versionName: string;
  title: string;
  publishedAt: string;
  releaseUrl: string;
  isPreRelease: boolean;
  isLatest: boolean;
  apkName: string;
  apkSizeBytes: number;
  apkSizeFormatted: string;
  downloadUrl: string;
  downloadCount: number;
  variants: ApkVariantAsset[];
  sha256: string | null;
  notes: string[];
  rawBody: string;
}

export interface ReleasesSummary {
  source: "github" | "fallback";
  statusMessage: string;
  fetchedAt: string;
  repoUrl: string;
  latest: ApkRelease | null;
  releases: ApkRelease[];
  metrics: {
    totalReleases: number;
    totalDownloads: number;
    latestDownloads: number;
    latestAdoptionPercent: number;
  };
}

interface GitHubAssetRaw {
  id: number;
  name: string;
  size: number;
  download_count: number;
  browser_download_url: string;
  digest?: string | null;
}

interface GitHubReleaseRaw {
  id: number;
  tag_name: string;
  name: string | null;
  body: string | null;
  draft: boolean;
  prerelease: boolean;
  published_at: string | null;
  created_at: string;
  html_url: string;
  assets: GitHubAssetRaw[];
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  // Satuan desimal (1 MB = 1.000.000 byte) sesuai Requirement-Komora.md
  if (bytes >= 1_000_000_000) {
    return `${(bytes / 1_000_000_000).toFixed(2).replace(".", ",")} GB`;
  }
  if (bytes >= 1_000_000) {
    return `${(bytes / 1_000_000).toFixed(2).replace(".", ",")} MB`;
  }
  if (bytes >= 1_000) {
    return `${Math.round(bytes / 1_000)} KB`;
  }
  return `${bytes} B`;
}

function classifyApkVariant(name: string): ApkVariantId | null {
  const lower = name.toLowerCase();
  if (lower.includes("rollback")) return null;
  if (lower.includes("arm64-v8a") || lower.includes("arm64")) return "arm64";
  if (
    lower.includes("armeabi-v7a") ||
    lower.includes("armeabi") ||
    lower.includes("32bit") ||
    lower.includes("32-bit") ||
    lower.includes("armv7")
  ) {
    return "armeabi";
  }
  if (lower.includes("x86_64") || lower.includes("x86-64")) return "x86_64";
  if (lower === "komora.apk" || lower.includes("universal")) return "universal";
  return null;
}

function extractVariants(apkAssets: GitHubAssetRaw[]): ApkVariantAsset[] {
  const found = new Map<ApkVariantId, ApkVariantAsset>();
  const unmatched: GitHubAssetRaw[] = [];

  for (const asset of apkAssets) {
    const id = classifyApkVariant(asset.name);
    if (!id) {
      if (!asset.name.toLowerCase().includes("rollback")) {
        unmatched.push(asset);
      }
      continue;
    }
    if (found.has(id)) continue;
    found.set(id, {
      id,
      apkName: asset.name,
      sizeBytes: asset.size,
      sizeFormatted: formatBytes(asset.size),
      downloadUrl: asset.browser_download_url,
      downloadCount: asset.download_count,
    });
  }

  // Mulai v1.10.0+, varian ARM64 memakai pola nama "Komora-<versi>.apk" (tanpa label "arm64")
  if (!found.has("arm64") && unmatched.length > 0) {
    const versionedMain = unmatched.find((a) =>
      /^komora[-_]v?\d+(?:\.\d+)*\.apk$/i.test(a.name)
    );
    if (versionedMain && (found.has("universal") || versionedMain.size < 45_000_000)) {
      found.set("arm64", {
        id: "arm64",
        apkName: versionedMain.name,
        sizeBytes: versionedMain.size,
        sizeFormatted: formatBytes(versionedMain.size),
        downloadUrl: versionedMain.browser_download_url,
        downloadCount: versionedMain.download_count,
      });
    }
  }

  const order: ApkVariantId[] = ["arm64", "armeabi", "x86_64", "universal"];
  return order
    .map((id) => found.get(id))
    .filter((v): v is ApkVariantAsset => Boolean(v));
}

function cleanVersionName(tagName: string): string {
  return tagName.replace(/^v/i, "").trim() || tagName;
}

function extractSha256(asset: GitHubAssetRaw, body: string): string | null {
  if (asset.digest && asset.digest.toLowerCase().startsWith("sha256:")) {
    return asset.digest.slice(7).trim();
  }
  const match = body.match(/sha-?256[:\s`]+([a-f0-9]{64})/i);
  return match ? match[1] : null;
}

function parseReleaseNotes(body: string): string[] {
  const lines = body
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .filter((line) => !line.startsWith("#") && !/^sha-?256/i.test(line))
    .map((line) => line.replace(/^[-*•]\s*/, "").replace(/\*\*/g, "").trim())
    .filter((line) => line.length > 0);

  return lines.length > 0
    ? lines.slice(0, 8)
    : ["Pembaruan stabilitas, peningkatan performa, dan perbaikan bug ringan."];
}

function summarize(
  releases: ApkRelease[],
  source: "github" | "fallback",
  statusMessage: string
): ReleasesSummary {
  const latest =
    releases.find((r) => !r.isPreRelease) ?? releases[0] ?? null;

  const normalized = releases.map((r) => ({
    ...r,
    isLatest: latest ? r.id === latest.id : false,
  }));

  const totalDownloads = normalized.reduce((sum, r) => sum + r.downloadCount, 0);
  const latestDownloads = latest ? latest.downloadCount : 0;
  const latestAdoptionPercent =
    totalDownloads > 0 ? Math.round((latestDownloads / totalDownloads) * 100) : 0;

  return {
    source,
    statusMessage,
    fetchedAt: new Date().toISOString(),
    repoUrl: APP_CONFIG.github.repoUrl,
    latest: normalized.find((r) => r.isLatest) ?? null,
    releases: normalized,
    metrics: {
      totalReleases: normalized.length,
      totalDownloads,
      latestDownloads,
      latestAdoptionPercent,
    },
  };
}

export async function getKomoraReleases(): Promise<ReleasesSummary> {
  const { owner, repo } = APP_CONFIG.github;
  const apiUrl = `https://api.github.com/repos/${owner}/${repo}/releases?per_page=30`;

  const isServer = typeof window === "undefined";
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
  };

  if (isServer) {
    headers["User-Agent"] = "komora-apk-dashboard";
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }
  }

  try {
    const res = await fetch(apiUrl, {
      headers,
      cache: isServer ? "default" : "no-store",
    });

    if (!res.ok) {
      return summarize(
        [],
        "fallback",
        `Belum dapat memuat rilis dari GitHub (${res.status}).`
      );
    }

    const rawReleases = (await res.json()) as unknown;
    if (!Array.isArray(rawReleases)) {
      return summarize(
        [],
        "fallback",
        `Format respons GitHub API tidak sesuai.`
      );
    }

    const apkReleases: ApkRelease[] = [];

    for (const rel of rawReleases as GitHubReleaseRaw[]) {
      if (!rel || rel.draft) continue;
      const assets = Array.isArray(rel.assets) ? rel.assets : [];
      const apkAssets = assets.filter((asset) =>
        asset?.name?.toLowerCase().endsWith(".apk")
      );
      const apkAsset =
        apkAssets.find((a) => a.name.toLowerCase() === "komora.apk") ??
        apkAssets.find((a) => a.name.toLowerCase().includes("universal")) ??
        apkAssets.find((a) => !a.name.toLowerCase().includes("rollback")) ??
        apkAssets[0];
      if (!apkAsset) continue;

      const variants = extractVariants(apkAssets);
      const rawBody = rel.body ?? "";
      apkReleases.push({
        id: rel.id,
        tagName: rel.tag_name,
        versionName: cleanVersionName(rel.tag_name),
        title: rel.name?.trim() || `Komora ${rel.tag_name}`,
        publishedAt: rel.published_at || rel.created_at,
        releaseUrl: rel.html_url,
        isPreRelease: rel.prerelease,
        isLatest: false,
        apkName: apkAsset.name,
        apkSizeBytes: apkAsset.size,
        apkSizeFormatted: formatBytes(apkAsset.size),
        downloadUrl: apkAsset.browser_download_url,
        downloadCount: apkAsset.download_count,
        variants,
        sha256: extractSha256(apkAsset, rawBody),
        notes: parseReleaseNotes(rawBody),
        rawBody,
      });
    }

    if (apkReleases.length === 0) {
      return summarize(
        [],
        "fallback",
        `Belum ada rilis APK yang dipublikasikan di ${owner}/${repo}.`
      );
    }

    return summarize(
      apkReleases,
      "github",
      `Tersinkron langsung dari GitHub Releases (${owner}/${repo}).`
    );
  } catch {
    return summarize(
      [],
      "fallback",
      `Tidak dapat menjangkau GitHub API saat ini.`
    );
  }
}
