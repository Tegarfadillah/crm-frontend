import { useDroppable } from "@dnd-kit/core";
import type { Lead, LeadStatus } from "@/types/pipeline";
import { KanbanCard } from "./KanbanCard";
import { cn } from "@/lib/utils";
import { formatIDR } from "@/data/leads";

interface KanbanColumnProps {
    id: LeadStatus;
    title: string;
    leads: Lead[];
}

export function KanbanColumn({ id, title, leads }: KanbanColumnProps) {
    const { setNodeRef, isOver } = useDroppable({
        id: id,
    });

    const totalValue = leads.reduce((sum, lead) => sum + (lead.value || 0), 0);

    return (
        <div className="flex flex-col h-full min-w-[280px] w-[280px]">
            <div className="mb-3 flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-gray-900 text-sm whitespace-nowrap">{title}</h3>
                    <span className="bg-gray-200 text-gray-600 text-xs px-2 py-0.5 rounded-full">
                        {leads.length}
                    </span>
                </div>
                <span className="text-xs text-gray-500 font-medium">
                    {formatIDR(totalValue)}
                </span>
            </div>

            <div
                ref={setNodeRef}
                className={cn(
                    "flex-1 bg-slate-900/50 rounded-xl border border-slate-800/50 p-2 space-y-2 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent transition-colors",
                    isOver && "bg-slate-800/50 border-indigo-500/30"
                )}
            >
                {leads.map((lead) => (
                    <KanbanCard key={lead.id} lead={lead} />
                ))}
            </div>
        </div>
    );
}
