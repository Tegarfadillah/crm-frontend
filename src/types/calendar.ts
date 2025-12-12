export interface CalendarEvent {
    id: string;
    title: string;
    start: Date | string;
    end: Date | string;
    type: 'meeting' | 'call' | 'task' | 'other';
    leadId?: string; // Link to CRM Lead
    description?: string;
    attendees?: string[];
    location?: string;
    allDay?: boolean;
    notification?: number; // Minutes before
    conference?: {
        platform: 'google_meet' | 'zoom';
        link: string;
    };
}

export type CalendarView = 'month' | 'week' | 'day';
