import { cx } from "@/lib/cx";
import { policy, policyFootnote, type PolicyClause } from "@/lib/content/policy";
import { LedgerRow } from "./LedgerRow";
import { LedgerStrike } from "./LedgerStrike";
import styles from "./Ledger.module.css";

/** Rows kept by the condensed ledger on /services (MASTER §10.2). /book passes its own set (§10.7). */
const CONDENSED_DEFAULT: ReadonlyArray<PolicyClause["n"]> = ["01", "03", "04"];

type Props = {
  condensed?: boolean;
  /** Rows a condensed ledger keeps, rendered in policy order. Ignored unless `condensed`. */
  rows?: ReadonlyArray<PolicyClause["n"]>;
};

/**
 * The quoting ledger (MASTER §9.7 / §10.1): rows from policy.ts, the amber
 * signature line, then the footnote. Renders as a block so the caller places
 * it in its grid. `condensed` is the three-row static variant: no strike,
 * no reveal, no footnote — the strike never animates outside the home page.
 */
export function Ledger({ condensed = false, rows = CONDENSED_DEFAULT }: Props) {
  const kept = condensed ? policy.filter((clause) => rows.includes(clause.n)) : policy;
  return (
    <div>
      {/* role="list": list-style: none strips list semantics in WebKit. */}
      <ol className={styles.rows} role="list">
        {kept.map((clause, i) => {
          const value =
            !condensed && clause.figure && clause.figureLabel ? (
              <LedgerStrike figure={clause.figure} label={clause.figureLabel} />
            ) : (
              <span className="value">{clause.value}</span>
            );
          // Row 01 carries the strike, which is its own motion; the rest reveal on scroll.
          const reveal = condensed || i === 0 ? undefined : i * 0.1;
          return (
            <LedgerRow
              key={clause.n}
              clause={clause}
              value={value}
              reveal={reveal}
              condensed={condensed}
            />
          );
        })}
      </ol>
      <div className="ledger-sig" aria-hidden="true" />
      {condensed ? null : <p className={cx("meta", styles.footnote)}>{policyFootnote}</p>}
    </div>
  );
}
