import { useState, useEffect } from "react";
import { X, Trash2, UserCheck, Plus } from "lucide-react";
import type { Lead } from "@/types/pipeline";
import { PIPELINE_STAGES, STATUS_COLORS } from "@/types/pipeline";

interface SalesRep {
    id: string;
    name: string;
}

const DEFAULT_SALES_REPS: SalesRep[] = [
    { id: "1", name: "Tegar Fadillah" },
    { id: "2", name: "Sarah Smith" },
    { id: "3", name: "John Doe" },
];

interface EditLeadModalProps {
    isOpen: boolean;
    lead: Lead | null;
    onClose: () => void;
    onSave: (lead: Lead) => void;
    onDelete: (leadId: string) => void;
}

export function EditLeadModal({ isOpen, lead, onClose, onSave, onDelete }: EditLeadModalProps) {
    const [formData, setFormData] = useState<Lead | null>(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [salesReps, setSalesReps] = useState<SalesRep[]>(DEFAULT_SALES_REPS);
    const [newRepName, setNewRepName] = useState("");
    const [showAddRep, setShowAddRep] = useState(false);

    useEffect(() => {
        if (lead) {
            setFormData({ ...lead });
            setShowDeleteConfirm(false);
            setShowAddRep(false);
            setNewRepName("");
        }
    }, [lead]);

    if (!isOpen || !lead || !formData) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
        onClose();
    };

    const handleDelete = () => {
        onDelete(lead.id);
        setShowDeleteConfirm(false);
        onClose();
    };

    const handleClaimLead = (rep: SalesRep) => {
        setFormData({ ...formData, salesRepId: rep.id, salesRepName: rep.name });
    };

    const handleAddRep = () => {
        if (newRepName.trim()) {
            const newRep: SalesRep = {
                id: `rep-${Date.now()}`,
                name: newRepName.trim()
            };
            setSalesReps([...salesReps, newRep]);
            setFormData({ ...formData, salesRepId: newRep.id, salesRepName: newRep.name });
            setNewRepName("");
            setShowAddRep(false);
        }
    };

    const handleDeleteRep = (repId: string) => {
        if (salesReps.length > 1) {
            setSalesReps(salesReps.filter(r => r.id !== repId));
            if (formData.salesRepId === repId) {
                const firstRep = salesReps.find(r => r.id !== repId);
                if (firstRep) {
                    setFormData({ ...formData, salesRepId: firstRep.id, salesRepName: firstRep.name });
                }
            }
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white rounded-xl border border-gray-200 w-full max-w-lg p-6 shadow-xl max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Edit Lead</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-900">
                        <X size={24} />
                    </button>
                </div>

                {showDeleteConfirm ? (
                    <div className="text-center py-6">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Trash2 size={32} className="text-red-600" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Delete Lead?</h3>
                        <p className="text-gray-500 mb-6">This action cannot be undone. Are you sure you want to delete <strong>{lead.name}</strong>?</p>
                        <div className="flex justify-center gap-3">
                            <button
                                onClick={() => setShowDeleteConfirm(false)}
                                className="px-4 py-2 text-gray-500 hover:text-gray-900 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDelete}
                                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
                            >
                                Delete Lead
                            </button>
                        </div>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-gray-900 focus:ring-2 focus:ring-black outline-none"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-gray-900 focus:ring-2 focus:ring-black outline-none"
                                    value={formData.title}
                                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-gray-900 focus:ring-2 focus:ring-black outline-none"
                                    value={formData.company}
                                    onChange={e => setFormData({ ...formData, company: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
                                <select
                                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-gray-900 focus:ring-2 focus:ring-black outline-none"
                                    value={formData.industry}
                                    onChange={e => setFormData({ ...formData, industry: e.target.value })}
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
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                <input
                                    type="email"
                                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-gray-900 focus:ring-2 focus:ring-black outline-none"
                                    value={formData.email || ""}
                                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                                <input
                                    type="tel"
                                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-gray-900 focus:ring-2 focus:ring-black outline-none"
                                    value={formData.phone || ""}
                                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* Status Selection */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                            <div className="flex flex-wrap gap-2">
                                {PIPELINE_STAGES.map(status => (
                                    <button
                                        key={status}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, status })}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${formData.status === status
                                            ? STATUS_COLORS[status] + " ring-2 ring-offset-1 ring-black"
                                            : "bg-gray-50 text-gray-500 border-gray-200 hover:bg-gray-100"
                                            }`}
                                    >
                                        {status}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Claim Lead / Assign Sales Rep */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                <UserCheck size={16} className="inline mr-1" />
                                Claim Lead (Assign Sales Rep)
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {salesReps.map(rep => (
                                    <div key={rep.id} className="relative group">
                                        <button
                                            type="button"
                                            onClick={() => handleClaimLead(rep)}
                                            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${formData.salesRepId === rep.id
                                                ? "bg-black text-white"
                                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                                }`}
                                        >
                                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${formData.salesRepId === rep.id ? "bg-white text-black" : "bg-gray-300 text-gray-700"
                                                }`}>
                                                {rep.name.substring(0, 2).toUpperCase()}
                                            </div>
                                            {rep.name}
                                        </button>
                                        {salesReps.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => handleDeleteRep(rep.id)}
                                                className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                                                title="Remove rep"
                                            >
                                                <X size={10} />
                                            </button>
                                        )}
                                    </div>
                                ))}

                                {showAddRep ? (
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="text"
                                            placeholder="Name..."
                                            value={newRepName}
                                            onChange={e => setNewRepName(e.target.value)}
                                            className="w-32 bg-gray-50 border border-gray-200 rounded-lg px-2 py-1.5 text-sm text-gray-900 focus:ring-2 focus:ring-black outline-none"
                                            autoFocus
                                        />
                                        <button
                                            type="button"
                                            onClick={handleAddRep}
                                            className="px-2 py-1.5 bg-black text-white rounded-lg text-sm"
                                        >
                                            Add
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => { setShowAddRep(false); setNewRepName(""); }}
                                            className="text-gray-400 hover:text-gray-900"
                                        >
                                            <X size={16} />
                                        </button>
                                    </div>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => setShowAddRep(true)}
                                        className="px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-100 text-gray-600 hover:bg-gray-200 flex items-center gap-1"
                                    >
                                        <Plus size={14} />
                                        Add Rep
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-200">
                            <button
                                type="button"
                                onClick={() => setShowDeleteConfirm(true)}
                                className="px-4 py-2 text-red-600 hover:text-red-700 flex items-center gap-2 transition-colors"
                            >
                                <Trash2 size={16} />
                                Delete
                            </button>
                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="px-4 py-2 text-gray-500 hover:text-gray-900 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-black hover:bg-gray-800 text-white rounded-lg font-medium transition-colors"
                                >
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}
