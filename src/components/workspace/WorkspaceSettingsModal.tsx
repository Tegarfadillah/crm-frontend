import { useState } from "react";
import {
    X, Settings, Users, History, Download, Trash2,
    Upload, UserPlus, ChevronDown
} from "lucide-react";
import type { Workspace, WorkspaceRole, WorkspaceActivity } from "@/types/workspace";

// Mock data strictly for UI capabilities since we don't have a backend yet
import { MOCK_ACTIVITY_LOG } from "@/types/workspace";

interface WorkspaceSettingsModalProps {
    isOpen: boolean;
    workspace: Workspace;
    onClose: () => void;
    onUpdate: (updatedWorkspace: Workspace) => void;
}

type SettingsTab = "general" | "members" | "data" | "history";

export function WorkspaceSettingsModal({ isOpen, workspace, onClose, onUpdate }: WorkspaceSettingsModalProps) {
    const [activeTab, setActiveTab] = useState<SettingsTab>("general");

    // Local state for edits
    const [name, setName] = useState(workspace.name);
    // Removed setIcon since we are not changing icons yet
    const [icon] = useState(workspace.logo || "🏢");

    if (!isOpen) return null;

    const handleSaveGeneral = () => {
        onUpdate({
            ...workspace,
            name,
            logo: icon
        });
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-surface rounded-xl shadow-2xl w-full max-w-5xl h-[80vh] flex overflow-hidden border border-border">
                {/* Sidebar */}
                <div className="w-64 bg-surface-hover/30 border-r border-border flex flex-col p-4">
                    <div className="flex items-center gap-3 mb-6 px-2">
                        <div className="w-8 h-8 rounded bg-surface border border-border flex items-center justify-center text-lg">
                            {workspace.logo || "🏢"}
                        </div>
                        <div>
                            <div className="font-bold text-sm text-primary truncate max-w-[140px]">{workspace.name}</div>
                            <div className="text-xs text-secondary">Free Plan</div>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <SidebarItem
                            icon={<Settings size={18} />}
                            label="General"
                            active={activeTab === "general"}
                            onClick={() => setActiveTab("general")}
                        />
                        <SidebarItem
                            icon={<Users size={18} />}
                            label="Members"
                            active={activeTab === "members"}
                            onClick={() => setActiveTab("members")}
                        />
                        <SidebarItem
                            icon={<Download size={18} />}
                            label="Import / Export"
                            active={activeTab === "data"}
                            onClick={() => setActiveTab("data")}
                        />
                        <SidebarItem
                            icon={<History size={18} />}
                            label="Activity Logs"
                            active={activeTab === "history"}
                            onClick={() => setActiveTab("history")}
                        />
                    </div>

                    <div className="mt-auto pt-4 border-t border-border">
                        <div className="px-2 py-3 bg-red-500/10 rounded-lg border border-red-500/20">
                            <h4 className="text-xs font-bold text-red-500 mb-1">Danger Zone</h4>
                            <button className="text-xs text-red-400 hover:text-red-300 underline">
                                Delete this workspace
                            </button>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col bg-background">
                    <div className="flex items-center justify-between p-6 border-b border-border">
                        <h2 className="text-xl font-bold text-primary">
                            {activeTab === "general" && "General Settings"}
                            {activeTab === "members" && "Members & Roles"}
                            {activeTab === "data" && "Data Management"}
                            {activeTab === "history" && "Activity History"}
                        </h2>
                        <button onClick={onClose} className="text-secondary hover:text-primary p-2 hover:bg-surface rounded-full transition-colors">
                            <X size={20} />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-6">
                        {activeTab === "general" && (
                            <div className="max-w-2xl space-y-8">
                                <div className="space-y-4">
                                    <div className="flex items-center gap-6">
                                        <div className="group relative">
                                            <div className="w-20 h-20 rounded-xl bg-surface border border-border flex items-center justify-center text-4xl cursor-pointer hover:bg-surface-hover transition-colors">
                                                {icon}
                                            </div>
                                            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity cursor-pointer text-white text-xs font-medium">
                                                Change
                                            </div>
                                        </div>
                                        <div className="flex-1">
                                            <label className="block text-sm font-medium text-secondary mb-1">Workspace Name</label>
                                            <input
                                                type="text"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                className="w-full bg-surface border border-border rounded-lg px-4 py-2 text-primary focus:ring-2 focus:ring-accent outline-none"
                                            />
                                        </div>
                                    </div>

                                    <div className="pt-4 flex justify-end">
                                        <button
                                            onClick={handleSaveGeneral}
                                            disabled={name === workspace.name && icon === workspace.logo}
                                            className="px-4 py-2 bg-primary text-background rounded-lg font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Update Settings
                                        </button>
                                    </div>
                                </div>

                                <div className="border-t border-border pt-8">
                                    <h3 className="text-lg font-medium text-primary mb-4">Workspace ID</h3>
                                    <div className="flex items-center gap-2 bg-surface p-3 rounded-lg border border-border">
                                        <code className="text-sm font-mono text-secondary flex-1">{workspace.id}</code>
                                        <button className="text-xs text-accent hover:underline">Copy</button>
                                    </div>
                                    <p className="text-xs text-muted mt-2">Used when contacting support or API integrations.</p>
                                </div>
                            </div>
                        )}

                        {activeTab === "members" && (
                            <MembersSettings workspace={workspace} />
                        )}

                        {activeTab === "data" && (
                            <DataSettings />
                        )}

                        {activeTab === "history" && (
                            <ActivitySettings logs={workspace.activityLog || MOCK_ACTIVITY_LOG} />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

function SidebarItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${active
                ? "bg-accent/10 text-accent"
                : "text-secondary hover:text-primary hover:bg-surface"
                }`}
        >
            {icon}
            {label}
        </button>
    );
}

function MembersSettings({ workspace }: { workspace: Workspace }) {
    const [searchTerm, setSearchTerm] = useState("");

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-surface p-4 rounded-xl border border-border">
                <div>
                    <h3 className="text-sm font-medium text-primary">Invite Link</h3>
                    <p className="text-xs text-secondary mt-1">Anyone with the link can join as a Viewer</p>
                </div>
                <div className="flex gap-2">
                    <button className="text-sm border border-border rounded-lg px-3 py-1.5 text-secondary hover:text-primary hover:bg-surface-hover transition-colors">
                        Copy Link
                    </button>
                    <button className="text-sm bg-primary text-background rounded-lg px-3 py-1.5 flex items-center gap-2 hover:opacity-90 transition-opacity">
                        <UserPlus size={16} />
                        Invite
                    </button>
                </div>
            </div>

            <div className="bg-surface rounded-xl border border-border overflow-hidden">
                <div className="p-4 border-b border-border flex items-center justify-between">
                    <h3 className="font-medium text-primary">Members ({workspace.members.length})</h3>
                    <input
                        type="text"
                        placeholder="Search members..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="bg-background border border-border rounded-lg px-3 py-1.5 text-sm text-primary focus:ring-2 focus:ring-accent outline-none w-64"
                    />
                </div>

                <div className="divide-y divide-border">
                    {workspace.members.map(member => (
                        <div key={member.userId} className="p-4 flex items-center justify-between hover:bg-surface-hover/50 transition-colors">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-medium">
                                    {member.name.charAt(0)}
                                </div>
                                <div>
                                    <div className="text-sm font-medium text-primary flex items-center gap-2">
                                        {member.name}
                                        {member.userId === workspace.ownerId && (
                                            <span className="text-[10px] bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 px-1.5 rounded">OWNER</span>
                                        )}
                                        {member.status === "invited" && (
                                            <span className="text-[10px] bg-blue-500/10 text-blue-500 border border-blue-500/20 px-1.5 rounded">PENDING</span>
                                        )}
                                    </div>
                                    <div className="text-xs text-secondary">{member.email}</div>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <span className="text-xs text-muted">Joined {new Date(member.joinedAt).toLocaleDateString()}</span>
                                <RoleSelector currentRole={member.role} disabled={member.userId === workspace.ownerId} />
                                {member.userId !== workspace.ownerId && (
                                    <button className="text-muted hover:text-red-400 transition-colors p-1">
                                        <Trash2 size={16} />
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function RoleSelector({ currentRole, disabled }: { currentRole: WorkspaceRole, disabled?: boolean }) {
    if (disabled) {
        return (
            <div className="text-xs font-medium text-secondary uppercase px-3 py-1.5 bg-surface-hover rounded border border-border">
                {currentRole}
            </div>
        );
    }

    return (
        <div className="relative group">
            <button className="flex items-center gap-2 text-xs font-medium text-primary uppercase px-3 py-1.5 bg-surface hover:bg-surface-hover rounded border border-border transition-colors">
                {currentRole}
                <ChevronDown size={12} />
            </button>
            {/* Dropdown would go here (simplified for now) */}
        </div>
    );
}

function DataSettings() {
    return (
        <div className="max-w-2xl space-y-6">
            <div className="bg-surface rounded-xl border border-border p-6">
                <h3 className="font-medium text-primary mb-4 flex items-center gap-2">
                    <Upload size={18} className="text-blue-500" />
                    Import Data
                </h3>
                <p className="text-sm text-secondary mb-4">
                    Import leads, contacts, or templates from other sources. Supports CSV, JSON, and Excel.
                </p>
                <div className="flex gap-3">
                    <button className="text-sm bg-surface-hover border border-border text-primary px-4 py-2 rounded-lg hover:border-accent transition-colors">
                        Upload CSV
                    </button>
                    <button className="text-sm bg-surface-hover border border-border text-primary px-4 py-2 rounded-lg hover:border-accent transition-colors">
                        Import from Notion
                    </button>
                </div>
            </div>

            <div className="bg-surface rounded-xl border border-border p-6">
                <h3 className="font-medium text-primary mb-4 flex items-center gap-2">
                    <Download size={18} className="text-green-500" />
                    Export Workspace
                </h3>
                <p className="text-sm text-secondary mb-4">
                    Export your entire workspace including leads, analytics history, and templates.
                </p>
                <div className="flex gap-3">
                    <button className="text-sm bg-surface-hover border border-border text-primary px-4 py-2 rounded-lg hover:border-accent transition-colors">
                        Export as JSON
                    </button>
                    <button className="text-sm bg-surface-hover border border-border text-primary px-4 py-2 rounded-lg hover:border-accent transition-colors">
                        Export as CSV
                    </button>
                </div>
            </div>
        </div>
    );
}

function ActivitySettings({ logs }: { logs: WorkspaceActivity[] }) {
    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center mb-4">
                <p className="text-sm text-secondary">
                    Viewing last {logs.length} activities
                </p>
                <button className="text-xs text-accent hover:underline">Download Audit Log</button>
            </div>

            <div className="relative space-y-6 pl-4 before:content-[''] before:absolute before:left-0 before:top-2 before:bottom-0 before:w-px before:bg-border">
                {logs.map((log) => (
                    <div key={log.id} className="relative">
                        <div className={`absolute -left-[21px] top-1 w-3 h-3 rounded-full border-2 border-background ${log.type === "create_workspace" ? "bg-green-500" :
                            log.type === "member_add" ? "bg-blue-500" :
                                log.type === "delete_item" ? "bg-red-500" : "bg-secondary"
                            }`} />

                        <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-primary">{log.actorName}</span>
                                <span className="text-xs text-secondary">{log.description}</span>
                            </div>
                            <div className="text-xs text-muted">
                                {new Date(log.timestamp).toLocaleString(undefined, {
                                    dateStyle: 'medium',
                                    timeStyle: 'short'
                                })}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
