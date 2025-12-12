export interface SebasConfig {
    autoResponse: {
        enabled: boolean;
        delay: 'instant' | '1min' | '5min' | '30min';
        businessHoursOnly: boolean;
        businessHours: {
            start: string; // "09:00"
            end: string;   // "17:00"
        };
    };
    takeover: {
        autoTakeoverNewLeads: boolean;
        autoTakeoverStatuses: string[];
        autoTakeoverChannels: ('email' | 'whatsapp')[];
    };
    behavior: {
        tone: 'professional' | 'friendly' | 'casual';
        maxResponsesBeforeEscalation: number;
        escalateKeywords: string[];
    };
    templates: {
        greeting: string;
        followUp: string;
        meetingScheduler: string;
        handoffToHuman: string;
    };
}

export interface ConversationTakeover {
    conversationId: string;
    enabled: boolean;
    startedAt: string;
    responseCount: number;
    lastResponseAt?: string;
}

export interface SebasActivity {
    id: string;
    conversationId: string;
    type: 'response' | 'takeover_start' | 'takeover_end' | 'escalation';
    message?: string;
    timestamp: string;
}

export const DEFAULT_SEBAS_CONFIG: SebasConfig = {
    autoResponse: {
        enabled: false,
        delay: '1min',
        businessHoursOnly: false,
        businessHours: {
            start: '09:00',
            end: '17:00'
        }
    },
    takeover: {
        autoTakeoverNewLeads: false,
        autoTakeoverStatuses: ['New Leads'],
        autoTakeoverChannels: ['email', 'whatsapp']
    },
    behavior: {
        tone: 'professional',
        maxResponsesBeforeEscalation: 5,
        escalateKeywords: ['urgent', 'complaint', 'cancel', 'refund']
    },
    templates: {
        greeting: 'Hi {{name}}! Thanks for reaching out. I\'m Sebas, AI assistant at {{company}}. How can I help you today?',
        followUp: 'Hi {{name}}, following up on our previous conversation. Do you have any questions about {{topic}}?',
        meetingScheduler: 'I\'d be happy to schedule a meeting for you. What day and time works best for you?',
        handoffToHuman: 'Let me connect you with one of our team members who can better assist you with this.'
    }
};
