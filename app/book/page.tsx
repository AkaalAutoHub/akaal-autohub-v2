import type { Metadata } from "next";
import { BookingForm } from "@/components/booking/BookingForm";
import { Ledger } from "@/components/marketing/Ledger";
import { NapPlate } from "@/components/marketing/NapPlate";
import { SectionRule } from "@/components/ui/SectionRule";
import { TicketStrip } from "@/components/ui/TicketStrip";
import { business } from "@/lib/content/business";
import { cx } from "@/lib/cx";
import styles from "./page.module.css";

const { phone, address } = business;

export const metadata: Metadata = {
  title: "Book a diagnostic",
  description:
    `Tell us what's wrong. ${business.name} confirms a time by text, then quotes in writing ` +
    `once we've seen the vehicle. ${address.city}, ${address.region} — or call ${phone.display}.`,
  alternates: { canonical: "/book" },
};

/** MASTER §10.7: form cols 1–7; condensed ledger + NAP sticky in cols 9–12. No pricing. */
export default function BookPage() {
  return (
    <>
      <section className={cx("hero margin-line", styles.hero)}>
        <div className="container-x">
          <SectionRule label="Book" cite="By appointment" />
          <div className={styles.stack}>
            <h1 className="h1">Book a diagnostic.</h1>
            <p className={cx("body-lg", styles.lead)}>
              Tell us what&rsquo;s wrong. We&rsquo;ll confirm a time by text, then quote in writing
              once we&rsquo;ve seen the vehicle.
            </p>
          </div>
          <TicketStrip className={styles.ticket} />
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className={cx("grid-12", styles.grid)}>
            <section className={styles.form} aria-labelledby="book-form-title">
              <h2 id="book-form-title" className="sr-only">
                Booking request
              </h2>
              <BookingForm />
            </section>
            <aside className={styles.aside} aria-labelledby="book-aside-title">
              <h2 id="book-aside-title" className="sr-only">
                How we quote
              </h2>
              <div className={styles.ledger}>
                <Ledger condensed rows={["01", "02", "03"]} />
              </div>
              <NapPlate />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
