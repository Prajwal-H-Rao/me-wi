import assert from "node:assert/strict";
import test from "node:test";
import { projects } from "../data/portfolio.ts";
import { filterProjects } from "./filter-projects.ts";

test("all filter preserves every project", () => {
  assert.deepEqual(filterProjects(projects, "all"), projects);
});

test("agent filter excludes product work", () => {
  const visible = filterProjects(projects, "agent");
  assert.ok(visible.length > 0);
  assert.ok(visible.every((project) => project.kind === "agent"));
});

test("product filter excludes agent work", () => {
  const visible = filterProjects(projects, "product");
  assert.ok(visible.length > 0);
  assert.ok(visible.every((project) => project.kind === "product"));
});
