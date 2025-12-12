import { useDroppable } from "@dnd-kit/core";
import type { PipelineLead, PipelineStatus } from "@/types/pipeline";
import { PIPELINE_STATUS_COLORS } from "@/types/pipeline";
import { PipelineCard } from "./PipelineCard";
import { formatIDR } from "@/data/leads";

interface PipelineColumnProps {
    id: PipelineStatus;
    title: string;
    leads: PipelineLead[];
    onUpdateMeetingStatus: (leadId: string, status: "approved" | "declined", notes?: string) => void;
    onDelete: (leadId: string) => void;
    onAddComment: (leadId: string, content: string, isHelpRequest?: boolean) => void;
    onReportDelay: (leadId: string, delayDays: number, delayReason: string) => void;
}

export function PipelineColumn({ id, title, leads, onUpdateMeetingStatus, onDelete, onAddComment, onReportDelay }: PipelineColumnProps) {
    const { setNodeRef, isOver } = useDroppable({ id });

    // Calculate total value of leads in this column
    const totalValue = leads.reduce((sum, lead) => sum + (lead.dealValue || 0), 0);
    const leadsWithValue = leads.filter(l => l.dealValue && l.dealValue > 0).length;

    return (
        <div
            ref={setNodeRef}
            className={`flex-shrink-0 w-80 bg-surface rounded-xl border border-border flex flex-col transition-colors ${isOver ? "border-accent border-2" : ""
                }`}
        >
            <div className="p-4 border-b border-border">
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${PIPELINE_STATUS_COLORS[id]}`}>
                            {title}
                        </span>
                    </div>
                    <span className="text-sm text-secondary font-medium">{leads.length}</span>
                </div>

                {/* Total Value Display */}
                {totalValue > 0 && (
                    <div className="bg-green-500/10 rounded-lg px-3 py-2 border border-green-500/20">
                        <div className="text-xs text-green-400 font-medium">Total Value</div>
                        <div className="text-sm font-bold text-green-500">{formatIDR(totalValue)}</div>
                        <div className="text-xs text-green-400/70">{leadsWithValue} of {leads.length} leads with value</div>
                    </div>
                )}
            </div>

            <div className="flex-1 p-3 space-y-3 overflow-y-auto min-h-[200px] custom-scrollbar">
                {leads.length === 0 ? (
                    <div className="text-center text-secondary text-sm py-8">
                        Drag leads here
                    </div>
                ) : (
                    leads.map((lead) => (
                        <PipelineCard
                            key={lead.id}
                            lead={lead}
                            onUpdateMeetingStatus={onUpdateMeetingStatus}
                            onDelete={onDelete}
                            onAddComment={onAddComment}
                            onReportDelay={onReportDelay}
                        />
                    ))
                )}
            </div>
        </div>
    );
}
