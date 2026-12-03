import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { BookingForm } from "@/components/booking/BookingForm";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import styles from "./page.module.css";

const { phone, address, email } = business;

// The one italic on the site, for Maple's two-tone headline. Loaded on this route only.
const archivoItalic = Archivo({
  subsets: ["latin"],
  weight: "300",
  style: "italic",
  variable: "--font-archivo-italic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Book an appointment",
  description:
    `Request a booking at ${business.name} in ${address.city}, ${address.region}. Tell us the car and the date ` +
    `and we'll confirm a time, or call ${phone.display}.`,
  alternates: { canonical: "/book" },
};

/** Maple's booking page (apps/web/app/book), at the client's request: copy and NAP left, form card right. */
export default function BookPage() {
  return (
    <section className={cx(archivoItalic.variable, styles.page)}>
      <div className="container-x">
        <Link className={styles.back} href="/">
          <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" /> Back to home
        </Link>

        <div className={styles.grid}>
          <aside className={styles.aside}>
            <div className={styles.intro}>
              <span className="eyebrow eyebrow--bare">Request a booking</span>
              <h1 className={styles.title}>
                Tell us the car <em className={styles.titleAccent}>and the date.</em>
              </h1>
              <p className={cx("body-lg", styles.lead)}>
                We&rsquo;ll confirm by phone, text or email during open hours.
              </p>
            </div>

            <div className={styles.contact}>
              <div className={styles.item}>
                <span className="meta">SHOP</span>
                <span className={styles.line}>
                  {address.unit}, {address.street}
                </span>
                <span className={styles.lineMuted}>
                  {address.city}, {address.region} {address.postal}
                </span>
              </div>
              <div className={styles.item}>
                <span className="meta">PHONE</span>
                <a className={styles.phone} href={`tel:${phone.e164}`}>
                  {phone.display}
                </a>
              </div>
              <div className={styles.item}>
                <span className="meta">EMAIL</span>
                <a className={styles.line} href={`mailto:${email}`}>
                  {email}
                </a>
              </div>
            </div>
          </aside>

          <div className={styles.formCol}>
            <div className={styles.card}>
              <BookingForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
