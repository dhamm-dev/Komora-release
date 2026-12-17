"use client";

import { ErrorRecovery } from "@/components/ErrorRecovery";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="id" className="dark">
      <body className="bg-[#111113] text-zinc-100 antialiased">
        <ErrorRecovery error={error} reset={reset} />
      </body>
    </html>
  );
}
