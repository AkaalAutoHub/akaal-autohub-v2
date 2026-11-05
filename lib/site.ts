import { business } from "./content/business";

/** Default <title> and description; pages override with their own. */
export const siteTitle = `${business.name} — Auto Repair & Detailing in ${business.address.city}`;

export const siteDescription =
  `Auto repair, tires, lift kits and detailing in ${business.address.city} for cars, trucks, semis and RVs. ` +
  `$${business.policies.diagnosticFee} diagnostic, waived if we do the repair. Call or book online.`;
