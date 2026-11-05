import type { Metadata } from "next";
import { CtaBand } from "@/components/marketing/CtaBand";
import { Process } from "@/components/marketing/Process";
import { Services } from "@/components/marketing/Services";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TicketStrip } from "@/components/ui/TicketStrip";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import styles from "./page.module.css";

const { address } = business;

export const metadata: Metadata = {
  title: "Services",
  description:
    `Auto repair, tires, oil changes, brakes, suspension, lift kits and detailing in ${address.city}, ${address.region}. ` +
    "A clear quote before any work.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className={cx("hero margin-line", styles.hero)}>
        <div className="container-x">
          <div className={styles.copy}>
            <Eyebrow variant="muted" className="reveal reveal-1">
              Services
            </Eyebrow>
            <h1 className={cx("h1 reveal reveal-2", styles.title)}>Our services</h1>
            <p className={cx("body-lg reveal reveal-6", styles.lead)}>
              Repairs, maintenance, tires and lift kits for cars, pickups and work trucks, and
              detailing for everything up to semis and RVs. Pick a service to see what&apos;s
              included.
            </p>
          </div>
          <TicketStrip className={styles.ticket} />
        </div>
      </section>

      <Services full />
      <Process />
      <CtaBand />
    </>
  );
}
