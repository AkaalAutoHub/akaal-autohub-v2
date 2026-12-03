/**
 * Photos on the site. These four are Pexels stock photos (free to use, no
 * attribution required) picked for the site until the shop's own photos arrive.
 * Because they are not of this shop, captions describe what is shown and never
 * name a bay, lift or address. Sources: public/photos/<name>-<width>.webp, made
 * by lib/image-loader.ts's widths.
 */
export type Photo = { src: string; alt: string };

export const photos = {
  /**
   * Home hero background (client's pick, 2026-12-03, Pexels). Made black and white
   * and darkened, so the headline reads over the bright hood.
   */
  oil: {
    src: "/photos/oil",
    alt: "A mechanic in gloves pouring fresh oil into a car engine",
  },
  /**
   * Exhaust page. Recoloured from the yellow original: the sparks are red and
   * everything else black and white, to match the theme.
   */
  sparks: {
    src: "/photos/sparks-red",
    alt: "Sparks fly as a mechanic cuts an exhaust pipe under a vehicle",
  },
  /** Saturday band background and the About page. */
  workshop: {
    src: "/photos/workshop",
    alt: "An auto repair workshop at night, with a red tool chest in the middle of the floor",
  },
  /** Tires & wheels. */
  tire: {
    src: "/photos/tire",
    alt: "A mechanic in work gloves mounting a tire on a tire changer",
  },
  /** Engine work. */
  tools: {
    src: "/photos/tools",
    alt: "A mechanic choosing a socket wrench from an open tool set",
  },
} as const satisfies Record<string, Photo>;
