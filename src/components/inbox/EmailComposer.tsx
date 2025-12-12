import { useState, useRef } from 'react';
import { Send, Paperclip, Bold, Italic, List, Image as ImageIcon, X } from 'lucide-react';
import type { EmailMetadata, Attachment } from '@/types/inbox';

interface EmailComposerProps {
    to: string;
    onSend: (content: string, metadata: EmailMetadata, attachments?: Attachment[]) => void;
    onCancel?: () => void;
    initialSubject?: string;
    initialContent?: string;
}

export function EmailComposer({ to, onSend, onCancel, initialSubject = '', initialContent = '' }: EmailComposerProps) {
    const [subject, setSubject] = useState(initialSubject);
    const [content, setContent] = useState(initialContent);
    const [cc, setCc] = useState('');
    const [bcc, setBcc] = useState('');
    const [showCc, setShowCc] = useState(false);
    const [showBcc, setShowBcc] = useState(false);
    const [attachments, setAttachments] = useState<Attachment[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleSend = () => {
        if (!subject.trim() || !content.trim()) {
            alert('Please fill in subject and message');
            return;
        }

        const metadata: EmailMetadata = {
            subject,
            cc: cc ? cc.split(',').map(e => e.trim()) : undefined,
            bcc: bcc ? bcc.split(',').map(e => e.trim()) : undefined,
        };

        onSend(content, metadata, attachments.length > 0 ? attachments : undefined);

        // Reset form
        setSubject('');
        setContent('');
        setCc('');
        setBcc('');
        setAttachments([]);
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files) return;

        const newAttachments: Attachment[] = Array.from(files).map((file, index) => ({
            id: `attachment-${Date.now()}-${index}`,
            type: file.type.startsWith('image/') ? 'image' : 'file',
            url: URL.createObjectURL(file),
            name: file.name,
            size: `${(file.size / 1024).toFixed(1)} KB`,
        }));

        setAttachments([...attachments, ...newAttachments]);
    };

    const removeAttachment = (id: string) => {
        setAttachments(attachments.filter(a => a.id !== id));
    };

    return (
        <div className="flex flex-col h-full bg-[#0d0d0d] border-t border-[#222]">
            {/* Email Headers */}
            <div className="p-4 space-y-3 border-b border-[#222]">
                {/* To */}
                <div className="flex items-center gap-3">
                    <label className="text-sm text-gray-400 w-12">To:</label>
                    <input
                        type="text"
                        value={to}
                        disabled
                        className="flex-1 bg-[#111] border border-[#333] rounded px-3 py-2 text-sm text-gray-400 focus:outline-none"
                    />
                    <button
                        onClick={() => setShowCc(!showCc)}
                        className="text-xs text-gray-400 hover:text-white px-2 py-1 rounded hover:bg-[#222] transition-colors"
                    >
                        Cc
                    </button>
                    <button
                        onClick={() => setShowBcc(!showBcc)}
                        className="text-xs text-gray-400 hover:text-white px-2 py-1 rounded hover:bg-[#222] transition-colors"
                    >
                        Bcc
                    </button>
                </div>

                {/* Cc */}
                {showCc && (
                    <div className="flex items-center gap-3">
                        <label className="text-sm text-gray-400 w-12">Cc:</label>
                        <input
                            type="text"
                            value={cc}
                            onChange={(e) => setCc(e.target.value)}
                            placeholder="email@example.com, other@example.com"
                            className="flex-1 bg-[#111] border border-[#333] rounded px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500"
                        />
                    </div>
                )}

                {/* Bcc */}
                {showBcc && (
                    <div className="flex items-center gap-3">
                        <label className="text-sm text-gray-400 w-12">Bcc:</label>
                        <input
                            type="text"
                            value={bcc}
                            onChange={(e) => setBcc(e.target.value)}
                            placeholder="email@example.com"
                            className="flex-1 bg-[#111] border border-[#333] rounded px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500"
                        />
                    </div>
                )}

                {/* Subject */}
                <div className="flex items-center gap-3">
                    <label className="text-sm text-gray-400 w-12">Subject:</label>
                    <input
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Email subject"
                        className="flex-1 bg-[#111] border border-[#333] rounded px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500"
                    />
                </div>
            </div>

            {/* Formatting Toolbar */}
            <div className="flex items-center gap-2 px-4 py-2 border-b border-[#222]">
                <button className="p-2 hover:bg-[#222] rounded text-gray-400 hover:text-white transition-colors">
                    <Bold size={16} />
                </button>
                <button className="p-2 hover:bg-[#222] rounded text-gray-400 hover:text-white transition-colors">
                    <Italic size={16} />
                </button>
                <button className="p-2 hover:bg-[#222] rounded text-gray-400 hover:text-white transition-colors">
                    <List size={16} />
                </button>
                <div className="w-px h-6 bg-[#333] mx-2" />
                <button
                    onClick={() => fileInputRef.current?.click()}
                    className="p-2 hover:bg-[#222] rounded text-gray-400 hover:text-white transition-colors"
                >
                    <Paperclip size={16} />
                </button>
                <button className="p-2 hover:bg-[#222] rounded text-gray-400 hover:text-white transition-colors">
                    <ImageIcon size={16} />
                </button>
                <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    onChange={handleFileSelect}
                    className="hidden"
                />
            </div>

            {/* Content Area */}
            <div className="flex-1 p-4 overflow-y-auto">
                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Write your email..."
                    autoFocus
                    className="w-full h-full bg-transparent border-none text-white placeholder-gray-600 focus:outline-none resize-none text-sm leading-relaxed"
                    style={{ minHeight: '200px' }}
                />
            </div>

            {/* Attachments */}
            {attachments.length > 0 && (
                <div className="px-4 py-3 border-t border-[#222]">
                    <div className="flex flex-wrap gap-2">
                        {attachments.map((attachment) => (
                            <div
                                key={attachment.id}
                                className="flex items-center gap-2 px-3 py-2 bg-[#1a1a1a] border border-[#333] rounded-lg"
                            >
                                <Paperclip size={14} className="text-gray-400" />
                                <span className="text-xs text-white">{attachment.name}</span>
                                <span className="text-xs text-gray-500">({attachment.size})</span>
                                <button
                                    onClick={() => removeAttachment(attachment.id)}
                                    className="ml-2 text-gray-400 hover:text-red-400 transition-colors"
                                >
                                    <X size={14} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Footer Actions */}
            <div className="flex items-center justify-between p-4 border-t border-[#222]">
                <div className="text-xs text-gray-500">
                    {attachments.length} attachment{attachments.length !== 1 ? 's' : ''}
                </div>
                <div className="flex gap-2">
                    {onCancel && (
                        <button
                            onClick={onCancel}
                            className="px-4 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-[#222] transition-colors"
                        >
                            Cancel
                        </button>
                    )}
                    <button
                        onClick={handleSend}
                        disabled={!subject.trim() || !content.trim()}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-400 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
                    >
                        <Send size={16} />
                        Send Email
                    </button>
                </div>
            </div>
        </div>
    );
}
