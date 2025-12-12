import { useState, useEffect } from "react";
import { DndContext, DragOverlay, useSensor, useSensors, PointerSensor, type DragEndEvent, type DragStartEvent } from "@dnd-kit/core";
import { PIPELINE_STATUS_LIST, type PipelineLead, type PipelineStatus, type PipelineComment } from "@/types/pipeline";
import { PipelineColumn } from "./PipelineColumn";
import { PipelineCard } from "./PipelineCard";
import { useWorkspace } from "@/contexts/WorkspaceContext";

const PIPELINE_STORAGE_KEY = "crm_pipeline_leads";
const NOTIFICATIONS_STORAGE_KEY = "crm_notifications";

function getPipelineLeads(): PipelineLead[] {
    const stored = localStorage.getItem(PIPELINE_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
}

function savePipelineLeads(leads: PipelineLead[]) {
    localStorage.setItem(PIPELINE_STORAGE_KEY, JSON.stringify(leads));
}

// Notification system for help requests
interface Notification {
    id: string;
    type: "help_request" | "comment_reply" | "stage_change";
    leadId: string;
    leadName: string;
    message: string;
    fromUser: string;
    createdAt: string;
    read: boolean;
}

function addNotification(notification: Omit<Notification, "id" | "createdAt" | "read">) {
    const stored = localStorage.getItem(NOTIFICATIONS_STORAGE_KEY);
    const notifications: Notification[] = stored ? JSON.parse(stored) : [];

    const newNotification: Notification = {
        ...notification,
        id: `notif-${Date.now()}`,
        createdAt: new Date().toISOString(),
        read: false
    };

    notifications.unshift(newNotification);
    localStorage.setItem(NOTIFICATIONS_STORAGE_KEY, JSON.stringify(notifications.slice(0, 50))); // Keep last 50
}

interface KanbanBoardProps {
    onLeadsChange?: (leads: PipelineLead[]) => void;
}

export function KanbanBoard({ onLeadsChange }: KanbanBoardProps) {
    const { currentWorkspace } = useWorkspace();
    const [allLeads, setAllLeads] = useState<PipelineLead[]>([]);
    const [activeLead, setActiveLead] = useState<PipelineLead | null>(null);

    // Load from localStorage on mount
    useEffect(() => {
        setAllLeads(getPipelineLeads());
    }, []);

    // Save to localStorage when leads change
    useEffect(() => {
        if (allLeads.length > 0) {
            savePipelineLeads(allLeads);
            // Filter leads for the current workspace callback
            const workspaceLeads = currentWorkspace
                ? allLeads.filter(l => l.workspaceId === currentWorkspace.id || (!l.workspaceId && currentWorkspace.id === 'ws-default'))
                : [];
            onLeadsChange?.(workspaceLeads);
        }
    }, [allLeads, onLeadsChange, currentWorkspace]);

    // Filter leads for display
    const visibleLeads = currentWorkspace
        ? allLeads.filter(l => l.workspaceId === currentWorkspace.id || (!l.workspaceId && currentWorkspace.id === 'ws-default'))
        : [];

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        })
    );

    function handleDragStart(event: DragStartEvent) {
        const { active } = event;
        const lead = visibleLeads.find((l) => l.id === active.id);
        if (lead) setActiveLead(lead);
    }

    function handleDragEnd(event: DragEndEvent) {
        const { active, over } = event;
        setActiveLead(null);

        if (!over) return;

        const leadId = active.id as string;
        const newStatus = over.id as PipelineStatus;

        setAllLeads((prev) =>
            prev.map((lead) => {
                if (lead.id === leadId && lead.pipelineStatus !== newStatus) {
                    const now = new Date().toISOString();
                    const currentStageIndex = lead.stageHistory?.findIndex(
                        h => h.stage === lead.pipelineStatus && !h.exitedAt
                    );

                    // Calculate days in previous stage
                    const durationDays = lead.stageHistory && currentStageIndex !== undefined && currentStageIndex >= 0
                        ? Math.floor((new Date(now).getTime() - new Date(lead.stageHistory[currentStageIndex].enteredAt).getTime()) / (1000 * 60 * 60 * 24))
                        : 0;

                    // Update stage history
                    const updatedHistory = [...(lead.stageHistory || [])];
                    if (currentStageIndex !== undefined && currentStageIndex >= 0) {
                        updatedHistory[currentStageIndex] = {
                            ...updatedHistory[currentStageIndex],
                            exitedAt: now,
                            durationDays
                        };
                    }

                    // Add new stage entry
                    updatedHistory.push({
                        stage: newStatus,
                        enteredAt: now
                    });

                    // Check if deal is closed
                    const isClosed = newStatus === "Closed Won" || newStatus === "Closed Lost";
                    const totalCycleDays = isClosed
                        ? Math.floor((new Date(now).getTime() - new Date(lead.qualifiedAt).getTime()) / (1000 * 60 * 60 * 24))
                        : undefined;

                    return {
                        ...lead,
                        pipelineStatus: newStatus,
                        stageEnteredAt: now,
                        lastActivityAt: now,
                        stageHistory: updatedHistory,
                        closedAt: isClosed ? now : lead.closedAt,
                        totalCycleDays: totalCycleDays ?? lead.totalCycleDays
                    };
                }
                return lead;
            })
        );
    }

    const handleUpdateMeetingStatus = (leadId: string, status: "approved" | "declined", notes?: string) => {
        setAllLeads((prev) =>
            prev.map((lead) =>
                lead.id === leadId
                    ? {
                        ...lead,
                        meetingRequest: { ...lead.meetingRequest, status, managerNotes: notes },
                        pipelineStatus: status === "approved" ? "Meeting Scheduled" : lead.pipelineStatus,
                        stageEnteredAt: status === "approved" ? new Date().toISOString() : lead.stageEnteredAt,
                        lastActivityAt: new Date().toISOString()
                    }
                    : lead
            )
        );
    };

    const handleDelete = (leadId: string) => {
        const updatedLeads = allLeads.filter((l) => l.id !== leadId);
        setAllLeads(updatedLeads);
        savePipelineLeads(updatedLeads);
        // We don't call onLeadsChange here because useEffect will handle it
    };

    const handleAddComment = (leadId: string, content: string, isHelpRequest?: boolean) => {
        const lead = allLeads.find(l => l.id === leadId);
        if (!lead) return;

        const newComment: PipelineComment = {
            id: `comment-${Date.now()}`,
            userId: "current-user",
            userName: "John Doe", // Would come from auth context
            content,
            createdAt: new Date().toISOString(),
            isHelpRequest,
            replies: []
        };

        setAllLeads(prev => prev.map(l => {
            if (l.id === leadId) {
                return {
                    ...l,
                    comments: [...(l.comments || []), newComment],
                    lastActivityAt: new Date().toISOString()
                };
            }
            return l;
        }));

        // Create notification for help requests
        if (isHelpRequest) {
            addNotification({
                type: "help_request",
                leadId,
                leadName: lead.name,
                message: content,
                fromUser: "John Doe"
            });
        }
    };

    const handleReportDelay = (leadId: string, delayDays: number, delayReason: string) => {
        setAllLeads(prev => prev.map(l => {
            if (l.id === leadId) {
                // Find current stage in history and update delay info
                const updatedHistory = [...(l.stageHistory || [])];
                const currentStageIndex = updatedHistory.findIndex(
                    h => h.stage === l.pipelineStatus && !h.exitedAt
                );

                if (currentStageIndex >= 0) {
                    updatedHistory[currentStageIndex] = {
                        ...updatedHistory[currentStageIndex],
                        delayDays: (updatedHistory[currentStageIndex].delayDays || 0) + delayDays,
                        delayReason
                    };
                }

                return {
                    ...l,
                    stageHistory: updatedHistory,
                    lastActivityAt: new Date().toISOString()
                };
            }
            return l;
        }));
    };

    return (
        <DndContext
            sensors={sensors}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
        >
            <div className="flex h-full gap-4 overflow-x-auto pb-4">
                {PIPELINE_STATUS_LIST.map((status) => (
                    <PipelineColumn
                        key={status}
                        id={status}
                        title={status}
                        leads={visibleLeads.filter((l) => l.pipelineStatus === status)}
                        onUpdateMeetingStatus={handleUpdateMeetingStatus}
                        onDelete={handleDelete}
                        onAddComment={handleAddComment}
                        onReportDelay={handleReportDelay}
                    />
                ))}
            </div>

            <DragOverlay>
                {activeLead ? <PipelineCard lead={activeLead} /> : null}
            </DragOverlay>
        </DndContext>
    );
}
