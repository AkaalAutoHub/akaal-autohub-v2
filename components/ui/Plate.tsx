import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import { policy } from "@/lib/content/policy";

type Variant = "photo" | "spec" | "map";

type Base = {
  /** CSS aspect-ratio, e.g. "4/5". */
  aspect: string;
  /** Re-crop below 768 for the slots MASTER 10.1 changes on phones (hero 3/2, fleet and map 16/9). */
  aspectPhone?: string;
  /** Mono caption bottom-left: place and bay, never a slogan. */
  caption: string;
  /** Rotated Archivo stamp on the pending grid — real shop data. */
  stamp: string;
  variant?: Variant;
  /** LCP slot (hero). Maps to next/image `preload`, which replaced `priority` in Next 16. */
  priority?: boolean;
  /** next/image `sizes` for the slot. */
  sizes?: string;
  className?: string;
};

type Props = Base & ({ src: string; alt: string } | { src?: undefined; alt?: undefined });

const MAPS_HREF = `https://www.google.com/maps/search/?${new URLSearchParams({
  api: "1",
  query: business.address.mapsQuery,
}).toString()}`;

/** "2–4 hours" → "2–4 H" for the mono spec rows (MASTER §5.4). */
const monoHours = (s: string) => s.replace(/\s*hours?$/i, " H");

/** By ledger number, so reordering policy.ts cannot relabel the plate rows. */
const clause = (n: "01" | "02" | "05") => policy.find((c) => c.n === n)!;

function Marks() {
  return (
    <>
      <span className="plate__mark plate__mark--tl" aria-hidden="true" />
      <span className="plate__mark plate__mark--tr" aria-hidden="true" />
      <span className="plate__mark plate__mark--bl" aria-hidden="true" />
      <span className="plate__mark plate__mark--br" aria-hidden="true" />
    </>
  );
}

/**
 * Every image on the site goes through this (MASTER §9.10). Without `src` the
 * plate is a door-jamb data plate: engineering grid, crop marks, rotated stamp.
 * The release gate (scripts/check-pending.mjs) matches `<Plate>` tags lacking
 * `src`; call sites also carry a "TODO(client): photo — shot #N" JSX comment as
 * a second signal. This file is exempt.
 */
export function Plate(props: Props) {
  const {
    aspect,
    aspectPhone,
    caption,
    stamp,
    variant = "photo",
    priority,
    sizes = "(max-width: 767px) 100vw, 50vw",
    className,
    src,
    alt,
  } = props;
  const style = {
    "--plate-aspect": aspect,
    ...(aspectPhone ? { "--plate-aspect-phone": aspectPhone } : null),
  } as CSSProperties;

  const { address, phone, email } = business;

  if (variant === "spec") {
    if (src) {
      return (
        <div className={cx("plate plate--photo plate--spec", className)} style={style}>
          <Image src={src} alt={alt} fill sizes={sizes} preload={priority} className="plate__img" />
          <Marks />
          <div className="plate__chip">
            <span className="wordmark">{business.name}</span>
            <span className="plate__line">
              {address.unit}, {address.street}
            </span>
            <a className="plate__line" href={`tel:${phone.e164}`}>
              {phone.display}
            </a>
          </div>
          <span className="plate__caption plate__caption--right">{caption}</span>
        </div>
      );
    }
    // The spec plate is content, not a stand-in: the NAP and the quoting
    // policy stamped over the grid. It still awaits shot #1, so it is flagged.
    // TODO(client): photo
    return (
      <div className={cx("plate plate--pending plate--spec", className)} style={style} data-pending="">
        <span className="plate__lamp" aria-hidden="true" />
        <Marks />
        <span className="plate__stamp" aria-hidden="true">
          {stamp}
        </span>
        <div className="plate__spec">
          <span className="wordmark">{business.name}</span>
          <div>
            <p className="plate__line">
              {address.unit} · {address.street}
            </p>
            <p className="plate__line">
              {address.city} {address.region} · {address.postal}
            </p>
          </div>
          <hr className="plate__rule" />
          <div>
            <p className="plate__line">
              Tel <a href={`tel:${phone.e164}`}>{phone.display}</a>
            </p>
            <p className="plate__line">
              <a href={`mailto:${email}`}>{email}</a>
            </p>
          </div>
          <hr className="plate__rule" />
          <div className="plate__row">
            <span className="plate__label">{clause("01").title}</span>
            <span className="plate__sep" aria-hidden="true">
              ·
            </span>
            <span className="value">{clause("01").value}</span>
          </div>
          <div className="plate__row">
            <span className="plate__label">{clause("02").title}</span>
            <span className="plate__sep" aria-hidden="true">
              ·
            </span>
            <span className="value">In writing first</span>
          </div>
          <div className="plate__row">
            <span className="plate__label">{clause("05").title}</span>
            <span className="plate__sep" aria-hidden="true">
              ·
            </span>
            <span className="value">{monoHours(business.policies.typicalTurnaround)}</span>
          </div>
        </div>
        <span className="plate__caption">{caption}</span>
      </div>
    );
  }

  const mapAction =
    variant === "map" ? (
      <a
        className="btn btn--ghost plate__action"
        href={MAPS_HREF}
        target="_blank"
        rel="noopener noreferrer"
      >
        Open in Google Maps
        <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
      </a>
    ) : null;

  if (src) {
    return (
      <div className={cx("plate plate--photo", variant === "map" && "plate--map", className)} style={style}>
        <Image src={src} alt={alt} fill sizes={sizes} preload={priority} className="plate__img" />
        <Marks />
        <span className="plate__caption">{caption}</span>
        {mapAction}
      </div>
    );
  }

  const pendingCaption = `${caption} · PENDING`;
  if (variant === "map") {
    // A group, not role="img": the maps link inside must stay reachable.
    // TODO(client): photo
    return (
      <div
        className={cx("plate plate--pending plate--map", className)}
        style={style}
        role="group"
        aria-label={pendingCaption}
        data-pending=""
      >
        <Marks />
        <span className="plate__stamp" aria-hidden="true">
          {stamp}
        </span>
        <span className="plate__caption">{pendingCaption}</span>
        {mapAction}
      </div>
    );
  }

  // TODO(client): photo
  return (
    <div
      className={cx("plate plate--pending plate--photo", className)}
      style={style}
      role="img"
      aria-label={pendingCaption}
      data-pending=""
    >
      <Marks />
      <span className="plate__stamp" aria-hidden="true">
        {stamp}
      </span>
      <span className="plate__caption">{pendingCaption}</span>
    </div>
  );
}
