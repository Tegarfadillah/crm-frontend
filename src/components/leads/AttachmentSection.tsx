import { useState, useRef } from "react";
import { Paperclip, File, Download, Trash2, Upload } from "lucide-react";
import type { Attachment } from "@/types/pipeline";

interface AttachmentSectionProps {
    attachments: Attachment[];
    onAttachmentsChange: (attachments: Attachment[]) => void;
    readOnly?: boolean;
}

export function AttachmentSection({ attachments, onAttachmentsChange, readOnly = false }: AttachmentSectionProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isDragging, setIsDragging] = useState(false);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            processFiles(Array.from(e.target.files));
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            processFiles(Array.from(e.dataTransfer.files));
        }
    };

    const processFiles = (files: File[]) => {
        const newAttachments: Attachment[] = files.map(file => ({
            id: `att-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            name: file.name,
            size: file.size,
            type: file.type,
            url: URL.createObjectURL(file), // For demo purposes
            uploadedAt: new Date().toISOString(),
            uploadedBy: "Current User" // In real app, get from auth context
        }));

        onAttachmentsChange([...attachments, ...newAttachments]);
    };

    const handleDelete = (id: string) => {
        onAttachmentsChange(attachments.filter(a => a.id !== id));
    };

    const formatSize = (bytes: number) => {
        if (bytes === 0) return "0 B";
        const k = 1024;
        const sizes = ["B", "KB", "MB", "GB"];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
    };

    return (
        <div className="bg-surface rounded-xl border border-border p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-primary flex items-center gap-2">
                    <Paperclip size={20} className="text-secondary" />
                    Attachments
                </h2>
                <span className="text-xs text-secondary">{attachments.length} files</span>
            </div>

            <div className="space-y-4">
                {/* File List */}
                {attachments.length > 0 && (
                    <div className="space-y-2">
                        {attachments.map(file => (
                            <div key={file.id} className="flex items-center justify-between p-3 bg-background rounded-lg border border-border group">
                                <div className="flex items-center gap-3 overflow-hidden">
                                    <div className="w-10 h-10 bg-surface rounded-lg border border-border flex items-center justify-center flex-shrink-0">
                                        <File size={20} className="text-accent" />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-sm font-medium text-primary truncate">{file.name}</p>
                                        <p className="text-xs text-secondary">
                                            {formatSize(file.size)} • {new Date(file.uploadedAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <a
                                        href={file.url}
                                        download={file.name}
                                        className="p-1.5 text-secondary hover:text-primary hover:bg-surface-hover rounded-lg transition-colors"
                                        title="Download"
                                    >
                                        <Download size={16} />
                                    </a>
                                    {!readOnly && (
                                        <button
                                            onClick={() => handleDelete(file.id)}
                                            className="p-1.5 text-secondary hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                                            title="Delete"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Upload Area */}
                {!readOnly && (
                    <div
                        onClick={() => fileInputRef.current?.click()}
                        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={handleDrop}
                        className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer transition-colors ${isDragging
                            ? "border-primary bg-surface-hover"
                            : "border-border hover:border-primary/50 hover:bg-surface-hover"
                            }`}
                    >
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            multiple
                            onChange={handleFileSelect}
                        />
                        <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center mb-3 text-secondary border border-border">
                            <Upload size={24} />
                        </div>
                        <p className="text-sm font-medium text-primary">Click to upload or drag and drop</p>
                        <p className="text-xs text-secondary mt-1">SVG, PNG, JPG or GIF (max. 800x400px)</p>
                    </div>
                )}
            </div>
        </div>
    );
}
