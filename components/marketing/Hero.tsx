import { CalendarCheck, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TicketStrip } from "@/components/ui/TicketStrip";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import { hero } from "@/lib/content/home";
import { photos } from "@/lib/content/photos";
import styles from "./Hero.module.css";

/**
 * Home hero, in the sibling Maple site's pattern: a full-bleed photo with the
 * copy anchored bottom-left on top of it. Dark in both themes (.on-band), so
 * the type always sits on the scrim. The one photo that bypasses <Plate>: it is
 * a background, not a framed image. The page-load stagger is the .reveal-N CSS.
 */
export function Hero() {
  const { phone } = business;
  const last = hero.headline.length - 1;
  return (
    <section className={cx("hero on-band", styles.hero)}>
      <div className={styles.media} aria-hidden="true">
        <Image
          src={photos.sparks.src}
          alt=""
          fill
          preload
          sizes="100vw"
          className={styles.img}
        />
        <div className={styles.scrim} />
      </div>

      <div className={cx("container-x", styles.inner)}>
        <div className={styles.copy}>
          <Eyebrow variant="muted" className="reveal reveal-1">
            {hero.eyebrow}
          </Eyebrow>
          <h1 className={cx("display", styles.display)}>
            {hero.headline.map((line, i) => (
              <span
                key={line}
                className={cx("reveal", `reveal-${i + 2}`, styles.line, i === last && styles.accent)}
              >
                {line}
              </span>
            ))}
          </h1>
          <p className={cx("body-lg reveal reveal-6", styles.lead)}>{hero.lead}</p>
          <p className={cx("reveal reveal-6", styles.saturday)}>
            <CalendarCheck size={18} strokeWidth={1.5} aria-hidden="true" />
            {hero.saturday}
          </p>
          <div className={cx("reveal reveal-7", styles.actions)}>
            <a
              className={cx("btn btn--primary btn--lg btn--tel", styles.action)}
              href={`tel:${phone.e164}`}
            >
              <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
              Call {phone.display}
            </a>
            <Link className={cx("btn btn--ghost btn--lg", styles.action)} href="/book">
              {hero.book}
            </Link>
          </div>
        </div>
        <TicketStrip className={styles.ticket} />
      </div>
    </section>
  );
}
