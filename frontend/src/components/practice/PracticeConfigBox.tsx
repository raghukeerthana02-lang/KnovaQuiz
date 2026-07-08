import { useState, useEffect } from "react";
import { Settings2 } from "lucide-react";
import PracticeScope from "./PracticeScope";
import PracticeDifficulty from "./PracticeDifficulty";
import PracticeSessionLength from "./PracticeSessionLength";
import PracticePreview from "./PracticePreview";

export default function PracticeConfigBox() {
    const [scope, setScope] = useState("");
    const [difficulty, setDifficulty] = useState("");
    const [questionCount, setQuestionCount] = useState(0);
    const [loadingPreview, setLoadingPreview] = useState(false);

    const allSelected = scope !== "" && difficulty !== "" && questionCount > 0;

    useEffect(() => {
        if (!allSelected) return;
        setLoadingPreview(true);
        const timer = setTimeout(() => {
            setLoadingPreview(false);
        }, 800);
        return () => clearTimeout(timer);
    }, [scope, difficulty, questionCount]);

    return (
        <>
            <div className="dashboard-card mt-12 p-8">
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-400 flex items-center justify-center">
                        <Settings2 className="w-7 h-7 text-cyan-400" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold">Configure Practice Session</h2>
                        <p className="text-slate-400 mt-1">Customize your training session.</p>
                    </div>
                </div>

                <div className="border-t border-slate-800 my-8" />

                <PracticeScope scope={scope} onScopeChange={setScope} />

                <div className="border-t border-slate-800 my-10" />

                <PracticeDifficulty difficulty={difficulty} onDifficultyChange={setDifficulty} />

                <div className="border-t border-slate-800 my-10" />

                <PracticeSessionLength questionCount={questionCount} onQuestionCountChange={setQuestionCount} />

                {allSelected && (
                    <>
                        <div className="border-t border-slate-800 my-10" />
                        <PracticePreview
                            scope={scope}
                            difficulty={difficulty}
                            questionCount={questionCount}
                            loadingPreview={loadingPreview}
                        />
                    </>
                )}
            </div>

            <div className="flex justify-center">
                <button className="btn-ocean mt-8 px-12 py-4 text-lg hover:scale-[1.02] transition-transform mt-5">
                    Start Practice →
                </button>
            </div>
        </>
    );
}
