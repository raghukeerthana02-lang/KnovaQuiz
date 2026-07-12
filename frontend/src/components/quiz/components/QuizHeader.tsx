import { CircleQuestionMark } from "lucide-react";

type QuizHeaderProps = {
    mode: string
    topic: string;
    current: number;
    total: number;
};

export default function QuizHeader({
    mode,
    topic,
    current,
    total,
}: QuizHeaderProps) {

    const progress = Math.min((current / total) * 100, 100);

    return (
        <div className="dashboard-card p-6">

            <div className="flex items-center justify-between mb-6">

                <div>

                    <p className="uppercase tracking-[0.2em] text-xs text-oceanGreen font-semibold mb-2">
                        {mode}
                    </p>

                    <h1 className="text-4xl font-bold">
                        {topic}
                    </h1>

                    <p className="text-slate-400 mt-2">
                        Question {current} of {total}
                    </p>

                </div>

                <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">

                    <CircleQuestionMark  className="w-7 h-7 text-cyan-400"/>

                </div>

            </div>

            <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">

                <div
                    className="h-full rounded-full bg-gradient-to-r from-oceanBlue to-oceanGlow transition-all duration-500"
                    style={{ width: `${progress}%` }}
                />

            </div>

        </div>
    );
}
