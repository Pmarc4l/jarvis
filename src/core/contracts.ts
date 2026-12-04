export interface Project {
  readonly id: string;
  readonly name: string;
}

export interface Workspace {
  readonly id: string;
  readonly projectId: string;
  readonly root: string;
  readonly memberIds: readonly string[];
  readonly globalReadMemberIds: readonly string[];
}

export interface WorkspaceContext {
  readonly principalId: string;
  readonly project: Project;
  readonly workspace: Pick<Workspace, "id" | "root">;
}

export type MemoryScope =
  | { readonly kind: "global" }
  | { readonly kind: "personal"; readonly ownerId: string }
  | { readonly kind: "project"; readonly projectId: string };

export type MemoryAction = "read" | "write";

export interface JarvisSession {
  readonly context: WorkspaceContext;
  authorizeMemory(action: MemoryAction, scope: MemoryScope): boolean;
}
