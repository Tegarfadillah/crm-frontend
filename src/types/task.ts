export type TaskStatus = 'todo' | 'in-progress' | 'validation' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface TaskComment {
    id: string;
    userId: string;
    userName: string;
    userAvatar?: string;
    content: string;
    createdAt: string;
}

export interface TaskAttachment {
    id: string;
    name: string;
    url: string;
    size: number;
    type: string;
}

export interface Task {
    id: string;
    title: string;
    description?: string;
    status: TaskStatus;
    priority: TaskPriority;
    assigneeIds: string[];
    dueDate?: string;
    tags: string[];
    linkedEntityId?: string; // e.g., Opportunity ID
    linkedEntityName?: string;
    workspaceId: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    comments: TaskComment[];
    attachments: TaskAttachment[];
}

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
    'todo': 'To Do',
    'in-progress': 'In Progress',
    'validation': 'Validation',
    'done': 'Done'
};

export const TASK_PRIORITY_COLORS: Record<TaskPriority, string> = {
    'low': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    'medium': 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    'high': 'bg-red-500/10 text-red-400 border-red-500/20'
};

export const TASK_TAG_COLORS: Record<string, string> = {
    'Marketing': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    'Sales': 'bg-green-500/10 text-green-400 border-green-500/20',
    'Development': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    'Design': 'bg-pink-500/10 text-pink-400 border-pink-500/20',
    'General': 'bg-gray-500/10 text-gray-400 border-gray-500/20'
};
