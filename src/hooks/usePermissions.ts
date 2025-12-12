import { useWorkspace } from "@/contexts/WorkspaceContext";
import { DEFAULT_PERMISSIONS } from "@/types/workspace";
import type { WorkspacePermissions, WorkspaceRole } from "@/types/workspace";

export function usePermissions(): WorkspacePermissions {
    const { currentUserRole } = useWorkspace();
    return DEFAULT_PERMISSIONS[currentUserRole] || DEFAULT_PERMISSIONS.guest;
}

export function useRole(): WorkspaceRole {
    const { currentUserRole } = useWorkspace();
    return currentUserRole;
}
