import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Mark } from "@/components/ui/Mark";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import { formatRange, saturday } from "@/lib/hours";
import styles from "./Footer.module.css";

const pages = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Book", href: "/book" },
] as const;

const policyLinks = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
] as const;

/**
 * Dark in both modes (MASTER §9.2). DOM order is the phone order — wordmark,
 * Visit, Pages, Policy — and the grid places the columns above 768px.
 */
export function Footer() {
  const { address, phone, email, sibling } = business;
  return (
    <footer className={cx("on-band", styles.footer)}>
      <div className="container-x">
        <div className={cx("grid-12", styles.top)}>
          <div className={styles.brand}>
            <div className={styles.brandRow}>
              {/* Decorative: the wordmark beside it already names the shop, so AT would announce it twice. */}
              <span aria-hidden="true">
                <Mark height={28} />
              </span>
              <span className="wordmark">{business.name}</span>
            </div>
            <p className={styles.blurb}>
              Your one-stop auto shop in {address.city}. Open Saturdays. Clear quote before we start.
            </p>
          </div>

          <div className={cx(styles.col, styles.visitCol)}>
            <span className="value">Visit</span>
            <address className={cx("meta", styles.visit)}>
              <span>
                {address.unit}, {address.street}
                <br />
                {address.city}, {address.region} {address.postal}
              </span>
              <a className="footer__link" href={`tel:${phone.e164}`}>
                {phone.display}
              </a>
              <a className="footer__link" href={`mailto:${email}`}>
                {email}
              </a>
              {business.hoursConfirmed && business.hours.length > 0 ? (
                <span className={styles.hours}>
                  {business.hours.map((h) => (
                    <span
                      key={h.days}
                      className={cx(styles.hoursRow, h === saturday && styles.hoursSat)}
                    >
                      <span>{h.days}</span>
                      <span>{formatRange(h)}</span>
                    </span>
                  ))}
                </span>
              ) : (
                <span>By appointment — call to confirm</span>
              )}
            </address>
          </div>

          <nav className={cx(styles.col, styles.pages)} aria-label="Pages">
            <span className="value">Pages</span>
            <ul className={styles.list}>
              {pages.map((p) => (
                <li key={p.href}>
                  <Link className="footer__link" href={p.href}>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className={cx(styles.col, styles.policy)} aria-label="Policy">
            <span className="value">Policy</span>
            <ul className={styles.list}>
              {policyLinks.map((p) => (
                <li key={p.href}>
                  <Link className="footer__link" href={p.href}>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <hr className={cx("hairline", styles.rule)} />

        <div className={styles.bottom}>
          <p className={cx("meta", styles.copyright)}>
            © {new Date().getFullYear()} {business.legalName}
          </p>
          <div className={styles.bottomRight}>
            <a className="link-mono" href={sibling.url} target="_blank" rel="noopener noreferrer">
              Sibling shop for detailing: {sibling.name}
              <span className="sr-only"> (opens in a new tab)</span>
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
