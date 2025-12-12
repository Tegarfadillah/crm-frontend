import { useState } from 'react';
import { Mail, ChevronDown, ChevronRight, Paperclip, Clock, Reply, Forward } from 'lucide-react';
import type { Message } from '@/types/inbox';

interface EmailThreadProps {
    messages: Message[];
    onReply?: (message: Message) => void;
    onForward?: (message: Message) => void;
}

export function EmailThread({ messages, onReply, onForward }: EmailThreadProps) {
    const [expandedMessages, setExpandedMessages] = useState<Set<string>>(new Set([messages[messages.length - 1]?.id]));

    const toggleMessage = (messageId: string) => {
        const newExpanded = new Set(expandedMessages);
        if (newExpanded.has(messageId)) {
            newExpanded.delete(messageId);
        } else {
            newExpanded.add(messageId);
        }
        setExpandedMessages(newExpanded);
    };

    const formatTime = (timestamp: string) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

        if (diffDays === 0) {
            return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        } else if (diffDays < 7) {
            return date.toLocaleDateString('en-US', { weekday: 'short', hour: '2-digit', minute: '2-digit' });
        } else {
            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        }
    };

    return (
        <div className="space-y-2">
            {messages.map((message, index) => {
                const isExpanded = expandedMessages.has(message.id);
                const isLast = index === messages.length - 1;

                return (
                    <div
                        key={message.id}
                        className={`bg-[#111] border border-[#222] rounded-lg overflow-hidden transition-all ${isExpanded ? 'shadow-lg' : 'hover:border-[#333]'
                            }`}
                    >
                        {/* Email Header */}
                        <div
                            onClick={() => toggleMessage(message.id)}
                            className="flex items-start gap-3 p-4 cursor-pointer hover:bg-[#1a1a1a] transition-colors"
                        >
                            <div className="flex-shrink-0 mt-1">
                                {isExpanded ? (
                                    <ChevronDown size={16} className="text-gray-400" />
                                ) : (
                                    <ChevronRight size={16} className="text-gray-400" />
                                )}
                            </div>

                            <div className="w-8 h-8 rounded-full bg-[#1a1a1a] border border-[#333] flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
                                {message.sender === 'user' ? 'Y' : message.id.charAt(0).toUpperCase()}
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-2 mb-1">
                                    <div className="flex-1 min-w-0">
                                        <h4 className="text-sm font-semibold text-white truncate">
                                            {message.sender === 'user' ? 'You' : 'Contact Name'}
                                        </h4>
                                        {message.emailMetadata && (
                                            <p className="text-xs text-gray-500 truncate">
                                                to: {message.emailMetadata.cc ? `${message.emailMetadata.cc.join(', ')}` : 'me'}
                                            </p>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-gray-500 flex-shrink-0">
                                        <Clock size={12} />
                                        {formatTime(message.timestamp)}
                                    </div>
                                </div>

                                {!isExpanded && message.emailMetadata && (
                                    <p className="text-sm text-gray-400 truncate">
                                        {message.emailMetadata.subject}
                                    </p>
                                )}
                            </div>

                            {message.attachments && message.attachments.length > 0 && (
                                <div className="flex items-center gap-1 text-xs text-gray-500 flex-shrink-0">
                                    <Paperclip size={14} />
                                    {message.attachments.length}
                                </div>
                            )}
                        </div>

                        {/* Expanded Email Content */}
                        {isExpanded && (
                            <div className="px-4 pb-4 space-y-4">
                                {/* Subject */}
                                {message.emailMetadata && (
                                    <div className="pt-2 border-t border-[#222]">
                                        <h3 className="text-base font-semibold text-white mb-2">
                                            {message.emailMetadata.subject}
                                        </h3>
                                    </div>
                                )}

                                {/* Email Body */}
                                <div className="prose prose-invert max-w-none">
                                    <div className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">
                                        {message.content}
                                    </div>
                                </div>

                                {/* Attachments */}
                                {message.attachments && message.attachments.length > 0 && (
                                    <div className="pt-4 border-t border-[#222]">
                                        <p className="text-xs text-gray-500 mb-3 flex items-center gap-2">
                                            <Paperclip size={14} />
                                            {message.attachments.length} Attachment{message.attachments.length !== 1 ? 's' : ''}
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {message.attachments.map((attachment) => (
                                                <a
                                                    key={attachment.id}
                                                    href={attachment.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-2 px-3 py-2 bg-[#1a1a1a] border border-[#333] rounded-lg hover:border-blue-500 transition-colors"
                                                >
                                                    {attachment.type === 'image' ? (
                                                        <Mail size={14} className="text-blue-400" />
                                                    ) : (
                                                        <Paperclip size={14} className="text-gray-400" />
                                                    )}
                                                    <span className="text-xs text-white">{attachment.name}</span>
                                                    {attachment.size && (
                                                        <span className="text-xs text-gray-500">({attachment.size})</span>
                                                    )}
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Quick Actions */}
                                {isLast && (onReply || onForward) && (
                                    <div className="flex gap-2 pt-2">
                                        {onReply && (
                                            <button
                                                onClick={() => onReply(message)}
                                                className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-blue-500 hover:bg-blue-400 text-white rounded-lg transition-colors"
                                            >
                                                <Reply size={14} />
                                                Reply
                                            </button>
                                        )}
                                        {onForward && (
                                            <button
                                                onClick={() => onForward(message)}
                                                className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-[#1a1a1a] hover:bg-[#222] text-white rounded-lg transition-colors border border-[#333]"
                                            >
                                                <Forward size={14} />
                                                Forward
                                            </button>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}
