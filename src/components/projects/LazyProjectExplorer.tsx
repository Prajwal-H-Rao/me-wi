"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Loading, Skeleton } from "@prajwalrao/me-wi";
import type {
  ProjectExplorerFallbackProps,
  ProjectExplorerProps,
} from "@portfolio-types/portfolio";
import { SectionHeading } from "@/components/shared/SectionHeading";
import styles from "./LazyProjectExplorer.module.css";

const InteractiveProjectExplorer = lazy(async () => {
  const [module] = await Promise.all([
    import("./ProjectExplorer"),
    new Promise<void>((resolve) => {
      const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 420;
      window.setTimeout(resolve, delay);
    }),
  ]);
  return { default: module.ProjectExplorer };
});

export function LazyProjectExplorer({ projects }: ProjectExplorerProps) {
  const container = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const target = container.current;
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { rootMargin: "480px 0px" },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container}>
      {started ? (
        <Suspense fallback={<ProjectPreview projects={projects} loading />}>
          <InteractiveProjectExplorer projects={projects} />
        </Suspense>
      ) : (
        <ProjectPreview projects={projects} />
      )}
    </div>
  );
}

function ProjectPreview({ projects, loading = false }: ProjectExplorerFallbackProps) {
  return (
    <section
      id="projects"
      className={`site-container site-section ${styles.preview}`}
      aria-busy={loading}
    >
      <SectionHeading
        eyebrow="Selected work"
        title="Interfaces shipped. Agents explored."
        intro="Client work stays at the product level; the independent build shows how I connect models, tools, and software."
      />
      {loading ? (
        <>
          <div className={styles.loadingStatus} role="status" aria-live="polite">
            <span className={styles.loadingAnimation}>
              <Loading kind="dots" color="primary" theme="portfolio" />
            </span>
            <span>Loading the interactive project view</span>
          </div>
          <div className={styles.skeletons} aria-hidden="true">
            <Skeleton width="42%" height="1rem" theme="portfolio" />
            <Skeleton width="100%" height="3.5rem" theme="portfolio" />
          </div>
        </>
      ) : null}
      <ul className={styles.previewList}>
        {projects.map((project) => (
          <li className={styles.previewItem} key={project.id}>
            <div className={styles.previewHeading}>
              <h3>{project.title}</h3>
              <span>{project.period}</span>
            </div>
            <p>{project.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
