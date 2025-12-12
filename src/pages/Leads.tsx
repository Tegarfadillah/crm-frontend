import { useState, useCallback } from "react";
import { LeadList } from "@/components/leads/LeadList";
import { AddLeadModal } from "@/components/leads/AddLeadModal";
import { ImportLeadsModal } from "@/components/leads/ImportLeadsModal";
import { Plus, Upload, RefreshCw } from "lucide-react";
import { MOCK_LEADS } from "@/data/leads";
import type { Lead, PipelineLead } from "@/types/pipeline";
import { useWorkspace } from "@/contexts/WorkspaceContext";
import { usePermissions } from "@/hooks/usePermissions";

// Storage keys
const PIPELINE_STORAGE_KEY = "crm_pipeline_leads";
const CAPTURED_LEADS_STORAGE_KEY = "crm_captured_leads";
const DELETED_LEADS_STORAGE_KEY = "crm_deleted_leads";

function getPipelineLeads(): PipelineLead[] {
    const stored = localStorage.getItem(PIPELINE_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
}

function savePipelineLeads(leads: PipelineLead[]) {
    localStorage.setItem(PIPELINE_STORAGE_KEY, JSON.stringify(leads));
}

function getCapturedLeads(): Lead[] {
    const stored = localStorage.getItem(CAPTURED_LEADS_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
}

function saveCapturedLeads(leads: Lead[]) {
    localStorage.setItem(CAPTURED_LEADS_STORAGE_KEY, JSON.stringify(leads));
}

export function getDeletedLeadIds(): Set<string> {
    const stored = localStorage.getItem(DELETED_LEADS_STORAGE_KEY);
    return new Set(stored ? JSON.parse(stored) : []);
}

function saveDeletedLeadIds(ids: Set<string>) {
    localStorage.setItem(DELETED_LEADS_STORAGE_KEY, JSON.stringify([...ids]));
}

export function Leads() {
    const { currentWorkspace } = useWorkspace();
    const { canEditLeads } = usePermissions();
    const [allLeads, setAllLeads] = useState<Lead[]>(() => {
        const deletedIds = getDeletedLeadIds();
        const capturedFromGeneration = getCapturedLeads().filter(l => !deletedIds.has(l.id));
        const mockLeadsFiltered = MOCK_LEADS.filter(l => !deletedIds.has(l.id));

        // Combine mock leads with generated leads, avoiding duplicates
        const existingIds = new Set(mockLeadsFiltered.map(l => l.id));
        const uniqueCaptured = capturedFromGeneration.filter(l => !existingIds.has(l.id));
        return [...mockLeadsFiltered, ...uniqueCaptured];
    });

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isImportModalOpen, setIsImportModalOpen] = useState(false);

    // Filter leads for display
    const visibleLeads = currentWorkspace
        ? allLeads.filter(l => l.workspaceId === currentWorkspace.id || (!l.workspaceId && currentWorkspace.id === 'ws-default'))
        : [];

    const handleLeadsChange = useCallback((newVisibleLeads: Lead[]) => {
        // We receive the updated list of VISIBLE leads
        // We need to merge this back into allLeads

        setAllLeads(prevAll => {
            // 1. Identify IDs of leads that were in visibleLeads but are missing from newVisibleLeads (deleted)
            const prevVisible = currentWorkspace
                ? prevAll.filter(l => l.workspaceId === currentWorkspace.id || (!l.workspaceId && currentWorkspace.id === 'ws-default'))
                : [];

            const newVisibleIds = new Set(newVisibleLeads.map(l => l.id));
            const deletedIds = getDeletedLeadIds();

            prevVisible.forEach(l => {
                if (!newVisibleIds.has(l.id)) {
                    deletedIds.add(l.id);
                }
            });
            saveDeletedLeadIds(deletedIds);

            // 2. Construct new allLeads: 
            // Keep leads from other workspaces + new visible leads
            const otherWorkspaceLeads = prevAll.filter(l =>
                !(l.workspaceId === currentWorkspace?.id || (!l.workspaceId && currentWorkspace?.id === 'ws-default'))
            );

            const updatedAll = [...otherWorkspaceLeads, ...newVisibleLeads];

            // Sync captured leads storage
            const capturedLeads = getCapturedLeads();
            // Remove deleted ones from captured storage
            const updatedCaptured = capturedLeads.filter(l => !deletedIds.has(l.id));
            // Add any NEW leads that might be in newVisibleLeads but not in captured (e.g. added manually)
            // (Simplified logic: just save what we have that isn't mock)
            // For now, we just ensure deleted ones are removed from captured storage
            saveCapturedLeads(updatedCaptured);

            return updatedAll;
        });
    }, [currentWorkspace]);

    const handleImport = (importedLeads: Lead[]) => {
        const leadsWithWorkspace = importedLeads.map(l => ({
            ...l,
            workspaceId: currentWorkspace?.id
        }));
        setAllLeads(prev => [...prev, ...leadsWithWorkspace]);
    };

    const handleAddLead = (newLead: Lead) => {
        const leadWithWorkspace = { ...newLead, workspaceId: currentWorkspace?.id };
        setAllLeads(prev => [...prev, leadWithWorkspace]);
    };

    const handleTransferToPipeline = (pipelineLead: PipelineLead) => {
        const currentPipelineLeads = getPipelineLeads();
        // pipelineLead already has workspaceId from the modal
        savePipelineLeads([...currentPipelineLeads, pipelineLead]);
    };

    const handleRefresh = () => {
        const deletedIds = getDeletedLeadIds();
        const capturedFromGeneration = getCapturedLeads().filter(l => !deletedIds.has(l.id));
        const existingIds = new Set(allLeads.map(l => l.id));

        // Only bring in leads that don't exist yet
        const newLeads = capturedFromGeneration.filter(l => !existingIds.has(l.id));

        if (newLeads.length > 0) {
            // Assign new leads to default workspace if they don't have one
            const leadsWithWorkspace = newLeads.map(l => ({
                ...l,
                workspaceId: l.workspaceId || 'ws-default'
            }));

            setAllLeads(prev => [...prev, ...leadsWithWorkspace]);
            alert(`Loaded ${newLeads.length} new leads from Leads Generation!`);
        } else {
            alert("No new leads from Leads Generation.");
        }
    };

    return (
        <div className="p-6 bg-background min-h-screen">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-primary">Leads Captured</h1>
                    <p className="text-sm text-secondary">{visibleLeads.length} total leads</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={handleRefresh}
                        className="bg-surface hover:bg-surface-hover text-primary px-3 py-2 rounded-lg font-medium transition-colors border border-border flex items-center gap-2"
                        title="Refresh leads from Leads Generation"
                    >
                        <RefreshCw size={18} />
                    </button>
                    {canEditLeads && (
                        <>
                            <button
                                onClick={() => setIsImportModalOpen(true)}
                                className="bg-surface hover:bg-surface-hover text-primary px-4 py-2 rounded-lg font-medium transition-colors border border-border flex items-center gap-2"
                            >
                                <Upload size={18} />
                                Import
                            </button>
                            <button
                                onClick={() => setIsAddModalOpen(true)}
                                className="bg-primary hover:bg-primary/90 text-background px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
                            >
                                <Plus size={18} />
                                Add Lead
                            </button>
                        </>
                    )}
                </div>
            </div>
            <LeadList
                leads={visibleLeads}
                onLeadsChange={handleLeadsChange}
                onTransferToPipeline={handleTransferToPipeline}
            />
            <AddLeadModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onAdd={handleAddLead}
            />
            <ImportLeadsModal
                isOpen={isImportModalOpen}
                onClose={() => setIsImportModalOpen(false)}
                onImport={handleImport}
            />
        </div>
    );
}
