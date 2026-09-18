"use client";

import { useInView } from "framer-motion";
import { useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Seconds. Repeated items use `i * 0.1`. */
  delay?: number;
  as?: ElementType;
  className?: string;
};

/**
 * Scroll reveal (MASTER §7.2). No inline motion styles: the hidden state lives
 * in CSS behind `html.js`, so no-JS and reduced-motion users see the final state.
 * `useInView` is false on the server and the first client render, so both
 * trees carry data-reveal="out".
 */
export function Reveal({ children, delay = 0, as: Tag = "div", className }: Props) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const style = delay > 0 ? ({ "--reveal-delay": `${delay}s` } as CSSProperties) : undefined;
  return (
    <Tag ref={ref} data-reveal={inView ? "in" : "out"} className={className} style={style}>
      {children}
    </Tag>
  );
}
