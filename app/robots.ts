import type { MetadataRoute } from "next";
import { business } from "@/lib/content/business";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // The booking webhook proxy has no crawlable content.
      disallow: "/api/",
    },
    sitemap: `${business.url}/sitemap.xml`,
  };
}
