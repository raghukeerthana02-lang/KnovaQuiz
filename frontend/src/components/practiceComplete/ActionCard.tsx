type ActionCardProps = {
    icon: React.ReactNode;
    title: string;
    subtitle: string;
    onClick?: () => void;
    primary?: boolean;
};

export default function ActionCard({
    icon,
    title,
    subtitle,
    onClick,
    primary,
}: ActionCardProps) {
    return (
        <button
            onClick={onClick}
            className={`
                group
                w-full
                rounded-2xl
                border
                p-5
                text-left
                transition-all
                duration-300

                ${
                    primary
                        ? "bg-gradient-to-r from-oceanBlue to-oceanGlow border-transparent"
                        : "dashboard-card hover:border-cyan-500/40"
                }

                hover:-translate-y-1
            `}
        >
            <div className="flex items-start gap-4">

                <div className="mt-1">
                    {icon}
                </div>

                <div>

                    <h3 className="font-semibold text-lg">
                        {title}
                    </h3>

                    <p className="text-sm text-slate-400 mt-1">
                        {subtitle}
                    </p>

                </div>

            </div>
        </button>
    );
}