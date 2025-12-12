import { KanbanBoard } from "@/components/pipeline/KanbanBoard";
import { useState, useEffect } from "react";
import type { PipelineLead } from "@/types/pipeline";
import { formatIDR } from "@/data/leads";
import { TrendingUp, Clock, AlertTriangle } from "lucide-react";

const PIPELINE_STORAGE_KEY = "crm_pipeline_leads";

function getPipelineLeads(): PipelineLead[] {
    const stored = localStorage.getItem(PIPELINE_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
}

export function Pipeline() {
    const [leads, setLeads] = useState<PipelineLead[]>([]);

    useEffect(() => {
        setLeads(getPipelineLeads());
    }, []);

    // Calculate summary statistics
    const totalValue = leads.reduce((sum, lead) => sum + (lead.dealValue || 0), 0);

    // Count inactive leads (no activity > 3 days)
    const inactiveLeads = leads.filter(l => {
        if (!l.lastActivityAt) return false;
        const daysSinceActivity = (Date.now() - new Date(l.lastActivityAt).getTime()) / (1000 * 60 * 60 * 24);
        return daysSinceActivity > 3;
    }).length;

    // Count help requests
    const helpRequests = leads.filter(l =>
        l.comments?.some(c => c.isHelpRequest && !c.replies?.length)
    ).length;

    return (
        <div className="p-6 h-[calc(100vh-4rem)] flex flex-col bg-background">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-primary">Pipeline</h1>
                    <p className="text-sm text-secondary">{leads.length} qualified leads</p>
                </div>

                {/* Summary Stats */}
                <div className="flex items-center gap-4">
                    {/* Total Pipeline Value */}
                    <div className="flex items-center gap-2 bg-green-500/10 px-4 py-2 rounded-lg border border-green-500/20">
                        <TrendingUp size={18} className="text-green-400" />
                        <div>
                            <div className="text-xs text-green-400 font-medium">Pipeline Value</div>
                            <div className="text-sm font-bold text-green-500">{formatIDR(totalValue)}</div>
                        </div>
                    </div>

                    {/* Inactive Alert */}
                    {inactiveLeads > 0 && (
                        <div className="flex items-center gap-2 bg-orange-500/10 px-4 py-2 rounded-lg border border-orange-500/20">
                            <Clock size={18} className="text-orange-400" />
                            <div>
                                <div className="text-xs text-orange-400 font-medium">Inactive</div>
                                <div className="text-sm font-bold text-orange-500">{inactiveLeads} leads</div>
                            </div>
                        </div>
                    )}

                    {/* Help Requests */}
                    {helpRequests > 0 && (
                        <div className="flex items-center gap-2 bg-red-500/10 px-4 py-2 rounded-lg border border-red-500/20">
                            <AlertTriangle size={18} className="text-red-400" />
                            <div>
                                <div className="text-xs text-red-400 font-medium">Help Needed</div>
                                <div className="text-sm font-bold text-red-500">{helpRequests} requests</div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <div className="flex-1 overflow-hidden">
                <KanbanBoard onLeadsChange={setLeads} />
            </div>
        </div>
    );
}
