import { Plate } from "@/components/ui/Plate";
import { SectionRule } from "@/components/ui/SectionRule";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import { NapPlate } from "./NapPlate";
import styles from "./Visit.module.css";

/** NAP plate beside the map slot, on surface so the page steps surface → band (MASTER §10.1 Visit). */
export function Visit() {
  const { address } = business;
  return (
    <section className={cx("section margin-line", styles.section)} aria-labelledby="visit-title">
      <div className="ledger-bg" aria-hidden="true" />
      <div className={cx("container-x", styles.inner)}>
        <h2 id="visit-title" className="sr-only">
          Find us
        </h2>
        <SectionRule label="Find us" cite="By appointment" />
        <div className={cx("grid-12", styles.grid)}>
          <NapPlate className={styles.nap} />
          {/* TODO(client): photo — shot #5 (bay door / street frontage for the map slot) */}
          <Plate
            variant="map"
            aspect="4/3"
            aspectPhone="16/9"
            stamp={address.unit.toUpperCase()}
            caption={address.street.toUpperCase()}
            sizes="(max-width: 767px) 100vw, 58vw"
            className={styles.map}
          />
        </div>
      </div>
    </section>
  );
}
