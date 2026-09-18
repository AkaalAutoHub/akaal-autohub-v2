import { business } from "./content/business";

/** Default <title> and description; pages override with their own. */
export const siteTitle = `${business.name} — Repairs quoted in writing before we touch the car`;

export const siteDescription =
  `Independent auto repair in ${business.address.city}, ${business.address.region}. ` +
  "Diagnostic first, then a written estimate you approve before any work. " +
  `Typical turnaround ${business.policies.typicalTurnaround}. ` +
  `By appointment — call ${business.phone.display}.`;
