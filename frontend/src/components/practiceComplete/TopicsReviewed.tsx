import { TriangleAlert, ArrowRight } from "lucide-react";
import { reviewTopics } from "./mockReview";

const difficultyColors = {
    Easy: "bg-emerald-500/10 text-emerald-300",
    Medium: "bg-yellow-500/10 text-yellow-300",
    Hard: "bg-red-500/10 text-red-300",
};

export default function TopicsReviewed() {
    return (
        <div className="dashboard-card p-6 h-[420px] flex flex-col">

            {/* Header */}

            <div className="flex items-start gap-3 mb-6">

                <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center">

                    <TriangleAlert className="w-5 h-5 text-yellow-400"/>

                </div>

                <div>

                    <h2 className="text-2xl font-bold">
                        Concepts to Review
                    </h2>

                    <p className="text-slate-400 text-sm mt-1">
                        Concepts worth revisiting before your next session.
                    </p>

                </div>

            </div>

            {/* List */}

            <div className="flex-1 space-y-4 max-h-[55vh] overflow-y-auto scrollbar-thin pr-2">

                {reviewTopics.map((item) => (

                    <div
                        key={item.topic}
                        className="dashboard-card p-5 hover:border-cyan-500/40 transition-all"
                    >

                        <div className="flex items-center justify-between">

                            <div>

                                <h3 className="font-semibold text-lg">
                                    {item.topic}
                                </h3>

                                <div className="flex gap-2 mt-3">

                                    <span className="text-xs px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300">

                                        {item.parent}

                                    </span>

                                    <span
                                        className={`text-xs px-3 py-1 rounded-full ${
                                            difficultyColors[
                                                item.difficulty as keyof typeof difficultyColors
                                            ]
                                        }`}
                                    >

                                        {item.difficulty}

                                    </span>

                                </div>

                                <div className="flex items-center gap-2 mt-3">

                                <div className="w-2 h-2 rounded-full bg-red-400"/>

                                <p className="text-slate-400 text-sm">

                                    Missed {item.mistakes} time
                                    {item.mistakes > 1 ? "s" : ""}

                                </p>

</div>

                            </div>

                            <button
                            className="rounded-xl bg-blue-600 text-slate-100 text-sm font-medium px-6 py-3 mr-4 flex items-center gap-1.5 hover:brightness-110 transition-all"
                            >
                                Review

                                <ArrowRight className="w-4 h-4"/>

                            </button>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}