import { APP_CONFIG } from "@/config/app";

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
  const units = ["B", "KB", "MB", "GB"];
  const idx = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / 1024 ** idx;
  return `${value.toFixed(idx === 0 ? 0 : 1)} ${units[idx]}`;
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

function buildFallbackReleases(): ApkRelease[] {
  const releasesUrl = APP_CONFIG.github.releasesUrl;
  return [
    {
      id: 103,
      tagName: "v1.0.2",
      versionName: "1.0.2",
      title: "Komora v1.0.2 — Patch Stabilitas & Navigasi",
      publishedAt: "2026-12-15T10:30:00Z",
      releaseUrl: releasesUrl,
      isPreRelease: false,
      isLatest: true,
      apkName: "komora-v1.0.2.apk",
      apkSizeBytes: 24_851_200,
      apkSizeFormatted: formatBytes(24_851_200),
      downloadUrl: `${releasesUrl}`,
      downloadCount: 428,
      sha256: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
      notes: [
        "[Fix] Memperbaiki crash singkat saat membuka menu utama di Android 14.",
        "[Improved] Mempercepat waktu muat awal aplikasi hingga 25%.",
        "[New] Dukungan pengecekan patch otomatis lewat endpoint /api/latest.json.",
      ],
      rawBody:
        "- [Fix] Memperbaiki crash singkat saat membuka menu utama di Android 14.\n- [Improved] Mempercepat waktu muat awal aplikasi hingga 25%.\n- [New] Dukungan pengecekan patch otomatis lewat endpoint /api/latest.json.",
    },
    {
      id: 102,
      tagName: "v1.0.1",
      versionName: "1.0.1",
      title: "Komora v1.0.1 — Patch UI & Perbaikan Koneksi",
      publishedAt: "2026-12-08T14:15:00Z",
      releaseUrl: releasesUrl,
      isPreRelease: false,
      isLatest: false,
      apkName: "komora-v1.0.1.apk",
      apkSizeBytes: 24_410_112,
      apkSizeFormatted: formatBytes(24_410_112),
      downloadUrl: `${releasesUrl}`,
      downloadCount: 286,
      sha256: null,
      notes: [
        "[Fix] Menangani kondisi jaringan lambat agar tidak timeout terlalu cepat.",
        "[Improved] Penyesuaian kontras warna tombol dan kartu pada layar kecil.",
      ],
      rawBody:
        "- [Fix] Menangani kondisi jaringan lambat agar tidak timeout terlalu cepat.\n- [Improved] Penyesuaian kontras warna tombol dan kartu pada layar kecil.",
    },
    {
      id: 101,
      tagName: "v1.0.0",
      versionName: "1.0.0",
      title: "Komora v1.0.0 — Rilis Perdana",
      publishedAt: "2026-12-01T09:00:00Z",
      releaseUrl: releasesUrl,
      isPreRelease: false,
      isLatest: false,
      apkName: "komora-v1.0.0.apk",
      apkSizeBytes: 23_920_640,
      apkSizeFormatted: formatBytes(23_920_640),
      downloadUrl: `${releasesUrl}`,
      downloadCount: 194,
      sha256: null,
      notes: [
        "[New] Rilis awal Komora APK untuk Android 8.0+.",
        "[New] Antarmuka utama, navigasi cepat, dan sinkronisasi patch update.",
      ],
      rawBody:
        "- [New] Rilis awal Komora APK untuk Android 8.0+.\n- [New] Antarmuka utama, navigasi cepat, dan sinkronisasi patch update.",
    },
  ];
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
        buildFallbackReleases(),
        "fallback",
        `Menampilkan data preview karena GitHub API merespons status ${res.status}. Publish release berisi file .apk di ${owner}/${repo} agar otomatis tersinkron.`
      );
    }

    const rawReleases = (await res.json()) as unknown;
    if (!Array.isArray(rawReleases)) {
      return summarize(
        buildFallbackReleases(),
        "fallback",
        `Format respons GitHub API tidak sesuai. Menampilkan data preview untuk ${owner}/${repo}.`
      );
    }

    const apkReleases: ApkRelease[] = [];

    for (const rel of rawReleases as GitHubReleaseRaw[]) {
      if (!rel || rel.draft) continue;
      const assets = Array.isArray(rel.assets) ? rel.assets : [];
      const apkAsset = assets.find((asset) =>
        asset?.name?.toLowerCase().endsWith(".apk")
      );
      if (!apkAsset) continue;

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
        sha256: extractSha256(apkAsset, rawBody),
        notes: parseReleaseNotes(rawBody),
        rawBody,
      });
    }

    if (apkReleases.length === 0) {
      return summarize(
        buildFallbackReleases(),
        "fallback",
        `Repo ${owner}/${repo} belum memiliki release dengan file .apk. Menampilkan data preview sampai rilis APK pertama dipublikasikan.`
      );
    }

    return summarize(
      apkReleases,
      "github",
      `Tersinkron langsung dari GitHub Releases (${owner}/${repo}).`
    );
  } catch {
    return summarize(
      buildFallbackReleases(),
      "fallback",
      `Tidak dapat menjangkau GitHub API saat ini. Menampilkan data preview untuk ${owner}/${repo}.`
    );
  }
}
