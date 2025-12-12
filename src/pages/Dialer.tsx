export function Dialer() {
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold text-white mb-6">Power Dialer</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-slate-900 rounded-xl border border-slate-800 h-[600px] flex items-center justify-center">
                    <p className="text-slate-500">Lead List / Grid View</p>
                </div>
                <div className="bg-slate-900 rounded-xl border border-slate-800 h-[600px] flex flex-col">
                    <div className="p-4 border-b border-slate-800">
                        <h3 className="font-bold text-white">Current Call</h3>
                    </div>
                    <div className="flex-1 flex items-center justify-center">
                        <div className="text-center">
                            <div className="w-24 h-24 bg-slate-800 rounded-full mx-auto mb-4 flex items-center justify-center">
                                <span className="text-3xl">👤</span>
                            </div>
                            <h2 className="text-xl font-bold text-white">John Doe</h2>
                            <p className="text-slate-400">Acme Corp</p>
                            <p className="text-slate-500 text-sm mt-1">+1 (555) 123-4567</p>
                        </div>
                    </div>
                    <div className="p-4 border-t border-slate-800 grid grid-cols-3 gap-4">
                        <button className="p-4 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center hover:bg-red-500/20">
                            Hangup
                        </button>
                        <button className="p-4 bg-slate-800 text-white rounded-full flex items-center justify-center hover:bg-slate-700">
                            Mute
                        </button>
                        <button className="p-4 bg-green-500 text-white rounded-full flex items-center justify-center hover:bg-green-600">
                            Call
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
