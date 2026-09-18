"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { cx } from "@/lib/cx";

const STORAGE_KEY = "akaal-theme";

// The pre-hydration script in layout.tsx owns the initial class; this only
// observes it, so server and first client render agree (server snapshot: dark).
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}
const getSnapshot = () => document.documentElement.classList.contains("light");
const getServerSnapshot = () => false;

export function ThemeToggle({ className }: { className?: string }) {
  const light = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = () => {
    const next = !light;
    document.documentElement.classList.toggle("light", next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? "light" : "dark");
    } catch {
      // Private mode or storage disabled: the choice lasts for this page only.
    }
  };

  const Icon = light ? Moon : Sun;
  return (
    <button
      type="button"
      className={cx("btn btn--ghost btn--square", className)}
      onClick={toggle}
      aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
    >
      <Icon size={16} strokeWidth={1.5} className="text-chrome" aria-hidden="true" />
    </button>
  );
}
