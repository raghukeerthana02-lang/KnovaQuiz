import { NavLink } from "react-router-dom";
import type { LucideIcon } from "lucide-react";

type Props = {
    icon: LucideIcon;
    label: string;
    to: string;
    iconColor: string;
    iconBg: string;
    collapsed: boolean;
};

export default function SidebarItem({
    icon: Icon,
    label,
    to,
    iconColor,
    iconBg,
    collapsed,
}: Props) {
    return (
        <NavLink
            to={to}
            title={collapsed ? label : undefined}
            className={({ isActive }) =>
                `group relative flex items-center gap-3 rounded-2xl py-2.5 transition-all duration-200
                ${collapsed ? "justify-center px-2" : "px-2.5"}
                ${
                    isActive
                        ? "bg-white/6 ring-1 ring-white/10"
                        : "hover:bg-white/4 text-slate-400"
                }`
            }
        >
            {({ isActive }) => (
                <>
                    <span
                        className={`flex items-center justify-center h-9 w-9 rounded-xl shrink-0 transition-colors duration-200 ${
                            isActive ? iconBg : "bg-white/3 group-hover:bg-white/6"
                        }`}
                    >
                        <Icon size={18} className={isActive ? iconColor : "text-slate-500 group-hover:text-slate-300"} />
                    </span>

                    <span
                        className={`text-base font-medium text-white whitespace-nowrap transition-all duration-200 ${
                            collapsed ? "w-0 opacity-0 overflow-hidden" : "opacity-100"
                        }`}
                    >
                        {label}
                    </span>
                </>
            )}
        </NavLink>
    );
}
