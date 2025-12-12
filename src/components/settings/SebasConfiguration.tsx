import { useSebas } from '@/contexts/SebasContext';
import { Save, Bot, Clock, Target, MessageSquare } from 'lucide-react';

export function SebasConfiguration() {
    const { config, updateConfig } = useSebas();

    const handleSave = () => {
        alert('Sebas configuration saved!');
    };

    return (
        <div className="space-y-6">
            {/* Auto-Response Settings */}
            <div className="bg-[#111] rounded-2xl p-6 border border-[#222]">
                <div className="flex items-center gap-2 mb-4">
                    <Bot className="text-blue-400" size={20} />
                    <h2 className="text-lg font-semibold text-white">Auto-Response Settings</h2>
                </div>

                <div className="space-y-4">
                    {/* Enable Auto-Response */}
                    <div className="flex items-center justify-between p-4 bg-[#1a1a1a] rounded-lg">
                        <div>
                            <label className="text-sm font-medium text-white">Enable Auto-Response</label>
                            <p className="text-xs text-gray-500 mt-1">Sebas will automatically respond to incoming messages</p>
                        </div>
                        <button
                            onClick={() => updateConfig({
                                autoResponse: { ...config.autoResponse, enabled: !config.autoResponse.enabled }
                            })}
                            className={`relative w-12 h-6 rounded-full transition-colors ${config.autoResponse.enabled ? 'bg-blue-500' : 'bg-[#333]'
                                }`}
                        >
                            <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${config.autoResponse.enabled ? 'translate-x-6' : ''
                                }`} />
                        </button>
                    </div>

                    {/* Response Delay */}
                    <div className="p-4 bg-[#1a1a1a] rounded-lg">
                        <label className="text-sm font-medium text-white block mb-2">Response Delay</label>
                        <select
                            value={config.autoResponse.delay}
                            onChange={(e) => updateConfig({
                                autoResponse: { ...config.autoResponse, delay: e.target.value as any }
                            })}
                            className="w-full px-3 py-2 bg-[#0d0d0d] border border-[#333] rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
                        >
                            <option value="instant">Instant</option>
                            <option value="1min">1 Minute</option>
                            <option value="5min">5 Minutes</option>
                            <option value="30min">30 Minutes</option>
                        </select>
                        <p className="text-xs text-gray-500 mt-1">How long Sebas waits before responding</p>
                    </div>

                    {/* Business Hours Only */}
                    <div className="flex items-center justify-between p-4 bg-[#1a1a1a] rounded-lg">
                        <div>
                            <label className="text-sm font-medium text-white">Business Hours Only</label>
                            <p className="text-xs text-gray-500 mt-1">Only respond during business hours (9 AM - 5 PM)</p>
                        </div>
                        <button
                            onClick={() => updateConfig({
                                autoResponse: { ...config.autoResponse, businessHoursOnly: !config.autoResponse.businessHoursOnly }
                            })}
                            className={`relative w-12 h-6 rounded-full transition-colors ${config.autoResponse.businessHoursOnly ? 'bg-blue-500' : 'bg-[#333]'
                                }`}
                        >
                            <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${config.autoResponse.businessHoursOnly ? 'translate-x-6' : ''
                                }`} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Takeover Rules */}
            <div className="bg-[#111] rounded-2xl p-6 border border-[#222]">
                <div className="flex items-center gap-2 mb-4">
                    <Target className="text-purple-400" size={20} />
                    <h2 className="text-lg font-semibold text-white">Takeover Rules</h2>
                </div>

                <div className="space-y-4">
                    {/* Auto-Takeover New Leads */}
                    <div className="flex items-center justify-between p-4 bg-[#1a1a1a] rounded-lg">
                        <div>
                            <label className="text-sm font-medium text-white">Auto-Takeover New Leads</label>
                            <p className="text-xs text-gray-500 mt-1">Automatically manage conversations from new leads</p>
                        </div>
                        <button
                            onClick={() => updateConfig({
                                takeover: { ...config.takeover, autoTakeoverNewLeads: !config.takeover.autoTakeoverNewLeads }
                            })}
                            className={`relative w-12 h-6 rounded-full transition-colors ${config.takeover.autoTakeoverNewLeads ? 'bg-blue-500' : 'bg-[#333]'
                                }`}
                        >
                            <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${config.takeover.autoTakeoverNewLeads ? 'translate-x-6' : ''
                                }`} />
                        </button>
                    </div>

                    {/* Auto-Takeover Channels */}
                    <div className="p-4 bg-[#1a1a1a] rounded-lg">
                        <label className="text-sm font-medium text-white block mb-3">Auto-Takeover Channels</label>
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={config.takeover.autoTakeoverChannels.includes('email')}
                                    onChange={(e) => {
                                        const channels = e.target.checked
                                            ? [...config.takeover.autoTakeoverChannels, 'email']
                                            : config.takeover.autoTakeoverChannels.filter(c => c !== 'email');
                                        updateConfig({ takeover: { ...config.takeover, autoTakeoverChannels: channels as any } });
                                    }}
                                    className="w-4 h-4 rounded border-[#333] bg-[#0d0d0d] text-blue-500 focus:ring-blue-500"
                                />
                                <span className="text-sm text-white">Email</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={config.takeover.autoTakeoverChannels.includes('whatsapp')}
                                    onChange={(e) => {
                                        const channels = e.target.checked
                                            ? [...config.takeover.autoTakeoverChannels, 'whatsapp']
                                            : config.takeover.autoTakeoverChannels.filter(c => c !== 'whatsapp');
                                        updateConfig({ takeover: { ...config.takeover, autoTakeoverChannels: channels as any } });
                                    }}
                                    className="w-4 h-4 rounded border-[#333] bg-[#0d0d0d] text-blue-500 focus:ring-blue-500"
                                />
                                <span className="text-sm text-white">WhatsApp</span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            {/* Response Behavior */}
            <div className="bg-[#111] rounded-2xl p-6 border border-[#222]">
                <div className="flex items-center gap-2 mb-4">
                    <MessageSquare className="text-green-400" size={20} />
                    <h2 className="text-lg font-semibold text-white">Response Behavior</h2>
                </div>

                <div className="space-y-4">
                    {/* Response Tone */}
                    <div className="p-4 bg-[#1a1a1a] rounded-lg">
                        <label className="text-sm font-medium text-white block mb-2">Response Tone</label>
                        <select
                            value={config.behavior.tone}
                            onChange={(e) => updateConfig({
                                behavior: { ...config.behavior, tone: e.target.value as any }
                            })}
                            className="w-full px-3 py-2 bg-[#0d0d0d] border border-[#333] rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
                        >
                            <option value="professional">Professional</option>
                            <option value="friendly">Friendly</option>
                            <option value="casual">Casual</option>
                        </select>
                    </div>

                    {/* Max Responses Before Escalation */}
                    <div className="p-4 bg-[#1a1a1a] rounded-lg">
                        <label className="text-sm font-medium text-white block mb-2">Max Responses Before Escalation</label>
                        <input
                            type="number"
                            value={config.behavior.maxResponsesBeforeEscalation}
                            onChange={(e) => updateConfig({
                                behavior: { ...config.behavior, maxResponsesBeforeEscalation: parseInt(e.target.value) }
                            })}
                            min={1}
                            max={20}
                            className="w-full px-3 py-2 bg-[#0d0d0d] border border-[#333] rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
                        />
                        <p className="text-xs text-gray-500 mt-1">After this many responses, Sebas will escalate to a human</p>
                    </div>
                </div>
            </div>

            {/* Response Templates */}
            <div className="bg-[#111] rounded-2xl p-6 border border-[#222]">
                <div className="flex items-center gap-2 mb-4">
                    <Clock className="text-yellow-400" size={20} />
                    <h2 className="text-lg font-semibold text-white">Response Templates</h2>
                </div>

                <div className="space-y-4">
                    {/* Greeting Template */}
                    <div>
                        <label className="text-sm font-medium text-white block mb-2">Greeting Message</label>
                        <textarea
                            value={config.templates.greeting}
                            onChange={(e) => updateConfig({
                                templates: { ...config.templates, greeting: e.target.value }
                            })}
                            className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#333] rounded-lg text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 resize-none"
                            rows={2}
                        />
                    </div>

                    {/* Follow-up Template */}
                    <div>
                        <label className="text-sm font-medium text-white block mb-2">Follow-up Message</label>
                        <textarea
                            value={config.templates.followUp}
                            onChange={(e) => updateConfig({
                                templates: { ...config.templates, followUp: e.target.value }
                            })}
                            className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#333] rounded-lg text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 resize-none"
                            rows={2}
                        />
                    </div>

                    <p className="text-xs text-gray-500">
                        Available variables: {"{{name}}"}, {"{{company}}"}, {"{{topic}}"}
                    </p>
                </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end">
                <button
                    onClick={handleSave}
                    className="flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-400 text-white rounded-lg transition-colors font-medium"
                >
                    <Save size={18} />
                    Save Configuration
                </button>
            </div>
        </div>
    );
}
