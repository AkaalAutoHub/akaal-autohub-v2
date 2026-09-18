import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";
import { Plate } from "@/components/ui/Plate";
import { Reveal } from "@/components/ui/Reveal";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import type { Service, ServiceSlug } from "@/lib/content/services";
import styles from "./Services.module.css";

export type PanelLayout = "tall" | "small" | "strip";

/** Two-digit running numbers, as on the section rules (`04 CATEGORIES`). */
export const pad2 = (n: number) => String(n).padStart(2, "0");

/** "01 — Maintenance" → { n: "01", label: "Maintenance" }. */
export const splitEyebrow = (eyebrow: string) => {
  const [n, label] = eyebrow.split(" — ");
  return { n, label };
};

/**
 * Per-slot plate data (MASTER §9.10 / §11): the caption states place and bay,
 * never a slogan; the shot number is the client's brief.
 */
const SLOT: Record<ServiceSlug, { caption: string; shot: number }> = {
  maintenance: { caption: "Lift 2 — tires & brakes", shot: 2 },
  mechanical: { caption: "Lift 1 — diagnostics", shot: 6 },
  performance: { caption: "Bay 2 — exhaust & lift kits", shot: 7 },
  detailing: { caption: "Detail bay — interior", shot: 8 },
};

export const servicePlate = (service: Service) => {
  const { n, label } = splitEyebrow(service.eyebrow);
  return { stamp: `${label.toUpperCase()} — ${n}`, ...SLOT[service.slug] };
};

/** The sentence of `intro` that names the sister shop, if any (the detailing cross-link). */
export const siblingSentence = (intro: string) => {
  const at = intro.indexOf(business.sibling.name);
  if (at < 0) return undefined;
  const start = intro.lastIndexOf(". ", at);
  return intro.slice(start < 0 ? 0 : start + 2);
};

/** `text` with the sister shop's name as an external link (CLAUDE.md: cross-link to Maple). */
export function SiblingText({ text }: { text: string }) {
  const { name, url } = business.sibling;
  const parts = text.split(name);
  if (parts.length === 1) return <>{text}</>;
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={`${i}-${part}`}>
          {i > 0 ? (
            <a className={styles.inlineLink} href={url} target="_blank" rel="noopener noreferrer">
              {name}
            </a>
          ) : null}
          {part}
        </Fragment>
      ))}
    </>
  );
}

type Props = {
  service: Service;
  /** Cell in the ruled table (MASTER §9.6): tall = cols 1–7 rows 1–2; small = cols 8–12; strip = full-width row 3. */
  layout: PanelLayout;
  /** Render the slot's plate. Home carries only the tall panel's; /services carries all four. */
  plate?: boolean;
  /** Scroll-reveal stagger index. */
  index: number;
};

const SIZES: Record<PanelLayout, string> = {
  tall: "(max-width: 767px) 100vw, (max-width: 1023px) 48vw, 640px",
  small: "(max-width: 767px) 100vw, (max-width: 1023px) 48vw, 420px",
  strip: "(max-width: 767px) 100vw, 1216px",
};

/** One cell of the services table (MASTER §9.6). Not a card: no border, no radius, no lift. */
export function ServicePanel({ service, layout, plate = false, index }: Props) {
  const { label } = splitEyebrow(service.eyebrow);
  const slot = servicePlate(service);

  const see = (
    <Link className={cx("link-mono", styles.see)} href={`/services/${service.slug}`}>
      See {label.toLowerCase()}
      <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
    </Link>
  );

  // The gate reads the src-less <Plate>; the comment names the shot for the client.
  const plateEl = plate ? (
    <>
      {/* TODO(client): photo — shot number per SLOT above (§11: #2, #6, #7, #8) */}
      <Plate
        aspect={layout === "strip" ? "21/9" : "16/10"}
        aspectPhone="16/9"
        stamp={slot.stamp}
        caption={slot.caption}
        sizes={SIZES[layout]}
        className={styles.slot}
      />
    </>
  ) : null;

  if (layout === "strip") {
    const maple = siblingSentence(service.intro);
    return (
      <Reveal as="li" className={cx(styles.panel, styles.strip)} delay={index * 0.1}>
        <div className={styles.stripHead}>
          <span className={cx("meta", styles.index)}>{service.eyebrow}</span>
          <h3 className={cx("h3", styles.title)}>{service.name}</h3>
          <p className={cx("small", styles.summary)}>{service.summary}</p>
        </div>
        <div className={styles.stripBody}>
          <ul className={styles.inventory} role="list">
            {service.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {maple ? (
            <p className={styles.cross}>
              <SiblingText text={maple} />
            </p>
          ) : null}
          {see}
        </div>
        {plateEl}
      </Reveal>
    );
  }

  const tall = layout === "tall";
  return (
    <Reveal as="li" className={cx(styles.panel, tall ? styles.tall : styles.small)} delay={index * 0.1}>
      <span className={cx("meta", styles.index)}>{service.eyebrow}</span>
      <h3 className={cx("h3", styles.title, !tall && styles.smallTitle)}>{service.name}</h3>
      <p className={cx("small", styles.summary)}>{service.summary}</p>
      <ul className={cx(styles.list, tall && styles.listTwo)} role="list">
        {service.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {see}
      {plateEl}
    </Reveal>
  );
}
