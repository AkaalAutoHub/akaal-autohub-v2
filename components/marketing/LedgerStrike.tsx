"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, useSyncExternalStore } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

// The "armed" flag of MASTER §7.3: false on the server and during hydration,
// true after. useSyncExternalStore gives that without a setState-in-effect.
const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

/**
 * The strike (MASTER §7.3) — home ledger row 01 only. Server HTML is the
 * final, visible state (`initial={false}`); the hidden state is applied only
 * after mount, only when reduced motion is off, and only until the row is in
 * view. The accessible text is real content, not an aria-label.
 */
export function LedgerStrike({ figure, label }: { figure: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const armed = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  // framer 13 returns null for `reduce` on the server; `=== false` keeps a
  // null reading on the visible state instead of arming the strike.
  const hidden = armed && reduce === false && !inView;

  return (
    <span ref={ref} className="ledger-strike">
      <span className="sr-only">
        {figure}, {label}
      </span>
      <span className="ledger-figure strike" aria-hidden="true">
        {figure}
        <motion.i
          className="strike__line"
          initial={false}
          animate={hidden ? { scaleX: 0 } : { scaleX: 1 }}
          transition={hidden ? { duration: 0 } : { duration: 0.4, ease: EASE }}
        />
      </span>
      <motion.span
        className="ledger-figure waived"
        aria-hidden="true"
        initial={false}
        animate={hidden ? { opacity: 0, x: -6 } : { opacity: 1, x: 0 }}
        transition={hidden ? { duration: 0 } : { duration: 0.4, ease: EASE, delay: 0.25 }}
      >
        {label}
      </motion.span>
    </span>
  );
}
