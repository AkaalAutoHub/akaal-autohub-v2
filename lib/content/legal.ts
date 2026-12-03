/**
 * Privacy Policy and Terms of Service, ported from the previous site
 * (public/privacy.html, public/terms.html — both last updated 2026-06-30).
 * Prose is kept faithful to the source; every fact (name, NAP, fee, threshold,
 * turnaround, service names) is pulled from lib/content so nothing is duplicated.
 *
 * Inline forms allowed in prose strings — nothing else:
 *   **strong text**   and   [link text](href)
 *
 * Port notes (each edit to the source text is listed here):
 * - No "mobile app" mention existed in either legal document; it lived only in the
 *   old marketing copy (src/components/Features.tsx), which is cut. Nothing to remove.
 * - "100% satisfaction guarantee" likewise only ever appeared in the old marketing
 *   copy. Terms §7 (warranty terms vary by service and parts) is the controlling
 *   language and is ported as written; no guarantee claim is made anywhere else.
 * - Terms §8 linked to /privacy.html — now /privacy.
 * - Terms §1 named the service categories of the old four-way taxonomy; the list
 *   now reads from lib/content/services.ts, the source of truth for services.
 * - Privacy §1: "in-person" (adverb) corrected to "in person". The SMS consent
 *   block in Privacy §3 is verbatim and untouched, including its "in-person".
 * - The old <em> around act names (PIPEDA, CASL) is dropped: the site sets no italic.
 * - 2026-11-16: Privacy gains "Cookies & Analytics" because the site now loads
 *   Google Tag Manager. Terms §3 drops "typically 2–4 hours" (the owner struck that
 *   claim) for the owner's "quick turnarounds, even same-day repairs".
 * - 2026-12-02: Privacy names Supabase and Resend, because booking requests are now
 *   stored and emailed. The owner approved the content on 2026-12-02.
 */

import { business } from "./business";
import { policy, policySource } from "./policy";
import { services } from "./services";

export type ProseBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: ReadonlyArray<string> };

export type LegalBlock =
  | ProseBlock
  /** Elevated box with the accent-line left border (.legal-callout). */
  | { type: "callout"; label?: string; blocks: ReadonlyArray<ProseBlock> }
  /** The shop's NAP, rendered from business.ts with tel:/mailto: links. */
  | { type: "contact" };

export type LegalSection = {
  /** Anchor: /terms#quotes lands on the Quotes & Pricing section. */
  id: string;
  heading: string;
  blocks: ReadonlyArray<LegalBlock>;
};

export type LegalDocument = {
  slug: "privacy" | "terms";
  title: string;
  /** Meta description for the route. */
  description: string;
  /** ISO date, rendered as "Last updated YYYY-MM-DD". */
  updated: string;
  intro: ReadonlyArray<ProseBlock>;
  sections: ReadonlyArray<LegalSection>;
};

const co = business.legalName;

/** Privacy §3, verbatim. Exported so the booking form's consent checkbox and the policy can never drift (MASTER §10.7). */
export const smsConsent = `By providing your phone number through our website, booking form, or in-person, you consent to receive text messages (SMS) from ${co} related to appointment scheduling, confirmations, reminders, quotes, and service updates.`;
const { policies } = business;
const fee = `$${policies.diagnosticFee}`;
const depositThreshold = `$${policies.depositThreshold.toLocaleString("en-CA")}`;

const serviceNames = services.map((s) => s.name.toLowerCase());
const serviceList = `${serviceNames.slice(0, -1).join(", ")}, and ${serviceNames.at(-1)}`;

export const privacy: LegalDocument = {
  slug: "privacy",
  title: "Privacy Policy",
  description: `How ${co} collects, uses and protects your personal information, including SMS consent, under PIPEDA and CASL.`,
  updated: "2026-12-02",
  intro: [
    {
      type: "paragraph",
      text: `${co} ("we," "us," "our") respects your privacy and is committed to protecting the personal information you share with us. This Privacy Policy explains what information we collect, how we use it, and your rights regarding that information, in accordance with Canada's Personal Information Protection and Electronic Documents Act (PIPEDA) and Canada's Anti-Spam Legislation (CASL).`,
    },
  ],
  sections: [
    {
      id: "information-we-collect",
      heading: "Information We Collect",
      blocks: [
        { type: "paragraph", text: "When you contact us, request a quote, or book a service, we may collect:" },
        {
          type: "list",
          items: [
            "Your name, phone number, and email address",
            "Vehicle information (make, model, year, service needed)",
            "Messages and details you provide through our website, text/SMS, phone, or in person at our shop",
            "Appointment and service history",
            "Payment information processed securely through our payment provider (we do not store full card details)",
          ],
        },
      ],
    },
    {
      id: "how-we-use-your-information",
      heading: "How We Use Your Information",
      blocks: [
        { type: "paragraph", text: "We use the information you provide to:" },
        {
          type: "list",
          items: [
            "Schedule, confirm, and manage your appointments",
            "Provide quotes, service updates, and estimated completion times",
            "Send appointment reminders and follow-up communications",
            "Respond to inquiries submitted by phone, text, or our website",
            "Improve our services and customer experience",
            "Meet our legal, accounting, and tax obligations",
          ],
        },
      ],
    },
    {
      id: "sms-consent",
      heading: "SMS / Text Messaging Consent",
      // Verbatim from the source — CASL-compliant consent, STOP and HELP language.
      blocks: [
        {
          type: "callout",
          blocks: [
            { type: "paragraph", text: smsConsent },
            {
              type: "list",
              items: [
                "**Message frequency varies** based on your interactions with us.",
                "**Message and data rates may apply**, depending on your mobile carrier and plan.",
                "You can **opt out at any time** by replying **STOP** to any text message. Reply **HELP** for assistance.",
                `**We do not sell, rent, or share your phone number or mobile opt-in information with third parties for marketing purposes.** Your number is used solely to communicate with you about your service with ${co}.`,
              ],
            },
          ],
        },
      ],
    },
    {
      id: "third-party-providers",
      heading: "Third-Party Service Providers",
      // The GoHighLevel / AppointWise disclosure is verbatim from the source; the
      // database and email providers were added 2026-12-02 with online booking.
      blocks: [
        {
          type: "paragraph",
          text: "We use trusted third-party platforms to operate our business and communicate with customers, including:",
        },
        {
          type: "list",
          items: [
            "**GoHighLevel (GHL)** — our customer relationship management and messaging platform, used to send and receive texts, emails, and manage appointment scheduling.",
            "**AppointWise** — an AI-assisted booking tool that may respond to initial customer inquiries and help schedule appointments.",
            "**Supabase** — our database provider, used to store the booking requests you send through our website.",
            "**Resend** — our email provider, used to send booking emails to our team and to you.",
            "Payment processors, used solely to process transactions securely.",
          ],
        },
        {
          type: "paragraph",
          text: "These providers process information on our behalf and are contractually required to protect your data and use it only for the purposes we've authorized. They do not use your information for their own marketing purposes.",
        },
      ],
    },
    {
      id: "cookies-analytics",
      heading: "Cookies & Analytics",
      blocks: [
        {
          type: "paragraph",
          text: "Our website uses Google Tag Manager, a service provided by Google, to load analytics and measurement tools. These tools may use cookies or similar technologies to collect information about how you use our website, such as the pages you visit, the type of device and browser you use, and how you found us. This information is used to understand and improve our website and does not include the details you enter in our booking form.",
        },
        {
          type: "paragraph",
          text: "You can block or delete cookies in your browser settings. You can also opt out of Google Analytics with Google's browser add-on at [tools.google.com/dlpage/gaoptout](https://tools.google.com/dlpage/gaoptout).",
        },
      ],
    },
    {
      id: "safeguards",
      heading: "How We Protect Your Information",
      blocks: [
        {
          type: "paragraph",
          text: "We use reasonable administrative, technical, and physical safeguards to protect your personal information from unauthorized access, disclosure, alteration, or destruction. Access to customer information is limited to staff who need it to perform their job duties.",
        },
      ],
    },
    {
      id: "data-retention",
      heading: "Data Retention",
      blocks: [
        {
          type: "paragraph",
          text: "We retain customer information for as long as necessary to provide our services, maintain accurate business and tax records, and comply with legal obligations. You may request deletion of your information at any time, subject to our legal and recordkeeping requirements.",
        },
      ],
    },
    {
      id: "your-rights",
      heading: "Your Rights",
      blocks: [
        { type: "paragraph", text: "You have the right to:" },
        {
          type: "list",
          items: [
            "Access the personal information we hold about you",
            "Request corrections to inaccurate information",
            "Withdraw consent to receive marketing communications at any time",
            "Request deletion of your information, subject to legal retention requirements",
          ],
        },
        { type: "paragraph", text: "To exercise any of these rights, contact us using the details below." },
      ],
    },
    {
      id: "childrens-privacy",
      heading: "Children's Privacy",
      blocks: [
        {
          type: "paragraph",
          text: "Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from minors.",
        },
      ],
    },
    {
      id: "changes",
      heading: "Changes to This Policy",
      blocks: [
        {
          type: "paragraph",
          text: 'We may update this Privacy Policy from time to time to reflect changes in our practices or for legal reasons. The "Last updated" date at the top of this page indicates when this policy was last revised.',
        },
      ],
    },
    {
      id: "contact",
      heading: "Contact Us",
      blocks: [{ type: "contact" }],
    },
  ],
};

export const terms: LegalDocument = {
  slug: "terms",
  title: "Terms of Service",
  description: `The terms that govern ${co}'s services, quotes, appointments, payment and text messaging.`,
  updated: policySource.updated,
  intro: [
    {
      type: "paragraph",
      text: `These Terms of Service ("Terms") govern your use of ${co}'s services, website, and communications, including text messaging. By booking an appointment, requesting a quote, or otherwise using our services, you agree to these Terms.`,
    },
  ],
  sections: [
    {
      id: "services",
      heading: "Our Services",
      blocks: [
        {
          type: "paragraph",
          text: `${co} provides automotive services including, but not limited to, ${serviceList}. Specific services, availability, and pricing are subject to change without notice.`,
        },
      ],
    },
    {
      id: "quotes",
      heading: "Quotes & Pricing",
      blocks: [
        // The five clauses of "How we quote" restated at the top of the section they cite.
        {
          type: "callout",
          label: "How we quote",
          blocks: [
            {
              type: "list",
              items: policy.map((c) => `**${c.title}.** ${c.body}`),
            },
          ],
        },
        {
          type: "list",
          items: [
            "Quotes provided over the phone, by text, or online are **estimates only** and may change once your vehicle has been physically inspected.",
            `A diagnostic fee may apply (${fee}), which is waived if the identified issue is repaired with us during the same visit.`,
            `For quotes exceeding ${depositThreshold}, a deposit may be required before work begins.`,
            "Final pricing will be communicated to you before any work is completed, and we will not perform additional work beyond what was quoted without your authorization.",
          ],
        },
      ],
    },
    {
      id: "appointments",
      heading: "Appointments & Scheduling",
      blocks: [
        {
          type: "paragraph",
          text: `${co} operates by appointment. We ask that you arrive at your scheduled time; late arrivals may result in rescheduling. After-hours vehicle drop-off may be available — ask our team for details. We aim for quick turnarounds, and many repairs are completed the same day, but completion times can vary based on parts availability and the scope of work required.`,
        },
      ],
    },
    {
      id: "cancellations",
      heading: "Cancellations & No-Shows",
      blocks: [
        {
          type: "paragraph",
          text: "We ask that you notify us as early as possible if you need to cancel or reschedule an appointment. Repeated no-shows or late cancellations may affect your ability to book future appointments.",
        },
      ],
    },
    {
      id: "payment",
      heading: "Payment",
      blocks: [
        {
          type: "paragraph",
          text: "Payment is due upon completion of services unless other arrangements have been made in advance. We accept the payment methods listed in-store or communicated to you at the time of booking. Deposits collected on larger jobs are applied toward the final invoice.",
        },
      ],
    },
    {
      id: "liability",
      heading: "Vehicle Condition & Liability",
      blocks: [
        {
          type: "list",
          items: [
            `Please remove personal belongings and valuables from your vehicle prior to drop-off. ${co} is not responsible for items left inside the vehicle.`,
            "We are not responsible for pre-existing mechanical issues, cosmetic damage, or wear not directly related to the service performed.",
            `While we take care to protect your vehicle during service, ${co}'s liability for any damage arising from our work is limited to the cost of the service provided.`,
          ],
        },
      ],
    },
    {
      id: "warranty",
      heading: "Service Guarantee",
      blocks: [
        {
          type: "paragraph",
          text: "We stand behind the quality of our work. If you experience an issue directly related to a service we performed, contact us promptly so we can address it. Specific warranty terms vary by service and parts used, and will be communicated at the time of service where applicable.",
        },
      ],
    },
    {
      id: "sms",
      heading: "SMS & Electronic Communications",
      blocks: [
        {
          type: "paragraph",
          text: `By providing your phone number, you consent to receive text messages from ${co} regarding appointments, quotes, and service updates, as outlined in our [Privacy Policy](/privacy). Message and data rates may apply. You may opt out at any time by replying STOP.`,
        },
      ],
    },
    {
      id: "ai-communication",
      heading: "Use of AI-Assisted Communication",
      blocks: [
        {
          type: "paragraph",
          text: `${co} may use an AI-assisted messaging system to respond to initial inquiries, answer common questions, and help schedule appointments. This system is designed to assist our team and does not replace a final review by our staff for quotes, diagnostics, or service decisions.`,
        },
      ],
    },
    {
      id: "limitation-of-liability",
      heading: "Limitation of Liability",
      blocks: [
        {
          type: "paragraph",
          text: `To the fullest extent permitted by law, ${co} is not liable for any indirect, incidental, or consequential damages arising from the use of our services or communications. Nothing in these Terms limits any rights you may have that cannot be excluded under applicable Saskatchewan or Canadian law.`,
        },
      ],
    },
    {
      id: "governing-law",
      heading: "Governing Law",
      blocks: [
        {
          type: "paragraph",
          text: "These Terms are governed by the laws of the Province of Saskatchewan and the federal laws of Canada applicable therein.",
        },
      ],
    },
    {
      id: "changes",
      heading: "Changes to These Terms",
      blocks: [
        {
          type: "paragraph",
          text: 'We may update these Terms from time to time. Continued use of our services after changes are posted constitutes acceptance of the revised Terms. The "Last updated" date above reflects the most recent revision.',
        },
      ],
    },
    {
      id: "contact",
      heading: "Contact Us",
      blocks: [{ type: "contact" }],
    },
  ],
};
