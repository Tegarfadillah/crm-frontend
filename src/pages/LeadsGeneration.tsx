import { useState } from "react";
import { Sparkles, Building2, Globe, Users, Send, RefreshCw, MessageSquare, Wand2 } from "lucide-react";

interface GeneratedLead {
    id: string;
    name: string;
    title: string;
    company: string;
    industry: string;
    email: string;
    phone?: string;
    linkedin?: string;
    location: string;
}

// Mock generated leads (would come from Apollo API)
const MOCK_GENERATED_LEADS: GeneratedLead[] = [
    {
        id: "gen-1",
        name: "Michael Chen",
        title: "VP of Engineering",
        company: "TechStart Inc",
        industry: "Technology",
        email: "michael.chen@techstart.com",
        phone: "+62 815 1234 5678",
        linkedin: "linkedin.com/in/michaelchen",
        location: "Jakarta, Indonesia"
    },
    {
        id: "gen-2",
        name: "Sarah Williams",
        title: "Head of Operations",
        company: "LogiPro Solutions",
        industry: "Logistics",
        email: "s.williams@logipro.com",
        location: "Surabaya, Indonesia"
    },
    {
        id: "gen-3",
        name: "Ahmad Rizky",
        title: "Procurement Director",
        company: "Indo Manufacturing",
        industry: "Manufacturing",
        email: "ahmad.rizky@indomfg.co.id",
        phone: "+62 812 9876 5432",
        location: "Bandung, Indonesia"
    }
];

// Additional mock leads for prompt-based generation
const PROMPT_GENERATED_LEADS: GeneratedLead[] = [
    {
        id: "prompt-1",
        name: "David Hartono",
        title: "CTO",
        company: "FinanceHub ID",
        industry: "Finance",
        email: "david.h@financehub.co.id",
        phone: "+62 811 2233 4455",
        location: "Jakarta, Indonesia"
    },
    {
        id: "prompt-2",
        name: "Lisa Tanaka",
        title: "VP of Sales",
        company: "CloudScale Asia",
        industry: "Technology",
        email: "lisa.t@cloudscale.asia",
        location: "Singapore"
    },
    {
        id: "prompt-3",
        name: "Budi Prakoso",
        title: "Chief Digital Officer",
        company: "RetailMax Indonesia",
        industry: "Retail",
        email: "budi.p@retailmax.id",
        phone: "+62 813 5566 7788",
        location: "Surabaya, Indonesia"
    },
    {
        id: "prompt-4",
        name: "Maria Santos",
        title: "Head of Procurement",
        company: "MedTech Solutions",
        industry: "Healthcare",
        email: "maria.s@medtech.com",
        location: "Manila, Philippines"
    }
];

type SearchMode = "filters" | "prompt";

export function LeadsGeneration() {
    const [searchMode, setSearchMode] = useState<SearchMode>("prompt");
    const [searchQuery, setSearchQuery] = useState("");
    const [industryFilter, setIndustryFilter] = useState("All");
    const [locationFilter, setLocationFilter] = useState("");
    const [promptQuery, setPromptQuery] = useState("");
    const [generatedLeads, setGeneratedLeads] = useState<GeneratedLead[]>(MOCK_GENERATED_LEADS);
    const [selectedLeads, setSelectedLeads] = useState<Set<string>>(new Set());
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGenerate = () => {
        setIsGenerating(true);
        setTimeout(() => {
            setIsGenerating(false);
            if (searchMode === "prompt" && promptQuery.trim()) {
                // Simulate AI-powered lead generation based on prompt
                setGeneratedLeads([...PROMPT_GENERATED_LEADS, ...MOCK_GENERATED_LEADS]);
            } else {
                setGeneratedLeads(MOCK_GENERATED_LEADS);
            }
        }, 1500);
    };

    const toggleSelectLead = (id: string) => {
        const newSelected = new Set(selectedLeads);
        if (newSelected.has(id)) {
            newSelected.delete(id);
        } else {
            newSelected.add(id);
        }
        setSelectedLeads(newSelected);
    };

    const selectAll = () => {
        if (selectedLeads.size === generatedLeads.length) {
            setSelectedLeads(new Set());
        } else {
            setSelectedLeads(new Set(generatedLeads.map(l => l.id)));
        }
    };

    const sendToCaptured = () => {
        if (selectedLeads.size === 0) {
            alert("Please select at least one lead to send");
            return;
        }

        const leadsToSend = generatedLeads.filter(l => selectedLeads.has(l.id));
        const existingLeads = JSON.parse(localStorage.getItem("crm_captured_leads") || "[]");
        const newLeads = leadsToSend.map(lead => ({
            id: `captured-${Date.now()}-${lead.id}`,
            name: lead.name,
            title: lead.title,
            company: lead.company,
            industry: lead.industry,
            email: lead.email,
            phone: lead.phone,
            status: "New Leads",
            lastContacted: new Date().toISOString().split("T")[0],
            salesRepId: "1",
            salesRepName: "Unassigned"
        }));

        localStorage.setItem("crm_captured_leads", JSON.stringify([...existingLeads, ...newLeads]));
        setGeneratedLeads(generatedLeads.filter(l => !selectedLeads.has(l.id)));
        setSelectedLeads(new Set());
        alert(`Successfully sent ${leadsToSend.length} leads to Leads Captured!`);
    };

    const examplePrompts = [
        "Find decision makers at tech companies in Jakarta with 50-200 employees",
        "VP and Director level contacts in manufacturing industry in Indonesia",
        "C-level executives at logistics companies in Southeast Asia",
        "Head of Procurement at retail companies with revenue over $10M"
    ];

    return (
        <div className="p-6 min-h-screen bg-background text-primary">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
                        <Sparkles className="text-accent" size={28} />
                        Leads Generation
                    </h1>
                    <p className="text-sm text-secondary">Generate leads using AI prompts or filters, then send to Leads Captured</p>
                </div>
            </div>

            {/* Search Mode Toggle */}
            <div className="bg-surface rounded-xl border border-border p-6 shadow-sm mb-6">
                <div className="flex gap-2 mb-6">
                    <button
                        onClick={() => setSearchMode("prompt")}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${searchMode === "prompt"
                            ? "bg-primary text-background"
                            : "bg-surface-hover text-secondary hover:text-primary"
                            }`}
                    >
                        <Wand2 size={18} />
                        AI Prompt
                    </button>
                    <button
                        onClick={() => setSearchMode("filters")}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${searchMode === "filters"
                            ? "bg-primary text-background"
                            : "bg-surface-hover text-secondary hover:text-primary"
                            }`}
                    >
                        <Building2 size={18} />
                        Manual Filters
                    </button>
                </div>

                {searchMode === "prompt" ? (
                    <div className="space-y-4">
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium text-secondary mb-2">
                                <MessageSquare size={16} />
                                Describe the leads you want to find
                            </label>
                            <textarea
                                rows={3}
                                placeholder="e.g., Find me VP of Engineering and CTO level contacts at technology companies in Jakarta, Indonesia with 50-500 employees..."
                                value={promptQuery}
                                onChange={e => setPromptQuery(e.target.value)}
                                className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-primary focus:ring-2 focus:ring-accent outline-none resize-none placeholder:text-secondary/50"
                            />
                        </div>

                        {/* Example Prompts */}
                        <div>
                            <p className="text-xs text-secondary mb-2">Try these examples:</p>
                            <div className="flex flex-wrap gap-2">
                                {examplePrompts.map((prompt, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setPromptQuery(prompt)}
                                        className="px-3 py-1.5 bg-surface-hover hover:bg-surface-hover/80 text-secondary hover:text-primary text-xs rounded-lg transition-colors border border-border"
                                    >
                                        {prompt.substring(0, 40)}...
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-secondary mb-1">
                                <Building2 size={14} className="inline mr-1" />
                                Industry
                            </label>
                            <select
                                value={industryFilter}
                                onChange={e => setIndustryFilter(e.target.value)}
                                className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-primary focus:ring-2 focus:ring-accent outline-none"
                            >
                                <option value="All">All Industries</option>
                                <option value="Technology">Technology</option>
                                <option value="Manufacturing">Manufacturing</option>
                                <option value="Logistics">Logistics</option>
                                <option value="Finance">Finance</option>
                                <option value="Healthcare">Healthcare</option>
                                <option value="Retail">Retail</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-secondary mb-1">
                                <Globe size={14} className="inline mr-1" />
                                Location
                            </label>
                            <input
                                type="text"
                                placeholder="e.g., Jakarta, Indonesia"
                                value={locationFilter}
                                onChange={e => setLocationFilter(e.target.value)}
                                className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-secondary/50"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-secondary mb-1">
                                <Users size={14} className="inline mr-1" />
                                Job Title
                            </label>
                            <input
                                type="text"
                                placeholder="e.g., VP, Director, Manager"
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-primary focus:ring-2 focus:ring-accent outline-none placeholder:text-secondary/50"
                            />
                        </div>
                    </div>
                )}

                <button
                    onClick={handleGenerate}
                    disabled={isGenerating || (searchMode === "prompt" && !promptQuery.trim())}
                    className="mt-6 bg-primary hover:bg-primary/90 text-background px-6 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isGenerating ? (
                        <>
                            <RefreshCw size={18} className="animate-spin" />
                            Generating...
                        </>
                    ) : (
                        <>
                            <Sparkles size={18} />
                            {searchMode === "prompt" ? "Generate with AI" : "Generate Leads"}
                        </>
                    )}
                </button>
            </div>

            {/* Results */}
            <div className="bg-surface rounded-xl border border-border shadow-sm overflow-hidden">
                <div className="p-4 border-b border-border flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <label className="flex items-center gap-2 text-sm text-primary">
                            <input
                                type="checkbox"
                                checked={selectedLeads.size === generatedLeads.length && generatedLeads.length > 0}
                                onChange={selectAll}
                                className="w-4 h-4 rounded border-border bg-background text-primary focus:ring-accent"
                            />
                            Select All
                        </label>
                        <span className="text-sm text-secondary">
                            {selectedLeads.size} of {generatedLeads.length} selected
                        </span>
                    </div>
                    <button
                        onClick={sendToCaptured}
                        disabled={selectedLeads.size === 0}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Send size={16} />
                        Send to Leads Captured
                    </button>
                </div>

                <table className="w-full text-left text-sm">
                    <thead className="bg-surface-hover text-secondary uppercase font-medium border-b border-border">
                        <tr>
                            <th className="px-6 py-4 w-12"></th>
                            <th className="px-6 py-4">Name / Title</th>
                            <th className="px-6 py-4">Company / Industry</th>
                            <th className="px-6 py-4">Contact</th>
                            <th className="px-6 py-4">Location</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {generatedLeads.map(lead => (
                            <tr key={lead.id} className="hover:bg-surface-hover transition-colors">
                                <td className="px-6 py-4">
                                    <input
                                        type="checkbox"
                                        checked={selectedLeads.has(lead.id)}
                                        onChange={() => toggleSelectLead(lead.id)}
                                        className="w-4 h-4 rounded border-border bg-background text-primary focus:ring-accent"
                                    />
                                </td>
                                <td className="px-6 py-4">
                                    <div className="font-medium text-primary">{lead.name}</div>
                                    <div className="text-xs text-secondary">{lead.title}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-primary">{lead.company}</div>
                                    <div className="text-xs text-secondary">{lead.industry}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-primary text-xs">{lead.email}</div>
                                    <div className="text-xs text-secondary">{lead.phone || "-"}</div>
                                </td>
                                <td className="px-6 py-4 text-secondary text-sm">
                                    {lead.location}
                                </td>
                            </tr>
                        ))}
                        {generatedLeads.length === 0 && (
                            <tr>
                                <td colSpan={5} className="px-6 py-12 text-center text-secondary">
                                    No leads generated yet. Use the search criteria above to generate leads.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Apollo Integration Notice */}
            <div className="mt-6 bg-accent/10 border border-accent/20 rounded-xl p-4">
                <h3 className="font-medium text-accent mb-1 flex items-center gap-2">
                    <Wand2 size={18} />
                    AI-Powered Lead Generation
                </h3>
                <p className="text-sm text-primary/80">
                    Use natural language prompts to describe your ideal customer profile. The AI will parse your requirements
                    and search Apollo.io to find matching leads. Currently showing mock data for demonstration.
                </p>
            </div>
        </div>
    );
}
