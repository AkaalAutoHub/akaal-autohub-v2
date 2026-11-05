import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import styles from "./CtaBand.module.css";

/** Dark in both modes; the phone number is the loudest thing on the page (MASTER §10.1). */
export function CtaBand() {
  const { phone, address } = business;
  return (
    <section className="on-band band" aria-labelledby="cta-band-title">
      <div className={cx("container-x grid-12", styles.grid)}>
        <div className={styles.copy}>
          <Eyebrow>Call or book</Eyebrow>
          <h2 id="cta-band-title" className="h3">
            Need a repair? Call or book today.
          </h2>
          <p className={styles.sub}>You&apos;ll get a clear quote before we start.</p>
        </div>
        <div className={styles.phone}>
          <a className="band-phone" href={`tel:${phone.e164}`}>
            {phone.display}
          </a>
          <p className="meta">
            Tap to call · {address.city}, {address.region}
          </p>
        </div>
        <div className={styles.action}>
          <Link className={cx("btn btn--ghost", styles.btn)} href="/book">
            Book an appointment
          </Link>
        </div>
      </div>
    </section>
  );
}
