import { useState, useMemo, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Phone, Mail, MessageSquare, Calendar, Briefcase, Pencil, Save, X, Copy, Lightbulb, FileText, Building2, Factory, Target, Zap } from "lucide-react";
import { MOCK_LEADS } from "@/data/leads";
import type { Lead } from "@/types/pipeline";
import { STATUS_COLORS, PIPELINE_STAGES } from "@/types/pipeline";
import { getStoredPersonas, matchLeadToPersona } from "@/types/persona";
import { useWorkspace } from "@/contexts/WorkspaceContext";
import { AttachmentSection } from "@/components/leads/AttachmentSection";

export function LeadDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { currentWorkspace } = useWorkspace();

    // In a real app, we would fetch from API with workspaceId
    // Here we simulate by checking localStorage + mocks
    const [lead, setLead] = useState<Lead | null>(null);

    useEffect(() => {
        if (!id) return;

        // Check localStorage first (captured leads)
        const capturedLeads: Lead[] = JSON.parse(localStorage.getItem("crm_captured_leads") || "[]");
        const pipelineLeads: Lead[] = JSON.parse(localStorage.getItem("crm_pipeline_leads") || "[]");

        const foundLead = [...capturedLeads, ...pipelineLeads, ...MOCK_LEADS].find(l => l.id === id);

        if (foundLead) {
            // Verify workspace access
            const hasAccess = !foundLead.workspaceId ||
                foundLead.workspaceId === currentWorkspace?.id ||
                (currentWorkspace?.id === 'ws-default' && !foundLead.workspaceId);

            if (hasAccess) {
                setLead(foundLead);
                setEditForm(foundLead);
            } else {
                // Redirect if trying to access lead from another workspace
                navigate("/leads");
            }
        }
    }, [id, currentWorkspace, navigate]);

    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState<Lead | null>(null);

    // B2B Helper fields (editable)
    const [companyDescription, setCompanyDescription] = useState(
        "TechCorp is a leading enterprise software company specializing in cloud-based solutions for Fortune 500 companies. Founded in 2015, they have grown to 500+ employees across 3 countries."
    );
    const [firstMessageTemplate, setFirstMessageTemplate] = useState(
        `Hi [NAME],\n\nI noticed that [COMPANY] has been expanding rapidly in the [INDUSTRY] sector. We've helped similar companies improve their operational efficiency by 40%.\n\nWould you be open to a quick 15-minute call this week to explore how we might help?\n\nBest regards,\n[YOUR_NAME]`
    );
    const [potentialSolutions, setPotentialSolutions] = useState(
        "• Enterprise CRM Integration Package\n• Custom API Development for existing systems\n• Data Migration & Training Program\n• 24/7 Premium Support Package"
    );

    // Industry Persona Detection (B2B AI Solution)
    const personas = useMemo(() => getStoredPersonas(), []);
    const detectedPersona = useMemo(() => {
        if (!lead) return null;
        // Match based on lead's industry (primary for B2B AI solutions)
        return matchLeadToPersona(lead.industry, personas);
    }, [lead, personas]);
    const [showPersonaPanel, setShowPersonaPanel] = useState(true);

    if (!lead) {
        return <div className="p-6 text-primary">Lead not found</div>;
    }

    const handleEdit = () => {
        setEditForm({ ...lead });
        setIsEditing(true);
    };

    const handleSave = () => {
        if (editForm) {
            setLead(editForm);
            setIsEditing(false);
        }
    };

    const handleCancel = () => {
        setEditForm(null);
        setIsEditing(false);
    };

    const copyToClipboard = (text: string) => {
        const filledTemplate = text
            .replace("[NAME]", lead.name.split(" ")[0])
            .replace("[COMPANY]", lead.company)
            .replace("[INDUSTRY]", lead.industry)
            .replace("[YOUR_NAME]", lead.salesRepName);
        navigator.clipboard.writeText(filledTemplate);
        alert("Copied to clipboard!");
    };

    const handleWhatsAppClick = () => {
        // Navigate to Inbox with WhatsApp conversation pre-selected
        // We'll use URL params to pass the lead info and template
        const filledTemplate = firstMessageTemplate
            .replace("[NAME]", lead.name.split(" ")[0])
            .replace("[COMPANY]", lead.company)
            .replace("[INDUSTRY]", lead.industry)
            .replace("[YOUR_NAME]", lead.salesRepName);

        navigate('/inbox', {
            state: {
                contactId: lead.id,
                contactName: lead.name,
                contactPhone: lead.phone,
                contactEmail: lead.email,
                contactCompany: lead.company,
                channel: 'whatsapp',
                template: filledTemplate
            }
        });
    };

    const handleEmailClick = () => {
        // Navigate to Inbox with Email conversation pre-selected
        const filledTemplate = firstMessageTemplate
            .replace("[NAME]", lead.name.split(" ")[0])
            .replace("[COMPANY]", lead.company)
            .replace("[INDUSTRY]", lead.industry)
            .replace("[YOUR_NAME]", lead.salesRepName);

        navigate('/inbox', {
            state: {
                contactId: lead.id,
                contactName: lead.name,
                contactPhone: lead.phone,
                contactEmail: lead.email,
                contactCompany: lead.company,
                channel: 'email',
                template: filledTemplate,
                emailSubject: `Partnership Opportunity - ${lead.company}`
            }
        });
    };

    return (
        <div className="p-6 max-w-7xl mx-auto bg-background min-h-screen">
            <div className="flex items-center justify-between mb-6">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center text-secondary hover:text-primary transition-colors"
                >
                    <ArrowLeft size={16} className="mr-2" />
                    Back to Leads
                </button>
                {!isEditing && (
                    <button
                        onClick={handleEdit}
                        className="flex items-center gap-2 px-4 py-2 bg-primary text-background rounded-lg hover:bg-primary/90 transition-colors"
                    >
                        <Pencil size={16} />
                        Edit Lead
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column: Profile & Actions */}
                <div className="space-y-6">
                    <div className="bg-surface rounded-xl border border-border p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-16 h-16 bg-surface-hover rounded-full flex items-center justify-center text-2xl font-bold text-primary border border-border">
                                {lead.name.charAt(0)}
                            </div>
                            <div className="text-right">
                                <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${STATUS_COLORS[lead.status]}`}>
                                    {lead.status}
                                </span>
                            </div>
                        </div>

                        {isEditing && editForm ? (
                            <div className="space-y-3">
                                <div>
                                    <label className="text-xs text-secondary">Name</label>
                                    <input
                                        type="text"
                                        className="w-full bg-background border border-border rounded-lg px-3 py-2 text-primary focus:ring-2 focus:ring-accent outline-none"
                                        value={editForm.name}
                                        onChange={e => setEditForm({ ...editForm, name: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="text-xs text-secondary">Title</label>
                                    <input
                                        type="text"
                                        className="w-full bg-background border border-border rounded-lg px-3 py-2 text-primary focus:ring-2 focus:ring-accent outline-none"
                                        value={editForm.title}
                                        onChange={e => setEditForm({ ...editForm, title: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="text-xs text-secondary">Company</label>
                                    <input
                                        type="text"
                                        className="w-full bg-background border border-border rounded-lg px-3 py-2 text-primary focus:ring-2 focus:ring-accent outline-none"
                                        value={editForm.company}
                                        onChange={e => setEditForm({ ...editForm, company: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="text-xs text-secondary">Industry</label>
                                    <select
                                        className="w-full bg-background border border-border rounded-lg px-3 py-2 text-primary focus:ring-2 focus:ring-accent outline-none"
                                        value={editForm.industry}
                                        onChange={e => setEditForm({ ...editForm, industry: e.target.value })}
                                    >
                                        <option value="Technology">Technology</option>
                                        <option value="Retail">Retail</option>
                                        <option value="Finance">Finance</option>
                                        <option value="Healthcare">Healthcare</option>
                                        <option value="Manufacturing">Manufacturing</option>
                                        <option value="E-commerce">E-commerce</option>
                                        <option value="Logistics">Logistics</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="text-xs text-secondary">Email</label>
                                    <input
                                        type="email"
                                        className="w-full bg-background border border-border rounded-lg px-3 py-2 text-primary focus:ring-2 focus:ring-accent outline-none"
                                        value={editForm.email || ""}
                                        onChange={e => setEditForm({ ...editForm, email: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="text-xs text-secondary">Phone</label>
                                    <input
                                        type="tel"
                                        className="w-full bg-background border border-border rounded-lg px-3 py-2 text-primary focus:ring-2 focus:ring-accent outline-none"
                                        value={editForm.phone || ""}
                                        onChange={e => setEditForm({ ...editForm, phone: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="text-xs text-secondary">Status</label>
                                    <select
                                        className="w-full bg-background border border-border rounded-lg px-3 py-2 text-primary focus:ring-2 focus:ring-accent outline-none"
                                        value={editForm.status}
                                        onChange={e => setEditForm({ ...editForm, status: e.target.value as Lead["status"] })}
                                    >
                                        {PIPELINE_STAGES.map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                </div>
                                <div className="flex gap-2 pt-3">
                                    <button onClick={handleSave} className="flex-1 bg-primary text-background py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors">
                                        <Save size={16} /> Save
                                    </button>
                                    <button onClick={handleCancel} className="flex-1 bg-surface-hover text-primary py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-surface-hover/80 transition-colors border border-border">
                                        <X size={16} /> Cancel
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <h1 className="text-xl font-bold text-primary mb-1">{lead.name}</h1>
                                <p className="text-primary font-medium mb-1">{lead.title}</p>
                                <p className="text-secondary mb-6">{lead.company}</p>

                                <div className="space-y-3">
                                    <div className="flex items-center text-primary">
                                        <Briefcase size={16} className="mr-3 text-secondary" />
                                        {lead.industry}
                                    </div>
                                    <div className="flex items-center text-primary">
                                        <Mail size={16} className="mr-3 text-secondary" />
                                        {lead.email || "-"}
                                    </div>
                                    <div className="flex items-center text-primary">
                                        <Phone size={16} className="mr-3 text-secondary" />
                                        {lead.phone || "-"}
                                    </div>
                                    <div className="flex items-center text-primary">
                                        <Calendar size={16} className="mr-3 text-secondary" />
                                        Last contacted: {lead.lastContacted}
                                    </div>
                                </div>

                                <div className="mt-6 pt-6 border-t border-border">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="w-8 h-8 rounded-full bg-surface-hover text-primary flex items-center justify-center text-xs font-bold border border-border">
                                            {lead.salesRepName.substring(0, 2).toUpperCase()}
                                        </div>
                                        <div>
                                            <div className="text-sm font-medium text-primary">{lead.salesRepName}</div>
                                            <div className="text-xs text-secondary">Sales Representative</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-4 pt-4 border-t border-border grid grid-cols-3 gap-3">
                                    <button className="flex flex-col items-center justify-center p-3 bg-background rounded-lg hover:bg-primary hover:text-background transition-colors group border border-border hover:border-primary">
                                        <Phone size={20} className="mb-1 text-secondary group-hover:text-background" />
                                        <span className="text-xs text-secondary group-hover:text-background">Call</span>
                                    </button>
                                    <button
                                        onClick={handleWhatsAppClick}
                                        className="flex flex-col items-center justify-center p-3 bg-background rounded-lg hover:bg-primary hover:text-background transition-colors group border border-border hover:border-primary"
                                    >
                                        <MessageSquare size={20} className="mb-1 text-secondary group-hover:text-background" />
                                        <span className="text-xs text-secondary group-hover:text-background">WhatsApp</span>
                                    </button>
                                    <button
                                        onClick={handleEmailClick}
                                        className="flex flex-col items-center justify-center p-3 bg-background rounded-lg hover:bg-primary hover:text-background transition-colors group border border-border hover:border-primary"
                                    >
                                        <Mail size={20} className="mb-1 text-secondary group-hover:text-background" />
                                        <span className="text-xs text-secondary group-hover:text-background">Email</span>
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* Right Column: Sales Assistant Tools */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Company Description */}
                    <div className="bg-surface rounded-xl border border-border p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-bold text-primary flex items-center gap-2">
                                <Building2 size={20} className="text-secondary" />
                                Lead Description
                            </h2>
                        </div>
                        <textarea
                            className="w-full bg-background border border-border rounded-lg px-4 py-3 text-primary text-sm min-h-[100px] focus:ring-2 focus:ring-accent outline-none"
                            value={companyDescription}
                            onChange={e => setCompanyDescription(e.target.value)}
                            placeholder="Describe the prospect's company profile, background, and key information..."
                        />
                    </div>

                    {/* First Message Template */}
                    <div className="bg-surface rounded-xl border border-border p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-bold text-primary flex items-center gap-2">
                                <FileText size={20} className="text-secondary" />
                                First Messages Template
                            </h2>
                            <button
                                onClick={() => copyToClipboard(firstMessageTemplate)}
                                className="flex items-center gap-2 px-3 py-1.5 bg-surface-hover hover:bg-surface-hover/80 text-primary rounded-lg text-sm transition-colors border border-border"
                            >
                                <Copy size={14} />
                                Copy
                            </button>
                        </div>
                        <textarea
                            className="w-full bg-background border border-border rounded-lg px-4 py-3 text-primary text-sm min-h-[150px] font-mono focus:ring-2 focus:ring-accent outline-none"
                            value={firstMessageTemplate}
                            onChange={e => setFirstMessageTemplate(e.target.value)}
                            placeholder="Write your first outreach message template..."
                        />
                        <p className="text-xs text-secondary mt-2">
                            Use [NAME], [COMPANY], [INDUSTRY], [YOUR_NAME] as placeholders. They will be auto-filled when copied.
                        </p>
                    </div>

                    {/* Potential Solutions */}
                    <div className="bg-surface rounded-xl border border-border p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-bold text-primary flex items-center gap-2">
                                <Lightbulb size={20} className="text-accent" />
                                Potential Solutions to Offer
                            </h2>
                        </div>
                        <textarea
                            className="w-full bg-background border border-border rounded-lg px-4 py-3 text-primary text-sm min-h-[120px] focus:ring-2 focus:ring-accent outline-none"
                            value={potentialSolutions}
                            onChange={e => setPotentialSolutions(e.target.value)}
                            placeholder="List potential solutions, products, or services to offer this prospect..."
                        />
                    </div>

                    {/* Attachments */}
                    <AttachmentSection
                        attachments={lead.attachments || []}
                        onAttachmentsChange={(newAttachments) => {
                            const updatedLead = { ...lead, attachments: newAttachments };
                            setLead(updatedLead);
                            // In a real app, we would save this to the backend/localStorage here
                            // For this prototype, we'll update the localStorage manually to persist
                            const capturedLeads: Lead[] = JSON.parse(localStorage.getItem("crm_captured_leads") || "[]");
                            const pipelineLeads: Lead[] = JSON.parse(localStorage.getItem("crm_pipeline_leads") || "[]");

                            const capturedIndex = capturedLeads.findIndex(l => l.id === lead.id);
                            if (capturedIndex >= 0) {
                                capturedLeads[capturedIndex] = updatedLead;
                                localStorage.setItem("crm_captured_leads", JSON.stringify(capturedLeads));
                            }

                            const pipelineIndex = pipelineLeads.findIndex(l => l.id === lead.id);
                            if (pipelineIndex >= 0) {
                                pipelineLeads[pipelineIndex] = updatedLead as any; // Cast for pipeline lead
                                localStorage.setItem("crm_pipeline_leads", JSON.stringify(pipelineLeads));
                            }
                        }}
                    />
                </div>
            </div>

            {/* Industry Persona-Based Templates Section */}
            {detectedPersona && showPersonaPanel && (
                <div className="mt-6 bg-surface rounded-xl border border-accent/20 p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center border border-accent/20">
                                <Factory size={20} className="text-accent" />
                            </div>
                            <div>
                                <h3 className="font-bold text-primary">Industry: {detectedPersona.industryName}</h3>
                                <p className="text-xs text-secondary">{detectedPersona.aiUseCases.length} AI Use Cases • {detectedPersona.decisionMakers.slice(0, 2).join(", ")}</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setShowPersonaPanel(false)}
                            className="text-secondary hover:text-primary text-sm"
                        >
                            Hide
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                        {/* Email Templates */}
                        <div className="bg-background rounded-lg p-4 border border-border">
                            <div className="flex items-center gap-2 text-sm font-medium text-primary mb-2">
                                <Mail size={14} className="text-blue-400" />
                                Email Templates
                            </div>
                            {detectedPersona.templates.emailTemplates.length === 0 ? (
                                <p className="text-xs text-secondary">No templates</p>
                            ) : (
                                <div className="space-y-1">
                                    {detectedPersona.templates.emailTemplates.slice(0, 2).map(t => (
                                        <button
                                            key={t.id}
                                            onClick={() => {
                                                setFirstMessageTemplate(t.content);
                                                copyToClipboard(t.content);
                                            }}
                                            className="w-full text-left text-xs text-secondary hover:text-primary hover:bg-surface-hover rounded px-2 py-1 flex items-center gap-1 transition-colors"
                                        >
                                            <Zap size={10} />
                                            {t.name}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* WhatsApp Templates */}
                        <div className="bg-background rounded-lg p-4 border border-border">
                            <div className="flex items-center gap-2 text-sm font-medium text-primary mb-2">
                                <MessageSquare size={14} className="text-green-400" />
                                WhatsApp
                            </div>
                            {detectedPersona.templates.whatsappTemplates.length === 0 ? (
                                <p className="text-xs text-secondary">No templates</p>
                            ) : (
                                <div className="space-y-1">
                                    {detectedPersona.templates.whatsappTemplates.slice(0, 2).map(t => (
                                        <button
                                            key={t.id}
                                            onClick={() => copyToClipboard(t.content)}
                                            className="w-full text-left text-xs text-secondary hover:text-primary hover:bg-surface-hover rounded px-2 py-1 flex items-center gap-1 transition-colors"
                                        >
                                            <Zap size={10} />
                                            {t.name}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Phone Scripts */}
                        <div className="bg-background rounded-lg p-4 border border-border">
                            <div className="flex items-center gap-2 text-sm font-medium text-primary mb-2">
                                <Phone size={14} className="text-orange-400" />
                                Phone Scripts
                            </div>
                            {detectedPersona.templates.phoneScripts.length === 0 ? (
                                <p className="text-xs text-secondary">No scripts</p>
                            ) : (
                                <div className="space-y-1">
                                    {detectedPersona.templates.phoneScripts.slice(0, 2).map(t => (
                                        <button
                                            key={t.id}
                                            onClick={() => copyToClipboard(t.content)}
                                            className="w-full text-left text-xs text-secondary hover:text-primary hover:bg-surface-hover rounded px-2 py-1 flex items-center gap-1 transition-colors"
                                        >
                                            <Zap size={10} />
                                            {t.name}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Objections */}
                        <div className="bg-background rounded-lg p-4 border border-border">
                            <div className="flex items-center gap-2 text-sm font-medium text-primary mb-2">
                                <Target size={14} className="text-red-400" />
                                Common Objections
                            </div>
                            {detectedPersona.commonObjections.length === 0 ? (
                                <p className="text-xs text-secondary">No objections</p>
                            ) : (
                                <div className="space-y-1">
                                    {detectedPersona.commonObjections.slice(0, 2).map(o => (
                                        <div
                                            key={o.id}
                                            title={`Response: ${o.response}`}
                                            className="text-xs text-secondary hover:bg-surface-hover rounded px-2 py-1 cursor-help truncate transition-colors"
                                        >
                                            "{o.objection.substring(0, 30)}..."
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sales Pitch */}
                    {detectedPersona.templates.salesPitch && (
                        <div className="bg-background rounded-lg p-3 border border-border">
                            <div className="flex items-center gap-2 text-xs font-medium text-secondary mb-1">
                                <Lightbulb size={12} />
                                Sales Pitch
                            </div>
                            <p className="text-sm text-primary">{detectedPersona.templates.salesPitch}</p>
                        </div>
                    )}
                </div>
            )}

            {/* Activity Timeline - Now at Bottom */}
            <div className="mt-6">
                <div className="bg-surface rounded-xl border border-border p-6 shadow-sm">
                    <h2 className="text-lg font-bold text-primary mb-6">Activity Timeline</h2>

                    <div className="space-y-6 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-border">
                        <div className="relative pl-10">
                            <div className="absolute left-2 top-1 w-4 h-4 rounded-full bg-background border-4 border-primary"></div>
                            <div className="bg-background p-4 rounded-lg border border-border">
                                <div className="flex justify-between items-start mb-1">
                                    <h4 className="font-medium text-primary">WhatsApp Message Sent</h4>
                                    <span className="text-xs text-secondary">2 hours ago</span>
                                </div>
                                <p className="text-sm text-secondary">"Hi {lead.name.split(" ")[0]}, just following up on our previous conversation regarding the enterprise plan."</p>
                            </div>
                        </div>

                        <div className="relative pl-10">
                            <div className="absolute left-2 top-1 w-4 h-4 rounded-full bg-secondary border-4 border-surface"></div>
                            <div className="bg-background p-4 rounded-lg border border-border">
                                <div className="flex justify-between items-start mb-1">
                                    <h4 className="font-medium text-primary">Lead Status Changed</h4>
                                    <span className="text-xs text-secondary">Yesterday</span>
                                </div>
                                <p className="text-sm text-secondary">Status changed to "{lead.status}"</p>
                            </div>
                        </div>

                        <div className="relative pl-10">
                            <div className="absolute left-2 top-1 w-4 h-4 rounded-full bg-surface-hover border-4 border-background"></div>
                            <div className="bg-background p-4 rounded-lg border border-border">
                                <div className="flex justify-between items-start mb-1">
                                    <h4 className="font-medium text-primary">New Lead Created</h4>
                                    <span className="text-xs text-secondary">3 days ago</span>
                                </div>
                                <p className="text-sm text-secondary">Lead imported from Website Form.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
