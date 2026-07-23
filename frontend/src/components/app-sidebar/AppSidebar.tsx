import { useState } from "react";
import {
    LayoutDashboard,
    BookOpen,
    NotebookPen,
    BrainCircuit,
    Settings,
    ChevronsLeft,
    ChevronsRight,
    Menu
} from "lucide-react";

import SidebarItem from "./SidebarItem";
import SidebarFooter from "./SidebarFooter";

const navItems = [
    {
        icon: LayoutDashboard,
        label: "Dashboard",
        to: "/dashboard",
        iconColor: "text-oceanGlow",
        iconBg: "bg-oceanGlow/15",
    },
    {
        icon: BookOpen,
        label: "Learn",
        to: "/learn",
        iconColor: "text-oceanBlue",
        iconBg: "bg-oceanBlue/20",
    },
    {
        icon: NotebookPen,
        label: "Practice",
        to: "/practice",
        iconColor: "text-oceanGreen",
        iconBg: "bg-oceanGreen/20",
    },
    {
        icon: BrainCircuit,
        label: "Interview",
        to: "/interview",
        iconColor: "text-fuchsia-400",
        iconBg: "bg-fuchsia-400/15",
    },
];

export default function AppSidebar() {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <aside
            className={`relative flex flex-col border-r border-white/10 bg-linear-to-b from-oceanNavy to-oceanDeep backdrop-blur-xl transition-all duration-300 ${
                collapsed ? "w-20" : "w-72"
            }`}
        >
            <div className={`flex items-center py-7 ${collapsed ? "justify-center px-2" : "justify-between px-6"}`}>
                {!collapsed && (
                    <h1 className="text-2xl font-bold text-cyan-400">
                        KnovaQuiz
                    </h1>
                )}

                <button
                    onClick={() => setCollapsed((c) => !c)}
                    aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                    className="h-9 w-9 shrink-0 rounded-xl bg-white/3 hover:bg-white/6 flex items-center justify-center text-slate-400 hover:text-oceanGlow transition-colors"
                >
                    {collapsed ? <Menu size={18} /> : <ChevronsLeft size={18} />}
                </button>
            </div>

            <div className="flex-1 px-3 space-y-1.5">
                {navItems.map((item) => (
                    <SidebarItem key={item.to} {...item} collapsed={collapsed} />
                ))}
            </div>

            <div className="px-3 pb-3">
                <SidebarItem
                    icon={Settings}
                    label="Settings"
                    to="/settings"
                    iconColor="text-slate-300"
                    iconBg="bg-white/10"
                    collapsed={collapsed}
                />
            </div>

            <SidebarFooter collapsed={collapsed} />
        </aside>
    );
}
