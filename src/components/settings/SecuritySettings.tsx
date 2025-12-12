import { Key, Smartphone, Lock } from "lucide-react";

export function SecuritySettings() {
  return (
    <div className="space-y-6">
      <div className="bg-[#111] rounded-2xl p-6 border border-[#222]">
        <h2 className="text-lg font-semibold text-white mb-6">
          Login & Security
        </h2>

        <div className="space-y-6">
          <div className="flex justify-between items-center pb-6 border-b border-[#222]">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                <Key size={20} />
              </div>
              <div>
                <h3 className="font-medium text-white">Password</h3>
                <p className="text-sm text-gray-400">
                  Last changed 3 months ago
                </p>
              </div>
            </div>
            <button className="px-4 py-2 border border-[#333] rounded-lg text-sm text-white hover:bg-[#222] transition-colors">
              Change Password
            </button>
          </div>

          <div className="flex justify-between items-center pb-6 border-b border-[#222]">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-green-500/10 rounded-lg text-green-500">
                <Smartphone size={20} />
              </div>
              <div>
                <h3 className="font-medium text-white">
                  Two-Factor Authentication
                </h3>
                <p className="text-sm text-gray-400">
                  Add an extra layer of security
                </p>
              </div>
            </div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
              Enable 2FA
            </button>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-orange-500/10 rounded-lg text-orange-500">
                <Lock size={20} />
              </div>
              <div>
                <h3 className="font-medium text-white">Active Sessions</h3>
                <p className="text-sm text-gray-400">
                  Manage your active devices
                </p>
              </div>
            </div>
            <button className="text-sm text-red-400 hover:text-red-300">
              Log out all devices
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
