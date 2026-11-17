import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionRule } from "@/components/ui/SectionRule";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import { reviews } from "@/lib/content/reviews";
import { Review } from "./Review";
import styles from "./Reviews.module.css";

const googleUrl = business.social.google;

/** Stepped two-row editorial on surface (MASTER §10.1 Reviews). */
export function Reviews() {
  // MASTER fixes which review leads; reviews.ts order is not the layout order.
  const lead = reviews.find((r) => r.id === "rajneesh-kumar");
  const follow = reviews.find((r) => r.id === "cora-peters");
  const { stars, count } = business.googleRating;
  const cite = `${stars} on Google · ${count} reviews`;

  return (
    <section className="section" aria-labelledby="reviews-title">
      <div className="container-x">
        <h2 id="reviews-title" className="sr-only">
          Reviews
        </h2>
        <SectionRule label="What customers say" cite={cite} />
        <div className={cx("grid-12", styles.grid)}>
          <p className={cx("meta", styles.note)}>
            Rated {stars} on Google by {count} customers.
          </p>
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
                    Read all {count} reviews on Google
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
