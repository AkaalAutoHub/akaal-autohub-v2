import { Reveal } from "@/components/ui/Reveal";
import { SectionRule } from "@/components/ui/SectionRule";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import styles from "./Process.module.css";

/** "2–4 hours" → "2–4 H" for the mono ruler labels (MASTER §5.4). */
const monoHours = (s: string) => s.replace(/\s*hours?$/i, " H");

const steps = [
  {
    at: "T+0",
    title: "Drop off or call",
    body: "Book online, call, or drop the keys. After-hours drop-off may be available — ask.",
  },
  {
    at: "T+~1 H",
    title: "Diagnostic + written estimate",
    body: "We find the fault, write the estimate, and send it to you. You say yes, no, or ask questions.",
  },
  {
    at: `T+${monoHours(business.policies.typicalTurnaround)}`,
    title: "Pick up, pay what you approved",
    body: "Most jobs finish the same visit. The invoice matches the estimate you approved.",
  },
] as const;

/**
 * Three points on a ruler (MASTER §10.1 Process). The ruler tells time; the
 * ledger tells money. Steps sit on the 12-column grid so each one's first
 * character hangs under its marker; step 2 is the largest on purpose.
 */
export function Process() {
  return (
    <section className={cx("section bg-surface-deep", styles.section)} aria-labelledby="process-title">
      <div className="container-x">
        <Reveal>
          <SectionRule label="Process" cite="Typical visit" />
          <h2 id="process-title" className={cx("h2", styles.title)}>
            Three points on the clock.
          </h2>
        </Reveal>

        <div className={styles.ruler} aria-hidden="true">
          <span className={styles.ticks} />
          <span className={cx(styles.marker, styles.markerStart)} />
          <span className={cx(styles.marker, styles.markerMid)} />
          <span className={cx(styles.marker, styles.markerEnd)} />
        </div>

        <ol className={cx("grid-12", styles.steps)} role="list">
          {steps.map((step, i) => (
            <Reveal as="li" key={step.at} delay={i * 0.1} className={styles.step}>
              <span className={cx("value", styles.at)}>{step.at}</span>
              <h3 className={cx("h4", styles.stepTitle)}>{step.title}</h3>
              <p className={styles.body}>{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
