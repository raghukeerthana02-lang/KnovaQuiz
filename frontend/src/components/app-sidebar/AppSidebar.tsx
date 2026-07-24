import { useState } from "react";
import {
    LayoutDashboard,
    BookOpen,
    NotebookPen,
    BrainCircuit,
    Settings,
    ChevronsLeft,
    ChevronDown,
    ChevronRight,
    Menu,
    Library,
    Globe,
    History,
} from "lucide-react";

import SidebarItem from "./SidebarItem";
import SidebarFooter from "./SidebarFooter";

const learnSubItems = [
    {
        icon: Library,
        label: "Entire Curriculum",
        to: "/learn/curriculum",
        iconColor: "text-violet-400",
        iconBg: "bg-violet-400/20",
    },
    {
        icon: Globe,
        label: "My Roadmap",
        to: "/learn/roadmap",
        iconColor: "text-amber-400",
        iconBg: "bg-amber-400/20",
    },
    {
        icon: History,
        label: "Practice Review",
        to: "/learn/review",
        iconColor: "text-orange-400",
        iconBg: "bg-orange-400/20",
    },
];

export default function AppSidebar() {
    const [collapsed, setCollapsed] = useState(false);
    const [learnOpen, setLearnOpen] = useState(true);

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
                <SidebarItem
                    icon={LayoutDashboard}
                    label="Dashboard"
                    to="/dashboard"
                    iconColor="text-oceanGlow"
                    iconBg="bg-oceanGlow/15"
                    collapsed={collapsed}
                />

                <div>
                    <button
                        onClick={() => setLearnOpen((o) => !o)}
                        className={`group w-full flex items-center gap-3 rounded-2xl py-2.5 transition-all duration-200 hover:bg-white/4 text-slate-400 ${
                            collapsed ? "justify-center px-2" : "justify-between px-2.5"
                        }`}
                    >
                        <span className="flex items-center gap-3">
                            <span className="flex items-center justify-center h-9 w-9 rounded-xl shrink-0 bg-white/3 group-hover:bg-white/6">
                                <BookOpen size={18} className="text-oceanBlue" />
                            </span>

                            {!collapsed && (
                                <span className="text-base font-medium text-white whitespace-nowrap">
                                    Learn
                                </span>
                            )}
                        </span>

                        {!collapsed && (learnOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />)}
                    </button>

                    {!collapsed && learnOpen && (
                        <div className="ml-4 mt-1 space-y-1 border-white/10 pl-2">
                            {learnSubItems.map((item) => (
                                <SidebarItem key={item.to} {...item} collapsed={collapsed} />
                            ))}
                        </div>
                    )}
                </div>

                <SidebarItem
                    icon={NotebookPen}
                    label="Practice"
                    to="/practice"
                    iconColor="text-oceanGreen"
                    iconBg="bg-oceanGreen/20"
                    collapsed={collapsed}
                />

                <SidebarItem
                    icon={BrainCircuit}
                    label="Interview"
                    to="/interview"
                    iconColor="text-fuchsia-400"
                    iconBg="bg-fuchsia-400/15"
                    collapsed={collapsed}
                />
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
