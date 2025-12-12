import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Filter, Search, Pencil, UserCheck, Send, Trash2, Shield } from "lucide-react";
import type { Lead, PipelineLead } from "@/types/pipeline";
import { STATUS_COLORS } from "@/types/pipeline";
import { EditLeadModal } from "./EditLeadModal";
import { TransferToPipelineModal } from "./TransferToPipelineModal";
import { usePermissions } from "@/hooks/usePermissions";

interface LeadListProps {
    leads: Lead[];
    onLeadsChange: (leads: Lead[]) => void;
    onTransferToPipeline: (pipelineLead: PipelineLead) => void;
}

export function LeadList({ leads, onLeadsChange, onTransferToPipeline }: LeadListProps) {
    const navigate = useNavigate();
    const { canEditLeads } = usePermissions();
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [industryFilter, setIndustryFilter] = useState("All");
    const [editingLead, setEditingLead] = useState<Lead | null>(null);
    const [transferringLead, setTransferringLead] = useState<Lead | null>(null);
    const [selectedLeads, setSelectedLeads] = useState<Set<string>>(new Set());
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    const industries = ["All", ...new Set(leads.map(l => l.industry))];
    const statuses = ["All", ...new Set(leads.map(l => l.status))];

    const filteredLeads = leads.filter(lead => {
        const matchesSearch = lead.name.toLowerCase().includes(search.toLowerCase()) ||
            lead.company.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = statusFilter === "All" || lead.status === statusFilter;
        const matchesIndustry = industryFilter === "All" || lead.industry === industryFilter;
        return matchesSearch && matchesStatus && matchesIndustry;
    });

    const handleSave = (updatedLead: Lead) => {
        onLeadsChange(leads.map(l => l.id === updatedLead.id ? updatedLead : l));
        setEditingLead(null);
    };

    const handleDelete = (leadId: string) => {
        onLeadsChange(leads.filter(l => l.id !== leadId));
        setEditingLead(null);
    };

    const handleBulkDelete = () => {
        if (selectedLeads.size === 0) return;
        onLeadsChange(leads.filter(l => !selectedLeads.has(l.id)));
        setSelectedLeads(new Set());
        setShowDeleteConfirm(false);
    };

    const handleTransfer = (pipelineLead: PipelineLead) => {
        onLeadsChange(leads.filter(l => l.id !== pipelineLead.id));
        onTransferToPipeline(pipelineLead);
        setTransferringLead(null);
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
        if (selectedLeads.size === filteredLeads.length) {
            setSelectedLeads(new Set());
        } else {
            setSelectedLeads(new Set(filteredLeads.map(l => l.id)));
        }
    };

    useEffect(() => {
        if (editingLead && !leads.find(l => l.id === editingLead.id)) {
            setEditingLead(null);
        }
    }, [leads, editingLead]);

    // Clear selection when leads change
    useEffect(() => {
        setSelectedLeads(prev => {
            const newSet = new Set<string>();
            prev.forEach(id => {
                if (leads.find(l => l.id === id)) {
                    newSet.add(id);
                }
            });
            return newSet;
        });
    }, [leads]);

    return (
        <div className="space-y-4">
            {/* Filters */}
            <div className="flex flex-wrap gap-4 bg-surface p-4 rounded-xl border border-border shadow-sm">
                <div className="relative flex-1 min-w-[200px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={18} />
                    <input
                        type="text"
                        placeholder="Search leads..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-2 text-sm text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                </div>

                <div className="flex items-center gap-2">
                    <Filter size={18} className="text-secondary" />
                    <select
                        value={industryFilter}
                        onChange={(e) => setIndustryFilter(e.target.value)}
                        className="bg-background border border-border rounded-lg px-3 py-2 text-sm text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                        {industries.map(ind => <option key={ind} value={ind}>{ind}</option>)}
                    </select>

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="bg-background border border-border rounded-lg px-3 py-2 text-sm text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                        {statuses.map(st => <option key={st} value={st}>{st}</option>)}
                    </select>
                </div>
            </div>

            {/* Bulk Actions Bar */}
            {selectedLeads.size > 0 && (
                <div className="flex items-center justify-between bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                    <span className="text-sm text-red-400 font-medium">
                        {selectedLeads.size} lead{selectedLeads.size > 1 ? "s" : ""} selected
                    </span>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setSelectedLeads(new Set())}
                            className="px-3 py-1.5 text-sm text-secondary hover:text-primary transition-colors"
                        >
                            Cancel
                        </button>
                        {canEditLeads && (
                            showDeleteConfirm ? (
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-red-400">Are you sure?</span>
                                    <button
                                        onClick={handleBulkDelete}
                                        className="px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-medium transition-colors"
                                    >
                                        Yes, Delete
                                    </button>
                                    <button
                                        onClick={() => setShowDeleteConfirm(false)}
                                        className="px-3 py-1.5 bg-surface hover:bg-surface-hover text-primary rounded-lg text-sm font-medium transition-colors"
                                    >
                                        No
                                    </button>
                                </div>
                            ) : (
                                <button
                                    onClick={() => setShowDeleteConfirm(true)}
                                    className="px-4 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                                >
                                    <Trash2 size={14} />
                                    Delete Selected
                                </button>
                            )
                        )}
                        {!canEditLeads && (
                            <div className="flex items-center gap-2 text-secondary text-xs bg-surface-hover px-2 py-1 rounded">
                                <Shield size={12} />
                                View Only
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Table */}
            <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
                <table className="w-full text-left text-sm text-secondary">
                    <thead className="bg-surface-hover text-primary uppercase font-medium border-b border-border">
                        <tr>
                            <th className="px-4 py-4 w-12">
                                <input
                                    type="checkbox"
                                    checked={selectedLeads.size === filteredLeads.length && filteredLeads.length > 0}
                                    onChange={selectAll}
                                    className="w-4 h-4 rounded border-border bg-background checked:bg-accent checked:border-accent"
                                />
                            </th>
                            <th className="px-4 py-4">Name / Title</th>
                            <th className="px-4 py-4">Company / Industry</th>
                            <th className="px-4 py-4">Contact</th>
                            <th className="px-4 py-4">Status</th>
                            <th className="px-4 py-4">
                                <div className="flex items-center gap-1">
                                    <UserCheck size={14} />
                                    Claimed By
                                </div>
                            </th>
                            <th className="px-4 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {filteredLeads.map((lead) => (
                            <tr
                                key={lead.id}
                                className={`hover:bg-surface-hover transition-colors ${selectedLeads.has(lead.id) ? "bg-accent/5" : ""}`}
                            >
                                <td className="px-4 py-4">
                                    <input
                                        type="checkbox"
                                        checked={selectedLeads.has(lead.id)}
                                        onChange={() => toggleSelectLead(lead.id)}
                                        className="w-4 h-4 rounded border-border bg-background checked:bg-accent checked:border-accent"
                                    />
                                </td>
                                <td
                                    className="px-4 py-4 cursor-pointer"
                                    onClick={() => navigate(`/leads/${lead.id}`)}
                                >
                                    <div className="font-medium text-primary">{lead.name}</div>
                                    <div className="text-xs text-secondary">{lead.title}</div>
                                </td>
                                <td
                                    className="px-4 py-4 cursor-pointer"
                                    onClick={() => navigate(`/leads/${lead.id}`)}
                                >
                                    <div className="text-primary">{lead.company}</div>
                                    <div className="text-xs text-secondary">{lead.industry}</div>
                                </td>
                                <td className="px-4 py-4">
                                    <div className="text-primary text-xs">{lead.email || "-"}</div>
                                    <div className="text-xs text-secondary">{lead.phone || "-"}</div>
                                </td>
                                <td className="px-4 py-4">
                                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${STATUS_COLORS[lead.status]}`}>
                                        {lead.status}
                                    </span>
                                </td>
                                <td className="px-4 py-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-surface-hover border border-border text-primary flex items-center justify-center text-xs font-medium" title={lead.salesRepName}>
                                            {lead.salesRepName.substring(0, 2).toUpperCase()}
                                        </div>
                                        <span className="text-sm text-secondary">{lead.salesRepName.split(" ")[0]}</span>
                                    </div>
                                </td>
                                <td className="px-4 py-4">
                                    <div className="flex items-center justify-end gap-1">
                                        {canEditLeads && (
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setTransferringLead(lead);
                                                }}
                                                className="p-2 text-green-400 hover:text-green-300 hover:bg-green-500/10 rounded-lg transition-colors"
                                                title="Transfer to Pipeline"
                                            >
                                                <Send size={16} />
                                            </button>
                                        )}
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                if (canEditLeads) {
                                                    setEditingLead(lead);
                                                } else {
                                                    navigate(`/leads/${lead.id}`);
                                                }
                                            }}
                                            className="p-2 text-secondary hover:text-primary hover:bg-surface-hover rounded-lg transition-colors"
                                            title={canEditLeads ? "Edit Lead" : "View Lead"}
                                        >
                                            {canEditLeads ? <Pencil size={16} /> : <Search size={16} />}
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {filteredLeads.length === 0 && (
                            <tr>
                                <td colSpan={7} className="px-6 py-12 text-center text-secondary">
                                    No leads found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <EditLeadModal
                isOpen={!!editingLead}
                lead={editingLead}
                onClose={() => setEditingLead(null)}
                onSave={handleSave}
                onDelete={handleDelete}
            />

            <TransferToPipelineModal
                isOpen={!!transferringLead}
                lead={transferringLead}
                onClose={() => setTransferringLead(null)}
                onTransfer={handleTransfer}
            />
        </div>
    );
}
