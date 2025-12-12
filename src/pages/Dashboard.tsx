import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Calendar, FileText, CheckCircle, Flame, Star, TrendingUp, Filter } from 'lucide-react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { StatsCard } from '@/components/cockpit/StatsCard';
import { LeadCard } from '@/components/cockpit/LeadCard';
import { TaskCard } from '@/components/cockpit/TaskCard';
import { MOCK_LEADS } from '@/data/leads';

// Mock data for today's tasks
const TODAYS_TASKS = [
    {
        id: '1',
        assignee: {
            name: 'Peter Thomas',
            role: 'CEO of Mediapro',
            avatar: 'https://ui-avatars.com/api/?name=Peter+Thomas&background=random',
        },
        title: 'Google Meet Call',
        description: undefined,
        time: '2 pm',
        date: '28.03.2023',
        type: 'meeting' as const,
        status: 'scheduled' as const,
    },
    {
        id: '2',
        assignee: {
            name: 'Alesha Hyberth',
            role: 'CEO of Mediapro',
            avatar: 'https://ui-avatars.com/api/?name=Alesha+Hyberth&background=random',
        },
        title: 'Send Proposal',
        description: 'Amount: $20,000 - Working Proposal',
        time: undefined,
        date: '28.03.2023',
        type: 'task' as const,
        status: 'scheduled' as const,
    },
    {
        id: '3',
        assignee: {
            name: 'Miriam Fannie',
            role: 'Brand Manager at Summit Marketing',
            avatar: 'https://ui-avatars.com/api/?name=Miriam+Fannie&background=random',
        },
        title: 'Google Meet Call',
        description: undefined,
        time: '8 pm',
        date: '28.03.2023',
        type: 'meeting' as const,
        status: 'scheduled' as const,
    },
];

// Historical data for chart (mock data for different time periods)
const MONTHLY_DATA = [
    { period: 'Jan', newLeads: 12, meetings: 8, proposals: 5, deals: 3 },
    { period: 'Feb', newLeads: 15, meetings: 10, proposals: 7, deals: 4 },
    { period: 'Mar', newLeads: 18, meetings: 12, proposals: 8, deals: 5 },
    { period: 'Apr', newLeads: 14, meetings: 9, proposals: 6, deals: 4 },
    { period: 'May', newLeads: 20, meetings: 14, proposals: 10, deals: 6 },
    { period: 'Jun', newLeads: 22, meetings: 16, proposals: 11, deals: 7 },
];

const QUARTERLY_DATA = [
    { period: 'Q1', newLeads: 45, meetings: 30, proposals: 20, deals: 12 },
    { period: 'Q2', newLeads: 56, meetings: 39, proposals: 27, deals: 17 },
    { period: 'Q3', newLeads: 52, meetings: 35, proposals: 24, deals: 15 },
    { period: 'Q4', newLeads: 60, meetings: 42, proposals: 30, deals: 19 },
];

const YEARLY_DATA = [
    { period: '2021', newLeads: 180, meetings: 120, proposals: 80, deals: 48 },
    { period: '2022', newLeads: 210, meetings: 145, proposals: 95, deals: 58 },
    { period: '2023', newLeads: 245, meetings: 168, proposals: 112, deals: 68 },
];

type TaskFilter = 'all' | 'hot' | 'medium' | 'low' | 'today' | 'overdue' | 'completed';
type TimePeriod = 'month' | 'quarter' | 'year';
type LeadStatusFilter = 'all' | 'New Leads' | 'Contacted' | 'Follow Up' | 'Technical Proposal' | 'Sales Proposal' | 'Invoice' | 'Deal';

export function Dashboard() {
    const navigate = useNavigate();
    const [leadsFilter, setLeadsFilter] = useState<LeadStatusFilter>('all');
    const [tasksFilter, setTasksFilter] = useState<TaskFilter>('all');
    const [timePeriod, setTimePeriod] = useState<TimePeriod>('month');

    // Calculate pipeline metrics
    const newLeads = MOCK_LEADS.filter(l => l.status === 'New Leads').length;
    const meetings = TODAYS_TASKS.filter(t => t.type === 'meeting').length;
    const proposals = MOCK_LEADS.filter(l => l.status === 'Technical Proposal' || l.status === 'Sales Proposal').length;
    const deals = MOCK_LEADS.filter(l => l.status === 'Deal').length;

    // Best sales by industry
    const industryStats = MOCK_LEADS
        .filter(l => l.status === 'Deal')
        .reduce((acc, lead) => {
            acc[lead.industry] = (acc[lead.industry] || 0) + (lead.value || 0);
            return acc;
        }, {} as Record<string, number>);

    const topIndustries = Object.entries(industryStats)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 3);

    // Best sales by services (mock data)
    const serviceStats = [
        { name: 'Summon Horizon', revenue: 125000, deals: 8 },
        { name: 'AI Development', revenue: 98000, deals: 6 },
        { name: 'Software Development', revenue: 156000, deals: 12 },
        { name: 'IoT Development', revenue: 87000, deals: 5 },
        { name: 'Security & Surveillance', revenue: 112000, deals: 7 },
        { name: 'Data Analytics & ML', revenue: 143000, deals: 9 },
    ].sort((a, b) => b.revenue - a.revenue);

    // Filter leads based on status
    const filteredLeads = leadsFilter === 'all'
        ? MOCK_LEADS
        : MOCK_LEADS.filter(lead => lead.status === leadsFilter);

    // Get chart data based on time period
    const chartData = timePeriod === 'month' ? MONTHLY_DATA : timePeriod === 'quarter' ? QUARTERLY_DATA : YEARLY_DATA;

    // Filter buttons for leads section
    const filterButtons = [
        { id: 'all', label: 'All', icon: null },
        { id: 'New Leads', label: 'New Leads', icon: Users },
        { id: 'Contacted', label: 'Contacted', icon: CheckCircle },
        { id: 'Follow Up', label: 'Follow Up', icon: Calendar },
        { id: 'Technical Proposal', label: 'Technical Proposal', icon: FileText },
        { id: 'Sales Proposal', label: 'Sales Proposal', icon: Star },
        { id: 'Invoice', label: 'Invoice', icon: TrendingUp },
        { id: 'Deal', label: 'Deal', icon: Flame },
    ];

    const taskFilterButtons: { id: TaskFilter; label: string }[] = [
        { id: 'all', label: 'All' },
        { id: 'hot', label: 'Hot' },
        { id: 'today', label: 'Due Today' },
        { id: 'overdue', label: 'Overdue' },
        { id: 'completed', label: 'Completed' },
    ];

    const formatIDR = (value: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(value);
    };

    return (
        <div className="p-6 space-y-6 bg-[#0d0d0d] min-h-screen">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-white mb-1">Cockpit</h1>
                    <p className="text-sm text-gray-500">Your command center</p>
                </div>
            </div>

            {/* Top Pipeline Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <StatsCard
                    icon={Users}
                    label="New Leads"
                    value={newLeads}
                    badge={{ text: `+${Math.round(newLeads * 0.2)}`, color: 'green' }}
                />
                <StatsCard
                    icon={Calendar}
                    label="Meetings"
                    value={meetings}
                    badge={{ text: `${meetings}`, color: 'blue' }}
                />
                <StatsCard
                    icon={FileText}
                    label="Proposal"
                    value={proposals}
                />
                <StatsCard
                    icon={CheckCircle}
                    label="Deal"
                    value={deals}
                    badge={{ text: `+${Math.round(deals * 0.25)}`, color: 'green' }}
                />
            </div>

            {/* Historical Performance Chart */}
            <div className="bg-[#111] p-6 rounded-xl border border-[#222]">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold text-white">Performance Tracking</h2>
                    <div className="flex gap-2">
                        {(['month', 'quarter', 'year'] as TimePeriod[]).map((period) => (
                            <button
                                key={period}
                                onClick={() => setTimePeriod(period)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all capitalize ${timePeriod === period
                                    ? 'bg-white text-black'
                                    : 'bg-[#1a1a1a] text-gray-400 border border-[#333] hover:border-[#444]'
                                    }`}
                            >
                                {period}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272A" />
                            <XAxis
                                dataKey="period"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#A1A1AA', fontSize: 12 }}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#A1A1AA', fontSize: 12 }}
                            />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#161616', borderColor: '#2A2A2A', color: '#FFFFFF' }}
                                itemStyle={{ color: '#FFFFFF' }}
                            />
                            <Line type="monotone" dataKey="newLeads" stroke="#3B82F6" strokeWidth={2} name="New Leads" />
                            <Line type="monotone" dataKey="meetings" stroke="#10B981" strokeWidth={2} name="Meetings" />
                            <Line type="monotone" dataKey="proposals" stroke="#F59E0B" strokeWidth={2} name="Proposals" />
                            <Line type="monotone" dataKey="deals" stroke="#8B5CF6" strokeWidth={2} name="Deals" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-6 mt-4 pt-4 border-t border-[#222]">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-blue-500" />
                        <span className="text-sm text-gray-400">New Leads</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                        <span className="text-sm text-gray-400">Meetings</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-amber-500" />
                        <span className="text-sm text-gray-400">Proposals</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-purple-500" />
                        <span className="text-sm text-gray-400">Deals</span>
                    </div>
                </div>
            </div>

            {/* Achievement Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Best Sales by Industry */}
                <div className="bg-[#111] p-6 rounded-xl border border-[#222]">
                    <h2 className="text-lg font-bold text-white mb-4">Best Sales by Industry</h2>
                    <div className="space-y-4">
                        {topIndustries.map(([industry, revenue], index) => (
                            <div key={industry} className="flex items-center justify-between p-3 bg-[#1a1a1a] rounded-lg border border-[#222]">
                                <div className="flex items-center gap-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${index === 0 ? 'bg-yellow-500/20 text-yellow-400' :
                                        index === 1 ? 'bg-gray-400/20 text-gray-300' :
                                            'bg-orange-600/20 text-orange-400'
                                        }`}>
                                        #{index + 1}
                                    </div>
                                    <span className="text-white font-medium">{industry}</span>
                                </div>
                                <span className="text-green-400 font-semibold">{formatIDR(revenue)}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Best Sales by Services */}
                <div className="bg-[#111] p-6 rounded-xl border border-[#222]">
                    <h2 className="text-lg font-bold text-white mb-4">Best Sales by Services</h2>
                    <div className="space-y-3">
                        {serviceStats.slice(0, 3).map((service, index) => (
                            <div key={service.name} className="flex items-center justify-between p-3 bg-[#1a1a1a] rounded-lg border border-[#222]">
                                <div className="flex items-center gap-3 flex-1 min-w-0">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${index === 0 ? 'bg-yellow-500/20 text-yellow-400' :
                                        index === 1 ? 'bg-gray-400/20 text-gray-300' :
                                            'bg-orange-600/20 text-orange-400'
                                        }`}>
                                        #{index + 1}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-white font-medium truncate">{service.name}</p>
                                        <p className="text-xs text-gray-500">{service.deals} deals</p>
                                    </div>
                                </div>
                                <span className="text-green-400 font-semibold text-sm">{formatIDR(service.revenue)}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* New Leads Section */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <h2 className="text-lg font-bold text-white">Leads</h2>
                        <span className="px-2 py-1 bg-[#1a1a1a] border border-[#333] rounded text-xs text-gray-400">
                            {MOCK_LEADS.length} Leads
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="p-2 bg-[#111] border border-[#222] hover:border-[#333] rounded-lg transition-colors">
                            <Filter size={16} className="text-gray-400" />
                        </button>
                    </div>
                </div>

                {/* Filter Buttons */}
                <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                    {filterButtons.map((filter) => (
                        <button
                            key={filter.id}
                            onClick={() => setLeadsFilter(filter.id as LeadStatusFilter)}
                            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${leadsFilter === filter.id
                                ? 'bg-white text-black'
                                : 'bg-[#1a1a1a] text-gray-400 border border-[#333] hover:border-[#444]'
                                }`}
                        >
                            {filter.icon && <filter.icon size={12} />}
                            {filter.label}
                        </button>
                    ))}
                </div>

                {/* Leads Cards - Horizontal Scroll */}
                <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                    {filteredLeads.map((lead) => (
                        <LeadCard key={lead.id} {...lead} onClick={() => navigate(`/leads/${lead.id}`)} />
                    ))}
                </div>
            </div>

            {/* Today's Tasks Section */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <h2 className="text-lg font-bold text-white">Your Days Tasks</h2>
                        <span className="px-2 py-1 bg-[#1a1a1a] border border-[#333] rounded text-xs text-gray-400">
                            {TODAYS_TASKS.length} Tasks
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="p-2 bg-[#111] border border-[#222] hover:border-[#333] rounded-lg transition-colors">
                            <Filter size={16} className="text-gray-400" />
                        </button>
                    </div>
                </div>

                {/* Task Filter Buttons */}
                <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                    {taskFilterButtons.map((filter) => (
                        <button
                            key={filter.id}
                            onClick={() => setTasksFilter(filter.id)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${tasksFilter === filter.id
                                ? 'bg-white text-black'
                                : 'bg-[#1a1a1a] text-gray-400 border border-[#333] hover:border-[#444]'
                                }`}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>

                {/* Task Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {TODAYS_TASKS.map((task) => (
                        <TaskCard key={task.id} {...task} onAction={() => navigate('/tasks')} />
                    ))}
                </div>
            </div>
        </div>
    );
}
