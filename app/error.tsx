"use client";

import { useEffect } from "react";
import { Phone, RotateCw } from "lucide-react";
import { SectionRule } from "@/components/ui/SectionRule";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import styles from "./status.module.css";

const { phone } = business;

type Props = {
  error: Error & { digest?: string };
  /** Next 16 names this `retry` (it was `reset` before): re-renders the failed segment. */
  retry: () => void;
};

/**
 * Runtime error boundary for every route below the root layout. The site is
 * static, so this mostly guards against a client-side failure; the phone is the
 * fallback that always works.
 */
export default function Error({ error, retry }: Props) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className={cx("hero margin-line", styles.hero)} aria-labelledby="error-title">
      <div className="container-x">
        <SectionRule label="Error" cite="Something broke" />
        <div className={styles.copy}>
          <h1 id="error-title" className="h1">
            Something went wrong on our end.
          </h1>
          <p className={cx("body-lg", styles.lead)}>
            It&apos;s not you. Try again — or call, and we can book you over the phone.
          </p>
          {error.digest ? <p className={cx("meta", styles.meta)}>Reference {error.digest}</p> : null}
          <div className={styles.actions}>
            <button type="button" className={cx("btn btn--primary btn--lg", styles.action)} onClick={retry}>
              <RotateCw size={16} strokeWidth={1.5} aria-hidden="true" />
              Try again
            </button>
            <a className={cx("btn btn--ghost btn--lg btn--tel", styles.action)} href={`tel:${phone.e164}`}>
              <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
              Call {phone.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
