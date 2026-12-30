export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.komora.my.id"
).replace(/\/+$/, "");

export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}

export function withSiteUrl(path = "/"): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${withBasePath(normalizedPath)}`;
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

export type ApkVariantId = "arm64" | "armeabi" | "x86_64" | "universal";

export interface ApkVariantConfig {
  id: ApkVariantId;
  label: string;
  shortHint: string;
  defaultApkName: string;
  suitableFor: string;
  androidRequirement: string;
  architectureLabel: string;
  note: string | null;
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
    repo: "Komora-release",
    profileUrl: "https://github.com/dhamm-dev",
    repoUrl: "https://github.com/dhamm-dev/Komora-release",
    releasesUrl: "https://github.com/dhamm-dev/Komora-release/releases",
    issuesUrl: "https://github.com/dhamm-dev/Komora-release/issues",
  },
  brand: {
    mascot: "/brand/komora-mascot.webp",
    wordmark: "/brand/komora-wordmark.webp",
    heroBackdrops: [
      "/brand/hero-comics-1.webp",
      "/brand/hero-comics-2.webp",
    ],
  },
  app: {
    name: "Komora",
    description:
      "Aplikasi Android bebas iklan untuk membaca manhwa, manhua, dan manga dengan infinite scroll antar chapter, pustaka pribadi, dan unduhan offline.",
    packageName: "dev.dhamm.komora",
    minAndroid: "Android 7.0 (Nougat) atau lebih baru",
    developerName: "dhamm-dev",
    // Ubah ke false jika APK sudah siap diunduh publik
    downloadLocked: false,
    downloadLockedText: "Download Segera Hadir",
  },
  theme: {
    // Palet selaras dengan UI aplikasi Komora terbaru (espresso gelap + aksen oranye Komora)
    primary: "#F58A2A",
    primaryDark: "#DC741B",
    secondary: "#4F9EC4",
    accent: "#F2C14E",
    warm: "#E05A47",
    surface: "#120E0D",
  },
  features: [
    {
      id: "reader-infinite",
      icon: "zap",
      title: "Infinite scroll",
      description: "Lanjut chapter tanpa pindah halaman",
      tone: "primary",
    },
    {
      id: "jelajah-pustaka",
      icon: "sparkles",
      title: "Jelajah & pustaka",
      description: "Filter genre, favorit, riwayat, offline",
      tone: "accent",
    },
    {
      id: "tema",
      icon: "shield",
      title: "Tema bebas",
      description: "Warna aksen, OLED, Midnight",
      tone: "secondary",
    },
    {
      id: "patch",
      icon: "refresh",
      title: "Notifikasi",
      description: "Chapter baru favorit dan update aplikasi",
      tone: "warm",
    },
  ] satisfies FeatureItem[],
  screenshots: [
    {
      id: "beranda",
      title: "Beranda",
      caption:
        "Temukan komik yang sedang trending dan langsung lanjutkan bacaan terakhirmu lengkap dengan persentase progresnya.",
      src: "/screenshots/beranda.webp",
      badge: "Beranda",
    },
    {
      id: "jelajah",
      title: "Jelajah",
      caption:
        "Cari judul manhwa, manhua, atau manga dari berbagai sumber seperti Shinigami, KomikIndo, WEBTOON, dan Ikiru.",
      src: "/screenshots/jelajah.webp",
      badge: "Jelajah",
    },
    {
      id: "detail",
      title: "Detail",
      caption:
        "Lihat sinopsis, rating, genre, daftar chapter, simpan ke favorit, atau unduh chapter langsung dari halaman komik.",
      src: "/screenshots/detail.webp",
      badge: "Detail",
    },
    {
      id: "reader",
      title: "Reader",
      caption:
        "Baca bebas iklan dengan infinite scroll antar chapter, pengaturan kecerahan, dan kunci layar agar nyaman saat maraton.",
      src: "/screenshots/reader.webp",
      badge: "Reader",
    },
    {
      id: "pustaka",
      title: "Pustaka",
      caption:
        "Kelola daftar favorit, riwayat baca, dan unduhan offline dalam satu tempat—lengkap dengan penanda chapter baru.",
      src: "/screenshots/pustaka.webp",
      badge: "Pustaka",
    },
    {
      id: "statistik",
      title: "Statistik",
      caption:
        "Pantau total chapter yang sudah dibaca, waktu baca harian dan mingguan, serta jumlah judul yang kamu ikuti.",
      src: "/screenshots/statistik.webp",
      badge: "Statistik",
    },
    {
      id: "notifikasi",
      title: "Notifikasi",
      caption:
        "Dapatkan pemberitahuan saat komik favoritmu merilis chapter baru supaya tidak ada update yang terlewat.",
      src: "/screenshots/notifikasi.webp",
      badge: "Notifikasi",
    },
    {
      id: "pengaturan",
      title: "Pengaturan",
      caption:
        "Sesuaikan warna utama, aksen, latar Default/OLED/Midnight, mode terang atau gelap, hingga jadwal cek notifikasi.",
      src: "/screenshots/pengaturan.webp",
      badge: "Pengaturan",
    },
    {
      id: "tanggapan",
      title: "Tanggapan",
      caption:
        "Kirim saran fitur atau laporkan bug langsung ke pengelola Komora melalui formulir tanggapan di dalam aplikasi.",
      src: "/screenshots/tanggapan.webp",
      badge: "Tanggapan",
    },
  ] satisfies ScreenshotSlot[],
  installSteps: [
    {
      step: 1,
      title: "Unduh APK",
      description: "Tekan tombol Download",
    },
    {
      step: 2,
      title: "Izinkan instalasi",
      description: 'Aktifkan "Install unknown apps"',
    },
    {
      step: 3,
      title: "Pasang",
      description: "Buka file APK, lalu pilih Install",
    },
  ] satisfies InstallStep[],
  variants: [
    {
      id: "universal",
      label: "Universal",
      shortHint: "Semua perangkat",
      defaultApkName: "Komora.apk",
      suitableFor: "HP Android atau emulator",
      androidRequirement: "Android 7.0 atau lebih baru",
      architectureLabel: "ARM64, ARM32, x86-64",
      note: null,
    },
    {
      id: "arm64",
      label: "ARM64",
      shortHint: "HP modern",
      defaultApkName: "Komora-arm64-v8a.apk",
      suitableFor: "HP Android modern (64-bit)",
      androidRequirement: "Android 7.0+ (ARM 64-bit)",
      architectureLabel: "ARM64",
      note: null,
    },
    {
      id: "armeabi",
      label: "ARM 32-bit",
      shortHint: "HP lama",
      defaultApkName: "Komora-armeabi-v7a.apk",
      suitableFor: "HP Android lama (32-bit)",
      androidRequirement: "Android 7.0+ (sistem 32-bit)",
      architectureLabel: "ARM32",
      note: "Sebagian HP Android baru hanya mendukung Komora-arm64-v8a.apk atau Komora.apk.",
    },
    {
      id: "x86_64",
      label: "x86-64",
      shortHint: "Emulator PC",
      defaultApkName: "Komora-x86_64.apk",
      suitableFor: "Emulator Android di PC (64-bit)",
      androidRequirement: "Android 7.0+ (image x86-64)",
      architectureLabel: "x86-64",
      note: "Khusus emulator PC/laptop berbasis x86 64-bit, bukan untuk HP biasa.",
    },
  ] satisfies ApkVariantConfig[],
  sharedRequirements: {
    storage: "APK + cache & chapter offline",
    internet: "Perlu untuk katalog & unduhan",
  },
} as const;
