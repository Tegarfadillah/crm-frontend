export type LeadStatus =
    | "New Leads"
    | "Contacted"
    | "Follow Up"
    | "Technical Proposal"
    | "Sales Proposal"
    | "Invoice"
    | "Deal";

export interface Attachment {
    id: string;
    name: string;
    size: number;
    type: string;
    url: string; // Base64 for local demo
    uploadedAt: string;
    uploadedBy: string;
}

export interface Lead {
    id: string;
    workspaceId?: string; // Optional for migration compatibility
    name: string;
    title: string; // PIC Title (e.g. CEO)
    company: string;
    industry: string; // e.g. Tech, Retail
    value?: number; // Optional, undefined for new leads
    status: LeadStatus;
    lastContacted: string;
    priority?: 'high' | 'medium' | 'low'; // Lead priority level
    salesRepId: string;
    salesRepName: string;
    email?: string;
    phone?: string;
    tags?: string[];
    attachments?: Attachment[];
}

export const PIPELINE_STAGES: LeadStatus[] = [
    "New Leads",
    "Contacted",
    "Follow Up",
    "Technical Proposal",
    "Sales Proposal",
    "Invoice",
    "Deal"
];

export const STATUS_COLORS: Record<LeadStatus, string> = {
    "New Leads": "bg-gray-100 text-gray-700 border-gray-200",
    "Contacted": "bg-blue-100 text-blue-700 border-blue-200",
    "Follow Up": "bg-yellow-100 text-yellow-700 border-yellow-200",
    "Technical Proposal": "bg-purple-100 text-purple-700 border-purple-200",
    "Sales Proposal": "bg-orange-100 text-orange-700 border-orange-200",
    "Invoice": "bg-pink-100 text-pink-700 border-pink-200",
    "Deal": "bg-green-100 text-green-700 border-green-200"
};

// Pipeline-specific types
export type PipelineStatus = "Qualification" | "Meeting Scheduled" | "Proposal" | "Negotiation" | "Closed Won" | "Closed Lost";

export const PIPELINE_STATUS_LIST: PipelineStatus[] = [
    "Qualification",
    "Meeting Scheduled",
    "Proposal",
    "Negotiation",
    "Closed Won",
    "Closed Lost"
];

export const PIPELINE_STATUS_COLORS: Record<PipelineStatus, string> = {
    "Qualification": "bg-blue-100 text-blue-700 border-blue-200",
    "Meeting Scheduled": "bg-purple-100 text-purple-700 border-purple-200",
    "Proposal": "bg-orange-100 text-orange-700 border-orange-200",
    "Negotiation": "bg-yellow-100 text-yellow-700 border-yellow-200",
    "Closed Won": "bg-green-100 text-green-700 border-green-200",
    "Closed Lost": "bg-red-100 text-red-700 border-red-200"
};

export type MeetingRequestStatus = "pending" | "approved" | "declined";

export interface MeetingRequest {
    requestedDate: string;
    requestedTime: string;
    status: MeetingRequestStatus;
    managerNotes?: string;
}

// Comment system for pipeline leads
export interface PipelineComment {
    id: string;
    userId: string;
    userName: string;
    content: string;
    createdAt: string;
    isHelpRequest?: boolean;      // Flag for help requests that trigger notifications
    mentionedUsers?: string[];    // User IDs mentioned in the comment
    replies?: PipelineComment[];  // Nested replies
}

// Stage history tracking for performance analysis
export interface StageHistoryEntry {
    stage: PipelineStatus;
    enteredAt: string;            // When lead entered this stage
    exitedAt?: string;            // When lead left this stage (undefined if current stage)
    durationDays?: number;        // Auto-calculated days spent in stage
    delayDays?: number;           // Manual input: days delayed (set by sales)
    delayReason?: string;         // Why the delay occurred
}

export interface PipelineLead extends Lead {
    prospectNeeds: string;
    firstInteractionNotes: string;
    meetingRequest: MeetingRequest;
    pipelineStatus: PipelineStatus;
    qualifiedAt: string;
    dealValue?: number;
    stageEnteredAt: string;       // Track when lead entered current stage
    lastActivityAt: string;       // Track last activity for inactivity detection
    comments?: PipelineComment[]; // Comments thread
    stageHistory: StageHistoryEntry[];  // Full history of stage transitions
    closedAt?: string;            // When deal was closed (won/lost)
    totalCycleDays?: number;      // Total days from qualification to close
    attachments?: Attachment[];   // Re-declare for clarity, though inherited
}

// Helper function to calculate days between two dates
export function calculateDaysBetween(startDate: string, endDate: string): number {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffMs = end.getTime() - start.getTime();
    return Math.floor(diffMs / (1000 * 60 * 60 * 24));
}

// Helper to get total cycle time for a lead
export function calculateCycleTime(lead: PipelineLead): number {
    if (lead.closedAt) {
        return calculateDaysBetween(lead.qualifiedAt, lead.closedAt);
    }
    return calculateDaysBetween(lead.qualifiedAt, new Date().toISOString());
}

// Helper to get time in current stage
export function calculateStageTime(lead: PipelineLead): number {
    return calculateDaysBetween(lead.stageEnteredAt, new Date().toISOString());
}

