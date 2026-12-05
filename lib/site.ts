import { business } from "./content/business";

/** Google Tag Manager container (owner's Google account). Loaded from the root layout. */
export const gtmId = "GTM-K4RRX32S";

/** Default <title> and description; pages override with their own. */
export const siteTitle = `${business.name} | Auto Repair Shop in ${business.address.city}`;

/** Names the shop first so Google can use it for a search on the shop's name. */
export const siteDescription =
  `${business.name} is a one-stop auto repair shop in ${business.address.city}. Engine work, transmission swaps, ` +
  `brakes, tires, suspension and wheel alignment, with written quotes.`;
