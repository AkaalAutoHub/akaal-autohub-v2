import { SectionHeading } from "@/components/ui/SectionHeading";
import { cx } from "@/lib/cx";
import { services, type ServiceSlug } from "@/lib/content/services";
import { pad2, ServicePanel, type PanelLayout } from "./ServicePanel";
import styles from "./Services.module.css";

/** Cell per category (MASTER §9.6): Maintenance is the tall panel, Detailing the full-width strip. */
const LAYOUT: Record<ServiceSlug, PanelLayout> = {
  maintenance: "tall",
  mechanical: "small",
  performance: "small",
  detailing: "strip",
};

/**
 * The services table (MASTER §10.1 / §9.6). `full` is the /services variant:
 * every panel carries its plate, not only the tall one.
 */
export function Services({ full = false }: { full?: boolean }) {
  return (
    <section className="section" aria-labelledby="services-title">
      <div className="container-x">
        <SectionHeading
          id="services-title"
          label="Services"
          cite={`${pad2(services.length)} categories`}
          title="Four kinds of work. One way of quoting."
          lead="Maintenance, mechanical, performance hardware and detailing — every job starts with a diagnostic and a written estimate."
        />
        {/* role="list": list-style: none strips list semantics in WebKit. */}
        <ul className={cx("grid-12", styles.table)} role="list">
          {services.map((service, i) => {
            const layout = LAYOUT[service.slug];
            return (
              <ServicePanel
                key={service.slug}
                service={service}
                layout={layout}
                plate={full || layout === "tall"}
                index={i}
              />
            );
          })}
        </ul>
      </div>
    </section>
  );
}
