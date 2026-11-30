"use client";

import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/cn";
import { CTA, NAV, SITE } from "@/content/site";
import styles from "./SiteHeader.module.css";

/** Fixed, opaque bar. Under 768px the words fold into a full-width sheet. */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const main = document.getElementById("top");
    const desktop = window.matchMedia("(min-width: 900px)");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    // The sheet only exists under 900px: widening the window (or rotating a tablet) closes it.
    const onWide = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onWide);
    document.documentElement.style.overflow = "hidden";
    // The page behind the sheet is out of reach for Tab and screen readers while it is open.
    main?.setAttribute("inert", "");
    sheetRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onWide);
      document.documentElement.style.overflow = "";
      main?.removeAttribute("inert");
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={cn(styles.header, scrolled && styles.scrolled)}>
      <div className={cn("wrap", styles.bar)}>
        <a className="skip-link" href="#top">
          Skip to content
        </a>
        <a href="#top" className={styles.home} aria-label="Cutoff, back to top" onClick={close}>
          <Logo />
        </a>

        <nav aria-label="Main" className={styles.nav}>
          <ul className={styles.links}>
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={styles.link}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <ButtonLink href={SITE.facebook} external icon="messenger" className={styles.cta}>
            {CTA.primaryShort}
          </ButtonLink>
          <button
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={cn(styles.burger, open && styles.burgerOpen)} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div ref={sheetRef} id="mobile-menu" className={cn(styles.sheet, open && styles.sheetOpen)} hidden={!open}>
        <nav aria-label="Mobile" className="wrap">
          <ul className={styles.sheetLinks}>
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={close}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <ButtonLink href={SITE.facebook} external icon="messenger" size="lg" className={styles.sheetCta}>
            {CTA.primary}
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
