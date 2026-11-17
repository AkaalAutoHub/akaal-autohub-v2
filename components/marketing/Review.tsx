import type { Review as ReviewContent } from "@/lib/content/reviews";
import { cx } from "@/lib/cx";
import styles from "./Reviews.module.css";

type Props = {
  review: ReviewContent;
  /** `lead` is the Archivo pull; `follow` is the ruled Plex Sans block (MASTER §9.8). */
  size: "lead" | "follow";
  className?: string;
};

/** MASTER §9.8: never a fragment — the quote ends at its last full stop, bang or question mark. */
const lastCompleteSentence = (quote: string) => {
  const end = Math.max(quote.lastIndexOf("."), quote.lastIndexOf("!"), quote.lastIndexOf("?"));
  return end === -1 ? quote : quote.slice(0, end + 1);
};

/** Not a card: 24px accent rule, quote, mono attribution. No glyph, stars or avatar. */
export function Review({ review, size, className }: Props) {
  return (
    <figure className={cx(styles.review, size === "lead" ? styles.lead : styles.follow, className)}>
      <span className={styles.rule} aria-hidden="true" />
      <blockquote className={styles.quote}>
        <p>{lastCompleteSentence(review.quote)}</p>
      </blockquote>
      <figcaption className="meta">
        {[review.name, review.service, review.source === "google" ? "Google review" : null]
          .filter(Boolean)
          .join(" · ")}
      </figcaption>
    </figure>
  );
}
