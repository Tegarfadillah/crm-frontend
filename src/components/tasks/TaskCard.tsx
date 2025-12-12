import { useDraggable } from "@dnd-kit/core";
import { format } from "date-fns";
import { Calendar } from "lucide-react";
import type { Task } from "@/types/task";
import { TASK_PRIORITY_COLORS, TASK_TAG_COLORS } from "@/types/task";
import { useMemo } from "react";
import { useWorkspace } from "@/contexts/WorkspaceContext";

interface TaskCardProps {
    task: Task;
    onClick: (task: Task) => void;
}

export function TaskCard({ task, onClick }: TaskCardProps) {
    const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
        id: task.id,
        data: { task }
    });

    const { currentWorkspace } = useWorkspace();

    const style = transform ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        opacity: isDragging ? 0.5 : 1,
        zIndex: isDragging ? 1000 : undefined,
    } : undefined;

    const assignees = useMemo(() => {
        if (!currentWorkspace?.members) return [];
        return currentWorkspace.members.filter(m => task.assigneeIds.includes(m.userId));
    }, [currentWorkspace, task.assigneeIds]);

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            className="group relative bg-surface border border-border rounded-xl p-4 shadow-sm hover:border-primary/50 transition-colors cursor-grab active:cursor-grabbing mb-3"
            onClick={() => onClick(task)}
        >
            <div className="flex justify-between items-start mb-2">
                <div className="flex flex-wrap gap-2">
                    {task.tags.map(tag => (
                        <span key={tag} className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${TASK_TAG_COLORS[tag] || TASK_TAG_COLORS['General']}`}>
                            {tag}
                        </span>
                    ))}
                    <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${TASK_PRIORITY_COLORS[task.priority]}`}>
                        {task.priority}
                    </span>
                </div>
            </div>

            <h3 className="text-sm font-bold text-primary mb-1 line-clamp-2">{task.title}</h3>

            {task.linkedEntityName && (
                <p className="text-xs text-secondary mb-3 hover:text-accent cursor-pointer truncate">
                    ↳ {task.linkedEntityName}
                </p>
            )}

            <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                {task.dueDate && (
                    <div className="flex items-center text-xs text-secondary">
                        <Calendar size={12} className="mr-1.5" />
                        {format(new Date(task.dueDate), "d MMM")}
                    </div>
                )}

                <div className="flex -space-x-2">
                    {assignees.map((assignee) => (
                        <div
                            key={assignee.userId}
                            className="w-6 h-6 rounded-full bg-surface-hover border border-background flex items-center justify-center text-[10px] font-bold text-secondary text-white ring-2 ring-background z-10"
                            title={assignee.name}
                        >
                            {assignee.name.charAt(0)}
                        </div>
                    ))}
                    {assignees.length === 0 && (
                        <div className="w-6 h-6 rounded-full bg-surface border border-dashed border-secondary/50 flex items-center justify-center">
                            <span className="text-[10px] text-secondary">?</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
