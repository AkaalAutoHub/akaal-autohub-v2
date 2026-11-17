import { CalendarCheck, ClipboardCheck, Clock, Wrench, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cx } from "@/lib/cx";
import { whyUs, type WhyPoint } from "@/lib/content/home";
import styles from "./WhyUs.module.css";

const ICONS: Record<WhyPoint["icon"], LucideIcon> = {
  quote: ClipboardCheck,
  wrench: Wrench,
  clock: Clock,
  calendar: CalendarCheck,
};

/** "Why choose us": the section every Saskatoon shop site has, with verified points only. */
export function WhyUs() {
  return (
    <section className="section" aria-labelledby="why-us-title">
      <div className="container-x">
        <SectionHeading id="why-us-title" label="Why Akaal" title={whyUs.title} lead={whyUs.lead} />
        <ul className={styles.grid} role="list">
          {whyUs.points.map((point, i) => {
            const Icon = ICONS[point.icon];
            return (
              <Reveal as="li" key={point.title} delay={i * 0.1} className={styles.point}>
                <Icon className={styles.icon} size={24} strokeWidth={1.5} aria-hidden="true" />
                <h3 className={cx("h4", styles.title)}>{point.title}</h3>
                <p className={styles.body}>{point.body}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
