import type { Metadata } from "next";
import { CtaBand } from "@/components/marketing/CtaBand";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Plate } from "@/components/ui/Plate";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TicketStrip } from "@/components/ui/TicketStrip";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import { photos } from "@/lib/content/photos";
import styles from "./page.module.css";

const { address, policies } = business;

export const metadata: Metadata = {
  title: "About",
  description:
    `${business.name} is an independent auto repair shop at ${address.line}. ` +
    "Open Saturdays. Diagnostic first, then a written estimate you approve before any work. " +
    `${policies.turnaround}.`,
  alternates: { canonical: "/about" },
};

/**
 * MASTER §10.5. The lead and "The people" ship only verified facts: no team
 * names, roles, certifications or founding year exist in business.ts, so the
 * section renders the shop plate alone until the client signs off.
 */
export default function AboutPage() {
  return (
    <>
      <section className={cx("hero margin-line", styles.hero)}>
        <div className="container-x">
          <div className={cx("grid-12", styles.grid)}>
            <div className={styles.copy}>
              <Eyebrow variant="muted" className="reveal reveal-1">
                About · {address.city}, {address.region}
              </Eyebrow>
              <h1 className={cx("h1 reveal reveal-2", styles.title)}>
                An independent shop on 60th Street East.
              </h1>
              {/* TODO(client): replace with the shop's own words once signed off. Until then, verified facts only. */}
              <p className={cx("body-lg reveal reveal-6", styles.lead)}>
                {business.name} is an independent one-stop shop at {address.unit}, {address.street}{" "}
                in {address.city}: engine work, transmission swaps, brakes, tires, lift kits and
                detailing. Every job starts with a clear, written quote, and we&apos;re open Saturdays.
              </p>
            </div>
            <div className={cx("reveal-plate", styles.plate)}>
              {/* Stock photo until the shop's own arrives; captioned by city, not bay. */}
              <Plate
                aspect="4/5"
                aspectPhone="3/2"
                stamp={address.postal}
                caption={`${address.city}, ${address.region}`}
                priority
                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 62vw, 377px"
                src={photos.workshop.src}
                alt={photos.workshop.alt}
              />
            </div>
          </div>
          <TicketStrip className={styles.ticket} />
        </div>
      </section>

      <section className={cx("section", styles.people)} aria-labelledby="people-title">
        <div className="container-x">
          <SectionHeading
            label="The people"
            cite="By appointment"
            title="Meet the team when you drop by."
            id="people-title"
          />
          {/* TODO(client): names and roles. Once confirmed this becomes a 2-up of
              3/4 portrait plates (shot #9, stamps TECH — 01 / TECH — 02) with .h4
              name and .meta role. Until then, the shop plate alone. */}
          <div className={styles.shop}>
            {/* TODO(client): photo — shot #10 */}
            <Plate
              aspect="21/9"
              aspectPhone="16/9"
              stamp={address.unit.toUpperCase()}
              caption={`Bay doors — ${address.street}`}
              sizes="(max-width: 1279px) 100vw, 1178px"
            />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
