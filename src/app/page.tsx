import { PortalView } from "@/components/PortalView";
import { getKomoraReleases } from "@/lib/github";

export const dynamic = "force-static";

export default async function HomePage() {
  const summary = await getKomoraReleases();
  return <PortalView initialSummary={summary} />;
}
