import { Fragment } from "react";
import { cx } from "@/lib/cx";
import { ticketStrip, ticketStripPhone } from "@/lib/content/policy";

/**
 * The tear-off line under a hero (MASTER §6.6). Items come from policy.ts;
 * items outside `ticketStripPhone` are hidden below 768. The rules are the
 * element's ::before/::after and draw once inside `.hero`.
 */
export function TicketStrip({ className }: { className?: string }) {
  const onPhone = new Set<number>(ticketStripPhone);
  return (
    <p className={cx("ticket", className)}>
      {ticketStrip.map((item, i) => {
        const desktop = !onPhone.has(i) && "ticket__item--desktop";
        return (
          <Fragment key={item}>
            {i > 0 ? (
              <span className={cx("ticket__sep", desktop)} aria-hidden="true">
                ·
              </span>
            ) : null}
            <span className={cx("ticket__item", desktop)}>{item}</span>
          </Fragment>
        );
      })}
    </p>
  );
}
