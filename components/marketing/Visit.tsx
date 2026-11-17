import Image from "next/image";
import { SectionRule } from "@/components/ui/SectionRule";
import { cx } from "@/lib/cx";
import { photos } from "@/lib/content/photos";
import { NapPlate } from "./NapPlate";
import styles from "./Visit.module.css";

/**
 * Visit (MASTER §10.1): the NAP plate, full width, as a frosted panel over a
 * darkened photo — the same full-bleed pattern as the hero and Saturday band.
 * Dark in both themes (.on-band); the photo is background, so it skips <Plate>.
 */
export function Visit() {
  return (
    <section className={cx("section on-band", styles.section)} aria-labelledby="visit-title">
      <div className={styles.media} aria-hidden="true">
        <Image src={photos.tools.src} alt="" fill sizes="100vw" className={styles.img} />
        <div className={styles.scrim} />
      </div>
      <div className="container-x">
        <SectionRule label="Visit us" cite="Open Saturdays" />
        <h2 id="visit-title" className={cx("h2", styles.title)}>
          Come see us.
        </h2>
        <NapPlate wide className={styles.nap} />
      </div>
    </section>
  );
}
