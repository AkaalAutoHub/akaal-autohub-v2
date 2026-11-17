/**
 * Customer reviews. Only reviews that are unambiguously this shop's are shipped.
 *
 * Excluded pending the client's answer: the "Ivann Cortez" review on the current
 * site, which credits "One Auto Body" — a different business. Do not add it back
 * without written confirmation of whose review it is.
 *
 * Job titles from the old site ("Marketing Manager", "Heating Business Owner")
 * are dropped — they look invented and add nothing.
 */

export type Review = {
  id: string;
  name: string;
  /** What they came in for, in the shop's own words (unknown for some Google reviews). */
  service?: string;
  quote: string;
  rating: 1 | 2 | 3 | 4 | 5;
  source: "website" | "google";
};

export const reviews: ReadonlyArray<Review> = [
  {
    // Google review, 5 stars (Maps listing "AKAAL AUTOHUB"). A short excerpt:
    // add longer Google reviews only from text the owner supplies.
    id: "rajneesh-kumar",
    name: "Rajneesh Kumar",
    quote: "It’s hard to find a trustworthy mechanic, but this shop exceeded my expectations.",
    rating: 5,
    source: "google",
  },
  {
    id: "emily-bishop",
    name: "Emily Bishop",
    service: "Tire repair",
    quote:
      "Quick service, was able to get me in last minute for tire repairs and reasonable prices.",
    rating: 5,
    source: "website",
  },
  {
    id: "cora-peters",
    name: "Cora Peters",
    service: "Brake repair",
    quote:
      "Worked after hours to ensure my car was good to go! Found issues that other mechanics did not catch or misdiagnosed.",
    rating: 5,
    source: "website",
  },
];
