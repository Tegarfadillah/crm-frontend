import { useState, useMemo } from "react";
import {
    DndContext,
    DragOverlay,
    useSensor,
    useSensors,
    PointerSensor,
    type DragStartEvent,
    type DragEndEvent,
} from "@dnd-kit/core";
import { Plus, Filter, Search } from "lucide-react";

import { useWorkspace } from "@/contexts/WorkspaceContext";
import type { Task, TaskStatus } from "@/types/task";
import { TaskColumn } from "@/components/tasks/TaskColumn";
import { TaskCard } from "@/components/tasks/TaskCard";
import { TaskDetailPanel } from "@/components/tasks/TaskDetailPanel";

// Mock Data (In real app, fetch from context/API)
const MOCK_TASKS: Task[] = [
    {
        id: '1',
        title: 'Email Campaign Setup',
        description: 'Prepare materials for Q1 outreach.',
        status: 'todo',
        priority: 'high',
        assigneeIds: ['1'], // Mock User IDs
        dueDate: new Date().toISOString(),
        tags: ['Marketing'],
        workspaceId: 'ws-default',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: 'user-1',
        comments: [
            { id: 'c1', userId: 'user-2', userName: 'Jane Doe', content: 'Do we have the new templates?', createdAt: new Date().toISOString() }
        ],
        attachments: []
    },
    {
        id: '2',
        title: 'Survey Distribution',
        status: 'in-progress',
        priority: 'medium',
        assigneeIds: ['2'],
        dueDate: new Date().toISOString(),
        tags: ['Marketing'],
        workspaceId: 'ws-default',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: 'user-1',
        comments: [],
        attachments: []
    },
    {
        id: '3',
        title: 'Pipeline Review',
        status: 'validation',
        priority: 'high',
        assigneeIds: ['1', '2'],
        dueDate: new Date().toISOString(),
        tags: ['Sales'],
        workspaceId: 'ws-default',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: 'user-1',
        comments: [],
        attachments: []
    }
];

export function Tasks() {
    const { currentWorkspace } = useWorkspace();
    const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
    const [activeId, setActiveId] = useState<string | null>(null);
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);

    // Filters (can be expanded)
    const [filterPriority] = useState<string>('all');

    // DnD Sensors
    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8, // Require 8px movement before drag starts (prevents accidental clicks)
            },
        })
    );

    // Columns
    const columns: TaskStatus[] = ['todo', 'in-progress', 'validation', 'done'];

    // Filtering logic
    const visibleTasks = useMemo(() => {
        let filtered = tasks;
        // Filter by workspace
        if (currentWorkspace) {
            filtered = filtered.filter(t => t.workspaceId === currentWorkspace.id || (!t.workspaceId && currentWorkspace.id === 'ws-default'));
        }

        if (filterPriority !== 'all') {
            filtered = filtered.filter(t => t.priority === filterPriority);
        }

        return filtered;
    }, [tasks, currentWorkspace, filterPriority]);

    // DnD Handlers
    const handleDragStart = (event: DragStartEvent) => {
        setActiveId(event.active.id as string);
    };

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        if (over && active.id !== over.id) {
            // Check if dropped over a column container or another card
            // If dropping over a column container, we use its ID (which matches status)
            // If dropping over a card, we need to find that card's status

            let newStatus: TaskStatus | undefined;

            if (columns.includes(over.id as TaskStatus)) {
                newStatus = over.id as TaskStatus;
            } else {
                // If dropped on a card, find that card's status
                const overTask = tasks.find(t => t.id === over.id);
                if (overTask) newStatus = overTask.status;
            }

            if (newStatus) {
                setTasks(prev => prev.map(t =>
                    t.id === active.id ? { ...t, status: newStatus as TaskStatus } : t
                ));
            }
        }
        setActiveId(null);
    };

    const handleTaskUpdate = (updatedTask: Task) => {
        setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
        setSelectedTask(updatedTask);
    };

    const handleAddTask = (status: TaskStatus) => {
        const newTask: Task = {
            id: `task-${Date.now()}`,
            title: 'New Task',
            description: '',
            status,
            priority: 'medium',
            assigneeIds: [],
            tags: ['General'],
            workspaceId: currentWorkspace?.id || 'ws-default',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            createdBy: '1',
            comments: [],
            attachments: []
        };
        setTasks(prev => [...prev, newTask]);
        setSelectedTask(newTask);
    };

    const activeTask = activeId ? tasks.find(t => t.id === activeId) : null;

    return (
        <DndContext
            sensors={sensors}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
        >
            <div className="flex flex-col h-full bg-background overflow-hidden">
                {/* Control Bar */}
                <div className="flex items-center justify-between p-6 border-b border-border bg-background z-10">
                    <div className="flex items-center gap-4">
                        <h1 className="text-2xl font-bold text-primary mr-4">Tasks</h1>

                        {/* Filters */}
                        <div className="flex items-center gap-2">
                            <div className="relative">
                                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-secondary w-4 h-4" />
                                <input
                                    type="text"
                                    placeholder="Search tasks..."
                                    className="pl-9 pr-4 py-2 bg-surface border border-border rounded-lg text-sm text-primary focus:outline-none focus:border-primary/50 w-64 transition-all"
                                />
                            </div>

                            <button className="flex items-center gap-2 px-3 py-2 bg-surface border border-border rounded-lg text-sm font-medium text-secondary hover:text-primary transition-colors">
                                <Filter size={16} />
                                Priority: All
                            </button>
                            <button className="flex items-center gap-2 px-3 py-2 bg-surface border border-border rounded-lg text-sm font-medium text-secondary hover:text-primary transition-colors">
                                <Filter size={16} />
                                Assignee: All
                            </button>
                        </div>
                    </div>

                    <button
                        onClick={() => handleAddTask('todo')}
                        className="bg-accent hover:bg-accent/90 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 shadow-sm shadow-accent/20 transition-all"
                    >
                        <Plus size={18} />
                        New Task
                    </button>
                </div>

                {/* Kanban Board */}
                <div className="flex-1 overflow-x-auto overflow-y-hidden p-6">
                    <div className="flex h-full gap-6 min-w-max">
                        {columns.map(status => (
                            <TaskColumn
                                key={status}
                                status={status}
                                tasks={visibleTasks.filter(t => t.status === status)}
                                onTaskClick={setSelectedTask}
                                onAddTask={handleAddTask}
                            />
                        ))}
                    </div>
                </div>

                {/* Drag Overlay */}
                <DragOverlay>
                    {activeTask ? (
                        <div className="opacity-90 rotate-2">
                            <TaskCard task={activeTask} onClick={() => { }} />
                        </div>
                    ) : null}
                </DragOverlay>

                {/* Task Details Slide-over */}
                {selectedTask && (
                    <div className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm" onClick={() => setSelectedTask(null)}>
                        <div onClick={e => e.stopPropagation()}>
                            <TaskDetailPanel
                                isOpen={!!selectedTask}
                                task={selectedTask}
                                onClose={() => setSelectedTask(null)}
                                onUpdate={handleTaskUpdate}
                                onDelete={(id) => {
                                    setTasks(prev => prev.filter(t => t.id !== id));
                                    setSelectedTask(null);
                                }}
                            />
                        </div>
                    </div>
                )}
            </div>
        </DndContext>
    );
}
