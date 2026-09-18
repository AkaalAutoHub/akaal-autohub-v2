import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { cx } from "@/lib/cx";
import type { PolicyClause } from "@/lib/content/policy";
import styles from "./Ledger.module.css";

type Props = {
  clause: PolicyClause;
  /** The value cell: static `.value` text, or `<LedgerStrike>` on home row 01. */
  value: ReactNode;
  /** Reveal delay in seconds (MASTER §7.2). Omit to render the row static. */
  reveal?: number;
  /** Inner-page ledgers: row 01 renders `bodyCondensed` so the figure stays on the home page only. */
  condensed?: boolean;
};

/** One ledger row (MASTER §9.7): hanging number · clause · value. */
export function LedgerRow({ clause, value, reveal, condensed }: Props) {
  const content = (
    <>
      {/* The <ol> already announces position; the stamped number is visual. */}
      <span className="plate-num ledger-row__num" aria-hidden="true">
        {clause.n}
      </span>
      <div className={styles.clause}>
        <h3 className="h4">{clause.title}</h3>
        <p className={cx("small", styles.body)}>
          {condensed && clause.bodyCondensed ? clause.bodyCondensed : clause.body}
        </p>
        <span className={cx("value ledger-row__tag", styles.tag)}>{clause.cite}</span>
      </div>
      <div className="ledger-row__value">{value}</div>
    </>
  );
  const className = cx("ledger-row", styles.row);
  return reveal === undefined ? (
    <li className={className}>{content}</li>
  ) : (
    <Reveal as="li" className={className} delay={reveal}>
      {content}
    </Reveal>
  );
}
