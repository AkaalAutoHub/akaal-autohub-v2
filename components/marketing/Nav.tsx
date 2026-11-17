"use client";

import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import { services } from "@/lib/content/services";
import styles from "./Nav.module.css";

const links = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

const PANEL_ID = "nav-services-panel";
const DRAWER_ID = "nav-drawer";
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Sticky header, services panel and phone drawer (MASTER §9.1). Client only for the two open states. */
export function Nav() {
  const pathname = usePathname();
  const { phone } = business;
  const [panelOpen, setPanelOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  // Home only: the bar sits clear over the hero photo until the page scrolls (Maple pattern).
  const overHero = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const servicesItemRef = useRef<HTMLLIElement>(null);
  const servicesLinkRef = useRef<HTMLAnchorElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  // Escape hands focus back to the Services link; that focus event must not reopen the panel it just closed.
  const skipNextFocus = useRef(false);

  const current = (href: string) => (pathname === href ? "page" : undefined);
  const servicesCurrent = pathname.startsWith("/services") ? "page" : undefined;
  const closeDrawer = () => setDrawerOpen(false);

  useEffect(() => {
    if (!overHero) return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overHero]);
  const clear = overHero && !scrolled && !drawerOpen;

  // Services panel: Escape and outside click close it (hover/focus leaving is handled on the <li>).
  useEffect(() => {
    if (!panelOpen) return;
    const item = servicesItemRef.current;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setPanelOpen(false);
      // Focus was inside the panel: hand it back to the trigger so it is not lost.
      if (item?.contains(document.activeElement)) {
        skipNextFocus.current = true;
        servicesLinkRef.current?.focus();
        skipNextFocus.current = false;
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!item?.contains(e.target as Node)) setPanelOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [panelOpen]);

  // Drawer: scroll lock, focus trap, Escape, and auto-close if the viewport grows past the phone range.
  useEffect(() => {
    if (!drawerOpen) return;
    const drawer = drawerRef.current;
    const trigger = menuButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    drawer?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        return;
      }
      if (e.key !== "Tab" || !drawer) return;
      const items = Array.from(drawer.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (!drawer.contains(active)) {
        // Focus fell to <body> (tap on the sheet's whitespace): pull it back in rather than let Tab reach the page behind.
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
        return;
      }
      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = (e: MediaQueryListEvent) => {
      if (e.matches) setDrawerOpen(false);
    };
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
      trigger?.focus();
    };
  }, [drawerOpen]);

  return (
    <>
      <header className={cx(styles.nav, clear && cx("on-band", styles.clear))}>
        <nav className={cx("container-x", styles.row)} aria-label="Primary">
          <Link className="wordmark" href="/">
            {business.name}
          </Link>

          <ul className={styles.links}>
            <li
              ref={servicesItemRef}
              className={styles.servicesItem}
              onMouseEnter={() => setPanelOpen(true)}
              onMouseLeave={() => setPanelOpen(false)}
              onFocus={() => {
                if (!skipNextFocus.current) setPanelOpen(true);
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPanelOpen(false);
              }}
            >
              <Link
                ref={servicesLinkRef}
                className="nav-link"
                href="/services"
                aria-current={servicesCurrent}
                aria-expanded={panelOpen}
                aria-controls={PANEL_ID}
              >
                Services
              </Link>
              <div id={PANEL_ID} className={styles.panel} data-open={panelOpen}>
                <ul className={styles.panelList}>
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        className={styles.panelRow}
                        href={`/services/${s.slug}`}
                        onClick={() => setPanelOpen(false)}
                      >
                        <span className={styles.panelName}>{s.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
            {links.map((l) => (
              <li key={l.href}>
                <Link className="nav-link" href={l.href} aria-current={current(l.href)}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            <a
              className={cx("btn btn--primary btn--sm btn--tel", styles.call)}
              href={`tel:${phone.e164}`}
              aria-label={`Call ${phone.display}`}
            >
              <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
              <span className={styles.callLabel}>Call {phone.display}</span>
            </a>
            <Link className={cx("btn btn--ghost btn--sm", styles.book)} href="/book">
              Book
            </Link>
            <a
              className={cx("btn btn--ghost btn--square", styles.phoneSquare)}
              href={`tel:${phone.e164}`}
              aria-label={`Call ${phone.display}`}
            >
              <Phone size={20} strokeWidth={1.5} className="text-chrome" aria-hidden="true" />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className={cx("btn btn--ghost btn--square", styles.menu)}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              aria-controls={DRAWER_ID}
              onClick={() => setDrawerOpen(true)}
            >
              <Menu size={20} strokeWidth={1.5} className="text-chrome" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* Outside the header: its backdrop-filter would otherwise become the containing block for these fixed layers. */}
      <div className={styles.backdrop} data-open={drawerOpen} onClick={closeDrawer} aria-hidden="true" />
      <div
        id={DRAWER_ID}
        ref={drawerRef}
        className={styles.drawer}
        data-open={drawerOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!drawerOpen}
      >
        <div className={styles.drawerTop}>
          <button type="button" className="btn btn--ghost btn--square" aria-label="Close menu" onClick={closeDrawer}>
            <X size={20} strokeWidth={1.5} className="text-chrome" aria-hidden="true" />
          </button>
        </div>
        <div className={styles.drawerCall}>
          <Eyebrow variant="muted">Call now</Eyebrow>
          <a className={styles.drawerPhone} href={`tel:${phone.e164}`}>
            {phone.display}
          </a>
        </div>
        <hr className={styles.drawerRule} />
        <ul className={styles.drawerList}>
          <li>
            <Link className={styles.drawerLink} href="/services" aria-current={servicesCurrent} onClick={closeDrawer}>
              Services
            </Link>
          </li>
          {links.map((l) => (
            <li key={l.href}>
              <Link className={styles.drawerLink} href={l.href} aria-current={current(l.href)} onClick={closeDrawer}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link className="btn btn--ghost btn--block" href="/book" onClick={closeDrawer}>
          Book an appointment
        </Link>
        <div className={styles.drawerFoot}>
          <ThemeToggle />
        </div>
      </div>
    </>
  );
}
