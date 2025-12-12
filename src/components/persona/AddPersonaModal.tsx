import { useState, useRef } from "react";
import { X, Plus, Trash2, Mail, MessageSquare, Phone, Share2, Sparkles, AlertCircle, Lightbulb, Zap, Users, ChevronDown, ChevronUp, Save, Paperclip, FileText, Upload, Download } from "lucide-react";
import type { IndustryPersona, ObjectionResponse, MessageTemplate, PersonaTemplates, AiUseCase, CustomerPersona } from "@/types/persona";

interface AddPersonaModalProps {
    isOpen: boolean;
    persona: IndustryPersona | null;
    onClose: () => void;
    onSave: (persona: IndustryPersona) => void;
}

type TabType = "profile" | "usecases" | "objections" | "templates" | "customer_persona";

const emptyTemplates: PersonaTemplates = {
    emailTemplates: [],
    whatsappTemplates: [],
    phoneScripts: [],
    socialMessages: [],
    salesPitch: ""
};

const emptyCustomerPersona: CustomerPersona = {
    demographics: { name: "", gender: "Any", ageRange: "", maritalStatus: "", children: "" },
    behavior: { hobbies: [], interests: [], values: [], worldview: "" },
    brandMedia: { brandAffiliates: [], mediaChannels: [] },
    psychographics: { needs: [], wants: [], reasonWhy: "" },
    emotional: { feelings: "", hopes: "", dreams: "", fears: [] }
};

// --- UseCase Editor Component ---
function UseCaseEditor({
    useCase,
    onUpdate,
    onRemove
}: {
    useCase: AiUseCase;
    onUpdate: (useCase: AiUseCase) => void;
    onRemove: () => void;
}) {
    const [isExpanded, setIsExpanded] = useState(!useCase.title);
    const [localUseCase, setLocalUseCase] = useState(useCase);

    // File input ref
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Convert painPoints array to string for textarea
    const [painPointsInput, setPainPointsInput] = useState(useCase.painPoints.join("\n"));

    const handleSave = () => {
        onUpdate({
            ...localUseCase,
            painPoints: painPointsInput.split("\n").map(s => s.trim()).filter(Boolean)
        });
        setIsExpanded(false);
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            const url = URL.createObjectURL(file);

            setLocalUseCase({
                ...localUseCase,
                attachmentName: file.name,
                attachmentUrl: url
            });
        }
    };

    return (
        <div className="bg-surface rounded-lg border border-border overflow-hidden">
            <div
                className="flex items-center justify-between p-3 cursor-pointer hover:bg-surface-hover transition-colors"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="flex items-center gap-2">
                    {isExpanded ? <ChevronUp size={14} className="text-secondary" /> : <ChevronDown size={14} className="text-secondary" />}
                    <span className="text-sm font-medium text-primary">{useCase.title || "New Use Case"}</span>
                </div>
                <button
                    onClick={(e) => { e.stopPropagation(); onRemove(); }}
                    className="text-red-400 hover:text-red-600 p-1"
                >
                    <Trash2 size={14} />
                </button>
            </div>

            {isExpanded && (
                <div className="p-3 pt-0 space-y-3 border-t border-border mt-2 pt-3">
                    <div>
                        <label className="block text-xs text-secondary mb-1">Use Case Title</label>
                        <input
                            type="text"
                            value={localUseCase.title}
                            onChange={e => setLocalUseCase({ ...localUseCase, title: e.target.value })}
                            placeholder="e.g., Predictive Maintenance"
                            className="w-full bg-background border border-border rounded px-3 py-1.5 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-secondary mb-1">Description</label>
                        <textarea
                            value={localUseCase.description}
                            onChange={e => setLocalUseCase({ ...localUseCase, description: e.target.value })}
                            placeholder="Describe the use case..."
                            rows={3}
                            className="w-full bg-background border border-border rounded px-3 py-1.5 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-secondary mb-1">Pain Points (one per line)</label>
                        <textarea
                            value={painPointsInput}
                            onChange={e => setPainPointsInput(e.target.value)}
                            placeholder="Pain point 1&#10;Pain point 2"
                            rows={3}
                            className="w-full bg-background border border-border rounded px-3 py-1.5 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-secondary mb-1">Attachment File</label>
                        <div className="flex items-center gap-2">
                            {/* Hidden file input */}
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileSelect}
                                className="hidden"
                                accept=".pdf,.ppt,.pptx,.xls,.xlsx,.csv,.doc,.docx"
                            />

                            <div className="flex-1 flex items-center gap-2 bg-background border border-border rounded px-3 py-2">
                                <Paperclip size={16} className="text-secondary flex-shrink-0" />
                                {localUseCase.attachmentName ? (
                                    <span className="text-sm text-primary flex-1 truncate">{localUseCase.attachmentName}</span>
                                ) : (
                                    <span className="text-sm text-muted flex-1 italic">No file attached</span>
                                )}

                                {localUseCase.attachmentName && localUseCase.attachmentUrl && (
                                    <a
                                        href={localUseCase.attachmentUrl}
                                        download={localUseCase.attachmentName}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-secondary hover:text-accent p-1"
                                        title="Download/View"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <Download size={14} />
                                    </a>
                                )}

                                {localUseCase.attachmentName && (
                                    <button
                                        onClick={() => setLocalUseCase({ ...localUseCase, attachmentName: undefined, attachmentUrl: undefined })}
                                        className="text-secondary hover:text-red-400 p-1"
                                        title="Remove file"
                                    >
                                        <X size={14} />
                                    </button>
                                )}
                            </div>

                            <button
                                onClick={() => fileInputRef.current?.click()}
                                className="px-3 py-2 bg-surface-hover hover:bg-surface-active border border-border rounded text-sm text-primary flex items-center gap-1 transition-colors whitespace-nowrap"
                            >
                                <Upload size={14} />
                                Upload File
                            </button>
                        </div>
                        <p className="text-xs text-muted mt-1">Supported: PDF, PPT, Excel, CSV</p>
                    </div>
                    <div className="flex justify-end gap-2 pt-2 border-t border-border">
                        <button
                            onClick={() => {
                                setLocalUseCase(useCase);
                                setPainPointsInput(useCase.painPoints.join("\n"));
                                setIsExpanded(false);
                            }}
                            className="px-3 py-1.5 text-sm text-secondary hover:text-primary transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            disabled={!localUseCase.title.trim()}
                            className="px-4 py-1.5 bg-primary hover:opacity-90 text-background text-sm rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            Save Use Case
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

// --- Objection Editor Component ---
function ObjectionEditor({
    objection,
    onUpdate,
    onRemove
}: {
    objection: ObjectionResponse;
    onUpdate: (objection: ObjectionResponse) => void;
    onRemove: () => void;
}) {
    const [isEditing, setIsEditing] = useState(!objection.objection);
    const [localObjection, setLocalObjection] = useState(objection);

    const handleSave = () => {
        onUpdate(localObjection);
        setIsEditing(false);
    };

    if (isEditing) {
        return (
            <div className="bg-surface-hover rounded-lg p-4 border border-border space-y-3">
                <input
                    type="text"
                    value={localObjection.objection}
                    onChange={e => setLocalObjection({ ...localObjection, objection: e.target.value })}
                    placeholder="Objection (e.g., Too expensive)"
                    className="w-full bg-background border border-border rounded px-3 py-2 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                />
                <textarea
                    value={localObjection.response}
                    onChange={e => setLocalObjection({ ...localObjection, response: e.target.value })}
                    placeholder="Response strategy..."
                    rows={3}
                    className="w-full bg-background border border-border rounded px-3 py-2 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                />
                <div className="flex justify-end gap-2">
                    <button
                        onClick={() => {
                            setLocalObjection(objection);
                            if (!objection.objection) onRemove();
                            else setIsEditing(false);
                        }}
                        className="px-3 py-1.5 text-sm text-secondary hover:text-primary"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={!localObjection.objection.trim()}
                        className="px-3 py-1.5 bg-primary text-background text-sm rounded hover:opacity-90 flex items-center gap-1"
                    >
                        <Save size={14} /> Save
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-surface rounded-lg p-4 border border-border group hover:border-accent transition-colors">
            <div className="flex justify-between items-start mb-2">
                <h4 className="text-sm font-medium text-primary">{objection.objection}</h4>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => setIsEditing(true)} className="text-secondary hover:text-primary">
                        <FileText size={14} />
                    </button>
                    <button onClick={onRemove} className="text-red-400 hover:text-red-600">
                        <Trash2 size={14} />
                    </button>
                </div>
            </div>
            <p className="text-sm text-secondary">{objection.response}</p>
        </div>
    );
}

// --- Sales Pitch Editor Component ---
function SalesPitchEditor({
    pitch,
    onSave
}: {
    pitch: string;
    onSave: (newPitch: string) => void;
}) {
    const [localPitch, setLocalPitch] = useState(pitch);
    const [hasChanges, setHasChanges] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setLocalPitch(e.target.value);
        setHasChanges(e.target.value !== pitch); // Simple dirty check
    };

    const handleSave = () => {
        onSave(localPitch);
        setHasChanges(false);
    };

    return (
        <div className="bg-surface rounded-lg border border-border p-4 space-y-3">
            <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-secondary flex items-center gap-1">
                    <Lightbulb size={14} className="text-yellow-500" />
                    Sales Pitch
                </label>
            </div>
            <textarea
                value={localPitch}
                onChange={handleChange}
                placeholder="Enter your sales pitch and key benefits here..."
                rows={6}
                className="w-full bg-background border border-border rounded px-3 py-2 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
            />
            <div className="flex justify-end gap-2">
                {hasChanges && (
                    <span className="text-xs text-orange-500 self-center">Unsaved changes</span>
                )}
                <button
                    onClick={handleSave}
                    disabled={!hasChanges}
                    className="px-3 py-1.5 bg-primary text-background text-sm rounded hover:opacity-90 flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <Save size={14} /> Save Changes
                </button>
            </div>
        </div>
    );
}

// Template Editor Component
function TemplateEditor({
    template,
    type,
    onUpdate,
    onRemove
}: {
    template: MessageTemplate;
    type: "email" | "whatsapp" | "phone" | "social";
    onUpdate: (template: MessageTemplate) => void;
    onRemove: () => void;
}) {
    const [isExpanded, setIsExpanded] = useState(!template.name); // Auto-expand new templates
    const [localTemplate, setLocalTemplate] = useState(template);

    const typeLabels = {
        email: "Email Template",
        whatsapp: "WhatsApp Message",
        phone: "Phone Script",
        social: "Social Message"
    };

    const handleSave = () => {
        onUpdate(localTemplate);
        setIsExpanded(false);
    };

    const hasChanges = JSON.stringify(localTemplate) !== JSON.stringify(template);

    return (
        <div className="bg-surface rounded-lg border border-border overflow-hidden">
            <div
                className="flex items-center justify-between p-3 cursor-pointer hover:bg-surface-hover transition-colors"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="flex items-center gap-2">
                    {isExpanded ? <ChevronUp size={14} className="text-secondary" /> : <ChevronDown size={14} className="text-secondary" />}
                    <span className="text-sm font-medium text-primary">{template.name || `New ${typeLabels[type]}`}</span>
                    {hasChanges && isExpanded && (
                        <span className="text-xs text-orange-500">• unsaved</span>
                    )}
                </div>
                <button
                    onClick={(e) => { e.stopPropagation(); onRemove(); }}
                    className="text-red-400 hover:text-red-600 p-1"
                >
                    <Trash2 size={14} />
                </button>
            </div>

            {isExpanded && (
                <div className="p-3 pt-0 space-y-3 border-t border-border mt-2 pt-3">
                    <div>
                        <label className="block text-xs text-secondary mb-1">Template Name</label>
                        <input
                            type="text"
                            value={localTemplate.name}
                            onChange={e => setLocalTemplate({ ...localTemplate, name: e.target.value })}
                            placeholder={`e.g., ${type === "email" ? "Cold Outreach" : type === "phone" ? "Discovery Call" : "First Contact"}`}
                            className="w-full bg-background border border-border rounded px-3 py-1.5 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                        />
                    </div>

                    {type === "email" && (
                        <div>
                            <label className="block text-xs text-secondary mb-1">Subject Line</label>
                            <input
                                type="text"
                                value={localTemplate.subject || ""}
                                onChange={e => setLocalTemplate({ ...localTemplate, subject: e.target.value })}
                                placeholder="e.g., Reducing downtime at [COMPANY]"
                                className="w-full bg-background border border-border rounded px-3 py-1.5 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                            />
                        </div>
                    )}

                    <div>
                        <label className="block text-xs text-secondary mb-1">
                            {type === "email" ? "Email Body" : type === "phone" ? "Script Content" : "Message Content"}
                        </label>
                        <textarea
                            value={localTemplate.content}
                            onChange={e => setLocalTemplate({ ...localTemplate, content: e.target.value })}
                            placeholder={
                                type === "email" ? "Hi [NAME],\n\nI noticed that [COMPANY]..." :
                                    type === "phone" ? "OPENING:\n\"Thanks for taking my call...\"\n\nDISCOVERY QUESTIONS:\n1. ..." :
                                        type === "whatsapp" ? "Hi [NAME], this is [YOUR_NAME] from..." :
                                            "Hi [NAME], I noticed your work at [COMPANY]..."
                            }
                            rows={type === "phone" ? 8 : 5}
                            className="w-full bg-background border border-border rounded px-3 py-2 text-sm font-mono text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                        />
                        <p className="text-xs text-muted mt-1">
                            Use placeholders: [NAME], [COMPANY], [INDUSTRY], [YOUR_NAME]
                        </p>
                    </div>

                    <label className="flex items-center gap-2 text-sm">
                        <input
                            type="checkbox"
                            checked={localTemplate.isDefault}
                            onChange={e => setLocalTemplate({ ...localTemplate, isDefault: e.target.checked })}
                            className="rounded border-border bg-background text-accent focus:ring-accent"
                        />
                        <span className="text-secondary">Set as default template</span>
                    </label>

                    {/* Save Button */}
                    <div className="flex justify-end gap-2 pt-2 border-t border-border">
                        <button
                            onClick={() => {
                                setLocalTemplate(template);
                                setIsExpanded(false);
                            }}
                            className="px-3 py-1.5 text-sm text-secondary hover:text-primary transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            disabled={!localTemplate.name.trim()}
                            className="px-4 py-1.5 bg-primary hover:opacity-90 text-background text-sm rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            Save Template
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

// --- Customer Persona Editor Component ---
function CustomerPersonaEditor({
    customerPersona,
    onChange
}: {
    customerPersona: CustomerPersona;
    onChange: (customerPersona: CustomerPersona) => void;
}) {
    const handleChange = (section: keyof CustomerPersona, field: string, value: any) => {
        onChange({
            ...customerPersona,
            [section]: {
                ...customerPersona[section],
                [field]: value
            }
        });
    };

    const handleArrayChange = (section: keyof CustomerPersona, field: string, value: string) => {
        onChange({
            ...customerPersona,
            [section]: {
                ...customerPersona[section],
                [field]: value.split(",").map(s => s.trim()).filter(Boolean)
            }
        });
    };

    return (
        <div className="space-y-8">
            {/* 1. Basic Demographics */}
            <div className="space-y-4">
                <h3 className="text-lg font-bold text-primary flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs border border-blue-500/30">1</span>
                    Basic Demographics
                </h3>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs text-secondary mb-1">Name / Archetype</label>
                        <input
                            type="text"
                            value={customerPersona.demographics.name}
                            onChange={e => handleChange("demographics", "name", e.target.value)}
                            placeholder="e.g., Plant Manager Mike"
                            className="w-full bg-background border border-border rounded px-3 py-2 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-secondary mb-1">Gender</label>
                        <select
                            value={customerPersona.demographics.gender}
                            onChange={e => handleChange("demographics", "gender", e.target.value)}
                            className="w-full bg-background border border-border rounded px-3 py-2 text-sm text-primary focus:ring-2 focus:ring-accent outline-none"
                        >
                            <option value="Any">Any</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs text-secondary mb-1">Age Range</label>
                        <input
                            type="text"
                            value={customerPersona.demographics.ageRange}
                            onChange={e => handleChange("demographics", "ageRange", e.target.value)}
                            placeholder="e.g., 45-55"
                            className="w-full bg-background border border-border rounded px-3 py-2 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-secondary mb-1">Marital Status & Children</label>
                        <div className="grid grid-cols-2 gap-2">
                            <input
                                type="text"
                                value={customerPersona.demographics.maritalStatus}
                                onChange={e => handleChange("demographics", "maritalStatus", e.target.value)}
                                placeholder="Status"
                                className="w-full bg-background border border-border rounded px-3 py-2 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                            />
                            <input
                                type="text"
                                value={customerPersona.demographics.children}
                                onChange={e => handleChange("demographics", "children", e.target.value)}
                                placeholder="Children"
                                className="w-full bg-background border border-border rounded px-3 py-2 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. Behavior & Lifestyle */}
            <div className="space-y-4 pt-4 border-t border-border">
                <h3 className="text-lg font-bold text-primary flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-xs border border-purple-500/30">2</span>
                    Behavior & Lifestyle
                </h3>
                <div className="space-y-3">
                    <div>
                        <label className="block text-xs text-secondary mb-1">Hobbies & Activities (comma-separated)</label>
                        <input
                            type="text"
                            value={customerPersona.behavior.hobbies.join(", ")}
                            onChange={e => handleArrayChange("behavior", "hobbies", e.target.value)}
                            placeholder="e.g., Fishing, DIY Projects, Sports"
                            className="w-full bg-background border border-border rounded px-3 py-2 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-secondary mb-1">Interests (comma-separated)</label>
                        <input
                            type="text"
                            value={customerPersona.behavior.interests.join(", ")}
                            onChange={e => handleArrayChange("behavior", "interests", e.target.value)}
                            placeholder="e.g., Process Optimization, Industry 4.0"
                            className="w-full bg-background border border-border rounded px-3 py-2 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-secondary mb-1">Values / Beliefs (comma-separated)</label>
                        <input
                            type="text"
                            value={customerPersona.behavior.values.join(", ")}
                            onChange={e => handleArrayChange("behavior", "values", e.target.value)}
                            placeholder="e.g., Reliability, Safety, Hard Work"
                            className="w-full bg-background border border-border rounded px-3 py-2 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-secondary mb-1">Opinion / Worldview</label>
                        <textarea
                            value={customerPersona.behavior.worldview}
                            onChange={e => handleChange("behavior", "worldview", e.target.value)}
                            placeholder="e.g., If it ain't broke, don't fix it."
                            rows={2}
                            className="w-full bg-background border border-border rounded px-3 py-2 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                        />
                    </div>
                </div>
            </div>

            {/* 3. Brand & Media */}
            <div className="space-y-4 pt-4 border-t border-border">
                <h3 className="text-lg font-bold text-primary flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center text-xs border border-orange-500/30">3</span>
                    Brand & Media Affiliations
                </h3>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs text-secondary mb-1">Brand Affiliates (comma-separated)</label>
                        <textarea
                            value={customerPersona.brandMedia.brandAffiliates.join(", ")}
                            onChange={e => handleArrayChange("brandMedia", "brandAffiliates", e.target.value)}
                            placeholder="e.g., Ford, Carhartt, Siemens"
                            rows={3}
                            className="w-full bg-background border border-border rounded px-3 py-2 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-secondary mb-1">Media Channels (comma-separated)</label>
                        <textarea
                            value={customerPersona.brandMedia.mediaChannels.join(", ")}
                            onChange={e => handleArrayChange("brandMedia", "mediaChannels", e.target.value)}
                            placeholder="e.g., Industry Week, LinkedIn, Morning News"
                            rows={3}
                            className="w-full bg-background border border-border rounded px-3 py-2 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                        />
                    </div>
                </div>
            </div>

            {/* 4. Psychographics */}
            <div className="space-y-4 pt-4 border-t border-border">
                <h3 className="text-lg font-bold text-primary flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center text-xs border border-red-500/30">4</span>
                    Psychographics (Why They Buy)
                </h3>
                <div className="space-y-3">
                    <div>
                        <label className="block text-xs text-secondary mb-1">Needs (External / Functional) - comma-separated</label>
                        <input
                            type="text"
                            value={customerPersona.psychographics.needs.join(", ")}
                            onChange={e => handleArrayChange("psychographics", "needs", e.target.value)}
                            placeholder="e.g., Eliminate surprise breakdowns, Hit production targets"
                            className="w-full bg-background border border-border rounded px-3 py-2 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-secondary mb-1">Wants (Internal / Emotional) - comma-separated</label>
                        <input
                            type="text"
                            value={customerPersona.psychographics.wants.join(", ")}
                            onChange={e => handleArrayChange("psychographics", "wants", e.target.value)}
                            placeholder="e.g., To be seen as an innovator, Less stress, Job security"
                            className="w-full bg-background border border-border rounded px-3 py-2 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-secondary mb-1">Reason Why (Emotional Logic)</label>
                        <textarea
                            value={customerPersona.psychographics.reasonWhy}
                            onChange={e => handleChange("psychographics", "reasonWhy", e.target.value)}
                            placeholder="e.g., Tired of firefighting and wants a predictable operation."
                            rows={2}
                            className="w-full bg-background border border-border rounded px-3 py-2 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                        />
                    </div>
                </div>
            </div>

            {/* 5. Emotional Landscape */}
            <div className="space-y-4 pt-4 border-t border-border">
                <h3 className="text-lg font-bold text-primary flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-pink-500/20 text-pink-400 flex items-center justify-center text-xs border border-pink-500/30">5</span>
                    Emotional Landscape
                </h3>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs text-secondary mb-1">Feelings (about themselves/peers)</label>
                        <textarea
                            value={customerPersona.emotional.feelings}
                            onChange={e => handleChange("emotional", "feelings", e.target.value)}
                            placeholder="e.g., Proud but frustrated by outdated systems."
                            rows={3}
                            className="w-full bg-background border border-border rounded px-3 py-2 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-secondary mb-1">Fears (comma-separated)</label>
                        <textarea
                            value={customerPersona.emotional.fears.join(", ")}
                            onChange={e => handleArrayChange("emotional", "fears", e.target.value)}
                            placeholder="e.g., Production halt, Safety incidents"
                            rows={3}
                            className="w-full bg-background border border-border rounded px-3 py-2 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-secondary mb-1">Hopes (Outcomes)</label>
                        <textarea
                            value={customerPersona.emotional.hopes}
                            onChange={e => handleChange("emotional", "hopes", e.target.value)}
                            placeholder="e.g., To modernize without disrupting culture."
                            rows={3}
                            className="w-full bg-background border border-border rounded px-3 py-2 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-secondary mb-1">Dreams (Ideal Future)</label>
                        <textarea
                            value={customerPersona.emotional.dreams}
                            onChange={e => handleChange("emotional", "dreams", e.target.value)}
                            placeholder="e.g., Running a 'smart factory' that runs itself."
                            rows={3}
                            className="w-full bg-background border border-border rounded px-3 py-2 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export function AddPersonaModal({ isOpen, persona, onClose, onSave }: AddPersonaModalProps) {
    const [activeTab, setActiveTab] = useState<TabType>("profile");

    // Profile fields
    const [industryName, setIndustryName] = useState(persona?.industryName || "");
    const [industryKeywordsInput, setIndustryKeywordsInput] = useState(persona?.industryKeywords.join(", ") || "");
    const [decisionMakersInput, setDecisionMakersInput] = useState(persona?.decisionMakers.join(", ") || "");
    const [buyingCycle, setBuyingCycle] = useState(persona?.buyingCycle || "");

    // Use cases & Pain points
    const [useCases, setUseCases] = useState<AiUseCase[]>(persona?.aiUseCases || []);
    // Legacy pain points (general ones, not specific to use case)
    const [painPointsInput, setPainPointsInput] = useState(persona?.painPoints.join("\n") || "");

    // Objections
    const [objections, setObjections] = useState<ObjectionResponse[]>(persona?.commonObjections || []);

    // Templates
    const [templates, setTemplates] = useState<PersonaTemplates>(persona?.templates || emptyTemplates);

    // Customer Persona
    const [customerPersona, setCustomerPersona] = useState<CustomerPersona>(persona?.customerPersona || emptyCustomerPersona);

    if (!isOpen) return null;

    const handleSave = () => {
        const industryKeywords = industryKeywordsInput.split(",").map(s => s.trim()).filter(Boolean);
        const decisionMakers = decisionMakersInput.split(",").map(s => s.trim()).filter(Boolean);
        const painPoints = painPointsInput.split("\n").map(s => s.trim()).filter(Boolean);

        const newPersona: IndustryPersona = {
            id: persona?.id || `industry-${Date.now()}`,
            industryName,
            industryKeywords,
            aiUseCases: useCases,
            painPoints,
            decisionMakers,
            buyingCycle,
            commonObjections: objections,
            templates: templates,
            customerPersona: customerPersona,
            createdAt: persona?.createdAt || new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        onSave(newPersona);
        resetForm();
    };

    const resetForm = () => {
        setActiveTab("profile");
        setIndustryName("");
        setIndustryKeywordsInput("");
        setDecisionMakersInput("");
        setBuyingCycle("");
        setUseCases([]);
        setPainPointsInput("");
        setObjections([]);
        setTemplates(emptyTemplates);
        setCustomerPersona(emptyCustomerPersona);
    };

    const addObjection = () => {
        setObjections([...objections, {
            id: `obj-${Date.now()}`,
            objection: "",
            response: ""
        }]);
    };

    const updateObjection = (updated: ObjectionResponse) => {
        setObjections(objections.map(o => o.id === updated.id ? updated : o));
    };

    const removeObjection = (id: string) => {
        setObjections(objections.filter(o => o.id !== id));
    };

    const addUseCase = () => {
        setUseCases([...useCases, {
            id: `uc-${Date.now()}`,
            title: "",
            description: "",
            painPoints: []
        }]);
    };

    const updateUseCase = (updated: AiUseCase) => {
        setUseCases(useCases.map(uc => uc.id === updated.id ? updated : uc));
    };

    const removeUseCase = (id: string) => {
        setUseCases(useCases.filter(uc => uc.id !== id));
    };

    const addTemplate = (type: "email" | "whatsapp" | "phone" | "social") => {
        const newTemplate: MessageTemplate = {
            id: `template-${Date.now()}`,
            name: "",
            subject: type === "email" ? "" : undefined,
            content: "",
            isDefault: false
        };

        const key = type === "email" ? "emailTemplates" :
            type === "whatsapp" ? "whatsappTemplates" :
                type === "phone" ? "phoneScripts" : "socialMessages";

        setTemplates({
            ...templates,
            [key]: [...templates[key], newTemplate]
        });
    };

    const updateTemplate = (type: "email" | "whatsapp" | "phone" | "social", updatedTemplate: MessageTemplate) => {
        const key = type === "email" ? "emailTemplates" :
            type === "whatsapp" ? "whatsappTemplates" :
                type === "phone" ? "phoneScripts" : "socialMessages";

        setTemplates({
            ...templates,
            [key]: templates[key].map(t => t.id === updatedTemplate.id ? updatedTemplate : t)
        });
    };

    const removeTemplate = (type: "email" | "whatsapp" | "phone" | "social", templateId: string) => {
        const key = type === "email" ? "emailTemplates" :
            type === "whatsapp" ? "whatsappTemplates" :
                type === "phone" ? "phoneScripts" : "socialMessages";

        setTemplates({
            ...templates,
            [key]: templates[key].filter(t => t.id !== templateId)
        });
    };

    const handleSalesPitchUpdate = (newPitch: string) => {
        setTemplates({
            ...templates,
            salesPitch: newPitch
        });
    };

    const tabs = [
        { id: "profile" as TabType, label: "Industry Profile" },
        { id: "usecases" as TabType, label: "AI Use Cases" },
        { id: "objections" as TabType, label: "Objections" },
        { id: "templates" as TabType, label: "Templates" },
        { id: "customer_persona" as TabType, label: "Customer Persona" }
    ];

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-surface rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col border border-border">
                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-border">
                    <h2 className="text-xl font-bold text-primary">
                        {persona ? "Edit Industry Persona" : "Create Industry Persona"}
                    </h2>
                    <button onClick={onClose} className="text-secondary hover:text-primary transition-colors">
                        <X size={24} />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-border px-6">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === tab.id
                                ? "border-accent text-primary"
                                : "border-transparent text-secondary hover:text-primary"
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    {activeTab === "profile" && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-secondary mb-1">Industry Name *</label>
                                <input
                                    type="text"
                                    value={industryName}
                                    onChange={e => setIndustryName(e.target.value)}
                                    placeholder="e.g., Manufacturing, Healthcare, Financial Services"
                                    className="w-full bg-background border border-border rounded-lg px-4 py-2 text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-secondary mb-1">Industry Keywords (comma-separated) *</label>
                                <input
                                    type="text"
                                    value={industryKeywordsInput}
                                    onChange={e => setIndustryKeywordsInput(e.target.value)}
                                    placeholder="e.g., manufacturing, factory, production, industrial"
                                    className="w-full bg-background border border-border rounded-lg px-4 py-2 text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                                />
                                <p className="text-xs text-muted mt-1">Keywords help match leads to this industry</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-secondary mb-1">
                                    <Users size={14} className="inline mr-1" />
                                    Decision Makers (comma-separated)
                                </label>
                                <input
                                    type="text"
                                    value={decisionMakersInput}
                                    onChange={e => setDecisionMakersInput(e.target.value)}
                                    placeholder="e.g., CEO, CTO, Plant Manager, Operations Director"
                                    className="w-full bg-background border border-border rounded-lg px-4 py-2 text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-secondary mb-1">Buying Cycle</label>
                                <textarea
                                    value={buyingCycle}
                                    onChange={e => setBuyingCycle(e.target.value)}
                                    placeholder="Describe how this industry typically buys AI solutions..."
                                    rows={3}
                                    className="w-full bg-background border border-border rounded-lg px-4 py-2 text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-muted"
                                />
                            </div>
                            <div className="bg-purple-900/20 border border-purple-500/20 rounded-lg p-4 mt-4">
                                <div className="flex items-center gap-2 text-purple-400 mb-2">
                                    <Sparkles size={18} />
                                    <span className="font-medium">AI Suggestion</span>
                                </div>
                                <p className="text-sm text-purple-300">
                                    AI-powered industry insights will be available soon. Enter your details manually for now.
                                </p>
                            </div>
                        </div>
                    )}

                    {activeTab === "usecases" && (
                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between items-center mb-4">
                                    <label className="block text-sm font-medium text-secondary">
                                        <Zap size={14} className="inline mr-1 text-yellow-500" />
                                        AI Use Cases
                                    </label>
                                    <button
                                        onClick={addUseCase}
                                        className="flex items-center gap-1 text-sm text-accent hover:text-accent-hover font-medium"
                                    >
                                        <Plus size={16} />
                                        Add Use Case
                                    </button>
                                </div>

                                {useCases.length === 0 ? (
                                    <div className="text-center py-8 text-muted bg-surface-hover rounded-lg border border-border">
                                        <p>No use cases added yet</p>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        {useCases.map(uc => (
                                            <UseCaseEditor
                                                key={uc.id}
                                                useCase={uc}
                                                onUpdate={updateUseCase}
                                                onRemove={() => removeUseCase(uc.id)}
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="pt-4 border-t border-border">
                                <label className="block text-sm font-medium text-secondary mb-1">
                                    <AlertCircle size={14} className="inline mr-1 text-red-500" />
                                    General Industry Pain Points (one per line)
                                </label>
                                <textarea
                                    value={painPointsInput}
                                    onChange={e => setPainPointsInput(e.target.value)}
                                    placeholder="High equipment downtime costs&#10;Quality control inconsistencies&#10;Supply chain disruptions&#10;Labor shortage"
                                    rows={5}
                                    className="w-full bg-background border border-border rounded-lg px-4 py-2 text-primary focus:ring-2 focus:ring-accent outline-none font-mono text-sm placeholder:text-muted"
                                />
                                <p className="text-xs text-muted mt-1">Overall challenges not tied to a specific use case</p>
                            </div>
                        </div>
                    )}

                    {activeTab === "objections" && (
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <p className="text-sm text-secondary">Add common objections from this industry and prepare responses.</p>
                                <button
                                    onClick={addObjection}
                                    className="flex items-center gap-1 text-sm text-accent hover:text-accent-hover font-medium"
                                >
                                    <Plus size={16} />
                                    Add Objection
                                </button>
                            </div>

                            {objections.length === 0 ? (
                                <div className="text-center py-8 text-muted">
                                    <AlertCircle size={32} className="mx-auto mb-2 opacity-50" />
                                    <p>No objections added yet</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {objections.map((obj) => (
                                        <ObjectionEditor
                                            key={obj.id}
                                            objection={obj}
                                            onUpdate={updateObjection}
                                            onRemove={() => removeObjection(obj.id)}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === "templates" && (
                        <div className="space-y-6">
                            {/* Sales Pitch */}
                            <SalesPitchEditor
                                pitch={templates.salesPitch || ""}
                                onSave={handleSalesPitchUpdate}
                            />

                            {/* Email Templates */}
                            <div>
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-2">
                                        <Mail size={18} className="text-blue-500" />
                                        <span className="font-medium text-primary">Email Templates</span>
                                    </div>
                                    <button
                                        onClick={() => addTemplate("email")}
                                        className="flex items-center gap-1 text-sm text-blue-500 hover:text-blue-400 font-medium"
                                    >
                                        <Plus size={16} />
                                        Add Email
                                    </button>
                                </div>
                                {templates.emailTemplates.length === 0 ? (
                                    <p className="text-sm text-muted py-4 text-center bg-surface-hover rounded-lg">No email templates yet. Click "Add Email" to create one.</p>
                                ) : (
                                    <div className="space-y-2">
                                        {templates.emailTemplates.map(t => (
                                            <TemplateEditor
                                                key={t.id}
                                                template={t}
                                                type="email"
                                                onUpdate={updated => updateTemplate("email", updated)}
                                                onRemove={() => removeTemplate("email", t.id)}
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* WhatsApp Templates */}
                            <div>
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-2">
                                        <MessageSquare size={18} className="text-green-500" />
                                        <span className="font-medium text-primary">WhatsApp Messages</span>
                                    </div>
                                    <button
                                        onClick={() => addTemplate("whatsapp")}
                                        className="flex items-center gap-1 text-sm text-green-500 hover:text-green-400 font-medium"
                                    >
                                        <Plus size={16} />
                                        Add Message
                                    </button>
                                </div>
                                {templates.whatsappTemplates.length === 0 ? (
                                    <p className="text-sm text-muted py-4 text-center bg-surface-hover rounded-lg">No WhatsApp templates yet.</p>
                                ) : (
                                    <div className="space-y-2">
                                        {templates.whatsappTemplates.map(t => (
                                            <TemplateEditor
                                                key={t.id}
                                                template={t}
                                                type="whatsapp"
                                                onUpdate={updated => updateTemplate("whatsapp", updated)}
                                                onRemove={() => removeTemplate("whatsapp", t.id)}
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Phone Scripts */}
                            <div>
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-2">
                                        <Phone size={18} className="text-orange-500" />
                                        <span className="font-medium text-primary">Phone Scripts</span>
                                    </div>
                                    <button
                                        onClick={() => addTemplate("phone")}
                                        className="flex items-center gap-1 text-sm text-orange-500 hover:text-orange-400 font-medium"
                                    >
                                        <Plus size={16} />
                                        Add Script
                                    </button>
                                </div>
                                {templates.phoneScripts.length === 0 ? (
                                    <p className="text-sm text-muted py-4 text-center bg-surface-hover rounded-lg">No phone scripts yet.</p>
                                ) : (
                                    <div className="space-y-2">
                                        {templates.phoneScripts.map(t => (
                                            <TemplateEditor
                                                key={t.id}
                                                template={t}
                                                type="phone"
                                                onUpdate={updated => updateTemplate("phone", updated)}
                                                onRemove={() => removeTemplate("phone", t.id)}
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Social Messages */}
                            <div>
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-2">
                                        <Share2 size={18} className="text-pink-500" />
                                        <span className="font-medium text-primary">Social Messages (LinkedIn)</span>
                                    </div>
                                    <button
                                        onClick={() => addTemplate("social")}
                                        className="flex items-center gap-1 text-sm text-pink-500 hover:text-pink-400 font-medium"
                                    >
                                        <Plus size={16} />
                                        Add Message
                                    </button>
                                </div>
                                {templates.socialMessages.length === 0 ? (
                                    <p className="text-sm text-muted py-4 text-center bg-surface-hover rounded-lg">No social messages yet.</p>
                                ) : (
                                    <div className="space-y-2">
                                        {templates.socialMessages.map(t => (
                                            <TemplateEditor
                                                key={t.id}
                                                template={t}
                                                type="social"
                                                onUpdate={updated => updateTemplate("social", updated)}
                                                onRemove={() => removeTemplate("social", t.id)}
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                    {activeTab === "customer_persona" && (
                        <CustomerPersonaEditor
                            customerPersona={customerPersona}
                            onChange={setCustomerPersona}
                        />
                    )}
                </div>

                {/* Footer */}
                <div className="flex justify-end gap-3 p-6 border-t border-border">
                    <button
                        onClick={() => { resetForm(); onClose(); }}
                        className="px-4 py-2 text-secondary hover:text-primary transition-colors font-medium"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={!industryName.trim() || !industryKeywordsInput.trim()}
                        className="px-6 py-2 bg-primary hover:opacity-90 text-background rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        {persona ? "Update Industry" : "Create Industry"}
                    </button>
                </div>
            </div>
        </div>
    );
}
