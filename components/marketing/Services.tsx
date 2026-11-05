import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cx } from "@/lib/cx";
import { services } from "@/lib/content/services";
import styles from "./Services.module.css";

type Props = {
  /** The /services page carries its own h1, so it drops the section heading and the "all services" link. */
  full?: boolean;
};

/** Plain-named service tiles, like the local shops (docs/research/saskatoon-competitors.md). */
export function Services({ full = false }: Props) {
  return (
    <section
      id="services"
      className="section"
      aria-labelledby={full ? undefined : "services-title"}
      aria-label={full ? "All services" : undefined}
    >
      <div className="container-x">
        {full ? null : (
          <SectionHeading
            id="services-title"
            label="Services"
            title="What we work on"
            lead="Oil changes to lift kits, on cars, pickups and work trucks. Every job starts with a clear quote."
          />
        )}
        <ul className={cx(styles.grid, full && styles.gridFull)} role="list">
          {services.map((service, i) => (
            <Reveal as="li" key={service.slug} delay={(i % 4) * 0.05}>
              <Link className={styles.tile} href={`/services/${service.slug}`}>
                <span className={cx("h4", styles.name)}>{service.name}</span>
                <span className={styles.summary}>{service.summary}</span>
                <ArrowRight className={styles.arrow} size={20} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </Reveal>
          ))}
        </ul>
        {full ? null : (
          <Link className={cx("link-mono", styles.all)} href="/services">
            All services
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        )}
      </div>
    </section>
  );
}
