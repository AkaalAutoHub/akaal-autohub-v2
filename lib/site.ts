import { business } from "./content/business";

/** Google Tag Manager container (owner's Google account). Loaded from the root layout. */
export const gtmId = "GTM-K4RRX32S";

/** Default <title> and description; pages override with their own. */
export const siteTitle = `${business.name} — Auto Repair & Detailing in ${business.address.city}`;

export const siteDescription =
  `One-stop auto shop in ${business.address.city}: engine work, transmission swaps, brakes, tires, lift kits and detailing. ` +
  `Open Saturdays. Diagnostic fee waived if we fix it in the same visit.`;
