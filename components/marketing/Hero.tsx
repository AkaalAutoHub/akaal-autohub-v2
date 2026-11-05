import { Phone } from "lucide-react";
import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Plate } from "@/components/ui/Plate";
import { TicketStrip } from "@/components/ui/TicketStrip";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import { hero } from "@/lib/content/home";
import styles from "./Hero.module.css";

/**
 * Home hero (MASTER §10.1). Carries the page's one h1. The page-load
 * choreography is pure CSS: .reveal-N delays from §7.1, the margin line and
 * ticket rules draw through the .hero hooks in globals.css.
 */
export function Hero() {
  const { phone, address } = business;
  return (
    <section className={cx("hero margin-line", styles.hero)}>
      <div className="container-x">
        <div className={cx("grid-12", styles.grid)}>
          <div className={styles.copy}>
            <Eyebrow variant="muted" className="reveal reveal-1">
              {hero.eyebrow}
            </Eyebrow>
            <h1 className={cx("display", styles.display)}>
              {hero.headline.map((line, i) => (
                <span key={line} className={cx("reveal", `reveal-${i + 2}`, styles.line)}>
                  {line}
                </span>
              ))}
            </h1>
            <p className={cx("body-lg reveal reveal-6", styles.lead)}>{hero.lead}</p>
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
          <div className={cx("reveal-plate", styles.plate)}>
            {/* TODO(client): photo — shot #1 */}
            <Plate
              variant="spec"
              aspect="4/5"
              aspectPhone="3/2"
              stamp={address.postal}
              caption={`Bay 1 — ${address.street}`}
              priority
              sizes="(max-width: 767px) 100vw, (max-width: 1023px) 62vw, 417px"
            />
          </div>
        </div>
        <TicketStrip className={styles.ticket} />
      </div>
    </section>
  );
}
