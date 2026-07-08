import { Check } from "lucide-react";

interface ScopeCardProps {
  title: string;
  description: string;
  count: string;
  mastery: number;
  icon: React.ReactNode;
  color: string;
  selected: boolean;
  onClick: () => void;
}

export default function ScopeCard({
  title,
  description,
  count,
  mastery,
  icon,
  color,
  selected,
  onClick,
}: ScopeCardProps) {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (mastery / 100) * circumference;

  return (
    <button
      onClick={onClick}
      className={`dashboard-card relative text-left p-6 transition-all duration-300 hover:-translate-y-1
      ${selected ? "card-selected" : ""}`}
    >
      {/* Top */}

      <div className="flex justify-between items-start mb-8">

        <div className="text-cyan-400 mt-2">
          {icon}
        </div>

        <div className="relative w-16 h-16">

          <svg
            width="64"
            height="64"
            className="-rotate-90"
          >
            <circle
              cx="32"
              cy="32"
              r={radius}
              stroke="#23324d"
              strokeWidth="4"
              fill="none"
            />

            <circle
              cx="32"
              cy="32"
              r={radius}
              stroke={color}
              strokeWidth="4"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
            />
          </svg>

          <div className="absolute inset-0 flex items-center justify-center text-sm font-semibold">
            {mastery}%
          </div>

        </div>

      </div>

      {/* Body */}

      <h3 className="text-xl font-semibold mb-3">
        {title}
      </h3>

      <p className="text-slate-400 leading-relaxed mb-6">
        {description}
      </p>

      {/* Footer */}

      <div className="flex justify-between items-center">

        <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-1.5 text-sm text-cyan-300">
          {count}
        </span>

        {selected && (
          <div className="w-7 h-7 rounded-full border-2 border-green-400 flex items-center justify-center">
            <Check size={15} className="text-green-400" />
          </div>
        )}

      </div>

    </button>
  );
}