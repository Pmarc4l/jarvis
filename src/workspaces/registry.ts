import { lstatSync, realpathSync, statSync } from "node:fs";
import { dirname, isAbsolute, join } from "node:path";
import type { Project, Workspace } from "../core/contracts.ts";

export function registerWorkspaces(
  workspaces: readonly Workspace[],
  projects: ReadonlyMap<string, Project>,
): (directory: string) => Workspace {
  const ids = new Set<string>();
  const roots = new Map<string, Workspace>();
  for (const workspace of workspaces) {
    if (ids.has(workspace.id)) {
      throw new Error("Hay un identificador de workspace duplicado.");
    }
    if (!projects.has(workspace.projectId)) {
      throw new Error("El workspace referencia un proyecto desconocido.");
    }
    const root = realpathSync.native(workspace.root);
    const identity = directoryIdentity(root);
    if (roots.has(identity)) {
      throw new Error("Dos workspaces tienen la misma raíz física.");
    }
    ids.add(workspace.id);
    roots.set(identity, {
      ...workspace,
      root,
      memberIds: [...workspace.memberIds],
      globalReadMemberIds: [...workspace.globalReadMemberIds],
    });
  }

  return function resolveWorkspace(directory: string): Workspace {
    if (!isAbsolute(directory)) {
      throw new Error("El directorio de sesión debe ser absoluto.");
    }
    let current = realpathSync.native(directory);
    while (true) {
      const workspace = roots.get(directoryIdentity(current));
      if (workspace) {
        return workspace;
      }
      if (lstatSync(join(current, ".git"), { throwIfNoEntry: false })) {
        throw new Error("El repositorio activo carece de un workspace registrado.");
      }
      const parent = dirname(current);
      if (parent === current) {
        throw new Error("El directorio activo carece de un workspace registrado.");
      }
      current = parent;
    }
  };
}

function directoryIdentity(path: string): string {
  const info = statSync(path, { bigint: true });
  if (!info.isDirectory()) {
    throw new Error("La ruta del workspace debe ser un directorio.");
  }
  return `${info.dev}:${info.ino}`;
}
