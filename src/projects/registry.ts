import type { Project } from "../core/contracts.ts";

export function registerProjects(projects: readonly Project[]): ReadonlyMap<string, Project> {
  const registry = new Map<string, Project>();
  for (const project of projects) {
    if (registry.has(project.id)) {
      throw new Error("Hay un identificador de proyecto duplicado.");
    }
    registry.set(project.id, Object.freeze({ ...project }));
  }
  return registry;
}
