import { useMemo } from "react";
import { useWorkspace } from "@/contexts/WorkspaceContext";
import { calculateSalesMetrics, calculateTeamPerformance } from "@/utils/analyticsEngine";
import type { PipelineLead } from "@/types/pipeline";
import { TrendingUp, TrendingDown, MoreHorizontal, Calendar as CalendarIcon, DollarSign, Users, Clock } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { SalesRepPerformance } from '@/components/analytics/SalesRepPerformance';

// Pastel Colors: Mint, Soft Blue, Amber, Rose, Lavender
const COLORS = ['#6EE7B7', '#93C5FD', '#FCD34D', '#FDA4AF', '#C4B5FD'];

export function SalesAnalytics() {
    const { currentWorkspace } = useWorkspace();

    // Load pipeline leads
    const pipelineLeads = useMemo(() => {
        const stored = localStorage.getItem("crm_pipeline_leads");
        const allLeads: PipelineLead[] = stored ? JSON.parse(stored) : [];
        return currentWorkspace
            ? allLeads.filter(l => l.workspaceId === currentWorkspace.id || (!l.workspaceId && currentWorkspace.id === 'ws-default'))
            : [];
    }, [currentWorkspace]);

    const metrics = useMemo(() => calculateSalesMetrics(pipelineLeads), [pipelineLeads]);
    const teamPerformance = useMemo(() => calculateTeamPerformance(pipelineLeads), [pipelineLeads]);

    // Prepare chart data
    const funnelData = [
        { name: 'Qualified', value: metrics.leadsByStage['Qualification'] || 0 },
        { name: 'Meetings', value: metrics.leadsByStage['Meeting Scheduled'] || 0 },
        { name: 'Proposal', value: metrics.leadsByStage['Proposal'] || 0 },
        { name: 'Negotiation', value: metrics.leadsByStage['Negotiation'] || 0 },
        { name: 'Deal', value: metrics.leadsByStage['Closed Won'] || 0 },
    ];

    const formatIDR = (value: number) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);
    }

    // Mock Sales Target Data
    const salesTarget = 500000000; // 500M IDR
    const currentSales = metrics.totalRevenue;
    const targetPercentage = Math.min(100, Math.round((currentSales / salesTarget) * 100));

    return (
        <div className="p-8 max-w-[1600px] mx-auto space-y-6 bg-background min-h-screen font-sans text-primary">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-primary">Sales Analytics</h1>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-surface border border-border rounded-lg text-sm font-medium text-secondary hover:bg-surface-hover hover:text-primary transition-colors">
                        <CalendarIcon size={16} /> Last Month
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-surface border border-border rounded-lg text-sm font-medium text-secondary hover:bg-surface-hover hover:text-primary transition-colors">
                        Quarterly
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-surface border border-border rounded-lg text-sm font-medium text-secondary hover:bg-surface-hover hover:text-primary transition-colors">
                        Annually
                    </button>
                </div>
            </div>

            {/* Top Row Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Active Deals - Featured Card */}
                <div className="bg-gradient-to-br from-surface to-surface-hover rounded-2xl p-6 border border-border relative overflow-hidden shadow-lg group hover:border-accent/30 transition-all">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-accent/10 rounded-full">
                            <DollarSign size={20} className="text-accent" />
                        </div>
                        <MoreHorizontal size={20} className="text-secondary hover:text-primary cursor-pointer" />
                    </div>
                    <p className="text-sm text-secondary mb-1">Active Deals</p>
                    <h2 className="text-3xl font-bold mb-4 text-primary">{formatIDR(metrics.projectValueOnProcess)}</h2>
                    <div className="flex items-center gap-2 text-sm">
                        <span className="flex items-center text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full">
                            <TrendingUp size={14} className="mr-1" /> 64%
                        </span>
                        <span className="text-secondary">vs last month</span>
                    </div>
                </div>

                {/* Average Value */}
                <div className="bg-surface rounded-2xl p-6 border border-border shadow-sm hover:border-accent/20 transition-colors">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-purple-500/10 rounded-full">
                            <TrendingUp size={20} className="text-purple-400" />
                        </div>
                        <MoreHorizontal size={20} className="text-secondary hover:text-primary cursor-pointer" />
                    </div>
                    <p className="text-sm text-secondary mb-1">Average Value</p>
                    <h2 className="text-3xl font-bold mb-4 text-primary">{formatIDR(metrics.avgDealSize)}</h2>
                    <div className="flex items-center gap-2 text-sm">
                        <span className="flex items-center text-red-400 bg-red-400/10 px-2 py-0.5 rounded-full">
                            <TrendingDown size={14} className="mr-1" /> 32%
                        </span>
                        <span className="text-secondary">vs last month</span>
                    </div>
                </div>

                {/* Active Pipeline Leads */}
                <div className="bg-surface rounded-2xl p-6 border border-border shadow-sm hover:border-accent/20 transition-colors">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-blue-500/10 rounded-full">
                            <Users size={20} className="text-blue-400" />
                        </div>
                        <MoreHorizontal size={20} className="text-secondary hover:text-primary cursor-pointer" />
                    </div>
                    <p className="text-sm text-secondary mb-1">Active Pipeline Leads</p>
                    <h2 className="text-3xl font-bold mb-4 text-primary">{pipelineLeads.length}</h2>
                    <div className="flex items-center gap-2 text-sm">
                        <span className="flex items-center text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full">
                            <TrendingUp size={14} className="mr-1" /> 64%
                        </span>
                        <span className="text-secondary">vs last month</span>
                    </div>
                </div>
            </div>

            {/* Middle Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Pipeline Analytics (Funnel) */}
                <div className="lg:col-span-2 bg-surface rounded-2xl p-6 border border-border shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-primary">Pipeline Analytics</h3>
                        <div className="flex gap-2">
                            <button className="px-3 py-1 text-xs font-medium border border-border rounded-md text-secondary hover:text-primary hover:bg-surface-hover transition-colors">Owner</button>
                            <button className="px-3 py-1 text-xs font-medium border border-border rounded-md text-secondary hover:text-primary hover:bg-surface-hover transition-colors">Filter</button>
                            <button className="px-3 py-1 text-xs font-medium border border-border rounded-md text-secondary hover:text-primary hover:bg-surface-hover transition-colors">Setting</button>
                        </div>
                    </div>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={funnelData} barSize={40}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272A" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#A1A1AA', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#A1A1AA', fontSize: 12 }} />
                                <Tooltip
                                    cursor={{ fill: 'transparent' }}
                                    contentStyle={{ backgroundColor: '#161616', borderColor: '#2A2A2A', color: '#FFFFFF', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.5)' }}
                                    itemStyle={{ color: '#FFFFFF' }}
                                />
                                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                                    {funnelData.map((_, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Sales Performance per Sales Representative & Sales Target */}
                <div className="space-y-6">
                    {/* Sales Performance per Sales Representative */}
                    <div className="bg-surface rounded-2xl p-6 border border-border shadow-sm">
                        <h3 className="text-sm font-bold text-primary mb-4">Sales Performance</h3>
                        <div className="space-y-4 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
                            {teamPerformance.map((rep) => (
                                <div key={rep.salesRepId} className="flex items-center justify-between border-b border-border pb-2 last:border-0 last:pb-0">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-surface-hover flex items-center justify-center text-xs font-bold text-secondary border border-border">
                                            {rep.salesRepName.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-primary">{rep.salesRepName}</p>
                                            <p className="text-[10px] text-secondary flex gap-2">
                                                <span>{rep.contacted} Leads</span>
                                                <span>•</span>
                                                <span>{rep.meetings} Mtgs</span>
                                                <span>•</span>
                                                <span className="text-primary font-medium">{rep.dealsClosed} Deals</span>
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs font-medium text-green-400">{formatIDR(rep.revenueGenerated)}</p>
                                        <div className="flex items-center gap-1 justify-end text-[10px] text-secondary">
                                            <Clock size={10} />
                                            {rep.avgClosingTime.toFixed(0)}d
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {teamPerformance.length === 0 && (
                                <p className="text-xs text-center text-secondary py-4">No performance data available.</p>
                            )}
                        </div>
                    </div>

                    {/* Sales Target */}
                    <div className="bg-surface rounded-2xl p-6 border border-border shadow-sm h-[200px] relative">
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="text-sm font-bold text-primary">Sales Target</h3>
                            <button className="text-xs text-secondary border border-border px-2 py-1 rounded hover:bg-surface-hover hover:text-primary transition-colors">See all</button>
                        </div>
                        <div className="h-32 flex items-center justify-center relative">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={[{ value: targetPercentage }, { value: 100 - targetPercentage }]}
                                        cx="50%"
                                        cy="80%"
                                        startAngle={180}
                                        endAngle={0}
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={0}
                                        dataKey="value"
                                        stroke="none"
                                    >
                                        <Cell fill="#8B5CF6" />
                                        <Cell fill="#27272A" />
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute bottom-4 text-center">
                                <span className="text-2xl font-bold text-primary">{targetPercentage}%</span>
                            </div>
                        </div>
                        <div className="flex justify-between text-xs text-secondary mt-[-20px]">
                            <span>{formatIDR(currentSales)}</span>
                            <span>Goal {formatIDR(salesTarget)}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 gap-6">
                {/* Sales Representative Performance */}
                <SalesRepPerformance />
            </div>
        </div>
    );
}
