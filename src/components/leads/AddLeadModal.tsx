import { X } from "lucide-react";
import { useState } from "react";
import type { Lead } from "@/types/pipeline";
import { useWorkspace } from "@/contexts/WorkspaceContext";

interface AddLeadModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (lead: Lead) => void;
}

export function AddLeadModal({ isOpen, onClose, onAdd }: AddLeadModalProps) {
    const { currentWorkspace } = useWorkspace();
    const [formData, setFormData] = useState({
        name: "",
        title: "",
        company: "",
        industry: "",
        phone: "",
        email: "",
        salesRepId: "1",
        salesRepName: "Tegar Fadillah",
    });

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newLead: Lead = {
            id: `lead-${Date.now()}`,
            workspaceId: currentWorkspace?.id, // Assign to current workspace
            name: formData.name,
            title: formData.title,
            company: formData.company,
            industry: formData.industry || "Other",
            email: formData.email || undefined,
            phone: formData.phone || undefined,
            status: "New Leads",
            lastContacted: new Date().toISOString().split("T")[0],
            salesRepId: formData.salesRepId,
            salesRepName: formData.salesRepName,
        };
        onAdd(newLead);
        // Reset form
        setFormData({
            name: "",
            title: "",
            company: "",
            industry: "",
            phone: "",
            email: "",
            salesRepId: "1",
            salesRepName: "Tegar Fadillah",
        });
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-surface rounded-xl border border-border w-full max-w-lg p-6 shadow-xl">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-primary">Add New Lead</h2>
                    <button onClick={onClose} className="text-secondary hover:text-primary">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-secondary mb-1">Full Name</label>
                            <input
                                type="text"
                                required
                                className="w-full bg-background border border-border rounded-lg px-3 py-2 text-primary focus:ring-2 focus:ring-accent outline-none"
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-secondary mb-1">Job Title (PIC)</label>
                            <input
                                type="text"
                                required
                                className="w-full bg-background border border-border rounded-lg px-3 py-2 text-primary focus:ring-2 focus:ring-accent outline-none"
                                value={formData.title}
                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-secondary mb-1">Company</label>
                            <input
                                type="text"
                                required
                                className="w-full bg-background border border-border rounded-lg px-3 py-2 text-primary focus:ring-2 focus:ring-accent outline-none"
                                value={formData.company}
                                onChange={e => setFormData({ ...formData, company: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-secondary mb-1">Industry</label>
                            <select
                                className="w-full bg-background border border-border rounded-lg px-3 py-2 text-primary focus:ring-2 focus:ring-accent outline-none"
                                value={formData.industry}
                                onChange={e => setFormData({ ...formData, industry: e.target.value })}
                            >
                                <option value="">Select Industry</option>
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
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-secondary mb-1">Email</label>
                            <input
                                type="email"
                                className="w-full bg-background border border-border rounded-lg px-3 py-2 text-primary focus:ring-2 focus:ring-accent outline-none"
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-secondary mb-1">Phone</label>
                            <input
                                type="tel"
                                className="w-full bg-background border border-border rounded-lg px-3 py-2 text-primary focus:ring-2 focus:ring-accent outline-none"
                                value={formData.phone}
                                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-secondary mb-1">Sales Representative</label>
                        <select
                            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-primary focus:ring-2 focus:ring-accent outline-none"
                            value={formData.salesRepId}
                            onChange={e => {
                                const id = e.target.value;
                                const name = id === "1" ? "Tegar Fadillah" : id === "2" ? "Sarah Smith" : "John Doe";
                                setFormData({ ...formData, salesRepId: id, salesRepName: name });
                            }}
                        >
                            <option value="1">Tegar Fadillah</option>
                            <option value="2">Sarah Smith</option>
                            <option value="3">John Doe</option>
                        </select>
                    </div>

                    <div className="flex justify-end gap-3 mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-secondary hover:text-primary transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-primary hover:bg-primary/90 text-background rounded-lg font-medium transition-colors"
                        >
                            Add Lead
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
