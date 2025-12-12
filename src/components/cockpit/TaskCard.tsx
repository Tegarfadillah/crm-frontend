import { Calendar, Phone, Video } from 'lucide-react';

interface TaskCardProps {
    assignee: {
        name: string;
        role: string;
        avatar?: string;
    };
    title: string;
    description?: string;
    time?: string;
    date: string;
    type: 'call' | 'meeting' | 'task';
    status: 'scheduled' | 'completed' | 'overdue';
    onAction?: () => void;
}

const typeIcons = {
    call: Phone,
    meeting: Video,
    task: Calendar,
};

const statusColors = {
    scheduled: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    completed: 'bg-green-500/10 text-green-400 border-green-500/20',
    overdue: 'bg-red-500/10 text-red-400 border-red-500/20',
};

export function TaskCard({ assignee, title, description, time, date, type, status, onAction }: TaskCardProps) {
    const Icon = typeIcons[type];

    return (
        <div className="group bg-[#111] p-4 rounded-xl border border-[#222] hover:border-[#333] transition-all">
            <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-[#1a1a1a] border border-[#333] flex items-center justify-center text-white font-medium overflow-hidden flex-shrink-0">
                    {assignee.avatar ? (
                        <img src={assignee.avatar} alt={assignee.name} className="w-full h-full object-cover" />
                    ) : (
                        assignee.name.charAt(0).toUpperCase()
                    )}
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-white font-semibold text-sm truncate">{assignee.name}</h3>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${statusColors[status]}`}>
                            {status}
                        </span>
                    </div>
                    <p className="text-gray-500 text-xs">{assignee.role}</p>
                </div>
            </div>

            <div className="space-y-2">
                <div className="flex items-start gap-2">
                    <Icon size={14} className="text-gray-500 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                        <h4 className="text-white text-sm font-medium group-hover:text-blue-400 transition-colors">
                            {title}
                        </h4>
                        {description && (
                            <p className="text-gray-500 text-xs mt-1 line-clamp-2">{description}</p>
                        )}
                    </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#222]">
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                        <span>{date}</span>
                        {time && (
                            <>
                                <span className="text-gray-600">•</span>
                                <span className="text-green-400">{time}</span>
                            </>
                        )}
                    </div>
                    {onAction && status === 'scheduled' && (
                        <button
                            onClick={onAction}
                            className="text-xs px-3 py-1 bg-blue-500 hover:bg-blue-400 text-white rounded-lg transition-colors"
                        >
                            {type === 'call' || type === 'meeting' ? 'Join' : 'View'}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
