import { Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import { photos } from "@/lib/content/photos";
import { formatRange, saturday, saturdayHours } from "@/lib/hours";
import styles from "./SaturdayBand.module.css";

/**
 * The home page's photo band (MASTER §10.1 slot formerly used for fleet). The
 * owner asked for Saturday opening to be emphasized, so the band's dominant
 * element is the week's hours with Saturday picked out, over the workshop photo.
 * Dark in both themes (.on-band); the photo is background, so it skips <Plate>.
 */
export function SaturdayBand() {
  const { phone, hours, hoursConfirmed } = business;
  if (!hoursConfirmed || hours.length === 0) return null;

  return (
    <section className={cx("band on-band", styles.band)} aria-labelledby="saturday-band-title">
      <div className={styles.media} aria-hidden="true">
        <Image src={photos.workshop.src} alt="" fill sizes="100vw" className={styles.img} />
        <div className={styles.scrim} />
      </div>
      <div className={cx("container-x grid-12", styles.grid)}>
        <Reveal className={styles.copy}>
          <Eyebrow>Hours</Eyebrow>
          <h2 id="saturday-band-title" className={cx("h2", styles.title)}>
            Open Saturdays.
          </h2>
          <p className={styles.lead}>
            Can&apos;t get away during the week? Bring it in on Saturday
            {saturdayHours ? `, ${saturdayHours}` : ""}.
          </p>
          <div className={styles.actions}>
            <a className="btn btn--primary btn--tel" href={`tel:${phone.e164}`}>
              <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
              Call {phone.display}
            </a>
            <Link className="btn btn--ghost" href="/book">
              Book an appointment
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.1} className={styles.hoursCell}>
          <dl className={styles.hours}>
            {hours.map((h) => (
              <div key={h.days} className={cx(styles.row, h === saturday && styles.sat)}>
                <dt>{h.days}</dt>
                <dd>{formatRange(h)}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
