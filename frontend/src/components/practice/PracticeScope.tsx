import { practiceScopes } from "../../data/practiceData";
import ScopeCard from "./ScopeCard";
import { BookOpen, TriangleAlert, Compass, Globe } from "lucide-react";

interface PracticeScopeProps {
    scope: string;
    onScopeChange: (id: string) => void;
}

const scopeIcons = {
    completed: <BookOpen className="w-10 h-10 text-violet-400" />,
    weak: <TriangleAlert className="w-10 h-10 text-amber-400" />,
    path: <Compass className="w-10 h-10 text-emerald-400" />,
    all: <Globe className="w-10 h-10 text-sky-400" />,
};

const scopeColors = {
    completed: "#a78bFA",
    weak: "#fbbf24",
    path: "#34d399",
    all: "#38bdf8",
};

export default function PracticeScope({ scope, onScopeChange }: PracticeScopeProps) {
    return (
        <section>
            <div className="flex items-start gap-4 mb-6">
                <div className="w-10 h-10 rounded-full border-2 border-cyan-400 flex items-center justify-center font-semibold text-cyan-400">
                    1
                </div>
                <div>
                    <h3 className="text-2xl font-semibold">Choose Scope</h3>
                    <p className="text-slate-400">Select the topics you want to focus on.</p>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {practiceScopes.map((item) => (
                    <ScopeCard
                        key={item.id}
                        title={item.title}
                        description={item.description}
                        count={item.count}
                        mastery={item.mastery}
                        icon={scopeIcons[item.id as keyof typeof scopeIcons]}
                        color={scopeColors[item.id as keyof typeof scopeColors]}
                        selected={scope === item.id}
                        onClick={() => onScopeChange(item.id)}
                    />
                ))}
            </div>
        </section>
    );
}
