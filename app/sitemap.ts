import type { MetadataRoute } from "next";
import { business } from "@/lib/content/business";
import { privacy, terms } from "@/lib/content/legal";
import { services } from "@/lib/content/services";

type Entry = MetadataRoute.Sitemap[number];

// The site is static, so a deploy is the only event that changes a page.
// Evaluated once at build time (this route is cached by default).
const built = new Date();

const url = (path: string) => `${business.url}${path}`;

const entry = (
  path: string,
  changeFrequency: Entry["changeFrequency"],
  priority: number,
  lastModified: Date = built,
): Entry => ({ url: url(path), lastModified, changeFrequency, priority });

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry("/", "weekly", 1),
    entry("/services", "monthly", 0.9),
    ...services.map((s) => entry(`/services/${s.slug}`, "monthly", 0.8)),
    entry("/fleet", "monthly", 0.7),
    entry("/book", "monthly", 0.8),
    entry("/contact", "monthly", 0.7),
    entry("/about", "yearly", 0.6),
    // Legal pages carry their own last-updated date; use it rather than the build date.
    entry("/privacy", "yearly", 0.3, new Date(privacy.updated)),
    entry("/terms", "yearly", 0.3, new Date(terms.updated)),
  ];
}
