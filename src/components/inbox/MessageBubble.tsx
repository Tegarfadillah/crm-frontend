import type { Message } from '@/types/inbox';

interface MessageBubbleProps {
    message: Message;
    isOwn: boolean;
    showAvatar?: boolean;
    senderName?: string;
    senderAvatar?: string;
}

export function MessageBubble({ message, isOwn, showAvatar, senderName, senderAvatar }: MessageBubbleProps) {
    return (
        <div className={`flex gap-3 mb-4 ${isOwn ? 'flex-row-reverse' : 'flex-row'}`}>
            {/* Avatar */}
            {!isOwn && (
                <div className="flex-shrink-0 w-8 h-8">
                    {showAvatar && (
                        <div className="w-8 h-8 rounded-full bg-surface-hover border border-border flex items-center justify-center text-xs font-bold text-secondary overflow-hidden">
                            {senderAvatar ? (
                                <img src={senderAvatar} alt={senderName} className="w-full h-full object-cover" />
                            ) : (
                                senderName?.charAt(0)
                            )}
                        </div>
                    )}
                </div>
            )}

            {/* Message Content */}
            <div className={`max-w-[70%] ${isOwn ? 'items-end' : 'items-start'} flex flex-col`}>
                <div
                    className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${isOwn
                        ? 'bg-primary text-background rounded-tr-none'
                        : 'bg-surface text-primary border border-border rounded-tl-none'
                        }`}
                >
                    {message.content}
                </div>

                {/* Timestamp & Status */}
                <div className={`flex items-center gap-1 mt-1 text-[10px] ${isOwn ? 'text-secondary justify-end' : 'text-secondary'}`}>
                    <span>
                        {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    {isOwn && (
                        <span className="ml-1">
                            {message.status === 'read' && <span className="text-blue-400">✓✓</span>}
                            {message.status === 'delivered' && <span>✓✓</span>}
                            {message.status === 'sent' && <span>✓</span>}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}
