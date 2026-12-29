export function ComicBackdropShapes() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Halftone screentone kanan atas area bawah */}
      <div
        className="manga-halftone animate-gentle-bob absolute -right-12 top-6 h-56 w-56 rounded-full opacity-60"
        style={{
          maskImage: "radial-gradient(circle, black 25%, transparent 72%)",
          WebkitMaskImage: "radial-gradient(circle, black 25%, transparent 72%)",
        }}
      />

      {/* Speech bubble outline di sebelah kanan section Tentang Aplikasi */}
      <svg
        viewBox="0 0 180 140"
        fill="none"
        className="animate-gentle-bob absolute right-0 top-10 hidden h-32 w-40 text-[#F58A2A]/14 lg:block"
      >
        <path
          d="M24 22H154C161.732 22 168 28.268 168 36V88C168 95.732 161.732 102 154 102H82L54 126V102H24C16.268 102 10 95.732 10 88V36C10 28.268 16.268 22 24 22Z"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeDasharray="6 5"
        />
        <circle cx="52" cy="62" r="5" fill="currentColor" />
        <circle cx="88" cy="62" r="5" fill="currentColor" />
        <circle cx="124" cy="62" r="5" fill="currentColor" />
      </svg>

      {/* Manga action burst berputar pelan di sisi kiri area Riwayat Patch */}
      <svg
        viewBox="0 0 180 180"
        fill="none"
        className="animate-slow-spin absolute -left-10 top-[360px] hidden h-44 w-44 text-[#F2C14E]/14 md:block"
      >
        <path
          d="M90 12L104 54L146 32L122 72L168 88L124 106L150 144L106 124L92 168L76 124L32 144L58 106L14 88L60 72L36 32L78 54L90 12Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="90" cy="90" r="22" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
      </svg>

      {/* Halftone kiri bawah */}
      <div
        className="manga-halftone-subtle animate-gentle-bob absolute -left-10 bottom-24 h-64 w-64 rounded-full opacity-70"
        style={{
          maskImage: "radial-gradient(circle, black 20%, transparent 72%)",
          WebkitMaskImage: "radial-gradient(circle, black 20%, transparent 72%)",
        }}
      />

      {/* Panel komik melayang halus di sisi kanan area Cara Install */}
      <svg
        viewBox="0 0 200 160"
        fill="none"
        className="animate-gentle-bob absolute -right-6 bottom-12 hidden h-36 w-44 text-[#4F9EC4]/16 md:block"
      >
        <rect
          x="16"
          y="16"
          width="78"
          height="56"
          rx="6"
          stroke="currentColor"
          strokeWidth="2"
        />
        <rect
          x="104"
          y="16"
          width="80"
          height="128"
          rx="6"
          stroke="currentColor"
          strokeWidth="2"
        />
        <rect
          x="16"
          y="82"
          width="78"
          height="62"
          rx="6"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M122 50L166 50M122 68L152 68M32 42L74 42"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
