import { business } from "@/lib/content/business";

type JsonLdObject = Record<string, unknown>;

/**
 * AutoRepair + LocalBusiness for the whole site. `geo`, `sameAs` and
 * `openingHoursSpecification` are left out until the client confirms them —
 * a wrong coordinate, a stranger's page or an invented schedule is worse than none.
 */
export function buildLocalBusinessJsonLd(): JsonLdObject {
  const { address } = business;
  const data: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": ["AutoRepair", "LocalBusiness"],
    "@id": `${business.url}/#business`,
    name: business.name,
    legalName: business.legalName,
    url: business.url,
    telephone: business.phone.e164,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${address.unit}, ${address.street}`,
      addressLocality: address.city,
      addressRegion: address.region,
      postalCode: address.postal,
      addressCountry: address.country,
    },
    areaServed: { "@type": "City", name: address.city },
  };

  if (business.geo) {
    data.geo = {
      "@type": "GeoCoordinates",
      latitude: business.geo.lat,
      longitude: business.geo.lng,
    };
  }

  if (business.hoursConfirmed && business.hours.length > 0) {
    data.openingHoursSpecification = business.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.open,
      closes: h.close,
    }));
  }

  const sameAs = [business.social.facebook, business.social.instagram].filter(
    (u): u is string => typeof u === "string" && u.length > 0,
  );
  if (business.socialConfirmed && sameAs.length > 0) data.sameAs = sameAs;

  return data;
}

export function JsonLd({ data = buildLocalBusinessJsonLd() }: { data?: JsonLdObject }) {
  return (
    <script
      type="application/ld+json"
      // "<" is escaped so a string in the payload can never close the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
