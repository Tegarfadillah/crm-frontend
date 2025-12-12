import { useState } from 'react';
import { GraduationCap, PlayCircle, BookOpen, ChevronRight, X } from 'lucide-react';

interface Guide {
    id: string;
    title: string;
    description: string;
    duration: string;
    category: 'getting-started' | 'features' | 'tips';
}

const GUIDES: Guide[] = [
    {
        id: '1',
        title: 'Welcome to CRM Platform',
        description: 'A quick tour of the main features and navigation.',
        duration: '2 min',
        category: 'getting-started'
    },
    {
        id: '2',
        title: 'How to Create a Lead',
        description: 'Learn the different ways to capture and add leads.',
        duration: '3 min',
        category: 'features'
    },
    {
        id: '3',
        title: 'Managing Your Pipeline',
        description: 'Best practices for moving deals through stages.',
        duration: '4 min',
        category: 'features'
    },
    {
        id: '4',
        title: 'Inbox & Communication',
        description: 'Master the omnichannel inbox for better engagement.',
        duration: '3 min',
        category: 'features'
    },
    {
        id: '5',
        title: 'Sales Analytics 101',
        description: 'Understanding your dashboard metrics.',
        duration: '5 min',
        category: 'tips'
    }
];

interface AssistantGuideProps {
    title?: string;
}

export function AssistantGuide({ title = "Assistant" }: AssistantGuideProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [activeCategory, setActiveCategory] = useState<'all' | 'getting-started' | 'features' | 'tips'>('all');

    const filteredGuides = activeCategory === 'all'
        ? GUIDES
        : GUIDES.filter(g => g.category === activeCategory);

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black text-white hover:bg-gray-800 transition-colors shadow-sm"
            >
                <GraduationCap size={16} />
                <span className="text-sm font-medium">{title}</span>
            </button>

            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[80vh]">
                        {/* Header */}
                        <div className="p-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white flex justify-between items-start">
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                                        <GraduationCap size={24} />
                                    </div>
                                    <h2 className="text-2xl font-bold">CRM Assistant</h2>
                                </div>
                                <p className="text-blue-100 max-w-md">
                                    Your personal guide to mastering the platform. Select a topic below to get started.
                                </p>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-2 hover:bg-white/20 rounded-full transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex flex-1 overflow-hidden">
                            {/* Sidebar Categories */}
                            <div className="w-48 bg-gray-50 border-r border-gray-100 p-4 space-y-1">
                                <button
                                    onClick={() => setActiveCategory('all')}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeCategory === 'all' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:bg-gray-100'
                                        }`}
                                >
                                    All Guides
                                </button>
                                <button
                                    onClick={() => setActiveCategory('getting-started')}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeCategory === 'getting-started' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:bg-gray-100'
                                        }`}
                                >
                                    Getting Started
                                </button>
                                <button
                                    onClick={() => setActiveCategory('features')}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeCategory === 'features' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:bg-gray-100'
                                        }`}
                                >
                                    Features
                                </button>
                                <button
                                    onClick={() => setActiveCategory('tips')}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeCategory === 'tips' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:bg-gray-100'
                                        }`}
                                >
                                    Pro Tips
                                </button>
                            </div>

                            {/* Guide List */}
                            <div className="flex-1 overflow-y-auto p-6">
                                <div className="space-y-4">
                                    {filteredGuides.map((guide) => (
                                        <div
                                            key={guide.id}
                                            className="group p-4 border border-gray-100 rounded-xl hover:border-blue-200 hover:shadow-md transition-all cursor-pointer bg-white"
                                        >
                                            <div className="flex justify-between items-start">
                                                <div className="flex gap-4">
                                                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                                        <PlayCircle size={20} />
                                                    </div>
                                                    <div>
                                                        <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                                                            {guide.title}
                                                        </h3>
                                                        <p className="text-sm text-gray-500 mt-1">
                                                            {guide.description}
                                                        </p>
                                                        <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
                                                            <BookOpen size={12} />
                                                            <span>{guide.duration} read</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <ChevronRight size={16} className="text-gray-300 group-hover:text-blue-500 transition-colors" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
