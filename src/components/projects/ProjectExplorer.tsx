"use client";

import { useState } from "react";
import { Badge, Card, Tabs } from "@prajwalrao/me-wi";
import type { ProjectExplorerProps, ProjectFilter } from "@portfolio-types/portfolio";
import { filterProjects } from "@/lib/filter-projects";
import { SectionHeading } from "@/components/shared/SectionHeading";
import styles from "./ProjectExplorer.module.css";

const filters = [
  { value: "all", label: "All work" },
  { value: "product", label: "Product UI" },
  { value: "agent", label: "Agent development" },
];

export function ProjectExplorer({ projects }: ProjectExplorerProps) {
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const visibleProjects = filterProjects(projects, filter);

  return (
    <section id="projects" className={`site-container site-section ${styles.projects}`}>
      <SectionHeading
        eyebrow="Selected work"
        title="Interfaces shipped. Agents explored."
        intro="Client work stays at the product level; the independent build shows how I connect models, tools, and software."
      />
      <Tabs
        items={filters}
        value={filter}
        onChange={(value) => {
          if (value === "all" || value === "product" || value === "agent") setFilter(value);
        }}
        tabsVariant="border"
        showPanel={false}
        theme="portfolio"
        color="primary"
        className={styles.filters}
      />
      <div className={styles.results} aria-live="polite">
        {visibleProjects.map((project) =>
          project.featured ? (
            <Card
              key={project.id}
              title={project.title}
              actions={<Badge color="primary" variant="soft" theme="portfolio">Agent development</Badge>}
              bordered
              theme="portfolio"
              background="var(--surface)"
              foreground="var(--ink)"
              borderColor="var(--line)"
              className={styles.featured}
            >
              <p className={styles.period}>{project.period}</p>
              <p className={styles.summary}>{project.summary}</p>
              <ul className={styles.highlights}>
                {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
              <div className={styles.technologies}>
                {project.technologies.map((technology) => (
                  <Badge key={technology} color="secondary" variant="outline" theme="portfolio">
                    {technology}
                  </Badge>
                ))}
              </div>
            </Card>
          ) : (
            <article className={styles.productRow} key={project.id}>
              <div className={styles.productHeading}>
                <h3>{project.title}</h3>
                <span>{project.period}</span>
              </div>
              <p>{project.summary}</p>
              <ul>
                {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
              <p className={styles.stack}>{project.technologies.join(" / ")}</p>
            </article>
          ),
        )}
      </div>
    </section>
  );
}
