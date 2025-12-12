import { useState } from 'react';
import { Bell, Check, User, Calendar, MessageSquare } from 'lucide-react';

interface Notification {
    id: string;
    type: 'lead' | 'task' | 'mention';
    title: string;
    description: string;
    time: string;
    read: boolean;
}

const MOCK_NOTIFICATIONS: Notification[] = [
    {
        id: '1',
        type: 'lead',
        title: 'New Lead Captured',
        description: 'Sarah Miller from TechCorp was captured via website.',
        time: '2 min ago',
        read: false
    },
    {
        id: '2',
        type: 'task',
        title: 'Task Due Soon',
        description: 'Follow up with John Doe regarding the proposal.',
        time: '1 hour ago',
        read: false
    },
    {
        id: '3',
        type: 'mention',
        title: 'New Mention',
        description: 'Alex mentioned you in "Q4 Sales Strategy".',
        time: '3 hours ago',
        read: true
    },
    {
        id: '4',
        type: 'lead',
        title: 'Lead Status Update',
        description: 'Michael Chang moved to "Negotiation" stage.',
        time: '5 hours ago',
        read: true
    }
];

export function NotificationPopover() {
    const [isOpen, setIsOpen] = useState(false);
    const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

    const unreadCount = notifications.filter(n => !n.read).length;

    const handleMarkAllRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
    };

    const getIcon = (type: Notification['type']) => {
        switch (type) {
            case 'lead': return <User size={16} className="text-blue-600" />;
            case 'task': return <Calendar size={16} className="text-orange-600" />;
            case 'mention': return <MessageSquare size={16} className="text-purple-600" />;
        }
    };

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-2 text-gray-500 hover:text-gray-900 transition-colors rounded-full hover:bg-gray-100"
            >
                <Bell size={20} />
                {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
                )}
            </button>

            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 z-40"
                        onClick={() => setIsOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-100 z-50 overflow-hidden">
                        <div className="p-4 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                            <h3 className="font-semibold text-gray-900">Notifications</h3>
                            {unreadCount > 0 && (
                                <button
                                    onClick={handleMarkAllRead}
                                    className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
                                >
                                    <Check size={12} /> Mark all read
                                </button>
                            )}
                        </div>
                        <div className="max-h-[400px] overflow-y-auto">
                            {notifications.length > 0 ? (
                                notifications.map((notification) => (
                                    <div
                                        key={notification.id}
                                        className={`p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer ${!notification.read ? 'bg-blue-50/30' : ''
                                            }`}
                                    >
                                        <div className="flex gap-3">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${notification.type === 'lead' ? 'bg-blue-100' :
                                                    notification.type === 'task' ? 'bg-orange-100' : 'bg-purple-100'
                                                }`}>
                                                {getIcon(notification.type)}
                                            </div>
                                            <div>
                                                <p className={`text-sm ${!notification.read ? 'font-semibold text-gray-900' : 'font-medium text-gray-700'}`}>
                                                    {notification.title}
                                                </p>
                                                <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">
                                                    {notification.description}
                                                </p>
                                                <p className="text-[10px] text-gray-400 mt-1">
                                                    {notification.time}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="p-8 text-center text-gray-500 text-sm">
                                    No notifications
                                </div>
                            )}
                        </div>
                        <div className="p-2 border-t border-gray-50 bg-gray-50/50 text-center">
                            <button className="text-xs text-gray-500 hover:text-gray-900 font-medium">
                                View all notifications
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
