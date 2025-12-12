import { useDroppable } from "@dnd-kit/core";
import { Plus } from "lucide-react";
import { TaskCard } from "./TaskCard";
import type { Task, TaskStatus } from "@/types/task";
import { TASK_STATUS_LABELS } from "@/types/task";

interface TaskColumnProps {
    status: TaskStatus;
    tasks: Task[];
    onTaskClick: (task: Task) => void;
    onAddTask: (status: TaskStatus) => void;
}

export function TaskColumn({ status, tasks, onTaskClick, onAddTask }: TaskColumnProps) {
    const { setNodeRef } = useDroppable({
        id: status,
    });

    return (
        <div className="flex flex-col h-full w-[300px] min-w-[300px]">
            <div className="flex items-center justify-between mb-4 px-1">
                <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-primary">{TASK_STATUS_LABELS[status]}</span>
                    <span className="bg-surface border border-border text-secondary text-xs px-2 py-0.5 rounded-full font-medium">
                        {tasks.length}
                    </span>
                </div>
                <button
                    onClick={() => onAddTask(status)}
                    className="p-1 text-secondary hover:text-primary hover:bg-surface rounded-md transition-colors"
                >
                    <Plus size={16} />
                </button>
            </div>

            <div
                ref={setNodeRef}
                className="flex-1 bg-surface/30 rounded-xl p-3 border border-border/50 overflow-y-auto custom-scrollbar"
            >
                {tasks.map(task => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        onClick={onTaskClick}
                    />
                ))}

                {tasks.length === 0 && (
                    <div className="h-full flex items-center justify-center">
                        <p className="text-xs text-secondary/50 italic">Drop items here</p>
                    </div>
                )}
            </div>
        </div>
    );
}
