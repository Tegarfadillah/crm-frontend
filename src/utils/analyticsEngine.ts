import type { PipelineLead } from "@/types/pipeline";

export interface SalesMetrics {
    totalRevenue: number;
    projectValueClosed: number;
    projectValueOnProcess: number;
    activeDealsCount: number;
    winRate: number;
    avgDealSize: number;
    avgCycleTime: number;
    pipelineVelocity: number;
    leadsByStage: Record<string, number>;
    revenueByStage: Record<string, number>;
    salesByIndustry: Record<string, number>;
    salesByRep: Record<string, number>;
    recentDeals: PipelineLead[];
    conversionRates: {
        leadToMeeting: number;
        leadToSale: number;
        meetingToSale: number;
    };
}

export interface TeamPerformance {
    salesRepId: string;
    salesRepName: string;
    contacted: number;
    meetings: number;
    dealsClosed: number;
    revenueGenerated: number;
    activeDeals: number;
    avgClosingTime: number; // days
}

export function calculateSalesMetrics(leads: PipelineLead[]): SalesMetrics {
    const closedWon = leads.filter(l => l.pipelineStatus === "Closed Won");
    const closedLost = leads.filter(l => l.pipelineStatus === "Closed Lost");
    const activeDeals = leads.filter(l => l.pipelineStatus !== "Closed Won" && l.pipelineStatus !== "Closed Lost");

    // 1. Total Revenue (from Closed Won)
    const totalRevenue = closedWon.reduce((sum, lead) => sum + (lead.dealValue || 0), 0);
    const projectValueClosed = totalRevenue;
    const projectValueOnProcess = activeDeals.reduce((sum, lead) => sum + (lead.dealValue || 0), 0);

    // 2. Win Rate
    const closedCount = closedWon.length + closedLost.length;
    const winRate = closedCount > 0 ? (closedWon.length / closedCount) * 100 : 0;

    // 3. Average Deal Size (Closed Won)
    const avgDealSize = closedWon.length > 0 ? totalRevenue / closedWon.length : 0;

    // 4. Average Cycle Time
    const completedCycles = leads.filter(l => l.totalCycleDays !== undefined);
    const totalCycleDays = completedCycles.reduce((sum, l) => sum + (l.totalCycleDays || 0), 0);
    const avgCycleTime = completedCycles.length > 0 ? totalCycleDays / completedCycles.length : 0;

    // 5. Breakdowns
    const leadsByStage: Record<string, number> = {};
    const revenueByStage: Record<string, number> = {};
    const salesByIndustry: Record<string, number> = {};
    const salesByRep: Record<string, number> = {};

    leads.forEach(lead => {
        const stage = lead.pipelineStatus;
        leadsByStage[stage] = (leadsByStage[stage] || 0) + 1;
        revenueByStage[stage] = (revenueByStage[stage] || 0) + (lead.dealValue || 0);
    });

    closedWon.forEach(lead => {
        const industry = lead.industry || "Other";
        salesByIndustry[industry] = (salesByIndustry[industry] || 0) + 1;

        const rep = lead.salesRepName;
        salesByRep[rep] = (salesByRep[rep] || 0) + 1;
    });

    // 6. Pipeline Velocity
    const pipelineVelocity = avgCycleTime > 0
        ? (activeDeals.length * avgDealSize * (winRate / 100)) / avgCycleTime
        : 0;

    // 7. Conversion Rates
    const totalLeadsCount = leads.length;
    const meetingsCount = leads.filter(l => l.meetingRequest || l.pipelineStatus === "Meeting Scheduled" || l.pipelineStatus === "Proposal" || l.pipelineStatus === "Negotiation" || l.pipelineStatus === "Closed Won" || l.pipelineStatus === "Closed Lost").length;

    // Simplified logic for "Meeting": if they reached "Meeting Scheduled" or beyond, or have a meeting request
    // Better logic: check if stage index >= Meeting Scheduled index

    const leadToMeeting = totalLeadsCount > 0 ? (meetingsCount / totalLeadsCount) * 100 : 0;
    const leadToSale = totalLeadsCount > 0 ? (closedWon.length / totalLeadsCount) * 100 : 0;
    const meetingToSale = meetingsCount > 0 ? (closedWon.length / meetingsCount) * 100 : 0;

    // 8. Recent Deals
    const recentDeals = [...closedWon].sort((a, b) => {
        const dateA = new Date(a.closedAt || a.lastActivityAt).getTime();
        const dateB = new Date(b.closedAt || b.lastActivityAt).getTime();
        return dateB - dateA;
    }).slice(0, 5);

    return {
        totalRevenue,
        projectValueClosed,
        projectValueOnProcess,
        activeDealsCount: activeDeals.length,
        winRate,
        avgDealSize,
        avgCycleTime,
        pipelineVelocity,
        leadsByStage,
        revenueByStage,
        salesByIndustry,
        salesByRep,
        recentDeals,
        conversionRates: {
            leadToMeeting,
            leadToSale,
            meetingToSale
        }
    };
}

export function calculateTeamPerformance(leads: PipelineLead[]): TeamPerformance[] {
    const performanceMap = new Map<string, TeamPerformance & { totalClosingTime: number }>();

    leads.forEach(lead => {
        const repId = lead.salesRepId;
        if (!performanceMap.has(repId)) {
            performanceMap.set(repId, {
                salesRepId: repId,
                salesRepName: lead.salesRepName,
                contacted: 0,
                meetings: 0,
                dealsClosed: 0,
                revenueGenerated: 0,
                activeDeals: 0,
                avgClosingTime: 0,
                totalClosingTime: 0
            });
        }

        const stats = performanceMap.get(repId)!;

        // Contacted: All pipeline leads are considered contacted/qualified
        stats.contacted += 1;

        // Meetings: If stage is Meeting Scheduled or later
        const stages = ["Qualification", "Meeting Scheduled", "Proposal", "Negotiation", "Closed Won", "Closed Lost"];
        const stageIndex = stages.indexOf(lead.pipelineStatus);
        if (stageIndex >= 1) { // "Meeting Scheduled" is index 1
            stats.meetings += 1;
        }

        if (lead.pipelineStatus === "Closed Won") {
            stats.dealsClosed += 1;
            stats.revenueGenerated += (lead.dealValue || 0);
            if (lead.totalCycleDays) {
                stats.totalClosingTime += lead.totalCycleDays;
            }
        } else if (lead.pipelineStatus !== "Closed Lost") {
            stats.activeDeals += 1;
        }
    });

    return Array.from(performanceMap.values()).map(stat => ({
        ...stat,
        avgClosingTime: stat.dealsClosed > 0 ? stat.totalClosingTime / stat.dealsClosed : 0
    }));
}
