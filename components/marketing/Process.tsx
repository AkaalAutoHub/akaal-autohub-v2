import { Reveal } from "@/components/ui/Reveal";
import { SectionRule } from "@/components/ui/SectionRule";
import { cx } from "@/lib/cx";
import { howItWorks } from "@/lib/content/home";
import styles from "./Process.module.css";

/**
 * How it works: three plain steps on the ruler. `id="how-it-works"` is the
 * nav and footer anchor. Step 2 is the largest on purpose: it's the promise.
 */
export function Process() {
  return (
    <section
      id="how-it-works"
      className={cx("section bg-surface-deep", styles.section)}
      aria-labelledby="process-title"
    >
      <div className="container-x">
        <Reveal>
          <SectionRule label="How it works" />
          <h2 id="process-title" className={cx("h2", styles.title)}>
            {howItWorks.title}
          </h2>
        </Reveal>

        <div className={styles.ruler} aria-hidden="true">
          <span className={styles.ticks} />
          <span className={cx(styles.marker, styles.markerStart)} />
          <span className={cx(styles.marker, styles.markerMid)} />
          <span className={cx(styles.marker, styles.markerEnd)} />
        </div>

        <ol className={cx("grid-12", styles.steps)} role="list">
          {howItWorks.steps.map((step, i) => (
            <Reveal as="li" key={step.n} delay={i * 0.1} className={styles.step}>
              <span className={cx("value", styles.at)}>{step.n}</span>
              <h3 className={cx("h4", styles.stepTitle)}>{step.title}</h3>
              <p className={styles.body}>{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
