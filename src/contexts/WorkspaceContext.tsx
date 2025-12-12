import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Workspace, WorkspaceRole } from '@/types/workspace';
import { MOCK_ACTIVITY_LOG } from '@/types/workspace';

// Mock current user (in a real app, this comes from AuthContext)
const CURRENT_USER = {
    id: "user-1",
    name: "Demo User",
    email: "demo@summon.com"
};

interface WorkspaceContextType {
    workspaces: Workspace[];
    currentWorkspace: Workspace | null;
    createWorkspace: (name: string, logo?: string) => void;
    updateWorkspace: (workspaceId: string, updates: Partial<Workspace>) => void;
    switchWorkspace: (workspaceId: string) => void;
    deleteWorkspace: (workspaceId: string) => void;
    restoreWorkspace: (workspaceId: string) => void;
    addMember: (email: string, role: WorkspaceRole) => void;
    removeMember: (userId: string) => void;
    currentUserRole: WorkspaceRole;
}

const WorkspaceContext = createContext<WorkspaceContextType | undefined>(undefined);

const WORKSPACE_STORAGE_KEY = 'crm_workspaces';
const CURRENT_WORKSPACE_KEY = 'crm_current_workspace_id';

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
    const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
    const [currentWorkspaceId, setCurrentWorkspaceId] = useState<string | null>(null);

    // Initialize workspaces and migrate data if needed
    useEffect(() => {
        const storedWorkspaces = localStorage.getItem(WORKSPACE_STORAGE_KEY);
        const storedCurrentId = localStorage.getItem(CURRENT_WORKSPACE_KEY);

        if (storedWorkspaces) {
            try {
                const parsed = JSON.parse(storedWorkspaces);
                // Basic migration check: ensure settings exist
                const migrated = parsed.map((w: any) => ({
                    ...w,
                    settings: w.settings || { theme: "system", allowGuestInvites: true },
                    activityLog: w.activityLog || [],
                    members: w.members || []
                }));
                setWorkspaces(migrated);

                if (storedCurrentId && migrated.find((w: Workspace) => w.id === storedCurrentId && !w.deletedAt)) {
                    setCurrentWorkspaceId(storedCurrentId);
                } else if (migrated.length > 0) {
                    const firstActive = migrated.find((w: Workspace) => !w.deletedAt);
                    if (firstActive) setCurrentWorkspaceId(firstActive.id);
                }
            } catch (e) {
                console.error("Failed to parse workspaces", e);
                // Fallback to default if corrupted
                initializeDefaultWorkspace();
            }
        } else {
            initializeDefaultWorkspace();
        }
    }, []);

    const initializeDefaultWorkspace = () => {
        const defaultWorkspace: Workspace = {
            id: "ws-default",
            name: "My Workspace",
            logo: "🏢",
            ownerId: CURRENT_USER.id,
            slug: "my-workspace",
            members: [{
                userId: CURRENT_USER.id,
                email: CURRENT_USER.email,
                name: CURRENT_USER.name,
                role: "owner",
                status: "active",
                joinedAt: new Date().toISOString()
            }],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            settings: { theme: 'system' },
            activityLog: MOCK_ACTIVITY_LOG
        };

        const initialWorkspaces = [defaultWorkspace];
        setWorkspaces(initialWorkspaces);
        setCurrentWorkspaceId(defaultWorkspace.id);
        localStorage.setItem(WORKSPACE_STORAGE_KEY, JSON.stringify(initialWorkspaces));
        localStorage.setItem(CURRENT_WORKSPACE_KEY, defaultWorkspace.id);
    };

    // Persist changes
    useEffect(() => {
        if (workspaces.length > 0) {
            localStorage.setItem(WORKSPACE_STORAGE_KEY, JSON.stringify(workspaces));
        }
    }, [workspaces]);

    useEffect(() => {
        if (currentWorkspaceId) {
            localStorage.setItem(CURRENT_WORKSPACE_KEY, currentWorkspaceId);
        }
    }, [currentWorkspaceId]);

    const createWorkspace = (name: string, logo: string = "🚀") => {
        const newWorkspace: Workspace = {
            id: `ws-${Date.now()}`,
            name,
            logo,
            ownerId: CURRENT_USER.id,
            slug: name.toLowerCase().replace(/\s+/g, '-'),
            members: [{
                userId: CURRENT_USER.id,
                email: CURRENT_USER.email,
                name: CURRENT_USER.name,
                role: "owner",
                status: "active",
                joinedAt: new Date().toISOString()
            }],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            settings: { theme: 'system', allowGuestInvites: true },
            activityLog: [{
                id: `log-${Date.now()}`,
                type: "create_workspace",
                description: "Workspace created",
                actorID: CURRENT_USER.id,
                actorName: CURRENT_USER.name,
                timestamp: new Date().toISOString()
            }]
        };

        setWorkspaces(prev => [...prev, newWorkspace]);
        setCurrentWorkspaceId(newWorkspace.id);
    };

    const updateWorkspace = (workspaceId: string, updates: Partial<Workspace>) => {
        setWorkspaces(prev => prev.map(w =>
            w.id === workspaceId
                ? { ...w, ...updates, updatedAt: new Date().toISOString() }
                : w
        ));
    };

    const switchWorkspace = (workspaceId: string) => {
        const workspace = workspaces.find(w => w.id === workspaceId);
        if (workspace && !workspace.deletedAt) {
            setCurrentWorkspaceId(workspaceId);
            // Reload page to refresh context (simplified approach)
            setTimeout(() => window.location.reload(), 50);
        }
    };

    const deleteWorkspace = (workspaceId: string) => {
        setWorkspaces(prev => prev.map(w =>
            w.id === workspaceId
                ? { ...w, deletedAt: new Date().toISOString() }
                : w
        ));

        if (currentWorkspaceId === workspaceId) {
            const other = workspaces.find(w => w.id !== workspaceId && !w.deletedAt);
            if (other) setCurrentWorkspaceId(other.id);
        }
    };

    const restoreWorkspace = (workspaceId: string) => {
        setWorkspaces(prev => prev.map(w =>
            w.id === workspaceId
                ? { ...w, deletedAt: undefined }
                : w
        ));
    };

    const addMember = (email: string, role: WorkspaceRole) => {
        if (!currentWorkspaceId) return;

        setWorkspaces(prev => prev.map(w => {
            if (w.id === currentWorkspaceId) {
                return {
                    ...w,
                    members: [...w.members, {
                        userId: `user-${Date.now()}`,
                        email,
                        name: email.split('@')[0],
                        role,
                        status: "invited",
                        joinedAt: new Date().toISOString(),
                        invitedBy: CURRENT_USER.id
                    }],
                    activityLog: [...(w.activityLog || []), {
                        id: `log-${Date.now()}`,
                        type: "member_add",
                        description: `Invited ${email} as ${role}`,
                        actorID: CURRENT_USER.id,
                        actorName: CURRENT_USER.name,
                        timestamp: new Date().toISOString()
                    }]
                };
            }
            return w;
        }));
    };

    const removeMember = (userId: string) => {
        if (!currentWorkspaceId) return;

        setWorkspaces(prev => prev.map(w => {
            if (w.id === currentWorkspaceId) {
                // Find member name for log
                const member = w.members.find(m => m.userId === userId);

                return {
                    ...w,
                    members: w.members.filter(m => m.userId !== userId),
                    activityLog: [...(w.activityLog || []), {
                        id: `log-${Date.now()}`,
                        type: "member_remove",
                        description: `Removed member ${member?.name || 'Unknown'}`,
                        actorID: CURRENT_USER.id,
                        actorName: CURRENT_USER.name,
                        timestamp: new Date().toISOString()
                    }]
                };
            }
            return w;
        }));
    };

    const currentWorkspace = workspaces.find(w => w.id === currentWorkspaceId) || null;
    const currentUserRole = currentWorkspace?.members.find(m => m.userId === CURRENT_USER.id)?.role || "viewer";

    return (
        <WorkspaceContext.Provider value={{
            workspaces,
            currentWorkspace,
            createWorkspace,
            updateWorkspace,
            switchWorkspace,
            deleteWorkspace,
            restoreWorkspace,
            addMember,
            removeMember,
            currentUserRole
        }}>
            {children}
        </WorkspaceContext.Provider>
    );
}

export function useWorkspace() {
    const context = useContext(WorkspaceContext);
    if (context === undefined) {
        throw new Error('useWorkspace must be used within a WorkspaceProvider');
    }
    return context;
}
