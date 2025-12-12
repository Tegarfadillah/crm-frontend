import { useState } from 'react';
import { Trophy, Calendar, FileText, DollarSign, ChevronRight, Award, Target, Briefcase } from 'lucide-react';

interface ClientProject {
    id: string;
    clientName: string;
    projectName: string;
    amount: number;
    status: 'active' | 'completed' | 'pending';
    startDate: string;
}

interface SalesRepPerformance {
    id: string;
    name: string;
    avatar?: string;
    meetingsHeld: number;
    proposalsSent: number;
    deals: number;
    invoiceValue: number;
    conversionRate: number;
    avgDealSize: number;
    rank: number;
    projectsHandled: ClientProject[];
}

// Mock data for sales representatives
const SALES_REPS_DATA: SalesRepPerformance[] = [
    {
        id: '1',
        name: 'Tegar Fadillah',
        meetingsHeld: 45,
        proposalsSent: 32,
        deals: 18,
        invoiceValue: 450000000,
        conversionRate: 56.3,
        avgDealSize: 25000000,
        rank: 1,
        projectsHandled: [
            {
                id: 'p1',
                clientName: 'PT Maju Jaya',
                projectName: 'ERP System Implementation',
                amount: 75000000,
                status: 'active',
                startDate: '2025-11-15',
            },
            {
                id: 'p2',
                clientName: 'CV Berkah Makmur',
                projectName: 'Website Development',
                amount: 45000000,
                status: 'completed',
                startDate: '2025-10-01',
            },
            {
                id: 'p3',
                clientName: 'PT Digital Nusantara',
                projectName: 'Mobile App Development',
                amount: 120000000,
                status: 'active',
                startDate: '2025-11-20',
            },
            {
                id: 'p4',
                clientName: 'UD Sejahtera',
                projectName: 'CRM Integration',
                amount: 35000000,
                status: 'completed',
                startDate: '2025-09-10',
            },
            {
                id: 'p5',
                clientName: 'PT Global Tech',
                projectName: 'Cloud Migration',
                amount: 90000000,
                status: 'pending',
                startDate: '2025-12-01',
            },
        ],
    },
    {
        id: '2',
        name: 'Sarah Smith',
        meetingsHeld: 38,
        proposalsSent: 28,
        deals: 14,
        invoiceValue: 385000000,
        conversionRate: 50.0,
        avgDealSize: 27500000,
        rank: 2,
        projectsHandled: [
            {
                id: 'p6',
                clientName: 'PT Teknologi Maju',
                projectName: 'Data Analytics Platform',
                amount: 95000000,
                status: 'active',
                startDate: '2025-10-20',
            },
            {
                id: 'p7',
                clientName: 'CV Mandiri Sejahtera',
                projectName: 'E-commerce Platform',
                amount: 68000000,
                status: 'completed',
                startDate: '2025-09-05',
            },
            {
                id: 'p8',
                clientName: 'PT Sentosa Group',
                projectName: 'Inventory Management System',
                amount: 52000000,
                status: 'active',
                startDate: '2025-11-10',
            },
        ],
    },
    {
        id: '3',
        name: 'John Doe',
        meetingsHeld: 42,
        proposalsSent: 25,
        deals: 12,
        invoiceValue: 320000000,
        conversionRate: 48.0,
        avgDealSize: 26666666,
        rank: 3,
        projectsHandled: [
            {
                id: 'p9',
                clientName: 'PT Mitra Usaha',
                projectName: 'HR Management System',
                amount: 55000000,
                status: 'active',
                startDate: '2025-11-01',
            },
            {
                id: 'p10',
                clientName: 'CV Karya Mandiri',
                projectName: 'Business Intelligence Dashboard',
                amount: 42000000,
                status: 'completed',
                startDate: '2025-08-15',
            },
            {
                id: 'p11',
                clientName: 'PT Indo Dynamics',
                projectName: 'Supply Chain Optimization',
                amount: 88000000,
                status: 'pending',
                startDate: '2025-12-05',
            },
        ],
    },
    {
        id: '4',
        name: 'Emily Chen',
        meetingsHeld: 35,
        proposalsSent: 20,
        deals: 10,
        invoiceValue: 280000000,
        conversionRate: 50.0,
        avgDealSize: 28000000,
        rank: 4,
        projectsHandled: [
            {
                id: 'p12',
                clientName: 'PT Sukses Bersama',
                projectName: 'Marketing Automation',
                amount: 65000000,
                status: 'active',
                startDate: '2025-10-25',
            },
            {
                id: 'p13',
                clientName: 'CV Bangun Jaya',
                projectName: 'POS System Integration',
                amount: 38000000,
                status: 'completed',
                startDate: '2025-09-20',
            },
        ],
    },
    {
        id: '5',
        name: 'Michael Wong',
        meetingsHeld: 30,
        proposalsSent: 18,
        deals: 8,
        invoiceValue: 220000000,
        conversionRate: 44.4,
        avgDealSize: 27500000,
        rank: 5,
        projectsHandled: [
            {
                id: 'p14',
                clientName: 'PT Prima Nusantara',
                projectName: 'Security System Upgrade',
                amount: 72000000,
                status: 'active',
                startDate: '2025-11-05',
            },
            {
                id: 'p15',
                clientName: 'UD Makmur Jaya',
                projectName: 'Network Infrastructure',
                amount: 48000000,
                status: 'completed',
                startDate: '2025-08-28',
            },
        ],
    },
];

type SortBy = 'rank' | 'meetings' | 'proposals' | 'deals' | 'value';

export function SalesRepPerformance() {
    const [sortBy, setSortBy] = useState<SortBy>('rank');
    const [selectedRep, setSelectedRep] = useState<SalesRepPerformance | null>(null);

    const formatIDR = (value: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(value);
    };

    const sortedReps = [...SALES_REPS_DATA].sort((a, b) => {
        switch (sortBy) {
            case 'meetings':
                return b.meetingsHeld - a.meetingsHeld;
            case 'proposals':
                return b.proposalsSent - a.proposalsSent;
            case 'deals':
                return b.deals - a.deals;
            case 'value':
                return b.invoiceValue - a.invoiceValue;
            default:
                return a.rank - b.rank;
        }
    });

    const getRankBadge = (rank: number) => {
        if (rank === 1) return { bg: 'bg-yellow-500/20', text: 'text-yellow-400', border: 'border-yellow-500/30' };
        if (rank === 2) return { bg: 'bg-gray-400/20', text: 'text-gray-300', border: 'border-gray-400/30' };
        if (rank === 3) return { bg: 'bg-orange-600/20', text: 'text-orange-400', border: 'border-orange-600/30' };
        return { bg: 'bg-[#1a1a1a]', text: 'text-gray-500', border: 'border-[#333]' };
    };

    return (
        <div className="bg-surface rounded-2xl p-6 border border-border shadow-sm">
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                    <Trophy className="text-yellow-400" size={24} />
                    <h3 className="text-lg font-bold text-primary">Sales Representative Performance</h3>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-xs text-secondary">Sort by:</span>
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as SortBy)}
                        className="px-3 py-1.5 text-xs bg-[#111] border border-[#333] rounded-lg text-white focus:outline-none focus:border-accent"
                    >
                        <option value="rank">Overall Rank</option>
                        <option value="meetings">Meetings Held</option>
                        <option value="proposals">Proposals Sent</option>
                        <option value="deals">Deals Closed</option>
                        <option value="value">Invoice Value</option>
                    </select>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-secondary uppercase border-b border-border">
                        <tr>
                            <th className="px-4 py-3 font-medium">Rank</th>
                            <th className="px-4 py-3 font-medium">Sales Representative</th>
                            <th className="px-4 py-3 font-medium text-center">Meetings Held</th>
                            <th className="px-4 py-3 font-medium text-center">Proposals Sent</th>
                            <th className="px-4 py-3 font-medium text-center">Deals Closed</th>
                            <th className="px-4 py-3 font-medium text-right">Invoice Value</th>
                            <th className="px-4 py-3 font-medium text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedReps.map((rep) => {
                            const badge = getRankBadge(rep.rank);
                            return (
                                <tr
                                    key={rep.id}
                                    className="border-b border-border last:border-0 hover:bg-surface-hover transition-colors"
                                >
                                    <td className="px-4 py-4">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${badge.bg} ${badge.text} border ${badge.border}`}>
                                            #{rep.rank}
                                        </div>
                                    </td>
                                    <td className="px-4 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-[#1a1a1a] border border-[#333] flex items-center justify-center text-sm font-bold text-white overflow-hidden">
                                                {rep.avatar ? (
                                                    <img src={rep.avatar} alt={rep.name} className="w-full h-full object-cover" />
                                                ) : (
                                                    rep.name.charAt(0)
                                                )}
                                            </div>
                                            <div>
                                                <p className="font-medium text-primary">{rep.name}</p>
                                                <p className="text-xs text-secondary">
                                                    {rep.conversionRate}% conversion rate
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4">
                                        <div className="flex items-center justify-center gap-2">
                                            <Calendar size={14} className="text-blue-400" />
                                            <span className="text-white font-medium">{rep.meetingsHeld}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4">
                                        <div className="flex items-center justify-center gap-2">
                                            <FileText size={14} className="text-amber-400" />
                                            <span className="text-white font-medium">{rep.proposalsSent}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4">
                                        <div className="flex items-center justify-center gap-2">
                                            <Trophy size={14} className="text-green-400" />
                                            <span className="text-white font-medium">{rep.deals}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4 text-right">
                                        <div className="flex flex-col items-end">
                                            <span className="text-green-400 font-semibold">
                                                {formatIDR(rep.invoiceValue)}
                                            </span>
                                            <span className="text-[10px] text-secondary">
                                                Avg: {formatIDR(rep.avgDealSize)}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4">
                                        <button
                                            onClick={() => setSelectedRep(rep)}
                                            className="flex items-center gap-1 px-3 py-1.5 bg-blue-500 hover:bg-blue-400 text-white rounded-lg transition-colors text-xs font-medium group"
                                        >
                                            View Profile
                                            <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* Top Performer Insights */}
            <div className="mt-6 p-4 bg-[#1a1a1a] rounded-xl border border-[#333]">
                <div className="flex items-start gap-3">
                    <Award className="text-yellow-400 flex-shrink-0 mt-0.5" size={20} />
                    <div>
                        <h4 className="text-sm font-semibold text-white mb-2">
                            🎯 Insights from Top Performer
                        </h4>
                        <p className="text-xs text-gray-400 leading-relaxed">
                            <strong className="text-white">{SALES_REPS_DATA[0].name}</strong> leads the team with a {SALES_REPS_DATA[0].conversionRate}% conversion rate.
                            Key success factors: High meeting-to-proposal ratio ({Math.round((SALES_REPS_DATA[0].proposalsSent / SALES_REPS_DATA[0].meetingsHeld) * 100)}%),
                            strong deal closure rate, and consistent follow-ups.
                            Average time from first contact to close: 21 days.
                        </p>
                    </div>
                </div>
            </div>

            {/* Profile Modal (simplified inline version) */}
            {selectedRep && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    onClick={() => setSelectedRep(null)}
                >
                    <div
                        className="bg-[#111] rounded-2xl border border-[#333] max-w-2xl w-full max-h-[80vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Profile Header */}
                        <div className="p-6 border-b border-[#333]">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-full bg-[#1a1a1a] border border-[#333] flex items-center justify-center text-2xl font-bold text-white">
                                        {selectedRep.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold text-white">{selectedRep.name}</h2>
                                        <p className="text-sm text-gray-400">Sales Representative</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSelectedRep(null)}
                                    className="text-gray-400 hover:text-white transition-colors"
                                >
                                    ✕
                                </button>
                            </div>
                            <div className="flex items-center gap-4">
                                {getRankBadge(selectedRep.rank) && (
                                    <div className={`px-3 py-1 rounded-full ${getRankBadge(selectedRep.rank).bg} ${getRankBadge(selectedRep.rank).text} border ${getRankBadge(selectedRep.rank).border} text-xs font-semibold`}>
                                        Rank #{selectedRep.rank}
                                    </div>
                                )}
                                <div className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 border border-green-500/30 text-xs font-semibold">
                                    {selectedRep.conversionRate}% Conversion
                                </div>
                            </div>
                        </div>

                        {/* Performance Metrics */}
                        <div className="p-6">
                            <h3 className="text-sm font-bold text-white mb-4">Performance Metrics</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-[#1a1a1a] rounded-lg border border-[#333]">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Calendar size={16} className="text-blue-400" />
                                        <span className="text-xs text-gray-400">Meetings Held</span>
                                    </div>
                                    <p className="text-2xl font-bold text-white">{selectedRep.meetingsHeld}</p>
                                </div>
                                <div className="p-4 bg-[#1a1a1a] rounded-lg border border-[#333]">
                                    <div className="flex items-center gap-2 mb-2">
                                        <FileText size={16} className="text-amber-400" />
                                        <span className="text-xs text-gray-400">Proposals Sent</span>
                                    </div>
                                    <p className="text-2xl font-bold text-white">{selectedRep.proposalsSent}</p>
                                </div>
                                <div className="p-4 bg-[#1a1a1a] rounded-lg border border-[#333]">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Trophy size={16} className="text-green-400" />
                                        <span className="text-xs text-gray-400">Deals Closed</span>
                                    </div>
                                    <p className="text-2xl font-bold text-white">{selectedRep.deals}</p>
                                </div>
                                <div className="p-4 bg-[#1a1a1a] rounded-lg border border-[#333]">
                                    <div className="flex items-center gap-2 mb-2">
                                        <DollarSign size={16} className="text-green-400" />
                                        <span className="text-xs text-gray-400">Total Invoice Value</span>
                                    </div>
                                    <p className="text-lg font-bold text-green-400">{formatIDR(selectedRep.invoiceValue)}</p>
                                </div>
                            </div>

                            {/* Key Statistics */}
                            <div className="mt-6 p-4 bg-[#1a1a1a] rounded-lg border border-[#333]">
                                <h4 className="text-xs font-semibold text-white mb-3">Key Statistics</h4>
                                <div className="space-y-2 text-xs">
                                    <div className="flex justify-between">
                                        <span className="text-gray-400">Average Deal Size</span>
                                        <span className="text-white font-medium">{formatIDR(selectedRep.avgDealSize)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-400">Meeting to Proposal Ratio</span>
                                        <span className="text-white font-medium">
                                            {Math.round((selectedRep.proposalsSent / selectedRep.meetingsHeld) * 100)}%
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-400">Proposal to Deal Ratio</span>
                                        <span className="text-white font-medium">
                                            {Math.round((selectedRep.deals / selectedRep.proposalsSent) * 100)}%
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Success Tips */}
                            <div className="mt-6 p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
                                <div className="flex items-start gap-2">
                                    <Target className="text-blue-400 flex-shrink-0 mt-0.5" size={16} />
                                    <div>
                                        <h4 className="text-xs font-semibold text-blue-400 mb-2">Success Tips</h4>
                                        <ul className="text-xs text-gray-300 space-y-1 list-disc list-inside">
                                            <li>Consistent follow-up increases conversion by 30%</li>
                                            <li>Personalized proposals have 2x better close rate</li>
                                            <li>Quick response time (under 2 hours) boosts engagement</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Client Projects */}
                            <div className="mt-6">
                                <div className="flex items-center gap-2 mb-4">
                                    <Briefcase className="text-accent" size={16} />
                                    <h3 className="text-sm font-bold text-white">Client Projects</h3>
                                    <span className="ml-auto text-xs text-secondary bg-[#1a1a1a] px-2 py-1 rounded-full border border-[#333]">
                                        {selectedRep.projectsHandled.length} {selectedRep.projectsHandled.length === 1 ? 'Project' : 'Projects'}
                                    </span>
                                </div>

                                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                                    {selectedRep.projectsHandled.map((project) => (
                                        <div
                                            key={project.id}
                                            className="p-4 bg-[#1a1a1a] rounded-lg border border-[#333] hover:border-accent/30 transition-all group"
                                        >
                                            <div className="flex items-start justify-between mb-2">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <h4 className="text-sm font-semibold text-white group-hover:text-accent transition-colors">
                                                            {project.projectName}
                                                        </h4>
                                                        <span className={`text-[9px] px-2 py-0.5 rounded-full font-medium ${project.status === 'active'
                                                            ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                                                            : project.status === 'completed'
                                                                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                                                                : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                                                            }`}>
                                                            {project.status.toUpperCase()}
                                                        </span>
                                                    </div>
                                                    <p className="text-xs text-gray-400 mb-2">{project.clientName}</p>
                                                    <div className="flex items-center gap-3 text-[10px] text-secondary">
                                                        <span className="flex items-center gap-1">
                                                            <Calendar size={10} />
                                                            Started: {new Date(project.startDate).toLocaleDateString('id-ID', {
                                                                year: 'numeric',
                                                                month: 'short',
                                                                day: 'numeric'
                                                            })}
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="text-right ml-4">
                                                    <p className="text-sm font-bold text-green-400">
                                                        {formatIDR(project.amount)}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    {selectedRep.projectsHandled.length === 0 && (
                                        <div className="p-8 text-center">
                                            <Briefcase className="mx-auto mb-2 text-gray-600" size={32} />
                                            <p className="text-xs text-secondary">No projects available</p>
                                        </div>
                                    )}
                                </div>

                                {/* Total Project Value */}
                                <div className="mt-4 p-3 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-lg border border-green-500/20">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-medium text-gray-300">Total Projects Value</span>
                                        <span className="text-base font-bold text-green-400">
                                            {formatIDR(selectedRep.projectsHandled.reduce((sum, p) => sum + p.amount, 0))}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
