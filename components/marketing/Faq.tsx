import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cx } from "@/lib/cx";
import type { Faq as FaqItem } from "@/lib/content/services";
import styles from "./Faq.module.css";

type Props = {
  items: ReadonlyArray<FaqItem>;
  title?: string;
  /** Section heading id; also the FAQPage anchor. */
  id?: string;
  className?: string;
};

/**
 * Questions and answers as native <details>: works without JS, keyboard and
 * screen-reader friendly, and every answer is in the HTML for search engines.
 */
export function Faq({ items, title = "Common questions", id = "faq-title", className }: Props) {
  return (
    <section className={cx("section", className)} aria-labelledby={id}>
      <div className="container-x">
        <SectionHeading id={id} label="FAQ" title={title} />
        <div className={styles.list}>
          {items.map((item) => (
            <details key={item.q} className={styles.item}>
              <summary className={styles.q}>
                <span>{item.q}</span>
                <Plus className={styles.icon} size={20} strokeWidth={1.5} aria-hidden="true" />
              </summary>
              <p className={styles.a}>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
