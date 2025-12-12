import { CheckCircle2, XCircle, Clock, Zap } from 'lucide-react';
import type { ActionPlan } from '@/services/sebasAI';

interface SebasActionPlanProps {
    plan: ActionPlan;
    onApprove: () => void;
    onReject: () => void;
    onClose: () => void;
}

export function SebasActionPlan({ plan, onApprove, onReject, onClose }: SebasActionPlanProps) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
            <div className="bg-[#111] border border-[#333] rounded-2xl shadow-2xl w-full max-w-2xl mx-4 overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-b border-[#333] p-6">
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
                                <Zap className="text-blue-400" size={24} />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-white">Sebas Action Plan</h2>
                                <p className="text-sm text-gray-400 mt-1">Review before execution</p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-white transition-colors"
                        >
                            <XCircle size={24} />
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
                    {/* Task Title */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-2">📋 {plan.title}</h3>
                        <p className="text-gray-400 text-sm">{plan.description}</p>
                    </div>

                    {/* What I'll Do */}
                    <div className="bg-[#1a1a1a] rounded-lg p-4 border border-[#333]">
                        <h4 className="text-sm font-semibold text-white mb-3">What I'll do:</h4>
                        <ul className="space-y-2">
                            {plan.steps.map((step, index) => (
                                <li key={index} className="flex items-start gap-2 text-sm text-gray-300">
                                    <CheckCircle2 size={16} className="text-green-400 flex-shrink-0 mt-0.5" />
                                    {step}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Affected Items */}
                    <div className="bg-[#1a1a1a] rounded-lg p-4 border border-[#333]">
                        <h4 className="text-sm font-semibold text-white mb-3">
                            Affected ({plan.affectedItems.count} total):
                        </h4>
                        <div className="space-y-2">
                            {plan.affectedItems.preview.map((item: any, index: number) => (
                                <div key={index} className="flex items-center gap-2 text-sm">
                                    <div className="w-6 h-6 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-xs text-blue-400 font-bold">
                                        {(item.name || item.company).charAt(0)}
                                    </div>
                                    <span className="text-white">{item.name}</span>
                                    <span className="text-gray-500">({item.company})</span>
                                </div>
                            ))}
                            {plan.affectedItems.count > plan.affectedItems.preview.length && (
                                <p className="text-xs text-gray-500 mt-2">
                                    ...and {plan.affectedItems.count - plan.affectedItems.preview.length} more
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Estimated Time */}
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                        <Clock size={16} />
                        <span>Estimated time: {plan.estimatedTime}</span>
                    </div>
                </div>

                {/* Footer */}
                <div className="bg-[#0d0d0d] border-t border-[#333] p-4 flex gap-3">
                    <button
                        onClick={onReject}
                        className="flex-1 px-4 py-3 bg-[#1a1a1a] hover:bg-[#222] text-white rounded-lg transition-colors font-medium border border-[#333]"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onApprove}
                        className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-400 hover:to-purple-400 text-white rounded-lg transition-all font-medium shadow-lg shadow-blue-500/20"
                    >
                        ✓ Approve & Execute
                    </button>
                </div>
            </div>
        </div>
    );
}
