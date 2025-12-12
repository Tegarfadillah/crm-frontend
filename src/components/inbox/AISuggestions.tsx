import { Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AISuggestion } from "@/types/inbox";

interface AISuggestionsProps {
    suggestions: AISuggestion[];
    onSelect: (content: string) => void;
    onClose: () => void;
    isVisible: boolean;
}

export function AISuggestions({ suggestions, onSelect, onClose, isVisible }: AISuggestionsProps) {
    if (!isVisible) return null;

    return (
        <div className="absolute bottom-full left-0 right-0 mb-2 mx-4 bg-background/80 backdrop-blur-xl border border-border rounded-xl shadow-2xl p-4 animate-in slide-in-from-bottom-5 fade-in duration-200 z-20">
            <div className="flex items-center justify-between mb-3 text-secondary">
                <div className="flex items-center gap-2">
                    <Sparkles size={16} className="text-accent" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-accent/80">AI Suggestions</span>
                </div>
                <button
                    onClick={onClose}
                    className="p-1 hover:bg-surface-hover rounded-full transition-colors"
                >
                    <X size={14} />
                </button>
            </div>

            <div className="space-y-2">
                {suggestions.map((suggestion) => (
                    <button
                        key={suggestion.id}
                        onClick={() => onSelect(suggestion.content)}
                        className="w-full text-left bg-surface hover:bg-surface-hover border border-border rounded-lg p-3 transition-all group"
                    >
                        <p className="text-sm text-primary leading-relaxed">{suggestion.content}</p>
                        <div className="flex items-center gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className={cn(
                                "text-[10px] px-1.5 py-0.5 rounded border capitalize",
                                suggestion.tone === 'professional' ? "bg-blue-500/10 border-blue-500/20 text-blue-400" :
                                    suggestion.tone === 'persuasive' ? "bg-purple-500/10 border-purple-500/20 text-purple-400" :
                                        "bg-zinc-500/10 border-zinc-500/20 text-zinc-400"
                            )}>
                                {suggestion.tone}
                            </span>
                            <span className="text-[10px] text-green-400 font-medium">
                                {(suggestion.confidence * 100).toFixed(0)}% Match
                            </span>
                        </div>
                    </button>
                ))}
            </div>

            <div className="mt-3 pt-2 border-t border-border flex justify-end">
                <span className="text-[10px] text-secondary">Based on conversation history</span>
            </div>
        </div>
    );
}
