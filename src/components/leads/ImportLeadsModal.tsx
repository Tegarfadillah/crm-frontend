import { useState, useRef } from "react";
import { X, Upload, FileSpreadsheet, Check, AlertCircle } from "lucide-react";
import * as XLSX from "xlsx";
import type { Lead, LeadStatus } from "@/types/pipeline";

interface ImportLeadsModalProps {
    isOpen: boolean;
    onClose: () => void;
    onImport: (leads: Lead[]) => void;
}

interface ParsedRow {
    [key: string]: string | number | undefined;
}

const REQUIRED_FIELDS = ["name", "company"] as const;
const OPTIONAL_FIELDS = ["title", "industry", "email", "phone", "status", "salesRepName"] as const;

export function ImportLeadsModal({ isOpen, onClose, onImport }: ImportLeadsModalProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [file, setFile] = useState<File | null>(null);
    const [parsedData, setParsedData] = useState<ParsedRow[]>([]);
    const [headers, setHeaders] = useState<string[]>([]);
    const [columnMapping, setColumnMapping] = useState<Record<string, string>>({});
    const [step, setStep] = useState<"upload" | "mapping" | "preview">("upload");
    const [error, setError] = useState<string | null>(null);

    if (!isOpen) return null;

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (!selectedFile) return;

        setFile(selectedFile);
        setError(null);

        try {
            const data = await selectedFile.arrayBuffer();
            const workbook = XLSX.read(data);
            const sheetName = workbook.SheetNames[0];
            const sheet = workbook.Sheets[sheetName];
            const json = XLSX.utils.sheet_to_json<ParsedRow>(sheet);

            if (json.length === 0) {
                setError("The file is empty or has no data rows.");
                return;
            }

            const fileHeaders = Object.keys(json[0]);
            setHeaders(fileHeaders);
            setParsedData(json);

            // Auto-map columns based on similar names
            const autoMapping: Record<string, string> = {};
            [...REQUIRED_FIELDS, ...OPTIONAL_FIELDS].forEach(field => {
                const match = fileHeaders.find(h =>
                    h.toLowerCase().replace(/[_\s]/g, "") === field.toLowerCase().replace(/[_\s]/g, "") ||
                    h.toLowerCase().includes(field.toLowerCase())
                );
                if (match) autoMapping[field] = match;
            });
            setColumnMapping(autoMapping);
            setStep("mapping");
        } catch {
            setError("Failed to parse file. Please ensure it's a valid Excel or CSV file.");
        }
    };

    const handleImport = () => {
        if (!columnMapping.name || !columnMapping.company) {
            setError("Please map Name and Company columns.");
            return;
        }

        const leads: Lead[] = parsedData.map((row, index) => {
            const status = (row[columnMapping.status] as LeadStatus) || "New Leads";
            return {
                id: `imported-${Date.now()}-${index}`,
                name: String(row[columnMapping.name] || ""),
                title: String(row[columnMapping.title] || ""),
                company: String(row[columnMapping.company] || ""),
                industry: String(row[columnMapping.industry] || "Other"),
                email: row[columnMapping.email] ? String(row[columnMapping.email]) : undefined,
                phone: row[columnMapping.phone] ? String(row[columnMapping.phone]) : undefined,
                status: status,
                lastContacted: new Date().toISOString().split("T")[0],
                salesRepId: "1",
                salesRepName: String(row[columnMapping.salesRepName] || "Unassigned"),
            };
        }).filter(l => l.name && l.company);

        onImport(leads);
        handleReset();
        onClose();
    };

    const handleReset = () => {
        setFile(null);
        setParsedData([]);
        setHeaders([]);
        setColumnMapping({});
        setStep("upload");
        setError(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-surface rounded-xl border border-border w-full max-w-2xl p-6 shadow-xl max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-surface-hover rounded-lg">
                            <FileSpreadsheet size={24} className="text-secondary" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-primary">Import Leads</h2>
                            <p className="text-sm text-secondary">Upload Excel or CSV file</p>
                        </div>
                    </div>
                    <button onClick={() => { handleReset(); onClose(); }} className="text-secondary hover:text-primary">
                        <X size={24} />
                    </button>
                </div>

                {error && (
                    <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-2 text-red-400 text-sm">
                        <AlertCircle size={16} />
                        {error}
                    </div>
                )}

                {step === "upload" && (
                    <div className="space-y-4">
                        <div
                            onClick={() => fileInputRef.current?.click()}
                            className="border-2 border-dashed border-border rounded-xl p-12 text-center cursor-pointer hover:border-primary/50 transition-colors"
                        >
                            <Upload size={48} className="mx-auto text-secondary mb-4" />
                            <p className="text-primary font-medium">Click to upload or drag and drop</p>
                            <p className="text-sm text-secondary mt-1">Excel (.xlsx, .xls) or CSV files</p>
                        </div>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept=".xlsx,.xls,.csv"
                            onChange={handleFileSelect}
                            className="hidden"
                        />
                        <div className="bg-surface-hover rounded-lg p-4">
                            <p className="text-sm font-medium text-primary mb-2">Expected columns:</p>
                            <div className="flex flex-wrap gap-2">
                                {[...REQUIRED_FIELDS, ...OPTIONAL_FIELDS].map(field => (
                                    <span key={field} className={`px-2 py-1 rounded text-xs ${REQUIRED_FIELDS.includes(field as typeof REQUIRED_FIELDS[number])
                                        ? "bg-primary text-background"
                                        : "bg-background text-secondary border border-border"
                                        }`}>
                                        {field} {REQUIRED_FIELDS.includes(field as typeof REQUIRED_FIELDS[number]) && "*"}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {step === "mapping" && (
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 text-sm text-secondary mb-4">
                            <Check size={16} className="text-green-400" />
                            File loaded: <strong>{file?.name}</strong> ({parsedData.length} rows)
                        </div>

                        <div className="space-y-3">
                            <p className="text-sm font-medium text-primary">Map your columns:</p>
                            {[...REQUIRED_FIELDS, ...OPTIONAL_FIELDS].map(field => (
                                <div key={field} className="flex items-center gap-4">
                                    <label className="w-32 text-sm text-secondary">
                                        {field} {REQUIRED_FIELDS.includes(field as typeof REQUIRED_FIELDS[number]) && <span className="text-red-400">*</span>}
                                    </label>
                                    <select
                                        value={columnMapping[field] || ""}
                                        onChange={e => setColumnMapping({ ...columnMapping, [field]: e.target.value })}
                                        className="flex-1 bg-background border border-border rounded-lg px-3 py-2 text-sm text-primary focus:ring-2 focus:ring-accent outline-none"
                                    >
                                        <option value="">-- Select column --</option>
                                        {headers.map(h => (
                                            <option key={h} value={h}>{h}</option>
                                        ))}
                                    </select>
                                </div>
                            ))}
                        </div>

                        <div className="flex justify-end gap-3 pt-4 border-t border-border">
                            <button
                                onClick={handleReset}
                                className="px-4 py-2 text-secondary hover:text-primary transition-colors"
                            >
                                Back
                            </button>
                            <button
                                onClick={handleImport}
                                disabled={!columnMapping.name || !columnMapping.company}
                                className="px-4 py-2 bg-primary hover:bg-primary/90 text-background rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Import {parsedData.length} Leads
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
