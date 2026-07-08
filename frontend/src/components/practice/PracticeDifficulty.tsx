import { difficulties } from "../../data/practiceData";
import DifficultyCard from "./DifficultyCard";
import { BrainCircuit, Flame, Sparkles, ChartColumn } from "lucide-react";

interface PracticeDifficultyProps {
    difficulty: string;
    onDifficultyChange: (id: string) => void;
}

const difficultyIcons = {
    easy: <Flame className="w-7 h-7 text-emerald-400" />,
    medium: <ChartColumn className="w-7 h-7 text-sky-400" />,
    hard: <BrainCircuit className="w-7 h-7 text-rose-400" />,
    adaptive: <Sparkles className="w-7 h-7 text-violet-400" />,
};

export default function PracticeDifficulty({ difficulty, onDifficultyChange }: PracticeDifficultyProps) {
    return (
        <section>
            <div className="flex items-start gap-4 mb-6">
                <div className="w-10 h-10 rounded-full border-2 border-cyan-400 flex items-center justify-center font-semibold text-cyan-400">
                    2
                </div>
                <div>
                    <h3 className="text-2xl font-semibold">Difficulty</h3>
                    <p className="text-slate-400">Choose how challenging today's session should be.</p>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {difficulties.map((item) => (
                    <DifficultyCard
                        key={item.id}
                        title={item.title}
                        description={item.description}
                        icon={difficultyIcons[item.id as keyof typeof difficultyIcons]}
                        selected={difficulty === item.id}
                        onClick={() => onDifficultyChange(item.id)}
                    />
                ))}
            </div>
        </section>
    );
}
