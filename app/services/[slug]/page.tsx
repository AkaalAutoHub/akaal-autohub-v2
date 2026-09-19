import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/marketing/CtaBand";
import { pad2, servicePlate, SiblingText, splitEyebrow } from "@/components/marketing/ServicePanel";
import { JsonLd, serviceJsonLd } from "@/components/seo/JsonLd";
import { Plate } from "@/components/ui/Plate";
import { SectionRule } from "@/components/ui/SectionRule";
import { TicketStrip } from "@/components/ui/TicketStrip";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import { policy, type PolicyClause } from "@/lib/content/policy";
import { serviceBySlug, services } from "@/lib/content/services";
import styles from "./page.module.css";

// Next 16: route params arrive as a Promise. Typed by hand because the
// generated PageProps union predates this route.
type Props = { params: Promise<{ slug: string }> };

/** The clauses restated on every service page — the quoting mechanics, none carrying a figure (MASTER §12). */
const QUOTED: ReadonlyArray<PolicyClause["n"]> = ["02", "03", "04"];

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) return {};
  return {
    title: { absolute: service.seo.title },
    description: service.seo.description,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

/** MASTER §10.3: hero with the slot plate → what's included → how it's quoted → related → CTA band. */
export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) notFound();

  const { label } = splitEyebrow(service.eyebrow);
  const plate = servicePlate(service);
  const related = services.filter((s) => s.slug !== service.slug);
  const clauses = policy.filter((c) => QUOTED.includes(c.n));
  const { sibling } = business;
  // The cross-link is data-driven: only the intro that names the sister shop gets it.
  const crossLinksSibling = service.intro.includes(sibling.name);

  return (
    <>
      <JsonLd data={serviceJsonLd(service)} />
      <section className={cx("hero margin-line", styles.hero)}>
        <div className="container-x">
          <nav aria-label="Breadcrumb" className={cx("value reveal reveal-1", styles.crumb)}>
            <Link href="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{label}</span>
          </nav>
          <h1 className={cx("h1 reveal reveal-2", styles.title)}>{service.name}</h1>
          <p className={cx("body-lg reveal reveal-6", styles.lead)}>
            <SiblingText text={service.intro} />
          </p>
          {/* TODO(client): photo — shot number per SLOT in ServicePanel.tsx (§11: #2, #6, #7, #8) */}
          <Plate
            aspect="21/9"
            aspectPhone="16/9"
            stamp={plate.stamp}
            caption={plate.caption}
            sizes="(max-width: 767px) 100vw, 1280px"
            priority
            className={cx("reveal-plate", styles.plate)}
          />
          <TicketStrip className={styles.ticket} />
        </div>
      </section>

      <section className="section" aria-labelledby="included-title">
        <div className="container-tight">
          <SectionRule
            label={service.eyebrow}
            cite={`${pad2(service.items.length)} items · Quoted on inspection`}
          />
          <h2 id="included-title" className={cx("h2", styles.h2)}>
            What&apos;s included
          </h2>
          {/* Two-column ledger without numbers (§9.7 anatomy, §10.3). */}
          <ul className={styles.items} role="list">
            {service.items.map((item) => (
              <li key={item} className={cx("ledger-row", styles.item)}>
                <span className={cx("h4", styles.itemName)}>{item}</span>
                <span className="value ledger-row__value">Quoted on inspection</span>
              </li>
            ))}
          </ul>
          {service.alsoServes ? (
            <p className={cx("meta", styles.also)}>
              Also serves: {service.alsoServes.join(", ")} —{" "}
              <Link className="link-mono" href="/fleet">
                Fleet &amp; commercial
              </Link>
            </p>
          ) : null}

          <h2 className={cx("h3", styles.h3)}>How it&apos;s quoted</h2>
          <div className={styles.prose}>
            {clauses.map((clause) => (
              <p key={clause.n}>{clause.body}</p>
            ))}
          </div>
          <Link className={cx("link-mono", styles.link)} href="/#how-we-quote">
            How we quote
            <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </Link>

          <h2 className={cx("h3", styles.h3)}>Related</h2>
          <ul className={styles.related} role="list">
            {related.map((s) => (
              <li key={s.slug}>
                <Link className="link-mono" href={`/services/${s.slug}`}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
          {crossLinksSibling ? (
            <p className={cx("meta", styles.sibling)}>
              Sister shop:{" "}
              <a className="link-mono" href={sibling.url} target="_blank" rel="noopener noreferrer">
                {sibling.name}
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>{" "}
              — {sibling.what}.
            </p>
          ) : null}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
