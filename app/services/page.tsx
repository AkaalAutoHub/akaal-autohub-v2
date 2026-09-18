import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/marketing/CtaBand";
import { Ledger } from "@/components/marketing/Ledger";
import { Services } from "@/components/marketing/Services";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionRule } from "@/components/ui/SectionRule";
import { TicketStrip } from "@/components/ui/TicketStrip";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import { policySource } from "@/lib/content/policy";
import { services } from "@/lib/content/services";
import styles from "./page.module.css";

const { address } = business;

/** "a, b and c" from the category names, so the description tracks services.ts. */
const names = services.map((s) => s.name.toLowerCase());
const categories = `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;

export const metadata: Metadata = {
  title: "Services",
  description:
    `${categories[0].toUpperCase()}${categories.slice(1)} in ${address.city}, ${address.region}. ` +
    "Diagnostic first, then a written estimate you approve before any work.",
  alternates: { canonical: "/services" },
};

/** MASTER §10.2: hero → the full table with every plate → the condensed ledger → CTA band. */
export default function ServicesPage() {
  return (
    <>
      <section className={cx("hero margin-line", styles.hero)}>
        <div className="container-x">
          <div className={styles.copy}>
            <Eyebrow variant="muted" className="reveal reveal-1">
              Services
            </Eyebrow>
            <h1 className={cx("h1 reveal reveal-2", styles.title)}>What we work on, and how it gets quoted.</h1>
            <p className={cx("body-lg reveal reveal-6", styles.lead)}>
              Four kinds of work. Each one is diagnosed first and quoted in writing before we
              start.
            </p>
          </div>
          <TicketStrip className={styles.ticket} />
        </div>
      </section>

      <Services full />

      <section
        className={cx("section margin-line", styles.quote)}
        aria-labelledby="services-quote-title"
      >
        <div className="ledger-bg" aria-hidden="true" />
        <div className={cx("container-x", styles.quoteContent)}>
          <SectionRule
            label="How we quote"
            cite={`${policySource.label} · Updated ${policySource.updated}`}
          />
          <div className={cx("grid-12", styles.quoteGrid)}>
            <div className={styles.caption}>
              <h2 id="services-quote-title" className={cx("h2", styles.captionTitle)}>
                Nothing happens to your car that you haven&apos;t approved in writing.
              </h2>
              <p className={styles.captionLead}>
                Three of the five clauses in our quoting policy, taken from our Terms of Service.
                They exist so you never pay for a surprise.
              </p>
              <div className={styles.links}>
                <Link className={cx("link-mono", styles.link)} href="/#how-we-quote">
                  All five clauses
                  <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <Link className={cx("link-mono", styles.link)} href={policySource.href}>
                  Read the Terms
                  <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className={styles.ledger}>
              <Ledger condensed />
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
