import { useState } from "react";
import { X, Calendar, User, Tag, ArrowRight, MoreHorizontal, Send, Trash2 } from "lucide-react";
import type { Task, TaskPriority, TaskStatus } from "@/types/task";
import { TASK_STATUS_LABELS } from "@/types/task";
import { useWorkspace } from "@/contexts/WorkspaceContext";
import { format } from "date-fns";

interface TaskDetailPanelProps {
    task: Task | null;
    isOpen: boolean;
    onClose: () => void;
    onUpdate: (updatedTask: Task) => void;
    onDelete: (taskId: string) => void;
}

export function TaskDetailPanel({ task, isOpen, onClose, onUpdate, onDelete }: TaskDetailPanelProps) {
    const { currentWorkspace } = useWorkspace();
    const [commentText, setCommentText] = useState("");
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    const workspaceMembers = currentWorkspace?.members || [];

    if (!isOpen || !task) return null;

    const handleStatusChange = (status: TaskStatus) => {
        onUpdate({ ...task, status });
    };

    const handlePriorityChange = (priority: TaskPriority) => {
        onUpdate({ ...task, priority });
    };

    const handleAddComment = () => {
        if (!commentText.trim()) return;

        const newComment = {
            id: `c-${Date.now()}`,
            userId: "current-user-id", // Should come from a proper Auth context
            userName: "You",
            content: commentText,
            createdAt: new Date().toISOString()
        };

        onUpdate({
            ...task,
            comments: [newComment, ...task.comments]
        });
        setCommentText("");
    };

    return (
        <div className="fixed inset-y-0 right-0 w-[480px] bg-background border-l border-border shadow-2xl transform transition-transform duration-300 ease-in-out z-50 flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <button onClick={onClose} className="p-2 hover:bg-surface rounded-lg text-secondary transition-colors">
                        <ArrowRight size={20} />
                    </button>
                    <span className="text-sm font-medium text-secondary">Task Details</span>
                </div>
                <div className="flex items-center gap-1">
                    <button onClick={() => setShowDeleteConfirm(!showDeleteConfirm)} className="p-2 hover:bg-red-500/10 hover:text-red-500 rounded-lg text-secondary transition-colors">
                        <Trash2 size={20} />
                    </button>
                    <button className="p-2 hover:bg-surface rounded-lg text-secondary transition-colors">
                        <MoreHorizontal size={20} />
                    </button>
                    <button onClick={onClose} className="p-2 hover:bg-surface rounded-lg text-secondary transition-colors">
                        <X size={20} />
                    </button>
                </div>
            </div>

            {showDeleteConfirm && (
                <div className="p-4 bg-red-500/10 border-b border-red-500/20 text-center">
                    <p className="text-sm text-red-400 mb-3">Are you sure you want to delete this task?</p>
                    <div className="flex justify-center gap-2">
                        <button
                            onClick={() => setShowDeleteConfirm(false)}
                            className="px-3 py-1 bg-surface border border-border text-secondary text-xs rounded hover:bg-surface-hover"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={() => onDelete(task.id)}
                            className="px-3 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700"
                        >
                            Confirm Delete
                        </button>
                    </div>
                </div>
            )}

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
                {/* Title Section */}
                <div>
                    <input
                        className="w-full bg-transparent text-2xl font-bold text-primary placeholder:text-secondary/50 outline-none border-none p-0 focus:ring-0"
                        value={task.title}
                        onChange={(e) => onUpdate({ ...task, title: e.target.value })}
                        placeholder="Task Title"
                    />
                </div>

                {/* Properties Grid */}
                <div className="grid grid-cols-[120px_1fr] gap-y-4 items-center text-sm">
                    <div className="text-secondary flex items-center gap-2">
                        <User size={16} /> Assign to
                    </div>
                    <div>
                        {/* Simple Assignee Dropdown Mock */}
                        <div className="flex items-center gap-2">
                            {task.assigneeIds.length > 0 ? (
                                <div className="flex items-center gap-2 bg-surface hover:bg-surface-hover px-2 py-1 rounded-md border border-border cursor-pointer transition-colors">
                                    <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-[10px] text-white font-bold">
                                        {workspaceMembers.find(m => m.userId === task.assigneeIds[0])?.name.charAt(0) || "U"}
                                    </div>
                                    <span className="text-primary truncate max-w-[150px]">
                                        {workspaceMembers.find(m => m.userId === task.assigneeIds[0])?.name || "Unknown"}
                                    </span>
                                </div>
                            ) : (
                                <button className="text-secondary hover:text-primary underline">Assign user</button>
                            )}
                        </div>
                    </div>

                    <div className="text-secondary flex items-center gap-2">
                        <Tag size={16} /> Status
                    </div>
                    <div className="flex gap-2">
                        <select
                            value={task.status}
                            onChange={(e) => handleStatusChange(e.target.value as TaskStatus)}
                            className="bg-surface border border-border text-primary text-xs rounded-md px-2 py-1 outline-none focus:ring-1 focus:ring-primary"
                        >
                            {Object.entries(TASK_STATUS_LABELS).map(([key, label]) => (
                                <option key={key} value={key}>{label}</option>
                            ))}
                        </select>
                    </div>

                    <div className="text-secondary flex items-center gap-2">
                        <Tag size={16} /> Priority
                    </div>
                    <div className="flex gap-2">
                        <select
                            value={task.priority}
                            onChange={(e) => handlePriorityChange(e.target.value as TaskPriority)}
                            className="bg-surface border border-border text-primary text-xs rounded-md px-2 py-1 outline-none focus:ring-1 focus:ring-primary capitalize"
                        >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                    </div>

                    <div className="text-secondary flex items-center gap-2">
                        <Calendar size={16} /> Due date
                    </div>
                    <div>
                        <input
                            type="date"
                            className="bg-transparent text-primary outline-none focus:ring-0"
                            value={task.dueDate ? task.dueDate.split('T')[0] : ''}
                            onChange={(e) => onUpdate({ ...task, dueDate: e.target.value ? new Date(e.target.value).toISOString() : undefined })}
                        />
                    </div>
                </div>

                {/* Description */}
                <div>
                    <h3 className="text-sm font-medium text-primary mb-2">Description</h3>
                    <textarea
                        className="w-full h-32 bg-surface border border-border rounded-xl p-4 text-sm text-primary resize-none focus:ring-1 focus:ring-primary outline-none transition-shadow"
                        placeholder="Add a detailed description..."
                        value={task.description || ""}
                        onChange={(e) => onUpdate({ ...task, description: e.target.value })}
                    />
                </div>

                {/* Comments Section */}
                <div className="space-y-4">
                    <h3 className="text-sm font-medium text-primary flex items-center justify-between">
                        Comments
                        <span className="text-xs text-secondary">{task.comments.length}</span>
                    </h3>

                    {/* Comment Input */}
                    <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-surface-hover border border-border flex-shrink-0" />
                        <div className="flex-1 relative">
                            <input
                                className="w-full bg-surface border border-border rounded-xl px-4 py-2 pr-10 text-sm text-primary focus:ring-1 focus:ring-primary outline-none"
                                placeholder="Write a comment..."
                                value={commentText}
                                onChange={(e) => setCommentText(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleAddComment()}
                            />
                            <button
                                onClick={handleAddComment}
                                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-accent hover:bg-accent/10 rounded-lg transition-colors"
                            >
                                <Send size={14} />
                            </button>
                        </div>
                    </div>

                    {/* Comment List */}
                    <div className="space-y-4 pt-2">
                        {task.comments.map(comment => (
                            <div key={comment.id} className="flex gap-3">
                                <div className="w-8 h-8 rounded-full bg-surface border border-border flex items-center justify-center text-xs font-bold text-secondary flex-shrink-0">
                                    {comment.userName.charAt(0)}
                                </div>
                                <div>
                                    <div className="flex items-baseline gap-2 mb-1">
                                        <span className="text-sm font-medium text-primary">{comment.userName}</span>
                                        <span className="text-xs text-secondary">
                                            {format(new Date(comment.createdAt), "d MMM HH:mm")}
                                        </span>
                                    </div>
                                    <p className="text-sm text-secondary leading-relaxed bg-surface/50 p-2 rounded-lg rounded-tl-none">
                                        {comment.content}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-border bg-surface/30">
                <button
                    onClick={() => handleStatusChange('done')}
                    className="w-full py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors shadow-sm"
                >
                    Mark as Completed
                </button>
            </div>
        </div>
    );
}
