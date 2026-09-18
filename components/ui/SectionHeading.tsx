import { cx } from "@/lib/cx";
import { Reveal } from "./Reveal";
import { SectionRule } from "./SectionRule";
import styles from "./SectionHeading.module.css";

type Props = {
  label: string;
  cite?: string;
  title: string;
  lead?: string;
  /** Lands on the <h2>, for in-page anchors. */
  id?: string;
  className?: string;
};

/** Section rule → h2 (cols 1–7) → optional lead (cols 9–12, last-baseline aligned ≥1024). MASTER §9.5. */
export function SectionHeading({ label, cite, title, lead, id, className }: Props) {
  return (
    <Reveal className={className}>
      <SectionRule label={label} cite={cite} />
      <div className={cx("grid-12", styles.head)}>
        <h2 id={id} className={cx("h2", styles.title)}>
          {title}
        </h2>
        {lead ? <p className={styles.lead}>{lead}</p> : null}
      </div>
    </Reveal>
  );
}
