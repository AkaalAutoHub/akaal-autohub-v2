import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { SectionRule } from "@/components/ui/SectionRule";
import { VoidedPath } from "@/components/ui/VoidedPath";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import styles from "./status.module.css";

const { phone } = business;

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

const destinations = [
  { href: "/services", label: "Services", note: "Maintenance, repair, performance and detailing." },
  { href: "/#how-we-quote", label: "How we quote", note: "The five rules behind every estimate." },
  { href: "/fleet", label: "Fleet & commercial", note: "Semi truck and RV detailing." },
  { href: "/book", label: "Book a diagnostic", note: "Tell us what's wrong. We confirm the time by text." },
  { href: "/contact", label: "Contact", note: "Address, phone and directions." },
] as const;

/** Unmatched URLs and notFound() calls. Renders inside the root layout, so nav and footer stay. */
export default function NotFound() {
  return (
    <section className={cx("hero margin-line", styles.hero)} aria-labelledby="not-found-title">
      <div className="container-x">
        <SectionRule label="Not found" cite="Error 404" />
        <div className={cx("grid-12", styles.grid)}>
          <div className={styles.copy}>
            <h1 id="not-found-title" className="h1">
              No record of this page.
            </h1>
            <VoidedPath className={styles.voided} />
            <p className={cx("body-lg", styles.lead)}>
              The link may be out of date, or the address has a typo. Everything on the site is
              listed here — or call, and we&apos;ll help you directly.
            </p>
            <div className={styles.actions}>
              <a className={cx("btn btn--primary btn--lg btn--tel", styles.action)} href={`tel:${phone.e164}`}>
                <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
                Call {phone.display}
              </a>
              <Link className={cx("btn btn--ghost btn--lg", styles.action)} href="/">
                Back to the home page
              </Link>
            </div>
          </div>

          <nav className={styles.way} aria-labelledby="not-found-way">
            <span id="not-found-way" className={cx("value", styles.listLabel)}>
              On file
            </span>
            <ul className={styles.list}>
              {destinations.map((d) => (
                <li key={d.href}>
                  <Link className={styles.row} href={d.href}>
                    <span className={cx("h4", styles.rowLabel)}>{d.label}</span>
                    <span className={styles.rowNote}>{d.note}</span>
                    <ArrowRight className={styles.rowArrow} size={20} strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
