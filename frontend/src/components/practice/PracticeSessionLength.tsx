import QuestionSlider from "./QuestionSlider";

interface PracticeSessionLengthProps {
    questionCount: number;
    onQuestionCountChange: (count: number) => void;
}

export default function PracticeSessionLength({ questionCount, onQuestionCountChange }: PracticeSessionLengthProps) {
    return (
        <section>
            <div className="flex items-start gap-4 mb-6">
                <div className="w-10 h-10 rounded-full border-2 border-cyan-400 flex items-center justify-center font-semibold text-cyan-400">
                    3
                </div>
                <div>
                    <h3 className="text-2xl font-semibold">Session Length</h3>
                    <p className="text-slate-400">Select how many questions you'd like to answer.</p>
                </div>
            </div>
            <div className="grid lg:grid-cols-4 gap-8 items-center">
                <div className="lg:col-span-3">
                    <QuestionSlider value={questionCount} onChange={onQuestionCountChange} />
                </div>
                <div className="dashboard-card p-6">
                    {questionCount > 0 ? (
                        <>
                            <p className="text-3xl font-bold mb-2">{questionCount} Questions</p>
                            <p className="text-cyan-400 font-medium mb-3">≈ {Math.round(questionCount * 0.75)} mins</p>
                            <p className="text-slate-400">Estimated session time</p>
                        </>
                    ) : (
                        <p className="text-slate-300 text-sm">Select a count to see your estimate.</p>
                    )}
                </div>
            </div>
        </section>
    );
}
