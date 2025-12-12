import { useState } from "react";
import { Plus, Factory, Target, MessageSquare, Zap } from "lucide-react";
import { getStoredPersonas, savePersonas, type IndustryPersona } from "@/types/persona";
import { PersonaCard } from "@/components/persona/PersonaCard";
import { AddPersonaModal } from "@/components/persona/AddPersonaModal";
import { PersonaInsights } from "@/components/persona/PersonaInsights";

export function CustomerPersona() {
    const [personas, setPersonas] = useState<IndustryPersona[]>(getStoredPersonas);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [editingPersona, setEditingPersona] = useState<IndustryPersona | null>(null);

    const handleAddPersona = (persona: IndustryPersona) => {
        const updated = [...personas, persona];
        setPersonas(updated);
        savePersonas(updated);
        setIsAddModalOpen(false);
    };

    const handleUpdatePersona = (updatedPersona: IndustryPersona) => {
        const updated = personas.map(p => p.id === updatedPersona.id ? updatedPersona : p);
        setPersonas(updated);
        savePersonas(updated);
        setEditingPersona(null);
    };

    const handleDeletePersona = (personaId: string) => {
        const updated = personas.filter(p => p.id !== personaId);
        setPersonas(updated);
        savePersonas(updated);
    };

    return (
        <div className="p-6 min-h-screen bg-background text-primary">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
                        <Factory className="text-accent" size={28} />
                        Industry Persona
                    </h1>
                    <p className="text-sm text-secondary">Define industry-specific personas and AI solution messaging for B2B sales</p>
                </div>
                <button
                    onClick={() => setIsAddModalOpen(true)}
                    className="bg-primary hover:bg-primary/90 text-background px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
                >
                    <Plus size={18} />
                    Add Industry
                </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-surface rounded-xl border border-border p-4 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-surface-hover rounded-lg flex items-center justify-center border border-border">
                            <Factory size={20} className="text-accent" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-primary">{personas.length}</p>
                            <p className="text-xs text-secondary">Industries</p>
                        </div>
                    </div>
                </div>
                <div className="bg-surface rounded-xl border border-border p-4 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-surface-hover rounded-lg flex items-center justify-center border border-border">
                            <MessageSquare size={20} className="text-blue-400" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-primary">
                                {personas.reduce((acc, p) =>
                                    acc + p.templates.emailTemplates.length +
                                    p.templates.whatsappTemplates.length +
                                    p.templates.phoneScripts.length +
                                    p.templates.socialMessages.length, 0
                                )}
                            </p>
                            <p className="text-xs text-secondary">Total Templates</p>
                        </div>
                    </div>
                </div>
                <div className="bg-surface rounded-xl border border-border p-4 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-surface-hover rounded-lg flex items-center justify-center border border-border">
                            <Target size={20} className="text-orange-400" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-primary">
                                {personas.reduce((acc, p) => acc + p.commonObjections.length, 0)}
                            </p>
                            <p className="text-xs text-secondary">Objection Responses</p>
                        </div>
                    </div>
                </div>
                <div className="bg-surface rounded-xl border border-border p-4 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-surface-hover rounded-lg flex items-center justify-center border border-border">
                            <Zap size={20} className="text-green-400" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-primary">
                                {personas.reduce((acc, p) => acc + p.aiUseCases.length, 0)}
                            </p>
                            <p className="text-xs text-secondary">AI Use Cases</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Persona Cards Grid */}
            {personas.length === 0 ? (
                <div className="bg-surface rounded-xl border border-border p-12 text-center">
                    <Factory size={48} className="mx-auto text-secondary mb-4" />
                    <h3 className="text-lg font-medium text-primary mb-2">No Industry Personas Yet</h3>
                    <p className="text-secondary mb-4">Create your first industry persona to start targeting your AI solution messaging.</p>
                    <button
                        onClick={() => setIsAddModalOpen(true)}
                        className="bg-primary hover:bg-primary/90 text-background px-4 py-2 rounded-lg font-medium transition-colors inline-flex items-center gap-2"
                    >
                        <Plus size={18} />
                        Add Industry
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                    {personas.map(persona => (
                        <PersonaCard
                            key={persona.id}
                            persona={persona}
                            onEdit={() => setEditingPersona(persona)}
                            onDelete={() => handleDeletePersona(persona.id)}
                        />
                    ))}
                </div>
            )}

            {/* Insights Section */}
            {personas.length > 0 && (
                <PersonaInsights personas={personas} />
            )}

            {/* Add/Edit Modal */}
            <AddPersonaModal
                isOpen={isAddModalOpen || !!editingPersona}
                persona={editingPersona}
                onClose={() => {
                    setIsAddModalOpen(false);
                    setEditingPersona(null);
                }}
                onSave={editingPersona ? handleUpdatePersona : handleAddPersona}
            />
        </div>
    );
}
