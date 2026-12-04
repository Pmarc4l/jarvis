import type { MemoryAction, MemoryScope, Workspace } from "../core/contracts.ts";

export function canAccessMemory(
  principalId: string,
  workspace: Workspace,
  action: MemoryAction,
  scope: MemoryScope,
): boolean {
  if (!workspace.memberIds.includes(principalId) || (action !== "read" && action !== "write")) {
    return false;
  }
  switch (scope.kind) {
    case "global":
      return action === "read" && workspace.globalReadMemberIds.includes(principalId);
    case "personal":
      return scope.ownerId === principalId;
    case "project":
      return scope.projectId === workspace.projectId;
    default:
      return false;
  }
}
