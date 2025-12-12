import { useState } from "react";
import { Pencil, Trash2, Mail, MessageSquare, Phone, Share2, Target, Zap, Factory } from "lucide-react";
import type { IndustryPersona } from "@/types/persona";

interface PersonaCardProps {
    persona: IndustryPersona;
    onEdit: () => void;
    onDelete: () => void;
}

export function PersonaCard({ persona, onEdit, onDelete }: PersonaCardProps) {
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    const handleDelete = () => {
        onDelete();
        setShowDeleteConfirm(false);
    };

    return (
        <div className="bg-surface rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow overflow-hidden">
            {/* Header with gradient - Blue */}
            <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 p-4 border-b border-white/10">
                <div className="flex justify-between items-start">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <Factory size={18} className="text-white/80" />
                            <h3 className="text-lg font-bold text-white">{persona.industryName}</h3>
                        </div>
                        <span className="inline-block px-2 py-0.5 bg-white/10 text-white/90 text-xs rounded-full border border-white/10">
                            {persona.aiUseCases.length} AI Use Cases
                        </span>
                    </div>
                    <div className="flex gap-1">
                        <button
                            onClick={onEdit}
                            className="p-1.5 bg-white/10 hover:bg-white/20 rounded-lg transition-colors border border-white/10"
                            title="Edit Persona"
                        >
                            <Pencil size={14} className="text-white" />
                        </button>
                        {showDeleteConfirm ? (
                            <div className="flex gap-1">
                                <button
                                    onClick={handleDelete}
                                    className="px-2 py-1 bg-red-500/80 hover:bg-red-600/80 text-white text-xs rounded-lg backdrop-blur-sm"
                                >
                                    Delete
                                </button>
                                <button
                                    onClick={() => setShowDeleteConfirm(false)}
                                    className="px-2 py-1 bg-white/10 hover:bg-white/20 text-white text-xs rounded-lg backdrop-blur-sm"
                                >
                                    Cancel
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={() => setShowDeleteConfirm(true)}
                                className="p-1.5 bg-white/10 hover:bg-red-500/80 rounded-lg transition-colors border border-white/10 hover:border-red-500/50"
                                title="Delete Persona"
                            >
                                <Trash2 size={14} className="text-white" />
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="p-4 space-y-4">
                {/* AI Use Cases */}
                <div>
                    <div className="flex items-center gap-1 text-xs text-secondary mb-2">
                        <Zap size={12} className="text-yellow-500" />
                        AI Use Cases
                    </div>
                    <div className="flex flex-wrap gap-1">
                        {persona.aiUseCases.slice(0, 2).map((useCase, idx) => (
                            <span key={idx} className="px-2 py-0.5 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 text-xs rounded-full truncate max-w-[140px]">
                                {useCase.title}
                            </span>
                        ))}
                        {persona.aiUseCases.length > 2 && (
                            <span className="px-2 py-0.5 bg-surface-hover text-secondary border border-border text-xs rounded-full">
                                +{persona.aiUseCases.length - 2} more
                            </span>
                        )}
                    </div>
                </div>

                {/* Pain Points */}
                <div>
                    <div className="flex items-center gap-1 text-xs text-secondary mb-2">
                        <Target size={12} className="text-red-500" />
                        Pain Points
                    </div>
                    <div className="flex flex-wrap gap-1">
                        {persona.painPoints.slice(0, 2).map((pain, idx) => (
                            <span key={idx} className="px-2 py-0.5 bg-red-500/10 text-red-500 border border-red-500/20 text-xs rounded-full truncate max-w-[140px]">
                                {pain}
                            </span>
                        ))}
                        {persona.painPoints.length > 2 && (
                            <span className="px-2 py-0.5 bg-surface-hover text-secondary border border-border text-xs rounded-full">
                                +{persona.painPoints.length - 2} more
                            </span>
                        )}
                    </div>
                </div>

                {/* Templates Summary */}
                <div className="pt-3 border-t border-border">
                    <div className="grid grid-cols-4 gap-2 text-center">
                        <div className="flex flex-col items-center">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${persona.templates.emailTemplates.length > 0 ? "bg-blue-500/10 border-blue-500/20" : "bg-surface-hover border-border"
                                }`}>
                                <Mail size={14} className={persona.templates.emailTemplates.length > 0 ? "text-blue-500" : "text-secondary"} />
                            </div>
                            <span className="text-xs text-secondary mt-1">{persona.templates.emailTemplates.length}</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${persona.templates.whatsappTemplates.length > 0 ? "bg-green-500/10 border-green-500/20" : "bg-surface-hover border-border"
                                }`}>
                                <MessageSquare size={14} className={persona.templates.whatsappTemplates.length > 0 ? "text-green-500" : "text-secondary"} />
                            </div>
                            <span className="text-xs text-secondary mt-1">{persona.templates.whatsappTemplates.length}</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${persona.templates.phoneScripts.length > 0 ? "bg-orange-500/10 border-orange-500/20" : "bg-surface-hover border-border"
                                }`}>
                                <Phone size={14} className={persona.templates.phoneScripts.length > 0 ? "text-orange-500" : "text-secondary"} />
                            </div>
                            <span className="text-xs text-secondary mt-1">{persona.templates.phoneScripts.length}</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${persona.templates.socialMessages.length > 0 ? "bg-pink-500/10 border-pink-500/20" : "bg-surface-hover border-border"
                                }`}>
                                <Share2 size={14} className={persona.templates.socialMessages.length > 0 ? "text-pink-500" : "text-secondary"} />
                            </div>
                            <span className="text-xs text-secondary mt-1">{persona.templates.socialMessages.length}</span>
                        </div>
                    </div>
                </div>

                {/* Bottom Actions */}
                <div className="flex items-center justify-between pt-3 border-t border-border">
                    <span className="text-xs text-secondary">
                        {persona.commonObjections.length} objection{persona.commonObjections.length !== 1 ? "s" : ""} handled
                    </span>
                    <button
                        onClick={onEdit}
                        className="text-xs text-accent hover:text-accent-hover font-medium transition-colors"
                    >
                        View Details →
                    </button>
                </div>
            </div>
        </div>
    );
}
