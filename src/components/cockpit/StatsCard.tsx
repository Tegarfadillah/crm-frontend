interface StatsCardProps {
    icon: React.ElementType;
    label: string;
    value: string | number;
    badge?: {
        text: string;
        color: 'green' | 'red' | 'blue' | 'yellow';
    };
}

const badgeColors = {
    green: 'bg-green-500/10 text-green-400 border-green-500/20',
    red: 'bg-red-500/10 text-red-400 border-red-500/20',
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    yellow: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
};

export function StatsCard({ icon: Icon, label, value, badge }: StatsCardProps) {
    return (
        <div className="bg-[#111] p-4 rounded-xl border border-[#222] hover:border-[#333] transition-colors">
            <div className="flex justify-between items-start mb-2">
                <div className="p-2 bg-[#1a1a1a] rounded-lg">
                    <Icon size={18} className="text-gray-400" />
                </div>
                {badge && (
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full border ${badgeColors[badge.color]}`}>
                        {badge.text}
                    </span>
                )}
            </div>
            <h3 className="text-gray-500 text-xs font-medium uppercase tracking-wide">{label}</h3>
            <p className="text-2xl font-bold text-white mt-1">{value}</p>
        </div>
    );
}
