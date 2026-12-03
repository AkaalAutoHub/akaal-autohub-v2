"use client";

import { ArrowLeft, Check } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { business } from "@/lib/content/business";
import styles from "./BookingForm.module.css";

/**
 * Replaces the form once /api/book accepts the request (Maple's BookingSuccess).
 * Focus moves to the heading so assistive tech announces the change.
 */
export function BookingSuccess({ reference }: { reference: string }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus();
  }, []);

  const { phone } = business;

  return (
    <section className={styles.success} aria-labelledby="booking-success-title">
      <div className={styles.successIcon} aria-hidden="true">
        <Check size={26} strokeWidth={1.5} />
      </div>
      <div className={styles.successCopy}>
        <span className="eyebrow eyebrow--bare">Request received</span>
        <h2
          id="booking-success-title"
          ref={heading}
          tabIndex={-1}
          className={styles.successTitle}
        >
          Thanks. <span className={styles.successAccent}>We&rsquo;ll confirm your time.</span>
        </h2>
        <p className={styles.successBody}>
          Your request is with the shop. We&rsquo;ll reach out by phone, text or email to confirm the
          slot, or suggest a new time if that window is full.
        </p>
      </div>
      <dl className={styles.successBox}>
        <div className={styles.successRow}>
          <dt className="meta">Reference</dt>
          <dd className={styles.reference}>{reference}</dd>
        </div>
        <div className={styles.successRow}>
          <dt className="meta">Questions?</dt>
          <dd>
            <a href={`tel:${phone.e164}`}>{phone.display}</a>
          </dd>
        </div>
      </dl>
      <Link className={styles.back} href="/">
        <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" /> Back to home
      </Link>
    </section>
  );
}
