import { User, Mail, Camera, Building } from "lucide-react";

export function ProfileSettings() {
    return (
        <div className="space-y-6">
            <div className="bg-[#111] rounded-2xl p-6 border border-[#222]">
                <h2 className="text-lg font-semibold text-white mb-6">Personal Information</h2>

                <div className="flex items-start gap-8">
                    <div className="relative group">
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-3xl font-bold text-white">
                            TF
                        </div>
                        <button className="absolute bottom-0 right-0 p-2 bg-[#222] rounded-full border border-[#333] text-gray-400 hover:text-white transition-colors">
                            <Camera size={16} />
                        </button>
                    </div>

                    <div className="flex-1 grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm text-gray-400">Full Name</label>
                            <div className="relative">
                                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                                <input
                                    type="text"
                                    defaultValue="Tegar Fadillah"
                                    className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg pl-9 pr-4 py-2 text-white outline-none focus:border-blue-500"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-gray-400">Email Address</label>
                            <div className="relative">
                                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                                <input
                                    type="email"
                                    defaultValue="tegar@example.com"
                                    className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg pl-9 pr-4 py-2 text-white outline-none focus:border-blue-500"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-gray-400">Company</label>
                            <div className="relative">
                                <Building size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                                <input
                                    type="text"
                                    defaultValue="Acme Corp"
                                    className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg pl-9 pr-4 py-2 text-white outline-none focus:border-blue-500"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-gray-400">Role</label>
                            <input
                                type="text"
                                value="Administrator"
                                disabled
                                className="w-full bg-[#1a1a1a]/50 border border-[#333] rounded-lg px-4 py-2 text-gray-500 cursor-not-allowed"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex justify-end gap-3">
                <button className="px-4 py-2 text-gray-400 hover:text-white transition-colors">Cancel</button>
                <button className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">Save Changes</button>
            </div>
        </div>
    );
}
