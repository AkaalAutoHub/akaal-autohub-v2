import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionRule } from "@/components/ui/SectionRule";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import { reviews } from "@/lib/content/reviews";
import { Review } from "./Review";
import styles from "./Reviews.module.css";

// TODO(client): add the Google Business Profile URL as business.social.google;
// the "All reviews on Google" link and a VERIFIED cite render only once it exists.
const social: Record<string, string | null> = business.social;
const googleUrl = social.google ?? null;

/** Stepped two-row editorial on surface (MASTER §10.1 Reviews). */
export function Reviews() {
  // MASTER fixes which review leads; reviews.ts order is not the layout order.
  const lead = reviews.find((r) => r.id === "cora-peters");
  const follow = reviews.find((r) => r.id === "emily-bishop");
  const cite = `${String(reviews.length).padStart(2, "0")} on file`;

  return (
    <section className="section" aria-labelledby="reviews-title">
      <div className="container-x">
        <h2 id="reviews-title" className="sr-only">
          Reviews
        </h2>
        <SectionRule label="Reviews" cite={cite} />
        <div className={cx("grid-12", styles.grid)}>
          <p className={cx("meta", styles.note)}>Two reviews from customers. More as they come in.</p>
          {lead ? (
            <Reveal className={styles.leadCell}>
              <Review review={lead} size="lead" />
            </Reveal>
          ) : null}
          {follow ? (
            <Reveal delay={0.2} className={styles.followCell}>
              <Review review={follow} size="follow" />
              {googleUrl ? (
                <p className={styles.more}>
                  <a className="link-mono" href={googleUrl} target="_blank" rel="noopener noreferrer">
                    All reviews on Google
                    <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </p>
              ) : null}
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}
