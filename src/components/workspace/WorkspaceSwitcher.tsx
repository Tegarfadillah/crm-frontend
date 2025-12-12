import { useState } from "react";
import { useWorkspace } from "@/contexts/WorkspaceContext";
import { ChevronDown, Plus, Check, Settings } from "lucide-react";
import { WorkspaceSettingsModal } from "./WorkspaceSettingsModal";

export function WorkspaceSwitcher() {
    const { workspaces, currentWorkspace, switchWorkspace, createWorkspace, updateWorkspace } = useWorkspace();
    const [isOpen, setIsOpen] = useState(false);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showSettingsModal, setShowSettingsModal] = useState(false);
    const [newWorkspaceName, setNewWorkspaceName] = useState("");

    const activeWorkspaces = workspaces.filter(w => !w.deletedAt);

    const handleCreate = (e: React.FormEvent) => {
        e.preventDefault();
        if (newWorkspaceName.trim()) {
            createWorkspace(newWorkspaceName);
            setNewWorkspaceName("");
            setShowCreateModal(false);
            setIsOpen(false);
        }
    };

    if (!currentWorkspace) return null;

    return (
        <div className="relative mb-6">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-surface transition-colors border border-transparent hover:border-border"
            >
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-surface-hover text-primary border border-border rounded-lg flex items-center justify-center text-lg">
                        {currentWorkspace.logo || "🏢"}
                    </div>
                    <div className="text-left">
                        <div className="text-sm font-bold text-primary truncate max-w-[120px]">
                            {currentWorkspace.name}
                        </div>
                        <div className="text-xs text-secondary">Free Plan</div>
                    </div>
                </div>
                <ChevronDown size={16} className={`text-secondary transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </button>

            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 z-10"
                        onClick={() => setIsOpen(false)}
                    />
                    <div className="absolute top-full left-0 w-full mt-2 bg-surface rounded-xl shadow-xl border border-border z-20 overflow-hidden">
                        <div className="p-2">
                            <div className="text-xs font-medium text-secondary px-2 py-1 mb-1">Workspaces</div>
                            {activeWorkspaces.map(workspace => (
                                <button
                                    key={workspace.id}
                                    onClick={() => {
                                        switchWorkspace(workspace.id);
                                        setIsOpen(false);
                                    }}
                                    className={`w-full flex items-center justify-between p-2 rounded-lg text-sm mb-1 transition-colors ${workspace.id === currentWorkspace.id
                                        ? "bg-surface-hover text-primary font-medium"
                                        : "text-secondary hover:bg-surface-hover hover:text-primary"
                                        }`}
                                >
                                    <div className="flex items-center gap-2">
                                        <span>{workspace.logo || "🏢"}</span>
                                        <span className="truncate max-w-[140px]">{workspace.name}</span>
                                    </div>
                                    {workspace.id === currentWorkspace.id && <Check size={14} />}
                                </button>
                            ))}
                        </div>

                        <div className="border-t border-border p-2">
                            <button
                                onClick={() => {
                                    setShowCreateModal(true);
                                    setIsOpen(false);
                                }}
                                className="w-full flex items-center gap-2 p-2 rounded-lg text-sm text-secondary hover:text-primary hover:bg-surface-hover transition-colors"
                            >
                                <Plus size={16} />
                                <span>Create Workspace</span>
                            </button>
                            <button
                                onClick={() => {
                                    setShowSettingsModal(true);
                                    setIsOpen(false);
                                }}
                                className="w-full flex items-center gap-2 p-2 rounded-lg text-sm text-secondary hover:text-primary hover:bg-surface-hover transition-colors"
                            >
                                <Settings size={16} />
                                <span>Settings & Members</span>
                            </button>
                        </div>
                    </div>
                </>
            )}

            {/* Create Workspace Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-surface rounded-xl shadow-xl w-full max-w-md p-6 border border-border">
                        <h2 className="text-xl font-bold text-primary mb-4">Create New Workspace</h2>
                        <form onSubmit={handleCreate}>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-secondary mb-1">
                                    Workspace Name
                                </label>
                                <input
                                    type="text"
                                    required
                                    autoFocus
                                    placeholder="e.g. Acme Corp"
                                    className="w-full px-3 py-2 bg-background border border-border rounded-lg text-primary focus:ring-2 focus:ring-accent focus:border-accent outline-none"
                                    value={newWorkspaceName}
                                    onChange={e => setNewWorkspaceName(e.target.value)}
                                />
                            </div>
                            <div className="flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowCreateModal(false)}
                                    className="px-4 py-2 text-secondary hover:text-primary"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={!newWorkspaceName.trim()}
                                    className="px-4 py-2 bg-primary text-background rounded-lg hover:opacity-90 disabled:opacity-50"
                                >
                                    Create Workspace
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Settings Modal */}
            <WorkspaceSettingsModal
                isOpen={showSettingsModal}
                workspace={currentWorkspace}
                onClose={() => setShowSettingsModal(false)}
                onUpdate={(updated) => {
                    updateWorkspace(updated.id, updated);
                    setShowSettingsModal(false);
                }}
            />
        </div>
    );
}
