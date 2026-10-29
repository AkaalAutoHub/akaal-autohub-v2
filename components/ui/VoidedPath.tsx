"use client";

import { useSyncExternalStore } from "react";

type Props = {
  className?: string;
};

// The 404 page is prerendered once as /_not-found, so the requested path only
// exists in the browser. Rendering nothing on the server and in the hydration
// pass, then the real path, avoids printing "/_not-found" or a hydration mismatch.
const subscribe = () => () => {};
const clientPath = () => window.location.pathname;
const serverPath = () => null;

/**
 * The requested address as a voided line item: the strike motif from the home
 * ledger (MASTER §7.3), static here — the strike only animates on home row 01.
 */
export function VoidedPath({ className }: Props) {
  const path = useSyncExternalStore(subscribe, clientPath, serverPath);
  if (!path || path === "/") return null;

  return (
    <p className={className}>
      <span className="sr-only">Nothing was found at {path}.</span>
      <span className="ledger-strike is-armed voided-path" aria-hidden="true">
        <span className="ledger-figure strike voided-path__text">
          {path}
          <i className="strike__line" />
        </span>
        <span className="ledger-figure waived">void</span>
      </span>
    </p>
  );
}
