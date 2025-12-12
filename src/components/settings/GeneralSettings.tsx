import { Moon, Sun, Monitor, Globe, Clock } from "lucide-react";

export function GeneralSettings() {
    return (
        <div className="bg-[#111] rounded-2xl p-6 border border-[#222] space-y-8">
            <div>
                <h2 className="text-lg font-semibold text-white mb-4">Appearance</h2>
                <div className="grid grid-cols-3 gap-4">
                    {['light', 'dark', 'system'].map((theme) => (
                        <button
                            key={theme}
                            className={`flex flex-col items-center gap-3 p-4 rounded-xl border transition-all ${theme === 'dark'
                                    ? 'bg-blue-500/10 border-blue-500/50 text-blue-400'
                                    : 'bg-[#1a1a1a] border-[#333] text-gray-400 hover:border-gray-600'
                                }`}
                        >
                            {theme === 'light' && <Sun size={24} />}
                            {theme === 'dark' && <Moon size={24} />}
                            {theme === 'system' && <Monitor size={24} />}
                            <span className="capitalize font-medium">{theme}</span>
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <h2 className="text-lg font-semibold text-white mb-4">Regional</h2>
                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm text-gray-400 flex items-center gap-2">
                                <Globe size={14} /> Language
                            </label>
                            <select className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-2 text-white outline-none focus:border-blue-500">
                                <option value="en">English (US)</option>
                                <option value="id">Indonesian</option>
                                <option value="es">Spanish</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm text-gray-400 flex items-center gap-2">
                                <Clock size={14} /> Timezone
                            </label>
                            <select className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-2 text-white outline-none focus:border-blue-500">
                                <option value="utc+7">Bangkok, Hanoi, Jakarta (GMT+7)</option>
                                <option value="utc">UTC</option>
                                <option value="est">Eastern Time (US & Canada)</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
