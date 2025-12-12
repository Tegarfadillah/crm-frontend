import { Factory, TrendingUp, Zap } from "lucide-react";
import type { IndustryPersona } from "@/types/persona";

interface PersonaInsightsProps {
    personas: IndustryPersona[];
}

export function PersonaInsights({ personas }: PersonaInsightsProps) {
    // Calculate insights from personas
    const totalTemplates = personas.reduce((acc, p) =>
        acc + p.templates.emailTemplates.length +
        p.templates.whatsappTemplates.length +
        p.templates.phoneScripts.length +
        p.templates.socialMessages.length, 0
    );

    const totalObjections = personas.reduce((acc, p) => acc + p.commonObjections.length, 0);
    const totalUseCases = personas.reduce((acc, p) => acc + p.aiUseCases.length, 0);

    // Get all AI use cases
    const allUseCases = personas.flatMap(p => p.aiUseCases);

    // Mock performance data (would come from actual tracking in production)
    const performanceData = personas.slice(0, 3).map((p, idx) => ({
        industry: p.industryName,
        leads: [45, 32, 28, 55][idx] || 20,
        conversions: [12, 8, 9, 15][idx] || 5,
        rate: ["27%", "25%", "32%", "28%"][idx] || "25%"
    }));

    return (
        <div className="bg-surface rounded-xl border border-border shadow-sm overflow-hidden">
            <div className="p-4 border-b border-border">
                <h3 className="font-bold text-primary flex items-center gap-2">
                    <TrendingUp size={18} className="text-green-500" />
                    Industry Insights
                </h3>
                <p className="text-sm text-secondary">Overview of your B2B AI solution messaging by industry</p>
            </div>

            <div className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Coverage Summary */}
                    <div>
                        <h4 className="text-sm font-medium text-primary mb-3">Coverage Summary</h4>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-secondary">Industries Covered</span>
                                <span className="font-medium text-primary">{personas.length}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-secondary">AI Use Cases Defined</span>
                                <span className="font-medium text-primary">{totalUseCases}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-secondary">Total Templates</span>
                                <span className="font-medium text-primary">{totalTemplates}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-secondary">Objection Responses</span>
                                <span className="font-medium text-primary">{totalObjections}</span>
                            </div>
                        </div>
                    </div>

                    {/* Industry Performance (Mock) */}
                    <div>
                        <h4 className="text-sm font-medium text-primary mb-3">Industry Performance (Demo Data)</h4>
                        <div className="space-y-2">
                            {performanceData.map((data, idx) => (
                                <div key={idx} className="flex items-center justify-between text-sm">
                                    <span className="text-secondary truncate max-w-[120px]">{data.industry}</span>
                                    <div className="flex items-center gap-2">
                                        <span className="text-muted">{data.leads} leads</span>
                                        <span className={`px-1.5 py-0.5 rounded text-xs font-medium ${parseFloat(data.rate) >= 30 ? "bg-green-500/10 text-green-500 border border-green-500/20" :
                                            parseFloat(data.rate) >= 25 ? "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20" :
                                                "bg-surface-hover text-secondary border border-border"
                                            }`}>
                                            {data.rate}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Top AI Use Cases */}
                    <div>
                        <h4 className="text-sm font-medium text-primary mb-3">Popular AI Use Cases</h4>
                        <div className="space-y-1">
                            {allUseCases.slice(0, 4).map((useCase, idx) => (
                                <div key={idx} className="flex items-start gap-2 text-sm">
                                    <Zap size={12} className="text-yellow-500 mt-1 flex-shrink-0" />
                                    <span className="text-secondary line-clamp-1">{useCase.title}</span>
                                </div>
                            ))}
                            {allUseCases.length > 4 && (
                                <span className="text-xs text-muted">+{allUseCases.length - 4} more</span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Most Complete Industry */}
                {personas.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-border">
                        <div className="flex items-center gap-3 bg-accent/10 rounded-lg p-3 border border-accent/20">
                            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                                <Factory size={20} className="text-white" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-primary">
                                    Best Covered: {personas.reduce((best, p) => {
                                        const pScore = p.aiUseCases.length + p.templates.emailTemplates.length + p.commonObjections.length;
                                        const bestScore = best.aiUseCases.length + best.templates.emailTemplates.length + best.commonObjections.length;
                                        return pScore > bestScore ? p : best;
                                    }, personas[0]).industryName}
                                </p>
                                <p className="text-xs text-secondary">
                                    Most comprehensive AI use cases, templates, and objection handling
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
