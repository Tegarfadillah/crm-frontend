import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Factory, ListFilter, Users, Layers3, CheckSquare, MessageCircle, BarChart3, Zap, Settings, User, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import { WorkspaceSwitcher } from "@/components/workspace/WorkspaceSwitcher";

const NAV_ITEMS = [
    { icon: LayoutDashboard, label: "Cockpit", path: "/" },
    { icon: Calendar, label: "Calendar", path: "/calendar" },
    { icon: Factory, label: "Industry Persona", path: "/personas" },
    { icon: ListFilter, label: "Leads Generation", path: "/leads-generation" },
    { icon: Users, label: "Leads Captured", path: "/leads" },
    { icon: Layers3, label: "Pipeline", path: "/pipeline" },
    { icon: CheckSquare, label: "Tasks", path: "/tasks" },
    { icon: MessageCircle, label: "Inbox", path: "/inbox" },
    { icon: Zap, label: "Message Blasting", path: "/message-blasting" },
    { icon: BarChart3, label: "Sales Analytics", path: "/sales-analytics" },
    { icon: Settings, label: "Settings", path: "/settings" },
];

export function Sidebar() {
    const location = useLocation();

    return (
        <div className="w-64 bg-background border-r border-border h-screen flex flex-col">
            <div className="p-4">
                <WorkspaceSwitcher />
            </div>

            <nav className="flex-1 px-4 space-y-1">
                {NAV_ITEMS.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                                isActive
                                    ? "bg-surface-hover text-primary shadow-sm"
                                    : "text-secondary hover:bg-surface hover:text-primary"
                            )}
                        >
                            <item.icon size={18} className={cn("transition-colors", isActive ? "text-accent" : "text-secondary group-hover:text-primary")} />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-border">
                <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-surface transition-colors cursor-pointer group">
                    <div className="w-8 h-8 bg-surface rounded-full flex items-center justify-center border border-border group-hover:border-accent/50 transition-colors">
                        <User size={16} className="text-secondary group-hover:text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-primary truncate">John Doe</p>
                        <p className="text-xs text-secondary truncate">john@summon.com</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
