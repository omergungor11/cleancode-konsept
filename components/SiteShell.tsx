"use client";

import { useEffect, useState } from "react";
import styles from "./SiteShell.module.css";

const navigation = [
  { label: "Home", href: "#top" },
  { label: "Partnership", href: "#partnership" },
  { label: "Process", href: "#work" },
  { label: "Projects", href: "#featured-work" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

function ArrowUpRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M6 18 18 6M7 6h11v11" />
    </svg>
  );
}

export function SiteShell() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    let previousY = window.scrollY;
    const updateHeader = () => {
      const currentY = window.scrollY;
      const movingDown = currentY > previousY + 3;
      const movingUp = currentY < previousY - 3;
      const footer = document.querySelector("footer");
      const footerBounds = footer?.getBoundingClientRect();
      const footerVisibleOnMobile =
        window.innerWidth <= 640 &&
        footerBounds !== undefined &&
        footerBounds.top < window.innerHeight &&
        footerBounds.bottom > 0;

      if (footerVisibleOnMobile || (currentY >= 72 && !movingUp)) setHeaderHidden(true);
      else if (currentY < 72 || movingUp) setHeaderHidden(false);
      else if (movingDown) setHeaderHidden(true);
      previousY = currentY;
    };
    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  return (
    <>
      <header
        className={`${styles.header} ${headerHidden && !menuOpen ? styles.headerHidden : ""}`}
        id="site-header"
      >
        <a
          aria-label="Clleancode — back to top"
          className={styles.wordmark}
          href="#top"
          onClick={() => setMenuOpen(false)}
        >
          clleancode.
        </a>
        <a className={styles.headerCta} href="#contact">
          <span>Start a Partnership</span>
          <i aria-hidden="true" className={styles.arrowCircle}>
            <ArrowUpRight />
          </i>
        </a>
      </header>

      <button
        aria-controls="site-navigation"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        className={`${styles.menuButton} ${menuOpen ? styles.menuButtonOpen : ""}`}
        onClick={() => setMenuOpen((open) => !open)}
        type="button"
      >
        <span className={styles.menuIcon} aria-hidden="true">
          <i />
          <i />
        </span>
      </button>

      <nav
        aria-label="Section navigation"
        className={`${styles.navigation} ${menuOpen ? styles.navigationOpen : ""}`}
        id="site-navigation"
        inert={!menuOpen}
      >
        {navigation.map((item, index) => (
          <a
            className={styles.navigationLink}
            href={item.href}
            key={item.label}
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
          >
            <span>{item.label}</span>
            <span aria-hidden="true" className={styles.navigationNumber}>
              0{index + 1}
            </span>
          </a>
        ))}
      </nav>
    </>
  );
}
