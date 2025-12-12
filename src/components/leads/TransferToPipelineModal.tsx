import { useState } from "react";
import { X, Send, Calendar, FileText } from "lucide-react";
import type { Lead, PipelineLead, MeetingRequest } from "@/types/pipeline";
import { useWorkspace } from "@/contexts/WorkspaceContext";

interface TransferToPipelineModalProps {
    isOpen: boolean;
    lead: Lead | null;
    onClose: () => void;
    onTransfer: (pipelineLead: PipelineLead) => void;
}

export function TransferToPipelineModal({ isOpen, lead, onClose, onTransfer }: TransferToPipelineModalProps) {
    const { currentWorkspace } = useWorkspace();
    const [prospectNeeds, setProspectNeeds] = useState("");
    const [firstInteractionNotes, setFirstInteractionNotes] = useState("");
    const [meetingDate, setMeetingDate] = useState("");
    const [meetingTime, setMeetingTime] = useState("");
    const [dealValue, setDealValue] = useState("");

    if (!isOpen || !lead) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!prospectNeeds.trim() || !firstInteractionNotes.trim() || !meetingDate || !meetingTime) {
            alert("Please fill in all required fields");
            return;
        }

        const meetingRequest: MeetingRequest = {
            requestedDate: meetingDate,
            requestedTime: meetingTime,
            status: "pending"
        };

        const now = new Date().toISOString();

        const pipelineLead: PipelineLead = {
            ...lead,
            workspaceId: currentWorkspace?.id, // Assign to current workspace
            prospectNeeds,
            firstInteractionNotes,
            meetingRequest,
            pipelineStatus: "Qualification",
            qualifiedAt: now,
            stageEnteredAt: now,
            lastActivityAt: now,
            dealValue: dealValue ? Number(dealValue) : undefined,
            comments: [],
            stageHistory: [{
                stage: "Qualification",
                enteredAt: now
            }]
        };

        onTransfer(pipelineLead);

        // Reset form
        setProspectNeeds("");
        setFirstInteractionNotes("");
        setMeetingDate("");
        setMeetingTime("");
        setDealValue("");
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white rounded-xl border border-gray-200 w-full max-w-2xl p-6 shadow-xl max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-100 rounded-lg">
                            <Send size={24} className="text-green-600" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-900">Transfer to Pipeline</h2>
                            <p className="text-sm text-gray-500">Qualify {lead.name} from {lead.company}</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-900">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Prospect Needs */}
                    <div>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                            <FileText size={16} />
                            What does the prospect need? <span className="text-red-500">*</span>
                        </label>
                        <textarea
                            required
                            rows={3}
                            placeholder="Describe the prospect's requirements, pain points, and what they're looking for..."
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-gray-900 focus:ring-2 focus:ring-black outline-none resize-none"
                            value={prospectNeeds}
                            onChange={e => setProspectNeeds(e.target.value)}
                        />
                    </div>

                    {/* First Interaction Notes */}
                    <div>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                            <FileText size={16} />
                            First Interaction Notes <span className="text-red-500">*</span>
                        </label>
                        <textarea
                            required
                            rows={4}
                            placeholder="Summarize your first interaction with this lead. What was discussed? What's their timeline? Any concerns?"
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-gray-900 focus:ring-2 focus:ring-black outline-none resize-none"
                            value={firstInteractionNotes}
                            onChange={e => setFirstInteractionNotes(e.target.value)}
                        />
                    </div>

                    {/* Meeting Request */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <label className="flex items-center gap-2 text-sm font-medium text-blue-700 mb-3">
                            <Calendar size={16} />
                            Request Meeting with Prospect <span className="text-red-500">*</span>
                        </label>
                        <p className="text-xs text-blue-600 mb-3">
                            The Sales Manager will review and approve/reschedule this meeting request.
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs text-gray-600 mb-1">Proposed Date</label>
                                <input
                                    type="date"
                                    required
                                    className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-gray-900 focus:ring-2 focus:ring-black outline-none"
                                    value={meetingDate}
                                    onChange={e => setMeetingDate(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-xs text-gray-600 mb-1">Proposed Time</label>
                                <input
                                    type="time"
                                    required
                                    className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-gray-900 focus:ring-2 focus:ring-black outline-none"
                                    value={meetingTime}
                                    onChange={e => setMeetingTime(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Deal Value (Optional) */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Estimated Deal Value (IDR) - Optional
                        </label>
                        <input
                            type="number"
                            placeholder="Leave empty if unknown"
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-gray-900 focus:ring-2 focus:ring-black outline-none"
                            value={dealValue}
                            onChange={e => setDealValue(e.target.value)}
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-gray-500 hover:text-gray-900 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
                        >
                            <Send size={16} />
                            Transfer to Pipeline
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
