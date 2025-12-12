import { Search } from "lucide-react";
import { NotificationPopover } from "@/components/notifications/NotificationPopover";
import { AssistantGuide } from "@/components/assistant/AssistantGuide";
import { useState, useEffect } from "react";

export function Header() {
    const [sebasEnabled, setSebasEnabled] = useState(() => {
        const saved = localStorage.getItem('sebas-enabled');
        return saved !== null ? saved === 'true' : true;
    });

    useEffect(() => {
        localStorage.setItem('sebas-enabled', String(sebasEnabled));

        // Dispatch custom event to notify SebasAssistant
        window.dispatchEvent(new CustomEvent('sebas-toggle', { detail: { enabled: sebasEnabled } }));
    }, [sebasEnabled]);

    return (
        <header className="h-16 bg-background border-b border-border flex items-center justify-between px-6">
            <div className="flex items-center gap-4 flex-1">
                <div className="relative w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={18} />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-full bg-surface border border-border rounded-lg pl-10 pr-4 py-2 text-sm text-primary placeholder-secondary focus:outline-none focus:ring-1 focus:ring-accent transition-all"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                {/* Tutorials (formerly Assistant Guide) */}
                <AssistantGuide title="Tutorials" />

                {/* Sebas AI Toggle */}
                <div className="flex items-center gap-2 px-3 py-2 bg-surface border border-border rounded-lg">
                    <span className="text-sm text-secondary">Sebas AI</span>
                    <button
                        onClick={() => setSebasEnabled(!sebasEnabled)}
                        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${sebasEnabled ? 'bg-blue-500' : 'bg-gray-600'
                            }`}
                        aria-label={`${sebasEnabled ? 'Disable' : 'Enable'} Sebas AI`}
                    >
                        <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${sebasEnabled ? 'translate-x-5' : 'translate-x-0.5'
                                }`}
                        />
                    </button>
                </div>

                {/* Notifications Module */}
                <NotificationPopover />
            </div>
        </header>
    );
}
