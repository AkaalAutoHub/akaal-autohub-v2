import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import styles from "./NapPlate.module.css";

/** The NAP as a ruled data plate (MASTER §9.9). Hours render only once confirmed. */
export function NapPlate({ className }: { className?: string }) {
  const { address, phone, email, hoursConfirmed, hours, policies } = business;
  // TODO(client): real hours — flip business.hoursConfirmed once the schedule is confirmed.
  const showHours = hoursConfirmed && hours.length > 0;

  return (
    <dl className={cx(styles.nap, className)}>
      <div className={styles.row}>
        <dt className="value">Address</dt>
        <dd className={styles.address}>
          {address.unit}, {address.street}
          <br />
          {address.city}, {address.region} {address.postal}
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
                <li key={h.days}>
                  {h.days} {h.open}–{h.close}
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
