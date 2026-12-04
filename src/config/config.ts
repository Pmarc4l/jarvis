import { readFileSync } from "node:fs";
import { isAbsolute } from "node:path";
import type { Project, Workspace } from "../core/contracts.ts";

export interface JarvisConfig {
  readonly principalId: string;
  readonly projects: readonly Project[];
  readonly workspaces: readonly Workspace[];
}

export function loadConfig(file: string): JarvisConfig {
  if (!isAbsolute(file)) {
    throw new Error("Indica la ruta absoluta de la configuración local.");
  }
  return parseConfig(JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, "")));
}

export function parseConfig(value: unknown): JarvisConfig {
  const config = record(value, "configuración");
  return {
    principalId: identifier(config.principalId, "principalId"),
    projects: entries(config.projects, "projects").map((entry) => {
      const project = record(entry, "proyecto");
      if (typeof project.name !== "string" || project.name.trim() === "") {
        throw new Error("Cada proyecto necesita un nombre.");
      }
      return { id: identifier(project.id, "id de proyecto"), name: project.name.trim() };
    }),
    workspaces: entries(config.workspaces, "workspaces").map((entry) => {
      const workspace = record(entry, "workspace");
      if (typeof workspace.root !== "string" || !isAbsolute(workspace.root)) {
        throw new Error("Cada workspace necesita una ruta raíz absoluta.");
      }
      const memberIds = identifiers(workspace.memberIds, "memberIds");
      const globalReadMemberIds = identifiers(
        workspace.globalReadMemberIds === undefined ? [] : workspace.globalReadMemberIds,
        "globalReadMemberIds",
      );
      if (globalReadMemberIds.some((id) => !memberIds.includes(id))) {
        throw new Error("La lectura global solo puede concederse a miembros del workspace.");
      }
      return {
        id: identifier(workspace.id, "id de workspace"),
        projectId: identifier(workspace.projectId, "projectId"),
        root: workspace.root,
        memberIds,
        globalReadMemberIds,
      };
    }),
  };
}

function record(value: unknown, label: string): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new Error(`Se esperaba un objeto en ${label}.`);
  }
  return value as Record<string, unknown>;
}

function entries(value: unknown, label: string): readonly unknown[] {
  if (!Array.isArray(value)) {
    throw new Error(`Se esperaba una lista en ${label}.`);
  }
  return value;
}

function identifier(value: unknown, label: string): string {
  if (typeof value !== "string" || !/^[a-z0-9][a-z0-9_-]*$/.test(value)) {
    throw new Error(`Identificador inválido en ${label}.`);
  }
  return value;
}

function identifiers(value: unknown, label: string): readonly string[] {
  return entries(value, label).map((id) => identifier(id, label));
}
