import { ArrowRight, Check, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/marketing/CtaBand";
import { Faq } from "@/components/marketing/Faq";
import { Process } from "@/components/marketing/Process";
import { SiblingText } from "@/components/marketing/SiblingText";
import { JsonLd, faqJsonLd, serviceJsonLd } from "@/components/seo/JsonLd";
import { Plate } from "@/components/ui/Plate";
import { TicketStrip } from "@/components/ui/TicketStrip";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import { serviceBySlug, services } from "@/lib/content/services";
import styles from "./page.module.css";

// Next 16: route params arrive as a Promise.
type Props = { params: Promise<{ slug: string }> };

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

/** Service page in the local-shop pattern: what it is → signs → what's included → how it works → FAQ → related. */
export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) notFound();

  const { phone } = business;
  const related = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <JsonLd data={serviceJsonLd(service)} />
      <JsonLd data={faqJsonLd(service.faqs)} />

      <section className={cx("hero margin-line", styles.hero)}>
        <div className="container-x">
          <nav aria-label="Breadcrumb" className={cx("value reveal reveal-1", styles.crumb)}>
            <Link href="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{service.name}</span>
          </nav>
          <div className={cx("grid-12", styles.heroGrid)}>
            <div className={styles.heroCopy}>
              <h1 className={cx("h1 reveal reveal-2", styles.title)}>
                {service.name} in {business.address.city}
              </h1>
              <p className={cx("body-lg reveal reveal-6", styles.lead)}>
                <SiblingText text={service.intro} />
              </p>
              <div className={cx("reveal reveal-7", styles.actions)}>
                <a className={cx("btn btn--primary btn--lg btn--tel", styles.action)} href={`tel:${phone.e164}`}>
                  <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
                  Call {phone.display}
                </a>
                <Link className={cx("btn btn--ghost btn--lg", styles.action)} href="/book">
                  Book an appointment
                </Link>
              </div>
            </div>
            <div className={cx("reveal-plate", styles.heroPlate)}>
              {/* TODO(client): photo — one shot per service (caption in services.ts `photo`).
                  Stock photos are captioned with the service name, never a bay. */}
              {service.image ? (
                <Plate
                  aspect="4/3"
                  aspectPhone="16/9"
                  stamp={service.name.toUpperCase()}
                  caption={service.name}
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 62vw, 500px"
                  priority
                  src={service.image.src}
                  alt={service.image.alt}
                />
              ) : (
                <Plate
                  aspect="4/3"
                  aspectPhone="16/9"
                  stamp={service.name.toUpperCase()}
                  caption={service.photo}
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 62vw, 500px"
                  priority
                />
              )}
            </div>
          </div>
          <TicketStrip className={styles.ticket} />
        </div>
      </section>

      <section className="section" aria-labelledby="details-title">
        <div className="container-x">
          <h2 id="details-title" className="sr-only">
            {service.name} details
          </h2>
          <div className={cx("grid-12", styles.details)}>
            <div className={styles.col}>
              <h3 className={cx("h3", styles.colTitle)}>{service.checklist.title}</h3>
              <ul className={styles.checklist} role="list">
                {service.checklist.items.map((item) => (
                  <li key={item}>
                    <Check className={styles.tick} size={18} strokeWidth={1.5} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.col}>
              <h3 className={cx("h3", styles.colTitle)}>What we do</h3>
              <ul className={styles.included} role="list">
                {service.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Process />

      <Faq items={service.faqs} title={`${service.name}: common questions`} id="service-faq-title" />

      <section className={cx("section", styles.relatedSection)} aria-labelledby="related-title">
        <div className="container-x">
          <h2 id="related-title" className={cx("h3", styles.relatedTitle)}>
            Other services
          </h2>
          <ul className={styles.related} role="list">
            {related.map((s) => (
              <li key={s.slug}>
                <Link className={styles.relatedLink} href={`/services/${s.slug}`}>
                  {s.name}
                  <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
