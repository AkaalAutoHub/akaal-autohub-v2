import { cx } from "@/lib/cx";

type Props = {
  /** Running label, left: `HOW WE QUOTE`. */
  label: string;
  /** Citation, right: `SOURCE: TERMS OF SERVICE §2–3 · UPDATED 2026-06-30`. */
  cite?: string;
  className?: string;
};

/** Section-opening rule (MASTER §6.5). Wraps the citation onto its own line on phones. */
export function SectionRule({ label, cite, className }: Props) {
  return (
    <div className={cx("section-rule", className)}>
      <span className="value">{label}</span>
      {cite ? <span className="value value--cite">{cite}</span> : null}
    </div>
  );
}
