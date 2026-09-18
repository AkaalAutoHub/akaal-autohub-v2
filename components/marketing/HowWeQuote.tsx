import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SectionRule } from "@/components/ui/SectionRule";
import { cx } from "@/lib/cx";
import { policySource } from "@/lib/content/policy";
import { Ledger } from "./Ledger";
import styles from "./Ledger.module.css";

/** The centrepiece (MASTER §10.1): sticky caption cols 1–4, the ledger cols 5–12. */
export function HowWeQuote() {
  return (
    <section
      id="how-we-quote"
      className={cx("section margin-line", styles.section)}
      aria-labelledby="how-we-quote-title"
    >
      <div className="ledger-bg" aria-hidden="true" />
      <div className={cx("container-x", styles.content)}>
        <SectionRule
          label="How we quote"
          cite={`${policySource.label} · Updated ${policySource.updated}`}
        />
        <div className={cx("grid-12", styles.grid)}>
          <div className={styles.caption}>
            <h2 id="how-we-quote-title" className={cx("h2", styles.title)}>
              Nothing happens to your car that you haven&apos;t approved in writing.
            </h2>
            <p className={styles.lead}>
              These five clauses are our quoting policy, taken from our Terms of Service. They
              exist so you never pay for a surprise.
            </p>
            <Link className={cx("link-mono", styles.terms)} href={policySource.href}>
              Read the Terms
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
          <div className={styles.ledger}>
            <Ledger />
          </div>
        </div>
      </div>
    </section>
  );
}
