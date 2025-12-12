import { useDraggable } from "@dnd-kit/core";
import type { Lead } from "@/types/pipeline";
import { cn } from "@/lib/utils";
import { GripVertical } from "lucide-react";
import { formatIDR } from "@/data/leads";

interface KanbanCardProps {
    lead: Lead;
}

export function KanbanCard({ lead }: KanbanCardProps) {
    const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
        id: lead.id,
        data: { lead },
    });

    const style = transform ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    } : undefined;

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...listeners}
            {...attributes}
            className={cn(
                "bg-white p-4 rounded-lg border border-gray-200 shadow-sm cursor-grab active:cursor-grabbing group hover:border-gray-400 transition-colors",
                isDragging && "opacity-50 z-50 ring-2 ring-black"
            )}
        >
            <div className="flex justify-between items-start mb-2">
                <h4 className="font-medium text-gray-900 group-hover:text-black transition-colors">{lead.name}</h4>
                <GripVertical className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" size={16} />
            </div>
            <p className="text-sm text-gray-500 mb-3">{lead.company}</p>
            <div className="flex justify-between items-center text-xs">
                <span className="font-medium text-gray-700">
                    {formatIDR(lead.value)}
                </span>
                <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-[10px] font-medium" title={lead.salesRepName}>
                    {lead.salesRepName.substring(0, 2).toUpperCase()}
                </div>
            </div>
        </div>
    );
}
