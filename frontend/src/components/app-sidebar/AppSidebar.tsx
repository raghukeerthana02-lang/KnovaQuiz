import { useState } from "react";
import {
    LayoutDashboard,
    BookOpen,
    NotebookPen,
    BrainCircuit,
    Settings,
    ChevronsLeft,
    ChevronsRight,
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
                {collapsed ? (
                    <span className="text-2xl font-bold text-cyan-400">
                        K
                    </span>
                ) : (
                    <h1 className="text-2xl font-bold text-cyan-400">
                        KnovaQuiz
                    </h1>
                )}
            </div>

            <button
                onClick={() => setCollapsed((c) => !c)}
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                className="absolute -right-3 top-8 h-6 w-6 rounded-full bg-oceanNavy border border-white/10 flex items-center justify-center text-slate-400 hover:text-oceanGlow hover:border-oceanGlow/40 transition-colors shadow-md"
            >
                {collapsed ? <ChevronsRight size={13} /> : <ChevronsLeft size={13} />}
            </button>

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
