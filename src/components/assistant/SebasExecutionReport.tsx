import { CheckCircle2, XCircle, ExternalLink, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ExecutionResult } from '@/services/sebasAI';

interface SebasExecutionReportProps {
    result: ExecutionResult;
    onClose: () => void;
}

export function SebasExecutionReport({ result, onClose }: SebasExecutionReportProps) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
            <div className="bg-[#111] border border-[#333] rounded-2xl shadow-2xl w-full max-w-2xl mx-4 overflow-hidden">
                {/* Header */}
                <div className={`border-b border-[#333] p-6 ${result.success
                        ? 'bg-gradient-to-r from-green-500/20 to-blue-500/20'
                        : 'bg-gradient-to-r from-red-500/20 to-orange-500/20'
                    }`}>
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${result.success
                                    ? 'bg-green-500/20 border border-green-500/30'
                                    : 'bg-red-500/20 border border-red-500/30'
                                }`}>
                                {result.success ? (
                                    <CheckCircle2 className="text-green-400" size={24} />
                                ) : (
                                    <AlertCircle className="text-red-400" size={24} />
                                )}
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-white">
                                    {result.success ? 'Task Completed!' : 'Task Failed'}
                                </h2>
                                <p className="text-sm text-gray-400 mt-1">{result.summary}</p>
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
                    {/* Summary Stats */}
                    <div className="grid grid-cols-3 gap-4">
                        <div className="bg-[#1a1a1a] rounded-lg p-4 border border-[#333]">
                            <div className="text-2xl font-bold text-white">{result.details.total}</div>
                            <div className="text-xs text-gray-400 mt-1">Total</div>
                        </div>
                        <div className="bg-[#1a1a1a] rounded-lg p-4 border border-green-500/30">
                            <div className="text-2xl font-bold text-green-400">{result.details.successful}</div>
                            <div className="text-xs text-gray-400 mt-1">Successful</div>
                        </div>
                        <div className="bg-[#1a1a1a] rounded-lg p-4 border border-red-500/30">
                            <div className="text-2xl font-bold text-red-400">{result.details.failed}</div>
                            <div className="text-xs text-gray-400 mt-1">Failed</div>
                        </div>
                    </div>

                    {/* Results List */}
                    <div className="bg-[#1a1a1a] rounded-lg p-4 border border-[#333]">
                        <h4 className="text-sm font-semibold text-white mb-3">Results:</h4>
                        <div className="space-y-2 max-h-60 overflow-y-auto">
                            {result.results.map((item, index) => (
                                <div key={index} className="flex items-center gap-2 text-sm p-2 rounded bg-[#0d0d0d]">
                                    {item.status === 'success' ? (
                                        <CheckCircle2 size={16} className="text-green-400 flex-shrink-0" />
                                    ) : (
                                        <XCircle size={16} className="text-red-400 flex-shrink-0" />
                                    )}
                                    <span className="text-white flex-1">{item.name}</span>
                                    {item.message && (
                                        <span className="text-xs text-gray-500">{item.message}</span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    {result.links && result.links.length > 0 && (
                        <div className="bg-[#1a1a1a] rounded-lg p-4 border border-[#333]">
                            <h4 className="text-sm font-semibold text-white mb-3">View Results:</h4>
                            <div className="space-y-2">
                                {result.links.map((link, index) => (
                                    <Link
                                        key={index}
                                        to={link.path}
                                        onClick={onClose}
                                        className="flex items-center gap-2 px-3 py-2 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 rounded-lg transition-colors text-sm text-blue-400"
                                    >
                                        <ExternalLink size={16} />
                                        {link.label}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="bg-[#0d0d0d] border-t border-[#333] p-4">
                    <button
                        onClick={onClose}
                        className="w-full px-4 py-3 bg-blue-500 hover:bg-blue-400 text-white rounded-lg transition-colors font-medium"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}
