export type WorkspaceRole = "owner" | "admin" | "editor" | "viewer" | "guest";

export interface WorkspacePermissions {
    canManageWorkspace: boolean;
    canManageMembers: boolean;
    canManageRoles: boolean;
    canDeleteWorkspace: boolean;

    // Module permissions
    canViewLeads: boolean;
    canEditLeads: boolean;
    canViewPipelines: boolean;
    canEditPipelines: boolean;
    canViewTemplates: boolean;
    canEditTemplates: boolean;
    canViewAnalytics: boolean;
    canViewPersonaIntelligence: boolean;
    canEditPersonaIntelligence: boolean;
}

export interface WorkspaceMember {
    userId: string;
    email: string;
    name: string;
    avatarUrl?: string; // Optional avatar
    role: WorkspaceRole;
    status: "active" | "invited";
    joinedAt: string;
    invitedBy?: string; // ID of the user who invited them
}

export interface WorkspaceActivity {
    id: string;
    type: "member_add" | "member_remove" | "role_change" | "update_settings" | "delete_item" | "restore_item" | "create_workspace";
    description: string;
    actorID: string; // User ID who performed the action
    actorName: string;
    timestamp: string;
    metadata?: Record<string, any>;
}

export interface WorkspaceSettings {
    theme?: "light" | "dark" | "system";
    allowGuestInvites?: boolean;
    defaultMemberRole?: WorkspaceRole;
}

export interface Workspace {
    id: string;
    name: string;
    slug: string; // unique identifier for URLs if needed
    logo?: string; // emoji or url
    ownerId: string;

    // Detailed Metadata
    members: WorkspaceMember[];
    createdAt: string;
    updatedAt: string;
    deletedAt?: string; // For soft delete

    // Configuration
    settings: WorkspaceSettings;

    // History (Mocked for now)
    activityLog: WorkspaceActivity[];
}

export interface UserWorkspace {
    userId: string;
    workspaceId: string;
    role: WorkspaceRole;
}

// --- Mock Data ---

export const DEFAULT_PERMISSIONS: Record<WorkspaceRole, WorkspacePermissions> = {
    owner: {
        canManageWorkspace: true, canManageMembers: true, canManageRoles: true, canDeleteWorkspace: true,
        canViewLeads: true, canEditLeads: true,
        canViewPipelines: true, canEditPipelines: true,
        canViewTemplates: true, canEditTemplates: true,
        canViewAnalytics: true,
        canViewPersonaIntelligence: true, canEditPersonaIntelligence: true
    },
    admin: {
        canManageWorkspace: true, canManageMembers: true, canManageRoles: true, canDeleteWorkspace: false,
        canViewLeads: true, canEditLeads: true,
        canViewPipelines: true, canEditPipelines: true,
        canViewTemplates: true, canEditTemplates: true,
        canViewAnalytics: true,
        canViewPersonaIntelligence: true, canEditPersonaIntelligence: true
    },
    editor: {
        canManageWorkspace: false, canManageMembers: false, canManageRoles: false, canDeleteWorkspace: false,
        canViewLeads: true, canEditLeads: true,
        canViewPipelines: true, canEditPipelines: true,
        canViewTemplates: true, canEditTemplates: true,
        canViewAnalytics: true,
        canViewPersonaIntelligence: true, canEditPersonaIntelligence: true
    },
    viewer: {
        canManageWorkspace: false, canManageMembers: false, canManageRoles: false, canDeleteWorkspace: false,
        canViewLeads: true, canEditLeads: false,
        canViewPipelines: true, canEditPipelines: false,
        canViewTemplates: true, canEditTemplates: false,
        canViewAnalytics: true,
        canViewPersonaIntelligence: true, canEditPersonaIntelligence: false
    },
    guest: {
        canManageWorkspace: false, canManageMembers: false, canManageRoles: false, canDeleteWorkspace: false,
        canViewLeads: false, canEditLeads: false,
        canViewPipelines: false, canEditPipelines: false,
        canViewTemplates: false, canEditTemplates: false,
        canViewAnalytics: false,
        canViewPersonaIntelligence: false, canEditPersonaIntelligence: false
    }
};

export const MOCK_ACTIVITY_LOG: WorkspaceActivity[] = [
    {
        id: "log-1",
        type: "create_workspace",
        description: "Created the workspace",
        actorID: "user-1",
        actorName: "John Doe",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString() // 30 days ago
    },
    {
        id: "log-2",
        type: "member_add",
        description: "Added Sarah Smith as Editor",
        actorID: "user-1",
        actorName: "John Doe",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString() // 5 days ago
    },
    {
        id: "log-3",
        type: "update_settings",
        description: "Updated workspace icon",
        actorID: "user-1",
        actorName: "John Doe",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString() // 2 hours ago
    }
];

export const MOCK_WORKSPACES: Workspace[] = [
    {
        id: "ws-1",
        name: "Acme Corp",
        slug: "acme-corp",
        logo: "🚀",
        ownerId: "user-1",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(),
        updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
        members: [
            {
                userId: "user-1",
                email: "john@example.com",
                name: "John Doe",
                role: "owner",
                status: "active",
                joinedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString()
            },
            {
                userId: "user-2",
                email: "sarah@example.com",
                name: "Sarah Smith",
                role: "editor",
                status: "active",
                joinedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
                invitedBy: "user-1"
            },
            {
                userId: "user-3",
                email: "mike@example.com",
                name: "Mike Johnson",
                role: "viewer",
                status: "invited",
                joinedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1).toISOString(),
                invitedBy: "user-1"
            }
        ],
        settings: {
            theme: "system",
            allowGuestInvites: true,
            defaultMemberRole: "viewer"
        },
        activityLog: MOCK_ACTIVITY_LOG
    },
    {
        id: "ws-2",
        name: "Personal Projects",
        slug: "personal",
        logo: "🏠",
        ownerId: "user-1",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 60).toISOString(),
        updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
        members: [
            {
                userId: "user-1",
                email: "john@example.com",
                name: "John Doe",
                role: "owner",
                status: "active",
                joinedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 60).toISOString()
            }
        ],
        settings: {
            theme: "dark",
            allowGuestInvites: false
        },
        activityLog: []
    }
];
