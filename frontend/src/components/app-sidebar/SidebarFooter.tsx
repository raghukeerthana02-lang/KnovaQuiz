type Props = {
    collapsed: boolean;
};

export default function SidebarFooter({ collapsed }: Props) {

    return (

        <div className={`border-t border-white/10 p-4 ${collapsed ? "flex justify-center" : ""}`}>

            <div className="flex items-center gap-3">

                <div className="w-9 h-9 shrink-0 rounded-full bg-linear-to-br from-oceanGlow to-oceanBlue flex items-center justify-center font-semibold text-oceanDeep text-sm">

                    K

                </div>

                {!collapsed && (
                    <div className="overflow-hidden whitespace-nowrap">

                        <p className="font-medium text-sm">

                            Keerthana

                        </p>

                        <p className="text-xs text-slate-400">

                            AI Learner

                        </p>

                    </div>
                )}

            </div>

        </div>

    );

}