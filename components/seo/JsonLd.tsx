import { business } from "@/lib/content/business";
import type { Faq, Service } from "@/lib/content/services";

type JsonLdObject = Record<string, unknown>;

const CONTEXT = "https://schema.org";
const businessId = `${business.url}/#business`;
const websiteId = `${business.url}/#website`;

/**
 * AutoRepair + LocalBusiness node. `geo` and hours come from the Google Business
 * Profile; `sameAs` stays out until the client confirms the social accounts.
 */
function localBusinessNode(): JsonLdObject {
  const { address } = business;
  const node: JsonLdObject = {
    "@type": ["AutoRepair", "LocalBusiness"],
    "@id": businessId,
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
    node.geo = {
      "@type": "GeoCoordinates",
      latitude: business.geo.lat,
      longitude: business.geo.lng,
    };
  }

  if (business.hoursConfirmed && business.hours.length > 0) {
    // Closed days are omitted, which schema.org reads as closed.
    node.openingHoursSpecification = business.hours
      .filter((h) => h.open && h.close)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.dayOfWeek,
        opens: h.open,
        closes: h.close,
      }));
  }

  const sameAs = [business.social.facebook, business.social.instagram].filter(
    (u): u is string => typeof u === "string" && u.length > 0,
  );
  if (business.socialConfirmed && sameAs.length > 0) node.sameAs = sameAs;

  return node;
}

function webSiteNode(): JsonLdObject {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: business.url,
    name: business.name,
    inLanguage: "en-CA",
    publisher: { "@id": businessId },
  };
}

/** AutoRepair + WebSite as one graph. Rendered once from the root layout. */
export function siteJsonLd(): JsonLdObject {
  return { "@context": CONTEXT, "@graph": [localBusinessNode(), webSiteNode()] };
}

/**
 * Service schema for /services/[slug]. The provider is a reference to the
 * business node the layout already renders; the name and URL are repeated so
 * a parser that reads this script alone still knows who provides it.
 */
export function serviceJsonLd(service: Service): JsonLdObject {
  const url = `${business.url}/services/${service.slug}`;
  return {
    "@context": CONTEXT,
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.name,
    serviceType: service.name,
    description: service.summary,
    url,
    provider: {
      "@type": ["AutoRepair", "LocalBusiness"],
      "@id": businessId,
      name: business.name,
      url: business.url,
    },
    areaServed: { "@type": "City", name: business.address.city },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.name,
      itemListElement: service.items.map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
    },
  };
}

/** FAQPage schema for a page's visible questions; answers match the HTML word for word. */
export function faqJsonLd(items: ReadonlyArray<Faq>): JsonLdObject {
  return {
    "@context": CONTEXT,
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function JsonLd({ data = siteJsonLd() }: { data?: JsonLdObject }) {
  return (
    <script
      type="application/ld+json"
      // "<" is escaped so a string in the payload can never close the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
