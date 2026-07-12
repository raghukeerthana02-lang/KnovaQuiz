type OptionCardProps = {
    index: number;
    text: string;

    selected: boolean;
    disabled: boolean;

    correct: boolean;
    wrong: boolean;

    onClick: () => void;
};

export default function OptionCard({
    index,
    text,
    selected,
    disabled,
    correct,
    wrong,
    onClick,
}: OptionCardProps) {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            style={
                correct ? { background: "rgba(16,185,129,0.1)", borderColor: "rgba(16,185,129,0.6)" }
                : wrong ? { background: "rgba(239,68,68,0.1)", borderColor: "rgba(239,68,68,0.6)" }
                : selected ? { background: "rgba(6,182,212,0.1)", borderColor: "rgb(34,211,238)" }
                : {}
            }
            className={`
                dashboard-card flex items-center gap-4 p-4 text-left transition-all
                ${disabled ? "cursor-default" : "cursor-pointer"}
            `}
        >
            <span className={`
                flex-shrink-0 w-7 h-7 rounded-md flex items-center justify-center text-sm font-semibold
                ${correct
                    ? "bg-emerald-500 text-white"
                    : wrong
                    ? "bg-red-500 text-white"
                    : selected
                    ? "bg-cyan-500 text-white"
                    : "bg-white/10 text-slate-400"
                }
            `}>
                {correct ? "✓" : wrong ? "✕" : index}
            </span>
            <span className="text-sm leading-snug">{text}</span>
        </button>
    );
}