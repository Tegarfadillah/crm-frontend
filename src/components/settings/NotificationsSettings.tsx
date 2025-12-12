import { useState } from "react";
import { Mail, Bell, MessageSquare } from "lucide-react";

export function NotificationsSettings() {
    const [preferences, setPreferences] = useState({
        email_leads: true,
        email_tasks: false,
        push_leads: true,
        push_mentions: true,
        slack_reports: true
    });

    const toggle = (key: keyof typeof preferences) => {
        setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="space-y-6">
            <div className="bg-[#111] rounded-2xl p-6 border border-[#222]">
                <h2 className="text-lg font-semibold text-white mb-6">Notification Channels</h2>

                <div className="space-y-6">
                    {/* Email */}
                    <div className="flex items-start gap-4 pb-6 border-b border-[#222]">
                        <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                            <Mail size={20} />
                        </div>
                        <div className="flex-1 space-y-4">
                            <div>
                                <h3 className="font-medium text-white">Email Notifications</h3>
                                <p className="text-sm text-gray-400">Receive updates directly to your inbox</p>
                            </div>
                            <div className="space-y-3">
                                <label className="flex items-center justify-between cursor-pointer">
                                    <span className="text-sm text-gray-300">New Leads</span>
                                    <input
                                        type="checkbox"
                                        checked={preferences.email_leads}
                                        onChange={() => toggle('email_leads')}
                                        className="accent-blue-500 w-4 h-4"
                                    />
                                </label>
                                <label className="flex items-center justify-between cursor-pointer">
                                    <span className="text-sm text-gray-300">Task Reminders</span>
                                    <input
                                        type="checkbox"
                                        checked={preferences.email_tasks}
                                        onChange={() => toggle('email_tasks')}
                                        className="accent-blue-500 w-4 h-4"
                                    />
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Push */}
                    <div className="flex items-start gap-4 pb-6 border-b border-[#222]">
                        <div className="p-2 bg-purple-500/10 rounded-lg text-purple-500">
                            <Bell size={20} />
                        </div>
                        <div className="flex-1 space-y-4">
                            <div>
                                <h3 className="font-medium text-white">Push Notifications</h3>
                                <p className="text-sm text-gray-400">Real-time alerts on your device</p>
                            </div>
                            <div className="space-y-3">
                                <label className="flex items-center justify-between cursor-pointer">
                                    <span className="text-sm text-gray-300">New Leads Assigned</span>
                                    <input
                                        type="checkbox"
                                        checked={preferences.push_leads}
                                        onChange={() => toggle('push_leads')}
                                        className="accent-blue-500 w-4 h-4"
                                    />
                                </label>
                                <label className="flex items-center justify-between cursor-pointer">
                                    <span className="text-sm text-gray-300">Mentions & Comments</span>
                                    <input
                                        type="checkbox"
                                        checked={preferences.push_mentions}
                                        onChange={() => toggle('push_mentions')}
                                        className="accent-blue-500 w-4 h-4"
                                    />
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Slack */}
                    <div className="flex items-start gap-4">
                        <div className="p-2 bg-green-500/10 rounded-lg text-green-500">
                            <MessageSquare size={20} />
                        </div>
                        <div className="flex-1 space-y-4">
                            <div>
                                <h3 className="font-medium text-white">Slack Integration</h3>
                                <p className="text-sm text-gray-400">Post updates to configured channels</p>
                            </div>
                            <div className="space-y-3">
                                <label className="flex items-center justify-between cursor-pointer">
                                    <span className="text-sm text-gray-300">Daily Reports</span>
                                    <input
                                        type="checkbox"
                                        checked={preferences.slack_reports}
                                        onChange={() => toggle('slack_reports')}
                                        className="accent-blue-500 w-4 h-4"
                                    />
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
