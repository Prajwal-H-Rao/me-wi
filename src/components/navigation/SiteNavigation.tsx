"use client";

import { useState } from "react";
import { Button, Drawer, Navbar } from "@prajwalrao/me-wi";
import Link from "next/link";
import type { SiteNavigationProps } from "@portfolio-types/portfolio";
import styles from "./SiteNavigation.module.css";

export function SiteNavigation({ links }: SiteNavigationProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const desktopLinks = links.map((item) => (
    <Link key={item.href} href={item.href} className={styles.navLink}>
      {item.label}
    </Link>
  ));

  const mobileLinks = links.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      className={styles.mobileLink}
      onClick={() => setDrawerOpen(false)}
    >
      {item.label}
    </Link>
  ));

  return (
    <>
      <Navbar
        theme="portfolio"
        responsive
        sticky
        className={styles.navbar}
        center={<nav aria-label="Primary navigation" className={styles.desktopLinks}>{desktopLinks}</nav>}
        end={
          <div className={styles.navActions}>
            <Link href="#contact" className={styles.contactLink}>
              Get in touch
            </Link>
            <Button
              type="button"
              variant="outline"
              color="primary"
              theme="portfolio"
              className={styles.menuButton}
              aria-expanded={drawerOpen}
              aria-controls="mobile-navigation"
              onClick={() => setDrawerOpen(true)}
            >
              Menu
            </Button>
          </div>
        }
      />
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        sidePosition="right"
        theme="portfolio"
        background="var(--surface)"
        foreground="var(--ink)"
        className={styles.drawer}
        side={
          <nav id="mobile-navigation" aria-label="Mobile navigation" className={styles.mobileLinks}>
            {mobileLinks}
          </nav>
        }
      />
    </>
  );
}
