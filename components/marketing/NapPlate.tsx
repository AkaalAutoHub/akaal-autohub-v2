import { ArrowUpRight } from "lucide-react";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import { formatRange, saturday } from "@/lib/hours";
import styles from "./NapPlate.module.css";

/** Google listing (directions live there), else a plain Maps search for the address. */
const directionsHref =
  business.social.google ??
  `https://www.google.com/maps/search/?${new URLSearchParams({ api: "1", query: business.address.mapsQuery })}`;

/**
 * The NAP as a ruled data plate (MASTER §9.9). Hours render only once confirmed.
 * `wide` lays the rows out side by side from 1024px, for full-width use where
 * the map slot used to sit beside it.
 */
export function NapPlate({ className, wide = false }: { className?: string; wide?: boolean }) {
  const { address, phone, email, hoursConfirmed, hours, policies } = business;
  const showHours = hoursConfirmed && hours.length > 0;

  return (
    <dl className={cx(styles.nap, wide && styles.wide, className)}>
      <div className={styles.row}>
        <dt className="value">Address</dt>
        <dd className={styles.address}>
          {address.unit}, {address.street}
          <br />
          {address.city}, {address.region} {address.postal}
          <a
            className={cx("link-mono", styles.directions)}
            href={directionsHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get directions
            <span className="sr-only"> (opens Google Maps in a new tab)</span>
            <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </dd>
      </div>
      <div className={styles.row}>
        <dt className="value">Phone</dt>
        <dd>
          <a className={styles.phone} href={`tel:${phone.e164}`}>
            {phone.display}
          </a>
        </dd>
      </div>
      <div className={styles.row}>
        <dt className="value">Email</dt>
        <dd>
          <a className={cx("link-mono", styles.email)} href={`mailto:${email}`}>
            {email}
          </a>
        </dd>
      </div>
      <div className={styles.row}>
        <dt className="value">Hours</dt>
        <dd className={styles.body}>
          {showHours ? (
            <ul className={styles.hours}>
              {hours.map((h) => (
                <li key={h.days} className={cx(styles.hoursRow, h === saturday && styles.hoursSat)}>
                  <span>{h.days}</span>
                  <span>{formatRange(h)}</span>
                </li>
              ))}
            </ul>
          ) : (
            "By appointment — call or text to confirm today's hours."
          )}
        </dd>
      </div>
      <div className={styles.row}>
        <dt className="value">Drop-off</dt>
        <dd className={styles.body}>After-hours drop-off {policies.afterHoursDropOff}.</dd>
      </div>
    </dl>
  );
}
