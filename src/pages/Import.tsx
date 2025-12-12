export function Import() {
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold text-white mb-6">Import Leads</h1>
            <div className="bg-slate-900 p-12 rounded-xl border border-slate-800 border-dashed flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                </div>
                <h3 className="text-lg font-medium text-white mb-2">Upload CSV File</h3>
                <p className="text-slate-400 max-w-sm">Drag and drop your CSV file here, or click to browse. We'll help you map the columns.</p>
            </div>
        </div>
    );
}
