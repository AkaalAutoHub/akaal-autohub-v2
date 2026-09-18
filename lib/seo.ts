import type { Metadata } from "next";
import { business } from "./content/business";

type PageMeta = {
  /** Runs through the root layout's "%s | Akaal Auto Hub" template unless given as `{ absolute }`. */
  title: string | { absolute: string };
  description: string;
  /** Route path such as "/services/detailing"; resolved against `metadataBase`. */
  path: string;
};

/**
 * Metadata for one route. A page that sets `openGraph` replaces the layout's
 * whole object (Next merges shallowly), so the site-level fields are restated.
 * Titles are left off `openGraph` and `twitter` on purpose: Next fills them from
 * the resolved page title, template included, so <title> and og:title never drift.
 * The og:image comes from app/opengraph-image.tsx and needs no entry here.
 */
export function pageMetadata({ title, description, path }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_CA",
      siteName: business.name,
      url: path,
      description,
    },
    twitter: {
      card: "summary_large_image",
      description,
    },
  };
}
