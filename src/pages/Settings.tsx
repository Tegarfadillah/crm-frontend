import { useState } from 'react';
import { Settings as SettingsIcon, Bot, Bell, User, Shield } from 'lucide-react';
import { SebasConfiguration } from '@/components/settings/SebasConfiguration';
import { GeneralSettings } from '@/components/settings/GeneralSettings';
import { NotificationsSettings } from '@/components/settings/NotificationsSettings';
import { ProfileSettings } from '@/components/settings/ProfileSettings';
import { SecuritySettings } from '@/components/settings/SecuritySettings';

type SettingsTab = 'sebas' | 'general' | 'notifications' | 'profile' | 'security';

export function Settings() {
    const [activeTab, setActiveTab] = useState<SettingsTab>('sebas');

    const tabs = [
        { id: 'sebas' as const, label: 'Sebas AI', icon: Bot },
        { id: 'general' as const, label: 'General', icon: SettingsIcon },
        { id: 'notifications' as const, label: 'Notifications', icon: Bell },
        { id: 'profile' as const, label: 'Profile', icon: User },
        { id: 'security' as const, label: 'Security', icon: Shield },
    ];

    return (
        <div className="min-h-screen bg-[#0d0d0d] p-6 text-white animate-in fade-in duration-300">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-2xl font-bold flex items-center gap-2">
                        <SettingsIcon />
                        Settings
                    </h1>
                    <p className="text-sm text-gray-400 mt-1">Manage your CRM preferences and configurations</p>
                </div>

                {/* Tabs + Content */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Sidebar Tabs */}
                    <div className="lg:col-span-1">
                        <div className="bg-[#111] rounded-2xl p-4 border border-[#222]">
                            <nav className="space-y-1">
                                {tabs.map(tab => {
                                    const Icon = tab.icon;
                                    return (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === tab.id
                                                ? 'bg-blue-600 text-white'
                                                : 'text-gray-400 hover:text-white hover:bg-[#1a1a1a]'
                                                }`}
                                        >
                                            <Icon size={18} />
                                            {tab.label}
                                        </button>
                                    );
                                })}
                            </nav>
                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="lg:col-span-3">
                        {activeTab === 'sebas' && <SebasConfiguration />}
                        {activeTab === 'general' && <GeneralSettings />}
                        {activeTab === 'notifications' && <NotificationsSettings />}
                        {activeTab === 'profile' && <ProfileSettings />}
                        {activeTab === 'security' && <SecuritySettings />}
                    </div>
                </div>
            </div>
        </div>
    );
}

