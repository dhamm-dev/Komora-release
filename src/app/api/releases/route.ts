import { NextResponse } from "next/server";
import { getKomoraReleases } from "@/lib/github";

export const dynamic = "force-static";

export async function GET() {
  const summary = await getKomoraReleases();
  return NextResponse.json(summary);
}
