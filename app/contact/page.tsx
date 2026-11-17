import type { Metadata } from "next";
import { CtaBand } from "@/components/marketing/CtaBand";
import { NapPlate } from "@/components/marketing/NapPlate";
import { SectionRule } from "@/components/ui/SectionRule";
import { TicketStrip } from "@/components/ui/TicketStrip";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import styles from "./page.module.css";

const { address, phone } = business;

export const metadata: Metadata = {
  title: "Contact",
  description:
    `Call, text, or come by. ${business.name} is at ${address.line}. ` +
    `By appointment — call ${phone.display}.`,
  alternates: { canonical: "/contact" },
};

/** MASTER §10.6: the phone number is the page's dominant element; the form lives at /book. */
export default function ContactPage() {
  return (
    <>
      <section className={cx("hero margin-line", styles.hero)}>
        <div className="container-x">
          <SectionRule label="Contact" cite="By appointment" />
          <div className={styles.stack}>
            <h1 className="h1">Call, text, or come by.</h1>
            <a className={cx("band-phone", styles.phone)} href={`tel:${phone.e164}`}>
              {phone.display}
            </a>
            <p className={cx("body-lg", styles.lead)}>
              By appointment. After-hours drop-off may be available — ask when you book.
            </p>
          </div>
          <TicketStrip className={styles.ticket} />
        </div>
      </section>

      <section className="section" aria-labelledby="find-us-title">
        <div className="container-x">
          <h2 id="find-us-title" className="sr-only">
            Find us
          </h2>
          <NapPlate wide />
          <div className={styles.directions}>
            <h2 className="h3">Directions</h2>
            {/* TODO(client): two sentences of directions (landmarks, which door, where to park). Until then: the address only. */}
            <p className={styles.directionsBody}>
              {address.line}. Use &ldquo;Get directions&rdquo; above for turn-by-turn directions.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
