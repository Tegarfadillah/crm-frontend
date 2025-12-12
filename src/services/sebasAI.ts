import type { Lead } from '@/types/pipeline';

export type ActionType =
    | 'send_message'
    | 'update_pipeline'
    | 'create_task'
    | 'schedule_meeting'
    | 'add_leads'
    | 'generate_report'
    | 'export_data'
    | 'unknown';

export interface ParsedCommand {
    type: ActionType;
    intent: string;
    parameters: {
        channel?: 'email' | 'whatsapp';
        filter?: {
            industry?: string;
            status?: string;
            ageInDays?: number;
        };
        message?: string;
        template?: 'greeting' | 'followup';
        recipients?: string[];
        newStatus?: string;
        taskData?: any;
    };
    confidence: number;
}

export interface ActionPlan {
    id: string;
    title: string;
    description: string;
    actionType: ActionType;
    steps: string[];
    affectedItems: {
        count: number;
        preview: any[];
    };
    estimatedTime: string;
    requiresConfirmation: boolean;
}

export interface ExecutionResult {
    success: boolean;
    actionId: string;
    summary: string;
    details: {
        total: number;
        successful: number;
        failed: number;
    };
    results: Array<{
        id: string;
        name: string;
        status: 'success' | 'failed';
        message?: string;
    }>;
    links?: {
        module: string;
        path: string;
        label: string;
    }[];
}

// Simulated AI command parser
export function parseCommand(userInput: string): ParsedCommand {
    const input = userInput.toLowerCase();

    // Send message patterns
    if (input.includes('send') || input.includes('message')) {
        return {
            type: 'send_message',
            intent: 'Send messages to filtered leads',
            parameters: {
                channel: input.includes('whatsapp') ? 'whatsapp' : 'email',
                filter: {
                    industry: extractIndustry(input),
                    status: extractStatus(input)
                },
                template: input.includes('follow') ? 'followup' : 'greeting'
            },
            confidence: 0.9
        };
    }

    // Pipeline update patterns
    if (input.includes('move') || input.includes('update') || input.includes('change status')) {
        return {
            type: 'update_pipeline',
            intent: 'Update lead pipeline status',
            parameters: {
                filter: {
                    status: extractStatus(input),
                    ageInDays: extractAge(input)
                },
                newStatus: extractNewStatus(input)
            },
            confidence: 0.85
        };
    }

    // Task creation patterns
    if (input.includes('create task') || input.includes('add task')) {
        return {
            type: 'create_task',
            intent: 'Create tasks for leads',
            parameters: {
                filter: {
                    industry: extractIndustry(input),
                    status: extractStatus(input)
                }
            },
            confidence: 0.8
        };
    }

    return {
        type: 'unknown',
        intent: 'Could not understand command',
        parameters: {},
        confidence: 0.1
    };
}

function extractIndustry(input: string): string | undefined {
    const industries = ['technology', 'construction', 'healthcare', 'finance', 'iot', 'data analytics'];
    for (const industry of industries) {
        if (input.includes(industry)) {
            return industry.charAt(0).toUpperCase() + industry.slice(1);
        }
    }
    return undefined;
}

function extractStatus(input: string): string | undefined {
    if (input.includes('new lead')) return 'New Leads';
    if (input.includes('follow')) return 'Follow-up';
    if (input.includes('technical proposal')) return 'Technical Proposal';
    if (input.includes('sales proposal')) return 'Sales Proposal';
    if (input.includes('deal')) return 'Deal';
    return undefined;
}

function extractNewStatus(input: string): string | undefined {
    if (input.includes('to follow')) return 'Follow-up';
    if (input.includes('to technical')) return 'Technical Proposal';
    if (input.includes('to sales')) return 'Sales Proposal';
    if (input.includes('to deal')) return 'Deal';
    return undefined;
}

function extractAge(input: string): number | undefined {
    const match = input.match(/(\d+)\s*day/);
    return match ? parseInt(match[1]) : undefined;
}

// Generate action plan from parsed command
export async function generateActionPlan(command: ParsedCommand, mockLeads: Lead[]): Promise<ActionPlan> {
    // Filter leads based on parameters
    let filteredLeads = mockLeads;

    if (command.parameters.filter?.industry) {
        filteredLeads = filteredLeads.filter(l =>
            l.industry.toLowerCase() === command.parameters.filter!.industry!.toLowerCase()
        );
    }

    if (command.parameters.filter?.status) {
        filteredLeads = filteredLeads.filter(l => l.status === command.parameters.filter!.status);
    }

    if (command.type === 'send_message') {
        return {
            id: `action-${Date.now()}`,
            title: 'Send Messages',
            description: `Send ${command.parameters.template === 'greeting' ? 'welcome' : 'follow-up'} messages via ${command.parameters.channel}`,
            actionType: command.type,
            steps: [
                `Filter leads: ${command.parameters.filter?.industry || 'All industries'}, ${command.parameters.filter?.status || 'All statuses'}`,
                `Use ${command.parameters.template} template`,
                `Personalize with name and company`,
                `Send via ${command.parameters.channel}`
            ],
            affectedItems: {
                count: filteredLeads.length,
                preview: filteredLeads.slice(0, 5)
            },
            estimatedTime: `${Math.ceil(filteredLeads.length * 0.5)} seconds`,
            requiresConfirmation: true
        };
    }

    if (command.type === 'update_pipeline') {
        return {
            id: `action-${Date.now()}`,
            title: 'Update Pipeline Status',
            description: `Move leads to ${command.parameters.newStatus} stage`,
            actionType: command.type,
            steps: [
                `Find leads matching criteria`,
                `Update status to "${command.parameters.newStatus}"`,
                `Send notification to assigned users`
            ],
            affectedItems: {
                count: filteredLeads.length,
                preview: filteredLeads.slice(0, 5)
            },
            estimatedTime: `${Math.ceil(filteredLeads.length * 0.3)} seconds`,
            requiresConfirmation: true
        };
    }

    return {
        id: `action-${Date.now()}`,
        title: 'Unknown Action',
        description: 'Could not determine action',
        actionType: 'unknown',
        steps: [],
        affectedItems: { count: 0, preview: [] },
        estimatedTime: '0 seconds',
        requiresConfirmation: false
    };
}

// Simulate execution
export async function executeAction(plan: ActionPlan): Promise<ExecutionResult> {
    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const results = plan.affectedItems.preview.map((item: any) => ({
        id: item.id,
        name: item.name || item.company,
        status: 'success' as const,
        message: `Processed successfully`
    }));

    return {
        success: true,
        actionId: plan.id,
        summary: `Successfully completed ${plan.title}`,
        details: {
            total: plan.affectedItems.count,
            successful: plan.affectedItems.count,
            failed: 0
        },
        results,
        links: plan.actionType === 'send_message' ? [{
            module: 'Inbox',
            path: '/inbox',
            label: 'View in Inbox'
        }] : undefined
    };
}
