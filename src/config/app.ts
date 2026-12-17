export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}

export interface FeatureItem {
  id: string;
  icon: "zap" | "refresh" | "shield" | "sparkles";
  title: string;
  description: string;
  tone: "primary" | "secondary" | "accent" | "warm";
}

export interface ScreenshotSlot {
  id: string;
  title: string;
  caption: string;
  src: string;
  badge: string;
}

export interface InstallStep {
  step: number;
  title: string;
  description: string;
}

export interface DeviceRequirement {
  label: string;
  value: string;
}

/**
 * Pusat konfigurasi konten, aset brand, screenshot, dan warna Komora.
 * Palet warna disamakan dengan maskot & logo Komora (tanpa warna background krem).
 */
export const APP_CONFIG = {
  github: {
    owner: "dhamm-dev",
    repo: "Komora",
    repoUrl: "https://github.com/dhamm-dev/Komora",
    releasesUrl: "https://github.com/dhamm-dev/Komora/releases",
    issuesUrl: "https://github.com/dhamm-dev/Komora/issues",
  },
  brand: {
    mascot: "/brand/komora-mascot.png",
    wordmark: "/brand/komora-wordmark.png",
    heroBackdrops: [
      "/brand/hero-comics-1.jpg",
      "/brand/hero-comics-2.jpg",
    ],
  },
  app: {
    name: "Komora",
    description:
      "Komora adalah aplikasi Android untuk membaca manhwa, manhua, dan manga dari sumber seperti KomikIndo dan Shinigami dalam satu tempat. Atur daftar bacaan, simpan progres chapter terakhir, dan ikuti pembaruan patch APK terbaru di sini.",
    packageName: "dev.dhamm.komora",
    minAndroid: "Android 8.0+",
    developerName: "dhamm-dev",
    // Ubah ke false jika APK sudah siap diunduh publik
    downloadLocked: true,
    downloadLockedText: "Download Segera Hadir",
  },
  theme: {
    // Palet dari karakter & logo Komora (oranye hangat + aksen panel komik)
    primary: "#F28C38",
    primaryDark: "#D97224",
    secondary: "#4F9EC4",
    accent: "#F2C14E",
    warm: "#E05A47",
    surface: "#111113",
  },
  features: [
    {
      id: "reader",
      icon: "zap",
      title: "Reader Cepat & Lancar",
      description:
        "Mode baca gulir vertikal untuk manhwa/manhua maupun per halaman untuk manga dengan pemuatan gambar yang responsif.",
      tone: "primary",
    },
    {
      id: "bookmark",
      icon: "sparkles",
      title: "Bookmark & Riwayat Baca",
      description:
        "Simpan judul favoritmu ke rak pribadi dan lanjutkan langsung dari chapter serta halaman terakhir.",
      tone: "accent",
    },
    {
      id: "dark-ui",
      icon: "shield",
      title: "Nyaman Dibaca Malam Hari",
      description:
        "Antarmuka gelap bawaan yang menjaga fokus pada panel cerita tanpa bikin mata cepat lelah.",
      tone: "secondary",
    },
    {
      id: "patch",
      icon: "refresh",
      title: "Patch Update Berkala",
      description:
        "Perbaikan bug dan peningkatan fitur rutin dirilis lewat patch APK terbaru di portal ini.",
      tone: "warm",
    },
  ] satisfies FeatureItem[],
  // Ganti `src` ke file PNG/JPG/WebP kamu di folder `public/screenshots/`
  screenshots: [
    {
      id: "slot-1",
      title: "Rak & Jelajah Judul",
      caption: "Slot Preview 1 — ganti dengan screenshot halaman utama daftar manhwa, manhua, dan manga.",
      src: "/screenshots/preview-1.svg",
      badge: "Home UI",
    },
    {
      id: "slot-2",
      title: "Tampilan Reader",
      caption: "Slot Preview 2 — ganti dengan screenshot halaman baca di Komora.",
      src: "/screenshots/preview-2.svg",
      badge: "Reader",
    },
    {
      id: "slot-3",
      title: "Bookmark & Update",
      caption: "Slot Preview 3 — ganti dengan screenshot riwayat baca atau pengaturan update.",
      src: "/screenshots/preview-3.svg",
      badge: "Library",
    },
  ] satisfies ScreenshotSlot[],
  installSteps: [
    {
      step: 1,
      title: "Unduh APK Patch Terbaru",
      description:
        "Tekan tombol Download APK di atas untuk mengunduh versi terbaru.",
    },
    {
      step: 2,
      title: "Izinkan Sumber Tidak Dikenal",
      description:
        "Saat diminta Android, aktifkan izin 'Install unknown apps' untuk browser atau file manager kamu.",
    },
    {
      step: 3,
      title: "Pasang & Nikmati Patch Baru",
      description:
        "Buka file komora.apk lalu pilih Install. Untuk update patch berikutnya, cukup timpa langsung tanpa hapus data.",
    },
  ] satisfies InstallStep[],
  deviceRequirements: [
    { label: "Sistem Operasi", value: "Android 8.0 (Oreo) atau lebih baru" },
    { label: "Arsitektur", value: "ARM64 / Universal APK" },
    { label: "RAM", value: "Minimal 2 GB" },
    { label: "Penyimpanan", value: "Minimal 50 MB ruang kosong" },
  ] satisfies DeviceRequirement[],
} as const;
