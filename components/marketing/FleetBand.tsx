import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Plate } from "@/components/ui/Plate";
import { Reveal } from "@/components/ui/Reveal";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import { fleet } from "@/lib/content/services";
import styles from "./FleetBand.module.css";

/**
 * Fleet band (MASTER §10.1): elevated, full-bleed, copy cols 1–5, plate cols
 * 7–12. The plate's 40px/32px overlap into Reviews is gated on a real photo —
 * a placeholder is never the most prominent object in two sections — so with
 * no `src` it sits inside the band with no negative margins.
 */
export function FleetBand() {
  const { address } = business;
  return (
    <section className={cx("band", styles.band)} aria-labelledby="fleet-band-title">
      <div className={cx("container-x grid-12", styles.grid)}>
        <Reveal className={styles.copy}>
          <Eyebrow>{fleet.eyebrow}</Eyebrow>
          <h2 id="fleet-band-title" className={cx("h2", styles.title)}>
            Semi trucks and RVs, detailed in the bay.
          </h2>
          <p className={styles.lead}>
            Exterior and interior detailing, wheel polish and undercarriage cleaning for working
            vehicles — quoted per unit, scheduled around your routes.
          </p>
          <Link className={cx("btn btn--ghost", styles.action)} href="/fleet">
            Fleet &amp; commercial
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </Reveal>
        <div className={styles.plate}>
          {/* TODO(client): photo — shot #4. With src, add styles.plateOverlap here and give Reviews padding-top: calc(var(--section-y) + 32px). */}
          <Plate
            aspect="21/9"
            aspectPhone="16/9"
            stamp="FLEET — RV / SEMI"
            caption={`Fleet bay — ${address.street}`}
            sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 577px"
          />
        </div>
      </div>
    </section>
  );
}
