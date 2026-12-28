import type { MetadataRoute } from "next";
import { withBasePath, withSiteUrl } from "@/config/app";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: withBasePath("/"),
      disallow: withBasePath("/api/"),
    },
    sitemap: withSiteUrl("/sitemap.xml"),
  };
}
