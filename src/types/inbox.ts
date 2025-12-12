export type Channel = 'whatsapp' | 'email' | 'phone' | 'chat';

export type ConversationStatus = 'new' | 'in_progress' | 'on_hold' | 'completed';

export type Priority = 'low' | 'medium' | 'high';

export interface Attachment {
    id: string;
    type: 'image' | 'file' | 'audio';
    url: string;
    name: string;
    size?: string;
}

export interface EmailMetadata {
    subject: string;
    cc?: string[];
    bcc?: string[];
    replyTo?: string;
    threadId?: string;
}

export interface Message {
    id: string;
    conversationId: string;
    content: string;
    sender: 'user' | 'contact';
    timestamp: string;
    attachments?: Attachment[];
    channel: Channel;
    status: 'sent' | 'delivered' | 'read';
    emailMetadata?: EmailMetadata; // For email channel only
}

export interface Contact {
    id: string;
    name: string;
    avatar?: string;
    phone?: string;
    email?: string;
    company?: string;
    role?: string;
}

export interface Conversation {
    id: string;
    contactId: string;
    contact: Contact;
    status: ConversationStatus;
    priority: Priority;
    department?: string;
    assignedTo?: {
        id: string;
        name: string;
        avatar?: string;
    };
    lastMessage?: Message;
    unreadCount: number;
    channel: Channel;
    tags?: string[];
    createdAt: string;
    updatedAt: string;
    workspaceId: string;
}

export interface AISuggestion {
    id: string;
    content: string;
    confidence: number;
    tone: 'professional' | 'casual' | 'persuasive';
}

export interface ContactActivity {
    id: string;
    type: 'note' | 'reminder' | 'call_log' | 'meeting';
    content: string;
    timestamp: string;
    authorId: string;
}
