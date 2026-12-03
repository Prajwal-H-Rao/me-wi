"use client";

import { useEffect, useState } from "react";
import { Button, Drawer, Navbar } from "@prajwalrao/me-wi";
import Link from "next/link";
import type { SiteNavigationProps } from "@portfolio-types/portfolio";
import styles from "./SiteNavigation.module.css";

const sectionIds = [
  "home",
  "technology-areas",
  "about",
  "experience",
  "projects",
  "toolkit",
  "education",
  "contact",
];
const greenSectionIds = new Set(["home", "about", "projects", "education"]);

export function SiteNavigation({ links }: SiteNavigationProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = sectionIds.flatMap((id) => {
      const section = document.getElementById(id);
      return section ? [{ id, section }] : [];
    });

    let frameId: number | null = null;
    const updateActiveSection = () => {
      frameId = null;
      const marker = window.innerHeight * 0.46;
      const current = sections.find(({ section }) => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= marker && bounds.bottom >= marker;
      });
      if (current) setActiveSection(current.id);
    };
    const scheduleUpdate = () => {
      if (frameId === null) frameId = window.requestAnimationFrame(updateActiveSection);
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    updateActiveSection();

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  const greenSection = greenSectionIds.has(activeSection);

  const desktopLinks = links.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      className={styles.navLink}
      aria-current={activeSection === item.href.slice(1) ? "location" : undefined}
    >
      {item.label}
    </Link>
  ));

  const mobileLinks = links.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      className={styles.mobileLink}
      aria-current={activeSection === item.href.slice(1) ? "location" : undefined}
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
        className={`${styles.navbar} ${greenSection ? styles.warmHeader : styles.greenHeader}`}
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
