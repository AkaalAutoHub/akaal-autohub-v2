"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";
import { cx } from "@/lib/cx";

type Props = {
  figure: string;
  label: string;
};

/**
 * The strike (MASTER §7.3, amended 2026-09-18). `useInView` arms it once; the
 * drawing is a CSS transition declared in globals.css, not a framer animation.
 * A finished framer/WAAPI transform animation stays attached to the element
 * (fill-forwards) and keeps it on its own compositor layer for the life of the
 * page; a transition leaves nothing behind. Server HTML and no-JS clients get
 * the final state (the hidden start state is gated on html.js).
 */
export function LedgerStrike({ figure, label }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const armed = useInView(ref, { once: true, amount: 0.6 });
  return (
    <span ref={ref} className={cx("ledger-strike", armed && "is-armed")}>
      <span className="sr-only">
        {figure}, {label}
      </span>
      <span className="ledger-figure strike" aria-hidden="true">
        {figure}
        <i className="strike__line" />
      </span>
      <span className="ledger-figure waived" aria-hidden="true">
        {label}
      </span>
    </span>
  );
}
