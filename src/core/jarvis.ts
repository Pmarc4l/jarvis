import type { JarvisConfig } from "../config/config.ts";
import { canAccessMemory } from "../permissions/policy.ts";
import { registerProjects } from "../projects/registry.ts";
import { registerWorkspaces } from "../workspaces/registry.ts";
import type { JarvisSession } from "./contracts.ts";

export function createJarvis(config: JarvisConfig) {
  const principalId = config.principalId;
  const projects = registerProjects(config.projects);
  const resolveWorkspace = registerWorkspaces(config.workspaces, projects);

  return {
    openSession(directory: string): JarvisSession {
      const workspace = resolveWorkspace(directory);
      if (!workspace.memberIds.includes(principalId)) {
        throw new Error("La identidad configurada carece de acceso al workspace activo.");
      }
      const project = projects.get(workspace.projectId);
      if (!project) {
        throw new Error("El proyecto del workspace no está registrado.");
      }

      return {
        context: {
          principalId,
          project,
          workspace: { id: workspace.id, root: workspace.root },
        },
        authorizeMemory(action, scope) {
          return canAccessMemory(principalId, workspace, action, scope);
        },
      };
    },
  };
}
