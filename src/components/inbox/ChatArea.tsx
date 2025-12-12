import { useState } from 'react';
import { MessageBubble } from './MessageBubble';
import { Paperclip, Smile, Sparkles, Send, MoreHorizontal, Bot, BotOff, Search } from 'lucide-react';
import type { Conversation, Message } from '@/types/inbox';
import { useSebas } from '@/contexts/SebasContext';


interface ChatAreaProps {
    conversation?: Conversation;
    messages: Message[];
    onSendMessage: (content: string) => void;
    onToggleSidebar?: () => void;
    isSidebarOpen?: boolean;
}


export function ChatArea({ conversation, messages, onSendMessage, onToggleSidebar, isSidebarOpen = true }: ChatAreaProps) {
    const [inputValue, setInputValue] = useState('');
    const { isTakeoverEnabled, enableTakeover, disableTakeover } = useSebas();
    const isSebasTakeover = conversation && isTakeoverEnabled(conversation.id);
    const [showAISuggestions, setShowAISuggestions] = useState(false);

    if (!conversation) {
        return (
            <div className="flex-1 flex items-center justify-center bg-[#111111]">
                <p className="text-gray-500">Select a conversation to start chatting</p>
            </div>
        );
    }

    const handleSend = () => {
        if (inputValue.trim()) {
            onSendMessage(inputValue);
            setInputValue('');
        }
    };

    const handleToggleTakeover = () => {
        if (isSebasTakeover) {
            disableTakeover(conversation.id);
        } else {
            enableTakeover(conversation.id);
        }
        setShowAISuggestions(false);
    };

    return (
        <div className="flex-1 flex flex-col h-full bg-[#111111]">
            {/* Header */}
            <div className="h-16 px-6 border-b border-[#222] bg-[#111111] flex items-center justify-between flex-shrink-0">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#222] flex items-center justify-center text-white overflow-hidden">
                        {conversation.contact.avatar && <img src={conversation.contact.avatar} className="w-full h-full object-cover" />}
                    </div>
                    <div>
                        <h2 className="font-bold text-white text-sm">{conversation.contact.name}</h2>
                        <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1 text-xs text-green-500">
                                <svg viewBox="0 0 24 24" className="w-3 h-3 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                                WhatsApp
                            </div>
                            <span className="text-gray-500 text-xs">·</span>
                            <span className="text-gray-400 text-xs">Sales, Main (+1-305-555-7890)</span>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button className="p-2 text-gray-400 hover:text-white hover:bg-[#1a1a1a] rounded-lg transition-colors">
                        <Search size={20} />
                    </button>
                    {onToggleSidebar && (
                        <button
                            onClick={onToggleSidebar}
                            className="p-2 hover:bg-[#222] rounded-full text-gray-400 hover:text-white transition-colors"
                            title={isSidebarOpen ? "Close contact details" : "Open contact details"}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                {isSidebarOpen ? (
                                    <>
                                        <rect width="18" height="18" x="3" y="3" rx="2" />
                                        <path d="M15 3v18" />
                                    </>
                                ) : (
                                    <>
                                        <rect width="18" height="18" x="3" y="3" rx="2" />
                                        <path d="M9 3v18" />
                                    </>
                                )}
                            </svg>
                        </button>
                    )}
                    <button className="p-2 hover:bg-[#222] rounded-full text-gray-400 hover:text-white transition-colors">
                        <MoreHorizontal size={20} />
                    </button>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 custom-scrollbar bg-[#0d0d0d]">
                <div className="flex flex-col justify-end min-h-full">
                    {/* Date Separator */}
                    <div className="relative flex justify-center mb-8">
                        <div className="absolute inset-x-0 top-1/2 border-t border-[#222]" />
                        <span className="relative bg-[#0d0d0d] px-4 text-xs text-gray-500 font-medium">
                            09 Sept
                        </span>
                    </div>

                    {messages.map((msg) => (
                        <MessageBubble
                            key={msg.id}
                            message={msg}
                            isOwn={msg.sender === 'user'}
                            showAvatar={msg.sender !== 'user'}
                            senderName={conversation.contact.name}
                            senderAvatar={conversation.contact.avatar}
                        />
                    ))}
                </div>
            </div>

            {/* Input Area - Fixed at bottom */}
            <div className="border-t border-[#222] bg-[#111] p-4 relative">
                {/* AI Suggestions Overlay */}
                {showAISuggestions && (
                    <div className="absolute bottom-full left-0 right-0 mb-2 mx-4">
                        <div className="bg-[#1a1a1a] border border-[#333] rounded-lg p-4 shadow-xl">
                            <div className="flex items-center justify-between mb-3">
                                <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                                    <Sparkles size={16} className="text-blue-400" />
                                    AI Suggested Answers
                                </h4>
                                <button
                                    onClick={() => setShowAISuggestions(false)}
                                    className="text-gray-500 hover:text-white transition-colors"
                                >
                                    ×
                                </button>
                            </div>

                            {/* Suggested Answers */}
                            <div className="space-y-2">
                                <button
                                    onClick={() => {
                                        onSendMessage("Thank you for reaching out! I'll get back to you shortly with more details.");
                                        setShowAISuggestions(false);
                                    }}
                                    className="w-full text-left px-4 py-3 bg-gradient-to-r from-blue-500/10 to-blue-600/10 border border-blue-500/30 text-blue-400 rounded-lg hover:from-blue-500/20 hover:to-blue-600/20 transition-all text-sm"
                                >
                                    💼 Thank you for reaching out! I'll get back to you shortly with more details.
                                </button>
                                <button
                                    onClick={() => {
                                        onSendMessage("I'd love to schedule a call to discuss this further. When would be a good time for you?");
                                        setShowAISuggestions(false);
                                    }}
                                    className="w-full text-left px-4 py-3 bg-gradient-to-r from-blue-500/10 to-blue-600/10 border border-blue-500/30 text-blue-400 rounded-lg hover:from-blue-500/20 hover:to-blue-600/20 transition-all text-sm"
                                >
                                    📅 I'd love to schedule a call to discuss this further. When would be a good time for you?
                                </button>
                                <button
                                    onClick={() => {
                                        onSendMessage("Let me send you more information about our solutions. Can you share your email?");
                                        setShowAISuggestions(false);
                                    }}
                                    className="w-full text-left px-4 py-3 bg-gradient-to-r from-blue-500/10 to-blue-600/10 border border-blue-500/30 text-blue-400 rounded-lg hover:from-blue-500/20 hover:to-blue-600/20 transition-all text-sm"
                                >
                                    📧 Let me send you more information about our solutions. Can you share your email?
                                </button>
                            </div>

                            {/* Takeover Button */}
                            <div className="mt-3 pt-3 border-t border-[#333]">
                                <button
                                    onClick={handleToggleTakeover}
                                    className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all text-sm font-medium ${isSebasTakeover
                                            ? 'bg-gradient-to-r from-red-500/20 to-red-600/20 border border-red-500/30 text-red-400 hover:from-red-500/30 hover:to-red-600/30'
                                            : 'bg-gradient-to-r from-blue-500/20 to-blue-600/20 border border-blue-500/30 text-blue-400 hover:from-blue-500/30 hover:to-blue-600/30'
                                        }`}
                                >
                                    {isSebasTakeover ? (
                                        <>
                                            <BotOff size={18} />
                                            <span>Stop Sebas Takeover</span>
                                        </>
                                    ) : (
                                        <>
                                            <Bot size={18} />
                                            <span>Let Sebas Take Over This Conversation</span>
                                        </>
                                    )}
                                </button>
                                <p className="text-xs text-gray-500 mt-2 text-center">
                                    {isSebasTakeover
                                        ? 'Sebas is currently handling this conversation automatically'
                                        : 'Sebas will automatically respond to messages in this conversation'
                                    }
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                <div className="flex items-center gap-3">
                    <button className="p-2 hover:bg-[#1a1a1a] rounded-lg transition-colors text-gray-400 hover:text-white">
                        <Paperclip size={20} />
                    </button>
                    <button className="p-2 hover:bg-[#1a1a1a] rounded-lg transition-colors text-gray-400 hover:text-white">
                        <Smile size={20} />
                    </button>
                    <button
                        onClick={() => setShowAISuggestions(!showAISuggestions)}
                        className={`p-2 rounded-lg transition-all ${isSebasTakeover
                            ? 'bg-blue-500/20 text-blue-400 hover:bg-blue-500/30'
                            : showAISuggestions
                                ? 'bg-blue-500/20 text-blue-400 hover:bg-blue-500/30'
                                : 'hover:bg-[#1a1a1a] text-gray-400 hover:text-white'
                            }`}
                        title={isSebasTakeover ? 'Sebas is active' : 'AI Suggested Answers'}
                    >
                        <Sparkles size={20} />
                    </button>

                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSend();
                            }
                        }}
                        placeholder="Type a message..."
                        className="flex-1 bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                    />

                    <button
                        onClick={handleSend}
                        disabled={!inputValue.trim()}
                        className="p-2.5 bg-blue-500 hover:bg-blue-400 disabled:bg-[#333] disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                    >
                        <Send size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}
