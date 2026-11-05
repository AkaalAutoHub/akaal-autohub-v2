import type { Metadata } from "next";
import { BookingForm } from "@/components/booking/BookingForm";
import { NapPlate } from "@/components/marketing/NapPlate";
import { SectionRule } from "@/components/ui/SectionRule";
import { TicketStrip } from "@/components/ui/TicketStrip";
import { business } from "@/lib/content/business";
import { howItWorks } from "@/lib/content/home";
import { cx } from "@/lib/cx";
import styles from "./page.module.css";

const { phone, address } = business;

export const metadata: Metadata = {
  title: "Book an appointment",
  description:
    `Book an appointment at ${business.name} in ${address.city}, ${address.region}. Tell us what's wrong ` +
    `and we'll confirm a time, or call ${phone.display}.`,
  alternates: { canonical: "/book" },
};

/** Form beside "what happens next" and the shop details. */
export default function BookPage() {
  return (
    <>
      <section className={cx("hero margin-line", styles.hero)}>
        <div className="container-x">
          <SectionRule label="Book" cite="By appointment" />
          <div className={styles.stack}>
            <h1 className="h1">Book an appointment.</h1>
            <p className={cx("body-lg", styles.lead)}>
              Tell us what&rsquo;s going on with your vehicle. We&rsquo;ll confirm a time, and
              you&rsquo;ll get a clear quote before any work starts.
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
              <div className={styles.next}>
                <h2 id="book-aside-title" className={cx("h4", styles.nextTitle)}>
                  What happens next
                </h2>
                <ol className={styles.nextList} role="list">
                  {howItWorks.steps.map((step, i) => (
                    <li key={step.n}>
                      <span className={styles.nextNum}>{i + 1}</span>
                      <span>
                        <strong>{step.title}</strong>
                        {step.body}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <NapPlate />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
