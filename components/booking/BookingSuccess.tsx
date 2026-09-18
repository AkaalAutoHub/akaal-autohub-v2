"use client";

import { useEffect, useRef } from "react";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import styles from "./BookingForm.module.css";

type Props = {
  /** The number we will text, already formatted for display. */
  phone: string;
  reference: string;
};

/**
 * Replaces the form once /api/book accepts the request (MASTER §10.7). Styled
 * as a spec plate so the confirmation reads like the job ticket it is. Focus
 * moves to the heading so assistive tech announces the change.
 */
export function BookingSuccess({ phone, reference }: Props) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus();
  }, []);

  const { address, phone: shopPhone } = business;

  return (
    <section className="plate plate--spec" aria-labelledby="booking-success-title">
      <span className="plate__lamp" aria-hidden="true" />
      <span className="plate__mark plate__mark--tl" aria-hidden="true" />
      <span className="plate__mark plate__mark--tr" aria-hidden="true" />
      <span className="plate__mark plate__mark--bl" aria-hidden="true" />
      <span className="plate__mark plate__mark--br" aria-hidden="true" />
      <div className="plate__spec">
        <span className="eyebrow eyebrow--bare">Booking request</span>
        <h3
          id="booking-success-title"
          ref={heading}
          tabIndex={-1}
          className={cx("h3", styles.successTitle)}
        >
          Got it.
        </h3>
        <p className={styles.successBody}>
          We&rsquo;ll text you at {phone} to confirm. Nothing is done to your vehicle until you
          approve a written estimate.
        </p>
        <hr className="plate__rule" />
        <div className={styles.successRows}>
          <div className="plate__row">
            <span className="plate__label">Reference</span>
            <span className="plate__sep" aria-hidden="true">
              ·
            </span>
            <span className="value">{reference}</span>
          </div>
          <div className="plate__row">
            <span className="plate__label">Confirm by text</span>
            <span className="plate__sep" aria-hidden="true">
              ·
            </span>
            <span className="value">{phone}</span>
          </div>
        </div>
        <hr className="plate__rule" />
        <p className={cx("small", styles.successFoot)}>
          Need to change something? Call or text{" "}
          <a href={`tel:${shopPhone.e164}`}>{shopPhone.display}</a>.
        </p>
      </div>
      <span className="plate__caption">
        {address.unit} — {address.street}
      </span>
    </section>
  );
}
