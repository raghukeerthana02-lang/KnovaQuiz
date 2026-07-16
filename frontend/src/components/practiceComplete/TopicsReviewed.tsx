import { TriangleAlert, ArrowRight } from "lucide-react";
import { practiceReview } from "../../data/practiceReview";

export default function TopicsReviewed() {

    return (

        <div className="dashboard-card p-6">

            <div className="flex items-center gap-3 mb-6">

                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center">

                    <TriangleAlert className="w-5 h-5 text-amber-400"/>

                </div>

                <div>

                    <h2 className="text-xl font-semibold">
                        Review Recommended
                    </h2>

                    <p className="text-sm text-slate-400">
                        Concepts worth revisiting from this session.
                    </p>

                </div>

            </div>

            <div className="space-y-4">

                {practiceReview.reviewTopics.map((topic) => (

                    <div
                        key={topic}
                        className="
                            rounded-2xl
                            border border-slate-800
                            bg-slate-900/60
                            p-5

                            transition-all duration-300

                            hover:border-cyan-500/40
                            hover:bg-slate-800/70
                            cursor-pointer
                        "
                    >

                        <div className="flex items-center justify-between">

                            <div>

                                <h3 className="font-semibold text-lg">
                                    {topic}
                                </h3>

                                <p className="text-sm text-slate-400 mt-1">
                                    Answered incorrectly during this practice session.
                                </p>

                            </div>

                            <button
                                className="
                                    flex items-center gap-2
                                    text-cyan-400
                                    hover:text-cyan-300
                                    transition-colors
                                "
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