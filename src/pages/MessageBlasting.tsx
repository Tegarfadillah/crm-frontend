import { useState } from 'react';
import { Send, Mail, MessageCircle, Users, Zap } from 'lucide-react';

interface Lead {
    id: string;
    name: string;
    company: string;
    email?: string;
    phone?: string;
    industry: string;
    status: string;
}

type Channel = 'email' | 'whatsapp';

// Mock leads data
const MOCK_LEADS: Lead[] = [
    { id: '1', name: 'Sarah Chen', company: 'Innovate Labs', email: 'sarah.chen@innovate.io', phone: '+62 812 3456 7890', industry: 'Technology', status: 'New Leads' },
    { id: '2', name: 'Michael Thompson', company: 'Global Tech Inc', email: 'michael.t@globaltech.com', phone: '+62 813 4567 8901', industry: 'Technology', status: 'Technical Proposal' },
    { id: '3', name: 'Lisa Wang', company: 'DataMax Analytics', email: 'lisa.wang@datamax.com', phone: '+62 814 5678 9012', industry: 'Data Analytics', status: 'New Leads' },
    { id: '4', name: 'John Martinez', company: 'Smart Solutions', email: 'john.m@smartsolutions.com', phone: '+62 815 6789 0123', industry: 'IoT', status: 'Sales Proposal' },
    { id: '5', name: 'Emma Johnson', company: 'Future Systems', email: 'emma.j@futuresystems.com', phone: '+62 816 7890 1234', industry: 'Technology', status: 'New Leads' },
    { id: '6', name: 'David Lee', company: 'BuildTech Corp', email: 'david.lee@buildtech.com', phone: '+62 817 8901 2345', industry: 'Construction', status: 'Deal' },
];

const MESSAGE_TEMPLATES = {
    email: {
        welcome: {
            subject: 'Welcome to Summon Platform',
            body: `Hi {{name}},

Thank you for your interest in Summon Platform!

We specialize in helping companies like {{company}} leverage cutting-edge technology to drive growth and innovation.

I'd love to schedule a quick call to discuss how we can help your business.

Best regards,
Sales Team`
        },
        followup: {
            subject: 'Following up on our conversation',
            body: `Hi {{name}},

I wanted to follow up on our previous conversation about {{company}}'s technology needs.

Have you had a chance to review our proposal?

Let me know if you have any questions!

Best regards,
Sales Team`
        }
    },
    whatsapp: {
        welcome: 'Hi {{name}}! 👋 Thank you for your interest in Summon Platform. We help companies like {{company}} grow with technology. Can we schedule a quick call?',
        followup: 'Hi {{name}}! Just following up on {{company}}\'s proposal. Any questions I can answer? 😊'
    }
};

export function MessageBlasting() {
    const [selectedChannel, setSelectedChannel] = useState<Channel>('email');
    const [selectedLeads, setSelectedLeads] = useState<Set<string>>(new Set());
    const [filterIndustry, setFilterIndustry] = useState<string>('all');
    const [filterStatus, setFilterStatus] = useState<string>('all');
    const [selectedTemplate, setSelectedTemplate] = useState<string>('welcome');
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');
    const [showPreview, setShowPreview] = useState(false);

    const filteredLeads = MOCK_LEADS.filter(lead => {
        const matchesIndustry = filterIndustry === 'all' || lead.industry === filterIndustry;
        const matchesStatus = filterStatus === 'all' || lead.status === filterStatus;
        const hasContact = selectedChannel === 'email' ? lead.email : lead.phone;
        return matchesIndustry && matchesStatus && hasContact;
    });

    const industries = Array.from(new Set(MOCK_LEADS.map(l => l.industry)));
    const statuses = Array.from(new Set(MOCK_LEADS.map(l => l.status)));

    const toggleLead = (leadId: string) => {
        const newSelected = new Set(selectedLeads);
        if (newSelected.has(leadId)) {
            newSelected.delete(leadId);
        } else {
            newSelected.add(leadId);
        }
        setSelectedLeads(newSelected);
    };

    const selectAll = () => {
        setSelectedLeads(new Set(filteredLeads.map(l => l.id)));
    };

    const deselectAll = () => {
        setSelectedLeads(new Set());
    };

    const loadTemplate = () => {
        if (selectedChannel === 'email') {
            const template = MESSAGE_TEMPLATES.email[selectedTemplate as keyof typeof MESSAGE_TEMPLATES.email];
            setSubject(template.subject);
            setMessage(template.body);
        } else {
            setMessage(MESSAGE_TEMPLATES.whatsapp[selectedTemplate as keyof typeof MESSAGE_TEMPLATES.whatsapp]);
        }
    };

    const personalize = (text: string, lead: Lead) => {
        return text
            .replace(/\{\{name\}\}/g, lead.name)
            .replace(/\{\{company\}\}/g, lead.company)
            .replace(/\{\{industry\}\}/g, lead.industry);
    };

    const handleSend = () => {
        alert(`Sending ${selectedChannel} messages to ${selectedLeads.size} leads!`);
        // Reset after sending
        setSelectedLeads(new Set());
        setMessage('');
        setSubject('');
    };

    return (
        <div className="p-6 space-y-6 bg-[#0d0d0d] min-h-screen">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                        <Zap className="text-yellow-400" />
                        Message Blasting
                    </h1>
                    <p className="text-sm text-gray-400 mt-1">Send personalized messages to multiple leads at once</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Users size={16} />
                    <span>{selectedLeads.size} leads selected</span>
                </div>
            </div>

            {/* Channel Selection */}
            <div className="flex gap-2">
                <button
                    onClick={() => setSelectedChannel('email')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${selectedChannel === 'email'
                        ? 'bg-blue-500 text-white'
                        : 'bg-[#1a1a1a] text-gray-400 hover:text-white hover:bg-[#222]'
                        }`}
                >
                    <Mail size={16} />
                    Email
                </button>
                <button
                    onClick={() => setSelectedChannel('whatsapp')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${selectedChannel === 'whatsapp'
                        ? 'bg-green-500 text-white'
                        : 'bg-[#1a1a1a] text-gray-400 hover:text-white hover:bg-[#222]'
                        }`}
                >
                    <MessageCircle size={16} />
                    WhatsApp
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left Column: Lead Selection */}
                <div className="space-y-4">
                    <div className="bg-[#111] rounded-2xl p-6 border border-[#222]">
                        <h2 className="text-lg font-semibold text-white mb-4">Select Recipients</h2>

                        {/* Filters */}
                        <div className="flex gap-2 mb-4">
                            <select
                                value={filterIndustry}
                                onChange={(e) => setFilterIndustry(e.target.value)}
                                className="flex-1 px-3 py-2 bg-[#1a1a1a] border border-[#333] rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
                            >
                                <option value="all">All Industries</option>
                                {industries.map(industry => (
                                    <option key={industry} value={industry}>{industry}</option>
                                ))}
                            </select>
                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="flex-1 px-3 py-2 bg-[#1a1a1a] border border-[#333] rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
                            >
                                <option value="all">All Statuses</option>
                                {statuses.map(status => (
                                    <option key={status} value={status}>{status}</option>
                                ))}
                            </select>
                        </div>

                        {/* Bulk Actions */}
                        <div className="flex gap-2 mb-4">
                            <button
                                onClick={selectAll}
                                className="flex-1 px-3 py-1.5 text-xs bg-blue-500 hover:bg-blue-400 text-white rounded-lg transition-colors"
                            >
                                Select All ({filteredLeads.length})
                            </button>
                            <button
                                onClick={deselectAll}
                                className="flex-1 px-3 py-1.5 text-xs bg-[#1a1a1a] hover:bg-[#222] text-white rounded-lg transition-colors border border-[#333]"
                            >
                                Deselect All
                            </button>
                        </div>

                        {/* Lead List */}
                        <div className="space-y-2 max-h-96 overflow-y-auto">
                            {filteredLeads.map(lead => (
                                <div
                                    key={lead.id}
                                    onClick={() => toggleLead(lead.id)}
                                    className={`p-3 rounded-lg border cursor-pointer transition-all ${selectedLeads.has(lead.id)
                                        ? 'bg-blue-500/10 border-blue-500/30'
                                        : 'bg-[#1a1a1a] border-[#333] hover:border-[#444]'
                                        }`}
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <h3 className="text-sm font-semibold text-white">{lead.name}</h3>
                                            <p className="text-xs text-gray-400">{lead.company}</p>
                                            <p className="text-xs text-gray-500 mt-1">
                                                {selectedChannel === 'email' ? lead.email : lead.phone}
                                            </p>
                                        </div>
                                        <input
                                            type="checkbox"
                                            checked={selectedLeads.has(lead.id)}
                                            onChange={() => toggleLead(lead.id)}
                                            className="w-4 h-4 rounded border-[#333] bg-[#1a1a1a] text-blue-500 focus:ring-blue-500"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Column: Message Composer */}
                <div className="space-y-4">
                    <div className="bg-[#111] rounded-2xl p-6 border border-[#222]">
                        <h2 className="text-lg font-semibold text-white mb-4">Compose Message</h2>

                        {/* Template Selection */}
                        <div className="mb-4">
                            <label className="text-xs text-gray-400 mb-2 block">Template</label>
                            <div className="flex gap-2">
                                <select
                                    value={selectedTemplate}
                                    onChange={(e) => setSelectedTemplate(e.target.value)}
                                    className="flex-1 px-3 py-2 bg-[#1a1a1a] border border-[#333] rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
                                >
                                    <option value="welcome">Welcome Message</option>
                                    <option value="followup">Follow-up Message</option>
                                </select>
                                <button
                                    onClick={loadTemplate}
                                    className="px-4 py-2 bg-purple-500 hover:bg-purple-400 text-white rounded-lg transition-colors text-sm font-medium"
                                >
                                    Load
                                </button>
                            </div>
                        </div>

                        {/* Email Subject (if email channel) */}
                        {selectedChannel === 'email' && (
                            <div className="mb-4">
                                <label className="text-xs text-gray-400 mb-2 block">Subject</label>
                                <input
                                    type="text"
                                    value={subject}
                                    onChange={(e) => setSubject(e.target.value)}
                                    placeholder="Email subject"
                                    className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#333] rounded-lg text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500"
                                />
                            </div>
                        )}

                        {/* Message Body */}
                        <div className="mb-4">
                            <label className="text-xs text-gray-400 mb-2 block">Message</label>
                            <textarea
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Write your message... Use {{name}}, {{company}}, {{industry}} for personalization"
                                className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#333] rounded-lg text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 resize-none"
                                rows={selectedChannel === 'email' ? 10 : 6}
                            />
                            <p className="text-xs text-gray-500 mt-1">
                                Available variables: {"{{name}}"}, {"{{company}}"}, {"{{industry}}"}
                            </p>
                        </div>

                        {/* Preview Button */}
                        <button
                            onClick={() => setShowPreview(!showPreview)}
                            className="w-full px-4 py-2 bg-[#1a1a1a] hover:bg-[#222] text-white rounded-lg transition-colors text-sm font-medium mb-4"
                        >
                            {showPreview ? 'Hide' : 'Show'} Preview
                        </button>

                        {/* Preview */}
                        {showPreview && selectedLeads.size > 0 && (
                            <div className="mb-4 p-4 bg-[#1a1a1a] border border-[#333] rounded-lg">
                                <h3 className="text-xs font-semibold text-gray-400 mb-2">Preview (First Selected Lead)</h3>
                                {(() => {
                                    const firstLead = MOCK_LEADS.find(l => selectedLeads.has(l.id));
                                    if (!firstLead) return null;
                                    return (
                                        <div className="space-y-2">
                                            {selectedChannel === 'email' && (
                                                <p className="text-xs text-white"><strong>Subject:</strong> {personalize(subject, firstLead)}</p>
                                            )}
                                            <p className="text-xs text-gray-300 whitespace-pre-wrap">{personalize(message, firstLead)}</p>
                                        </div>
                                    );
                                })()}
                            </div>
                        )}

                        {/* Send Button */}
                        <button
                            onClick={handleSend}
                            disabled={selectedLeads.size === 0 || !message.trim()}
                            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-500 hover:bg-blue-400 text-white rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Send size={18} />
                            Send to {selectedLeads.size} Lead{selectedLeads.size !== 1 ? 's' : ''}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
