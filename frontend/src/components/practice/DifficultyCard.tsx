import { Check } from "lucide-react";

interface DifficultyCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  selected: boolean;
  onClick: () => void;
}

export default function DifficultyCard({
  title,
  description,
  icon,
  selected,
  onClick,
}: DifficultyCardProps) {
  return (
    <button
      onClick={onClick}
      className={`dashboard-card relative text-left p-6 transition-all duration-300 hover:-translate-y-1
      ${selected ? "card-selected" : ""}`}
    >
      {selected && (
        <div className="absolute top-5 right-5 w-7 h-7 rounded-full border-2 border-green-400 flex items-center justify-center">
          <Check size={15} className="text-green-400" />
        </div>
      )}

      <div className="mb-6 text-cyan-400">
        {icon}
      </div>

      <h3 className="text-2xl font-semibold mb-3">
        {title}
      </h3>

      <p className="text-slate-400 leading-relaxed">
        {description}
      </p>
    </button>
  );
}