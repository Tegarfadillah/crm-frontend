import { useState } from "react";
import { useDraggable } from "@dnd-kit/core";
import type { PipelineLead, PipelineComment } from "@/types/pipeline";
import { formatIDR } from "@/data/leads";
import { Calendar, FileText, Clock, Check, X, Trash2, MessageCircle, AlertTriangle, Send, HelpCircle, Timer } from "lucide-react";

interface PipelineCardProps {
    lead: PipelineLead;
    onUpdateMeetingStatus?: (leadId: string, status: "approved" | "declined", notes?: string) => void;
    onDelete?: (leadId: string) => void;
    onAddComment?: (leadId: string, content: string, isHelpRequest?: boolean) => void;
    onReportDelay?: (leadId: string, delayDays: number, delayReason: string) => void;
}

// Helper to calculate time since a date
function getTimeSince(dateString: string): { value: number; unit: string; isOverdue: boolean } {
    const now = new Date();
    const date = new Date(dateString);
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

    if (diffDays > 7) {
        return { value: diffDays, unit: "days", isOverdue: true };
    } else if (diffDays > 0) {
        return { value: diffDays, unit: diffDays === 1 ? "day" : "days", isOverdue: diffDays > 3 };
    } else if (diffHours > 0) {
        return { value: diffHours, unit: diffHours === 1 ? "hour" : "hours", isOverdue: false };
    } else {
        return { value: 0, unit: "just now", isOverdue: false };
    }
}

export function PipelineCard({ lead, onUpdateMeetingStatus, onDelete, onAddComment, onReportDelay }: PipelineCardProps) {
    const [showDetails, setShowDetails] = useState(false);
    const [declineNotes, setDeclineNotes] = useState("");
    const [showDeclineInput, setShowDeclineInput] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [showComments, setShowComments] = useState(false);
    const [newComment, setNewComment] = useState("");
    const [isHelpRequest, setIsHelpRequest] = useState(false);

    // Delay reporting state
    const [showDelayInput, setShowDelayInput] = useState(false);
    const [delayDays, setDelayDays] = useState("");
    const [delayReason, setDelayReason] = useState("");

    const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
        id: lead.id,
    });

    const style = transform
        ? {
            transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        }
        : undefined;

    // Calculate time in current stage
    const stageTime = lead.stageEnteredAt ? getTimeSince(lead.stageEnteredAt) : null;
    const inactiveTime = lead.lastActivityAt ? getTimeSince(lead.lastActivityAt) : null;

    const handleApprove = () => {
        onUpdateMeetingStatus?.(lead.id, "approved");
    };

    const handleDecline = () => {
        if (showDeclineInput && declineNotes.trim()) {
            onUpdateMeetingStatus?.(lead.id, "declined", declineNotes);
            setShowDeclineInput(false);
            setDeclineNotes("");
        } else {
            setShowDeclineInput(true);
        }
    };

    const handleDelete = () => {
        onDelete?.(lead.id);
    };

    const handleAddComment = () => {
        if (newComment.trim() && onAddComment) {
            onAddComment(lead.id, newComment, isHelpRequest);
            setNewComment("");
            setIsHelpRequest(false);
        }
    };

    const handleReportDelay = () => {
        if (delayDays && onReportDelay) {
            onReportDelay(lead.id, parseInt(delayDays), delayReason);
            setDelayDays("");
            setDelayReason("");
            setShowDelayInput(false);
        }
    };

    const commentCount = lead.comments?.length || 0;
    const hasHelpRequest = lead.comments?.some(c => c.isHelpRequest && !c.replies?.length);

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={`bg-surface border border-border rounded-lg p-4 cursor-grab active:cursor-grabbing transition-all ${isDragging ? "opacity-50 shadow-lg scale-105" : "hover:border-accent/50"
                } ${hasHelpRequest ? "ring-2 ring-orange-400" : ""}`}
            {...listeners}
            {...attributes}
        >
            {/* Header */}
            <div className="flex justify-between items-start mb-2">
                <div>
                    <h4 className="font-medium text-primary">{lead.name}</h4>
                    <p className="text-xs text-secondary">{lead.company}</p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-surface-hover text-primary border border-border flex items-center justify-center text-xs font-medium">
                        {lead.salesRepName.substring(0, 2).toUpperCase()}
                    </div>
                </div>
            </div>

            {/* Time Tracking */}
            <div className="flex items-center gap-3 mb-3 text-xs">
                {stageTime && (
                    <div className={`flex items-center gap-1 ${stageTime.isOverdue ? "text-red-400" : "text-secondary"}`}>
                        <Clock size={10} />
                        <span>In stage: {stageTime.value > 0 ? `${stageTime.value} ${stageTime.unit}` : stageTime.unit}</span>
                    </div>
                )}
                {inactiveTime && inactiveTime.isOverdue && (
                    <div className="flex items-center gap-1 text-orange-400">
                        <AlertTriangle size={10} />
                        <span>Inactive {inactiveTime.value} {inactiveTime.unit}</span>
                    </div>
                )}
            </div>

            {/* Deal Value */}
            {lead.dealValue && (
                <div className="text-sm font-mono text-primary mb-3 bg-background border border-border px-2 py-1 rounded">
                    {formatIDR(lead.dealValue)}
                </div>
            )}

            {/* Meeting Request Status */}
            <div className={`p-2 rounded-lg mb-3 ${lead.meetingRequest.status === "pending" ? "bg-yellow-500/10 border border-yellow-500/20" :
                lead.meetingRequest.status === "approved" ? "bg-green-500/10 border border-green-500/20" :
                    "bg-red-500/10 border border-red-500/20"
                }`}>
                <div className="flex items-center gap-2 text-xs">
                    <Calendar size={12} className={
                        lead.meetingRequest.status === "pending" ? "text-yellow-400" :
                            lead.meetingRequest.status === "approved" ? "text-green-400" :
                                "text-red-400"
                    } />
                    <span className={`font-medium ${lead.meetingRequest.status === "pending" ? "text-yellow-400" :
                        lead.meetingRequest.status === "approved" ? "text-green-400" :
                            "text-red-400"
                        }`}>
                        {lead.meetingRequest.requestedDate} at {lead.meetingRequest.requestedTime}
                    </span>
                </div>
                <div className={`text-xs mt-1 ${lead.meetingRequest.status === "pending" ? "text-yellow-400" :
                    lead.meetingRequest.status === "approved" ? "text-green-400" :
                        "text-red-400"
                    }`}>
                    {lead.meetingRequest.status === "pending" && "⏳ Pending Manager Approval"}
                    {lead.meetingRequest.status === "approved" && "✓ Meeting Approved"}
                    {lead.meetingRequest.status === "declined" && "✗ Meeting Declined"}
                </div>
                {lead.meetingRequest.managerNotes && (
                    <div className="text-xs text-secondary mt-1 italic">
                        "{lead.meetingRequest.managerNotes}"
                    </div>
                )}
            </div>

            {/* Manager Actions for Pending Meetings */}
            {lead.meetingRequest.status === "pending" && onUpdateMeetingStatus && (
                <div className="mb-3 space-y-2">
                    {showDeclineInput ? (
                        <div className="space-y-2">
                            <input
                                type="text"
                                placeholder="e.g., Reschedule to Dec 21"
                                className="w-full text-xs bg-background border border-border rounded px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-accent text-primary placeholder-secondary"
                                value={declineNotes}
                                onChange={e => setDeclineNotes(e.target.value)}
                                onClick={e => e.stopPropagation()}
                                onMouseDown={e => e.stopPropagation()}
                            />
                            <div className="flex gap-2">
                                <button
                                    onClick={(e) => { e.stopPropagation(); handleDecline(); }}
                                    onMouseDown={e => e.stopPropagation()}
                                    className="flex-1 text-xs bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
                                >
                                    Decline
                                </button>
                                <button
                                    onClick={(e) => { e.stopPropagation(); setShowDeclineInput(false); }}
                                    onMouseDown={e => e.stopPropagation()}
                                    className="flex-1 text-xs bg-surface-hover text-primary border border-border px-2 py-1 rounded hover:bg-surface"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="flex gap-2">
                            <button
                                onClick={(e) => { e.stopPropagation(); handleApprove(); }}
                                onMouseDown={e => e.stopPropagation()}
                                className="flex-1 text-xs bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700 flex items-center justify-center gap-1"
                            >
                                <Check size={12} /> Approve
                            </button>
                            <button
                                onClick={(e) => { e.stopPropagation(); setShowDeclineInput(true); }}
                                onMouseDown={e => e.stopPropagation()}
                                className="flex-1 text-xs bg-red-500/10 text-red-400 border border-red-500/20 px-2 py-1 rounded hover:bg-red-500/20 flex items-center justify-center gap-1"
                            >
                                <X size={12} /> Decline
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* Action Buttons */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <button
                        onClick={(e) => { e.stopPropagation(); setShowDetails(!showDetails); }}
                        onMouseDown={e => e.stopPropagation()}
                        className="text-xs text-secondary hover:text-primary flex items-center gap-1 transition-colors"
                    >
                        <FileText size={12} />
                        {showDetails ? "Hide" : "Details"}
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); setShowComments(!showComments); }}
                        onMouseDown={e => e.stopPropagation()}
                        className={`text-xs flex items-center gap-1 transition-colors ${hasHelpRequest ? "text-orange-400 hover:text-orange-500" : "text-secondary hover:text-primary"}`}
                    >
                        <MessageCircle size={12} />
                        {commentCount > 0 ? commentCount : ""}
                        {hasHelpRequest && <HelpCircle size={10} />}
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); setShowDelayInput(!showDelayInput); }}
                        onMouseDown={e => e.stopPropagation()}
                        className="text-xs text-secondary hover:text-primary flex items-center gap-1 transition-colors"
                        title="Report delay"
                    >
                        <Timer size={12} />
                    </button>
                </div>

                {showDeleteConfirm ? (
                    <div className="flex items-center gap-1">
                        <button
                            onClick={(e) => { e.stopPropagation(); handleDelete(); }}
                            onMouseDown={e => e.stopPropagation()}
                            className="text-xs bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
                        >
                            Confirm
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); setShowDeleteConfirm(false); }}
                            onMouseDown={e => e.stopPropagation()}
                            className="text-xs bg-surface-hover text-primary border border-border px-2 py-1 rounded hover:bg-surface"
                        >
                            Cancel
                        </button>
                    </div>
                ) : (
                    <button
                        onClick={(e) => { e.stopPropagation(); setShowDeleteConfirm(true); }}
                        onMouseDown={e => e.stopPropagation()}
                        className="text-xs text-red-400 hover:text-red-500 flex items-center gap-1 transition-colors"
                        title="Delete ticket"
                    >
                        <Trash2 size={12} />
                    </button>
                )}
            </div>

            {/* Expanded Details */}
            {showDetails && (
                <div className="mt-3 pt-3 border-t border-border space-y-3 text-xs">
                    <div>
                        <div className="font-medium text-primary mb-1">Prospect Needs:</div>
                        <p className="text-secondary">{lead.prospectNeeds}</p>
                    </div>
                    <div>
                        <div className="font-medium text-primary mb-1">First Interaction Notes:</div>
                        <p className="text-secondary">{lead.firstInteractionNotes}</p>
                    </div>

                    {/* Cycle Time Summary */}
                    <div className="bg-blue-500/10 rounded-lg p-2 border border-blue-500/20">
                        <div className="flex items-center justify-between">
                            <span className="text-blue-400 font-medium">Total Cycle Time</span>
                            <span className="text-blue-300 font-bold">
                                {lead.totalCycleDays !== undefined
                                    ? `${lead.totalCycleDays} days`
                                    : `${Math.floor((Date.now() - new Date(lead.qualifiedAt).getTime()) / (1000 * 60 * 60 * 24))} days (ongoing)`
                                }
                            </span>
                        </div>
                        <div className="text-blue-400/70 text-[10px] mt-1">
                            From qualification to {lead.closedAt ? "close" : "now"}
                        </div>
                    </div>

                    {/* Stage History Timeline */}
                    {lead.stageHistory && lead.stageHistory.length > 0 && (
                        <div>
                            <div className="font-medium text-primary mb-2">Stage History:</div>
                            <div className="space-y-1">
                                {lead.stageHistory.map((entry, idx) => (
                                    <div key={idx} className="flex items-center justify-between bg-background px-2 py-1 rounded border border-border">
                                        <div className="flex items-center gap-2">
                                            <span className={`w-2 h-2 rounded-full ${entry.exitedAt ? "bg-green-500" : "bg-blue-500 animate-pulse"
                                                }`} />
                                            <span className="text-primary">{entry.stage}</span>
                                        </div>
                                        <div className="text-secondary">
                                            {entry.durationDays !== undefined
                                                ? <span className={entry.durationDays > 5 ? "text-red-400 font-medium" : ""}>
                                                    {entry.durationDays} days
                                                </span>
                                                : <span className="text-blue-400">current</span>
                                            }
                                            {entry.delayDays && entry.delayDays > 0 && (
                                                <span className="text-orange-400 ml-1">
                                                    (+{entry.delayDays}d delayed)
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="flex items-center gap-1 text-secondary">
                        <Clock size={10} />
                        Qualified: {new Date(lead.qualifiedAt).toLocaleDateString()}
                    </div>
                </div>
            )}

            {/* Delay Reporting Section */}
            {showDelayInput && (
                <div className="mt-3 pt-3 border-t border-border space-y-2">
                    <div className="text-xs font-medium text-primary flex items-center gap-1">
                        <Timer size={12} />
                        Report Stage Delay
                    </div>
                    <p className="text-xs text-secondary">Track delays for performance analysis</p>
                    <div className="flex gap-2">
                        <input
                            type="number"
                            placeholder="Days"
                            min="1"
                            className="w-20 text-xs bg-background border border-border rounded px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-accent text-primary"
                            value={delayDays}
                            onChange={e => setDelayDays(e.target.value)}
                            onClick={e => e.stopPropagation()}
                            onMouseDown={e => e.stopPropagation()}
                        />
                        <input
                            type="text"
                            placeholder="Reason (e.g., Waiting for budget approval)"
                            className="flex-1 text-xs bg-background border border-border rounded px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-accent text-primary"
                            value={delayReason}
                            onChange={e => setDelayReason(e.target.value)}
                            onClick={e => e.stopPropagation()}
                            onMouseDown={e => e.stopPropagation()}
                        />
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={(e) => { e.stopPropagation(); handleReportDelay(); }}
                            onMouseDown={e => e.stopPropagation()}
                            disabled={!delayDays}
                            className="text-xs bg-orange-600 text-white px-3 py-1 rounded hover:bg-orange-700 disabled:opacity-50"
                        >
                            Report Delay
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); setShowDelayInput(false); }}
                            onMouseDown={e => e.stopPropagation()}
                            className="text-xs bg-surface-hover text-primary border border-border px-3 py-1 rounded hover:bg-surface"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}

            {/* Comments Section */}
            {showComments && (
                <div className="mt-3 pt-3 border-t border-border space-y-3">
                    <div className="text-xs font-medium text-primary">Comments</div>

                    {/* Existing Comments */}
                    {lead.comments && lead.comments.length > 0 ? (
                        <div className="space-y-2 max-h-40 overflow-y-auto custom-scrollbar">
                            {lead.comments.map((comment) => (
                                <CommentItem key={comment.id} comment={comment} />
                            ))}
                        </div>
                    ) : (
                        <p className="text-xs text-secondary">No comments yet</p>
                    )}

                    {/* Add Comment */}
                    <div className="space-y-2">
                        <div className="flex gap-2">
                            <input
                                type="text"
                                placeholder="Add a comment..."
                                className="flex-1 text-xs bg-background border border-border rounded px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-accent text-primary"
                                value={newComment}
                                onChange={e => setNewComment(e.target.value)}
                                onClick={e => e.stopPropagation()}
                                onMouseDown={e => e.stopPropagation()}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" && !e.shiftKey) {
                                        e.preventDefault();
                                        handleAddComment();
                                    }
                                }}
                            />
                            <button
                                onClick={(e) => { e.stopPropagation(); handleAddComment(); }}
                                onMouseDown={e => e.stopPropagation()}
                                disabled={!newComment.trim()}
                                className="text-xs bg-primary text-background px-2 py-1.5 rounded hover:bg-primary/90 disabled:opacity-50"
                            >
                                <Send size={12} />
                            </button>
                        </div>
                        <label className="flex items-center gap-2 text-xs text-secondary">
                            <input
                                type="checkbox"
                                checked={isHelpRequest}
                                onChange={e => setIsHelpRequest(e.target.checked)}
                                onClick={e => e.stopPropagation()}
                                onMouseDown={e => e.stopPropagation()}
                                className="rounded border-border bg-background"
                            />
                            <HelpCircle size={12} className="text-orange-400" />
                            Request help (notifies team)
                        </label>
                    </div>
                </div>
            )}
        </div>
    );
}

// Comment Item Component
function CommentItem({ comment }: { comment: PipelineComment }) {
    return (
        <div className={`text-xs p-2 rounded-lg ${comment.isHelpRequest ? "bg-orange-500/10 border border-orange-500/20" : "bg-background border border-border"}`}>
            <div className="flex items-center justify-between mb-1">
                <span className="font-medium text-primary">{comment.userName}</span>
                <span className="text-secondary">{new Date(comment.createdAt).toLocaleDateString()}</span>
            </div>
            <p className="text-secondary">{comment.content}</p>
            {comment.isHelpRequest && (
                <div className="flex items-center gap-1 text-orange-400 mt-1">
                    <HelpCircle size={10} />
                    <span>Help requested</span>
                </div>
            )}
            {/* Replies */}
            {comment.replies && comment.replies.length > 0 && (
                <div className="mt-2 pl-3 border-l-2 border-border space-y-2">
                    {comment.replies.map(reply => (
                        <div key={reply.id} className="text-xs">
                            <span className="font-medium text-primary">{reply.userName}: </span>
                            <span className="text-secondary">{reply.content}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
