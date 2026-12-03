import type { PortfolioProject, ProjectFilter } from "@portfolio-types/portfolio";

export function filterProjects(
  projects: readonly PortfolioProject[],
  filter: ProjectFilter,
): readonly PortfolioProject[] {
  return filter === "all" ? projects : projects.filter((project) => project.kind === filter);
}
