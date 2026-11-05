import { Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/marketing/CtaBand";
import { NapPlate } from "@/components/marketing/NapPlate";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Plate } from "@/components/ui/Plate";
import { Reveal } from "@/components/ui/Reveal";
import { SectionRule } from "@/components/ui/SectionRule";
import { TicketStrip } from "@/components/ui/TicketStrip";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import { fleet } from "@/lib/content/services";
import styles from "./page.module.css";

const { address, phone, policies } = business;

export const metadata: Metadata = {
  title: { absolute: fleet.seo.title },
  description: fleet.seo.description,
  alternates: { canonical: "/fleet" },
};

/** How fleet work is booked: verified lines only (from the shop's Terms). */
const scheduling = [
  {
    label: "Booking",
    body: "We work by appointment. Call or book online and we'll confirm a time.",
  },
  {
    label: "Drop-off",
    body: `Bring the unit in yourself or have someone drop it off. After-hours drop-off ${policies.afterHoursDropOff}.`,
  },
  {
    label: "Quotes",
    body: "You get a written quote before we start, and nothing beyond it is done without your OK.",
  },
] as const;

/** MASTER §10.4: hero, ledger of what's covered, scheduling, NAP, CTA. No fleet pricing. */
export default function FleetPage() {
  return (
    <>
      <section className={cx("hero margin-line", styles.hero)}>
        <div className="container-x">
          <div className={styles.stack}>
            <Eyebrow variant="muted" className="reveal reveal-1">
              {fleet.eyebrow}
            </Eyebrow>
            <h1 className={cx("h1 reveal reveal-2", styles.title)}>
              Trucks, semis &amp; RVs.
            </h1>
            <p className={cx("body-lg reveal reveal-6", styles.lead)}>
              Semi truck and RV detailing, engine bay and undercarriage cleaning, undercoating and
              rust proofing. Plus lift kits, levelling kits, tires and wheels for pickups and work
              trucks.
            </p>
            <div className={cx("reveal reveal-7", styles.actions)}>
              <a
                className={cx("btn btn--primary btn--lg btn--tel", styles.action)}
                href={`tel:${phone.e164}`}
              >
                <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
                Call {phone.display}
              </a>
              <Link className={cx("btn btn--ghost btn--lg", styles.action)} href="/book?type=fleet">
                Request a fleet quote
              </Link>
            </div>
          </div>
          <div className={cx("reveal-plate", styles.plate)}>
            {/* TODO(client): photo — shot #4 */}
            <Plate
              aspect="21/9"
              aspectPhone="16/9"
              stamp="FLEET — RV / SEMI"
              caption={`Fleet bay — ${address.street}`}
              priority
              sizes="(max-width: 1279px) 100vw, 1178px"
            />
          </div>
          <TicketStrip className={styles.ticket} />
        </div>
      </section>

      <section className={cx("section", styles.covered)} aria-labelledby="covered-title">
        <div className="container-x">
          <SectionRule label="What we do" cite="By appointment" />
          <div className={cx("grid-12", styles.grid)}>
            <Reveal className={styles.caption}>
              <h2 id="covered-title" className={cx("h2", styles.h2)}>
                {fleet.name}.
              </h2>
              <p className={styles.sub}>{fleet.summary}</p>
            </Reveal>
            <div className={styles.ledger}>
              <ul className={styles.rows} role="list">
                {fleet.items.map((item, i) => (
                  <Reveal as="li" key={item} delay={i * 0.1} className={cx("ledger-row", styles.row)}>
                    <span className={cx("h4", styles.item)}>{item}</span>
                  </Reveal>
                ))}
              </ul>
              <div className="ledger-sig" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="scheduling-title">
        <div className="container-x">
          <div className={cx("grid-12", styles.grid)}>
            <Reveal className={styles.scheduling}>
              <h2 id="scheduling-title" className="h3">
                How fleet work is booked
              </h2>
              <dl className={styles.terms}>
                {scheduling.map((row) => (
                  <div key={row.label} className={styles.term}>
                    <dt className="value">{row.label}</dt>
                    <dd className={styles.termBody}>{row.body}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <NapPlate className={styles.nap} />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
