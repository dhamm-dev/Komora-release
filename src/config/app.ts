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
    minAndroid: "Android 8.0+",
    developerName: "dhamm-dev",
    // Ubah ke false jika APK sudah siap diunduh publik
    downloadLocked: false,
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
      id: "reader-infinite",
      icon: "zap",
      title: "Bebas Iklan & Infinite Scroll",
      description:
        "Baca tanpa gangguan iklan dengan infinite scroll antar chapter—chapter berikutnya langsung termuat di bawah tanpa perlu pindah manual.",
      tone: "primary",
    },
    {
      id: "jelajah-pustaka",
      icon: "sparkles",
      title: "Jelajah & Pustaka Lengkap",
      description:
        "Filter genre dari KomikIndo dan Shinigami, simpan Favorit, pantau Riwayat, unduh offline, serta Backup & Restore riwayat baca.",
      tone: "accent",
    },
    {
      id: "tema",
      icon: "shield",
      title: "Tema & Mode Gelap Lengkap",
      description:
        "Pilih warna utama dan aksen sesukamu dengan opsi latar Default, OLED, atau Midnight untuk kenyamanan reader.",
      tone: "secondary",
    },
    {
      id: "patch",
      icon: "refresh",
      title: "Notifikasi Chapter & Update",
      description:
        "Dapatkan notifikasi saat favoritmu merilis chapter baru dan periksa pembaruan versi langsung dari pengaturan aplikasi.",
      tone: "warm",
    },
  ] satisfies FeatureItem[],
  screenshots: [
    {
      id: "beranda",
      title: "Beranda",
      caption: "Halaman beranda dengan banner unggulan, lanjutkan membaca, dan trending.",
      src: "/screenshots/beranda.webp",
      badge: "Beranda",
    },
    {
      id: "jelajah",
      title: "Jelajah",
      caption: "Jelajah katalog dengan filter genre dan sumber bacaan.",
      src: "/screenshots/jelajah.webp",
      badge: "Jelajah",
    },
    {
      id: "detail",
      title: "Detail",
      caption: "Halaman detail komik dengan favorit, unduhan, progres baca, dan sinopsis.",
      src: "/screenshots/detail.webp",
      badge: "Detail",
    },
    {
      id: "pustaka",
      title: "Pustaka",
      caption: "Kelola komik favorit, riwayat baca, dan unduhan offline.",
      src: "/screenshots/pustaka.webp",
      badge: "Pustaka",
    },
    {
      id: "unduhan",
      title: "Unduhan",
      caption: "Daftar chapter yang tersimpan untuk dibaca secara offline.",
      src: "/screenshots/unduhan.webp",
      badge: "Offline",
    },
    {
      id: "reader",
      title: "Reader",
      caption: "Tampilan baca bebas iklan dengan infinite scroll antar chapter.",
      src: "/screenshots/reader.webp",
      badge: "Reader",
    },
    {
      id: "tema",
      title: "Tema",
      caption: "Kustomisasi warna utama, aksen, serta latar Default/OLED/Midnight.",
      src: "/screenshots/tema.webp",
      badge: "Tema",
    },
    {
      id: "penyimpanan",
      title: "Penyimpanan",
      caption: "Notifikasi chapter baru favorit, kelola unduhan, serta backup & restore riwayat baca.",
      src: "/screenshots/penyimpanan.webp",
      badge: "Storage",
    },
    {
      id: "pembaruan",
      title: "Pembaruan",
      caption: "Periksa versi terbaru dan aktifkan unduhan update otomatis.",
      src: "/screenshots/pembaruan.webp",
      badge: "Update",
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
    {
      label: "Penyimpanan",
      value: "Minimal 150 MB ruang kosong (APK ~56 MB + ruang instalasi)",
    },
  ] satisfies DeviceRequirement[],
} as const;
