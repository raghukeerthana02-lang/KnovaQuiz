import { Sparkles, Hash, Clock3, BookOpen, TriangleAlert, Compass, Globe, BrainCircuit, Flame, ChartColumn } from "lucide-react";
import { practiceScopes } from "../../data/practiceData";

interface PracticePreviewProps {
    scope: string;
    difficulty: string;
    questionCount: number;
    loadingPreview: boolean;
}

const scopeIcons = {
    completed: <BookOpen className="w-10 h-10 text-violet-400" />,
    weak: <TriangleAlert className="w-10 h-10 text-amber-400" />,
    path: <Compass className="w-10 h-10 text-emerald-400" />,
    all: <Globe className="w-10 h-10 text-sky-400" />,
};

const difficultyIcons = {
    easy: <Flame className="w-7 h-7 text-emerald-400" />,
    medium: <ChartColumn className="w-7 h-7 text-sky-400" />,
    hard: <BrainCircuit className="w-7 h-7 text-rose-400" />,
    adaptive: <Sparkles className="w-7 h-7 text-violet-400" />,
};

const scopeMessage = {
    completed: "Reinforce concepts you've already mastered.",
    weak: "Focus on concepts with lower mastery.",
    path: "Continue progressing through your learning path.",
    all: "Practice across your entire curriculum.",
};

const difficultyMessage = {
    easy: "Questions will prioritize confidence building.",
    medium: "A balanced mix of conceptual and application questions.",
    hard: "Expect advanced, multi-step reasoning challenges.",
    adaptive: "Difficulty will adapt after every response.",
};

const expectedOutcome = {
    completed: ["Increase recall speed", "Strengthen long-term retention", "Identify forgotten concepts"],
    weak: ["Improve mastery in weak areas", "Reduce misconception risk", "Increase confidence"],
    path: ["Prepare for upcoming topics", "Strengthen prerequisites", "Build learning momentum"],
    all: ["Maintain overall mastery", "Balance strengths and weaknesses", "Improve curriculum-wide retention"],
};

export default function PracticePreview({ scope, difficulty, questionCount, loadingPreview }: PracticePreviewProps) {
    const sessionMessage = `${questionCount} questions • Approximately ${Math.round(questionCount * 0.75)} minutes`;

    return (
        <section>
            <div className="dashboard-card p-6">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-400 flex items-center justify-center">
                        <Sparkles className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-semibold">Today's Practice</h3>
                        <p className="text-slate-400">Here's what your training session looks like.</p>
                    </div>
                </div>

                {loadingPreview ? (
                    <div className="py-8">
                        <p className="text-cyan-400 font-medium mb-6">Personalizing your practice session...</p>
                        <div className="space-y-4">
                            <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
                                <div className="h-full w-2/3 bg-linear-to-r from-oceanBlue to-oceanGreen animate-pulse" />
                            </div>
                            <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
                                <div className="h-full w-1/2 bg-linear-to-r from-oceanBlue to-oceanGreen animate-pulse" />
                            </div>
                            <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
                                <div className="h-full w-4/5 bg-linear-to-r from-oceanBlue to-oceanGreen animate-pulse" />
                            </div>
                        </div>
                        <p className="text-sm text-slate-500 mt-6">Selecting questions based on your mastery...</p>
                    </div>
                ) : (
                    <>
                        <div className="grid md:grid-cols-4 gap-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                                    {scopeIcons[scope as keyof typeof scopeIcons]}
                                </div>
                                <div>
                                    <p className="text-sm text-slate-300">Scope</p>
                                    <p className="font-semibold">{practiceScopes.find(s => s.id === scope)?.title}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center">
                                    {difficultyIcons[difficulty as keyof typeof difficultyIcons]}
                                </div>
                                <div>
                                    <p className="text-sm text-slate-300">Difficulty</p>
                                    <p className="font-semibold capitalize">{difficulty}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                                    <Hash className="w-6 h-6 text-emerald-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-300">Questions</p>
                                    <p className="font-semibold">{questionCount}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-sky-500/10 flex items-center justify-center">
                                    <Clock3 className="w-6 h-6 text-sky-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-300">Est. Time</p>
                                    <p className="font-semibold">≈ {Math.round(questionCount * 0.75)} mins</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 rounded-xl border border-cyan-500/15 bg-cyan-500/5 p-6">
                            <h4 className="text-lg font-semibold text-cyan-300 mb-5">What to Expect</h4>
                            <div className="space-y-4">
                                <div className="flex gap-3">
                                    <span className="text-cyan-400">●</span>
                                    <p className="text-slate-300">{scopeMessage[scope as keyof typeof scopeMessage]}</p>
                                </div>
                                <div className="flex gap-3">
                                    <span className="text-cyan-400">●</span>
                                    <p className="text-slate-300">{difficultyMessage[difficulty as keyof typeof difficultyMessage]}</p>
                                </div>
                                <div className="flex gap-3">
                                    <span className="text-cyan-400">●</span>
                                    <p className="text-slate-300">{sessionMessage}</p>
                                </div>
                            </div>
                            <div className="border-t border-cyan-500/10 my-6" />
                            <h4 className="text-lg font-semibold mb-4 text-cyan-400">Expected Outcome</h4>
                            <div className="space-y-3">
                                {expectedOutcome[scope as keyof typeof expectedOutcome].map((item) => (
                                    <div key={item} className="flex items-center gap-3">
                                        <span className="text-emerald-400">✓</span>
                                        <p className="text-slate-300">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}
