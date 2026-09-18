import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";

type Props = {
  /** Pixels; width follows from the 349:180 aspect. */
  height?: number;
  className?: string;
};

/** The tread-loop mark, masked so it takes the parent's `color` (MASTER §14). */
export function Mark({ height = 28, className }: Props) {
  return (
    <span className={cx("mark", className)} role="img" aria-label={business.name} style={{ height }} />
  );
}
