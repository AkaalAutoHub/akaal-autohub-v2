import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type Props = {
  children: ReactNode;
  /** `muted` is the hero's: fg-3 text and rule (MASTER §9.4). */
  variant?: "default" | "muted";
  className?: string;
};

export function Eyebrow({ children, variant = "default", className }: Props) {
  return (
    <span className={cx("eyebrow", variant === "muted" && "eyebrow--muted", className)}>
      {children}
    </span>
  );
}
