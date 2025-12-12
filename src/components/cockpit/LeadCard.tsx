import type { LeadStatus } from '@/types/pipeline';

interface LeadCardProps {
    name: string;
    title: string;
    company: string;
    avatar?: string;
    status: LeadStatus;
    onClick?: () => void;
}

const statusConfig: Record<LeadStatus, { label: string; color: string }> = {
    'New Leads': { label: 'New Leads', color: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
    'Contacted': { label: 'Contacted', color: 'bg-green-500/10 text-green-400 border-green-500/20' },
    'Follow Up': { label: 'Follow Up', color: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' },
    'Technical Proposal': { label: 'Technical Proposal', color: 'bg-purple-500/10 text-purple-400 border-purple-500/20' },
    'Sales Proposal': { label: 'Sales Proposal', color: 'bg-orange-500/10 text-orange-400 border-orange-500/20' },
    'Invoice': { label: 'Invoice', color: 'bg-pink-500/10 text-pink-400 border-pink-500/20' },
    'Deal': { label: 'Deal', color: 'bg-red-500/10 text-red-400 border-red-500/20' },
};

export function LeadCard({ name, title, company, avatar, status, onClick }: LeadCardProps) {
    const statusInfo = statusConfig[status];

    return (
        <div
            onClick={onClick}
            className="group bg-[#111] p-4 rounded-xl border border-[#222] hover:border-[#333] transition-all cursor-pointer min-w-[280px] flex-shrink-0"
        >
            <div className="flex items-start gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-[#1a1a1a] border border-[#333] flex items-center justify-center text-white font-semibold overflow-hidden flex-shrink-0">
                    {avatar ? (
                        <img src={avatar} alt={name} className="w-full h-full object-cover" />
                    ) : (
                        name.charAt(0).toUpperCase()
                    )}
                </div>
                <div className="flex-1 min-w-0">
                    <h3 className="text-white font-semibold text-sm group-hover:text-blue-400 transition-colors truncate">
                        {name}
                    </h3>
                    <p className="text-gray-500 text-xs truncate">{title}</p>
                    <p className="text-gray-400 text-xs truncate">{company}</p>
                </div>
            </div>

            <div className="flex items-center justify-end">
                <span className={`text-[10px] font-semibold px-2 py-1 rounded border ${statusInfo.color}`}>
                    {statusInfo.label}
                </span>
            </div>
        </div>
    );
}
