import type { Conversation } from '@/types/inbox';
import { ChevronDown, Plus, ChevronRight, Mail, Phone, MapPin, Link } from 'lucide-react';
import { useState } from 'react';

interface ContextSidebarProps {
    conversation?: Conversation;
    onClose?: () => void;
}

export function ContextSidebar({ conversation, onClose }: ContextSidebarProps) {
    if (!conversation) return null;

    const { contact } = conversation;
    const [openSections, setOpenSections] = useState({
        about: true,
        conversations: true,
        notes: true
    });

    const toggleSection = (section: keyof typeof openSections) => {
        setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
    };

    return (
        <div className="w-80 bg-[#111] border-l border-[#222] flex flex-col h-full overflow-hidden">
            {/* Header */}
            <div className="p-6 border-b border-[#222] bg-[#0d0d0d] flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">Contact Details</h3>
                <button
                    onClick={onClose}
                    className="p-2 hover:bg-[#1a1a1a] rounded-lg transition-colors text-gray-400 hover:text-white"
                >
                    <X size={20} />
                </button>
            </div>

            {/* Profile */}
            <div className="p-6 flex flex-col items-center text-center border-b border-[#222]">
                <div className="w-24 h-24 rounded-full bg-[#222] border-2 border-[#333] mb-4 overflow-hidden relative group">
                    {contact.avatar ? (
                        <img src={contact.avatar} alt={contact.name} className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-gray-500">
                            {contact.name.charAt(0)}
                        </div>
                    )}
                    <button className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs font-medium text-white">
                        Edit
                    </button>
                </div>
                <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-xl font-bold text-white">{contact.name}</h2>
                    <button className="text-gray-500 hover:text-white">
                        <Sparkles size={14} />
                    </button>
                </div>
                <p className="text-sm text-gray-400 mb-4">{contact.role || "Lead"} at {contact.company || "Unknown Corp"}</p>

                <div className="flex gap-2">
                    <button className="p-2 bg-[#222] hover:bg-[#333] rounded-full text-green-400 transition-colors">
                        <Phone size={18} />
                    </button>
                    <button className="p-2 bg-[#222] hover:bg-[#333] rounded-full text-blue-400 transition-colors">
                        <Mail size={18} />
                    </button>
                    <button className="p-2 bg-[#222] hover:bg-[#333] rounded-full text-purple-400 transition-colors">
                        <Link size={18} />
                    </button>
                </div>
            </div>

            {/* About Section */}
            <div className="border-b border-[#222]">
                <button
                    onClick={() => toggleSection('about')}
                    className="w-full p-4 flex justify-between items-center text-sm font-semibold text-gray-300 hover:bg-[#1a1a1a] transition-colors"
                >
                    ABOUT
                    {openSections.about ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </button>

                {openSections.about && (
                    <div className="px-4 pb-4 space-y-4">
                        <div className="space-y-3">
                            <div className="flex items-start gap-3">
                                <Mail size={14} className="mt-0.5 text-gray-500" />
                                <div>
                                    <p className="text-xs text-gray-500 mb-0.5">Email</p>
                                    <p className="text-sm text-gray-300 hover:text-blue-400 cursor-pointer transition-colors">{contact.email || "anna.maven@bigpharma.com"}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Phone size={14} className="mt-0.5 text-gray-500" />
                                <div>
                                    <p className="text-xs text-gray-500 mb-0.5">Phone</p>
                                    <p className="text-sm text-gray-300">{contact.phone || "+1-305-555-7890"}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <MapPin size={14} className="mt-0.5 text-gray-500" />
                                <div>
                                    <p className="text-xs text-gray-500 mb-0.5">Location</p>
                                    <p className="text-sm text-gray-300">Miami, Florida</p>
                                </div>
                            </div>
                        </div>

                        {/* Tags */}
                        <div className="pt-2">
                            <div className="flex flex-wrap gap-2">
                                <span className="px-2 py-1 bg-[#222] border border-[#333] rounded text-[10px] text-gray-400">#Brazil</span>
                                <span className="px-2 py-1 bg-[#222] border border-[#333] rounded text-[10px] text-gray-400">#Pharma</span>
                                <span className="px-2 py-1 bg-[#222] border border-[#333] rounded text-[10px] text-gray-400">#CEO</span>
                                <button className="px-2 py-1 bg-[#1a1a1a] border border-[#333] border-dashed rounded text-[10px] text-gray-500 hover:text-gray-300 hover:border-gray-500 transition-colors flex items-center gap-1">
                                    <Plus size={10} /> Add
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Conversations Section */}
            <div className="border-b border-[#222]">
                <button
                    onClick={() => toggleSection('conversations')}
                    className="w-full p-4 flex justify-between items-center text-sm font-semibold text-gray-300 hover:bg-[#1a1a1a] transition-colors"
                >
                    CONVERSATIONS <span className="text-xs text-gray-600 ml-1">5</span>
                    {openSections.conversations ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </button>

                {openSections.conversations && (
                    <div className="px-4 pb-4 space-y-3">
                        <div className="bg-[#1a1a1a] p-3 rounded-lg border border-[#222] hover:border-[#333] transition-colors cursor-pointer group">
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-xs font-semibold text-gray-300 group-hover:text-white">With Josh</span>
                                <span className="text-[10px] text-gray-600">Mar 25, 2025</span>
                            </div>
                            <p className="text-xs text-gray-500 line-clamp-2">Josh proposed some new test medicines to Anna. Anna was interested...</p>
                        </div>
                        <div className="bg-[#1a1a1a] p-3 rounded-lg border border-[#222] hover:border-[#333] transition-colors cursor-pointer group">
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-xs font-semibold text-gray-300 group-hover:text-white">With Jason</span>
                                <span className="text-[10px] text-gray-600">Jan 21, 2025</span>
                            </div>
                            <p className="text-xs text-gray-500 line-clamp-2">Jason approached Anna with a new offer...</p>
                        </div>
                        <button className="w-full py-2 text-xs text-gray-500 hover:text-white bg-[#1a1a1a] rounded-lg transition-colors flex items-center justify-between px-3">
                            See All <ChevronRight size={12} />
                        </button>
                    </div>
                )}
            </div>

            {/* Notes Section */}
            <div className="border-b border-[#222]">
                <button
                    onClick={() => toggleSection('notes')}
                    className="w-full p-4 flex justify-between items-center text-sm font-semibold text-gray-300 hover:bg-[#1a1a1a] transition-colors"
                >
                    NOTES <span className="text-xs text-gray-600 ml-1">8</span>
                    <div className="flex items-center gap-2">
                        <Plus size={14} className="text-gray-500 hover:text-white" />
                        {openSections.notes ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    </div>
                </button>

                {openSections.notes && (
                    <div className="px-4 pb-4 space-y-3">
                        <div className="bg-[#1a1a1a] p-3 rounded-lg border border-[#222]">
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-xs font-semibold text-gray-400">Fabio Oliviera</span>
                                <span className="text-[10px] text-gray-600">Feb 25, 2023</span>
                            </div>
                            <p className="text-xs text-gray-500 leading-relaxed">
                                Arlene could be very interested in our new cancel treatment plans. Her company is very invested in new technologies.
                            </p>
                        </div>
                    </div>
                )}
            </div>

        </div>
    );
}

function X({ size = 24, className = "" }: { size?: number, className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 6 6 18" /><path d="m6 6 18 18" /></svg>
    )
}

function Sparkles({ size = 24, className = "" }: { size?: number, className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" /><path d="M5 3v4" /><path d="M9 5H5" /><path d="M19 18v4" /><path d="M15 20h4" /></svg>
    )
}
