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
      "Komora adalah ruang untuk menikmati manhwa, manhua, dan manga dari sumber seperti KomikIndo dan Shinigami. Ditemani Mora si gadis kucing, atur pustaka bacaanmu, lanjutkan chapter terakhir, simpan unduhan offline, hingga kustomisasi tema sesuai selera.",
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
      id: "jelajah",
      icon: "zap",
      title: "Beranda & Jelajah Multi-Sumber",
      description:
        "Cari judul manhwa, manhua, dan manga lewat filter genre lengkap dari sumber seperti KomikIndo dan Shinigami.",
      tone: "primary",
    },
    {
      id: "pustaka",
      icon: "sparkles",
      title: "Pustaka, Unduhan & Backup",
      description:
        "Kelola Favorit, Riwayat baca, dan unduhan offline lengkap dengan fitur Backup & Restore riwayat.",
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
      title: "Cek & Unduh Pembaruan",
      description:
        "Pembaruan versi terbaru bisa diperiksa dan diunduh otomatis langsung dari pengaturan aplikasi.",
      tone: "warm",
    },
  ] satisfies FeatureItem[],
  screenshots: [
    {
      id: "beranda",
      title: "Beranda",
      caption: "Halaman beranda dengan banner unggulan dan lanjutkan membaca.",
      src: "/screenshots/beranda.jpg",
      badge: "Beranda",
    },
    {
      id: "jelajah",
      title: "Jelajah",
      caption: "Jelajah katalog dengan filter genre dan sumber bacaan.",
      src: "/screenshots/jelajah.jpg",
      badge: "Jelajah",
    },
    {
      id: "pustaka",
      title: "Pustaka",
      caption: "Kelola komik favorit, riwayat baca, dan unduhan offline.",
      src: "/screenshots/pustaka.jpg",
      badge: "Pustaka",
    },
    {
      id: "reader",
      title: "Reader",
      caption: "Tampilan baca bersih dengan navigasi chapter dan halaman.",
      src: "/screenshots/reader.jpg",
      badge: "Reader",
    },
    {
      id: "tema",
      title: "Tema",
      caption: "Kustomisasi warna utama, aksen, serta latar Default/OLED/Midnight.",
      src: "/screenshots/tema.jpg",
      badge: "Tema",
    },
    {
      id: "penyimpanan",
      title: "Penyimpanan",
      caption: "Kelola cache, unduhan offline, serta backup & restore riwayat.",
      src: "/screenshots/penyimpanan.jpg",
      badge: "Storage",
    },
    {
      id: "pembaruan",
      title: "Pembaruan",
      caption: "Periksa versi terbaru dan aktifkan unduhan update otomatis.",
      src: "/screenshots/pembaruan.jpg",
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
    { label: "Penyimpanan", value: "Minimal 50 MB ruang kosong" },
  ] satisfies DeviceRequirement[],
} as const;
