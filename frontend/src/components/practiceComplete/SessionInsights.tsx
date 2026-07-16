import { Sparkles } from "lucide-react";
import { practiceReview } from "../../data/practiceReview";

export default function SessionInsights() {

    return (

        <div className="dashboard-card p-6">

            <div className="flex items-center gap-3 mb-6">

                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">

                    <Sparkles className="w-5 h-5 text-cyan-400"/>

                </div>

                <div>

                    <h2 className="text-xl font-semibold">
                        Session Summary
                    </h2>

                    <p className="text-sm text-slate-400">
                        Highlights from today's practice.
                    </p>

                </div>

            </div>

            <div className="space-y-5">

                <div>

                    <p className="text-slate-400 text-sm mb-2">

                        Concepts answered correctly

                    </p>

                    <div className="flex flex-wrap gap-2">

                        {practiceReview.strongTopics.map(topic => (

                            <span
                                key={topic}
                                className="
                                    px-3 py-2
                                    rounded-full
                                    bg-emerald-500/10
                                    border border-emerald-500/20
                                    text-emerald-300
                                    text-sm
                                "
                            >
                                {topic}
                            </span>

                        ))}

                    </div>

                </div>

                <div className="border-t border-slate-800 pt-5 space-y-3">

                    <div className="flex justify-between">

                        <span className="text-slate-400">
                            Correct
                        </span>

                        <span className="font-semibold">
                            {practiceReview.correct}
                        </span>

                    </div>

                    <div className="flex justify-between">

                        <span className="text-slate-400">
                            Needs Review
                        </span>

                        <span className="font-semibold">
                            {practiceReview.reviewTopics.length}
                        </span>

                    </div>

                    <div className="flex justify-between">

                        <span className="text-slate-400">
                            Topics Encountered
                        </span>

                        <span className="font-semibold">
                            {practiceReview.topicsCovered}
                        </span>

                    </div>

                </div>

            </div>

        </div>

    );

}