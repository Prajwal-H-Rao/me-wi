"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ScrollSLine.module.css";

const chapters = [
  { id: "home", label: "Introduction" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Selected work" },
  { id: "toolkit", label: "Toolkit" },
  { id: "education", label: "Learning" },
  { id: "contact", label: "Contact" },
];

export function ScrollSLine() {
  const progressRef = useRef<SVGPathElement>(null);
  const [chapter, setChapter] = useState(chapters[0].label);

  useEffect(() => {
    const progressPath = progressRef.current;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frameId: number | null = null;

    const updateProgress = () => {
      frameId = null;
      if (!progressPath) return;

      if (motionPreference.matches) {
        progressPath.style.strokeDashoffset = "0";
        return;
      }

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 1;
      progressPath.style.strokeDashoffset = String(1 - progress);
    };

    const scheduleProgress = () => {
      if (motionPreference.matches) {
        if (frameId !== null) {
          window.cancelAnimationFrame(frameId);
          frameId = null;
        }
        if (progressPath) progressPath.style.strokeDashoffset = "0";
        return;
      }

      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateProgress);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];
        const current = chapters.find((item) => item.id === visible?.target.id);
        if (current) setChapter(current.label);
      },
      { rootMargin: "-42% 0px -48% 0px" },
    );
    const resizeObserver = new ResizeObserver(scheduleProgress);
    const page = progressPath?.ownerSVGElement?.parentElement;
    if (page) resizeObserver.observe(page);

    chapters.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    window.addEventListener("scroll", scheduleProgress, { passive: true });
    window.addEventListener("resize", scheduleProgress);
    motionPreference.addEventListener("change", scheduleProgress);
    scheduleProgress();

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", scheduleProgress);
      window.removeEventListener("resize", scheduleProgress);
      motionPreference.removeEventListener("change", scheduleProgress);
      resizeObserver.disconnect();
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <svg className={styles.trace} viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
        <path
          className={styles.guide}
          d="M 790 0 C 790 250 210 250 210 500 C 210 750 790 750 790 1000"
        />
        <path
          ref={progressRef}
          className={styles.progress}
          d="M 790 0 C 790 250 210 250 210 500 C 210 750 790 750 790 1000"
          pathLength={1}
        />
      </svg>
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        Current portfolio section: {chapter}
      </span>
    </>
  );
}
