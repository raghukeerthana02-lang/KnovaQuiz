import {MoveRight} from "lucide-react"
export default function RecommendationCard(){
    return(
        <div className="dashboard-card p-6 border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 to-cyan-500/5">
         <div className="text-emerald-300 text-sm font-medium">
                Recommended Next
            </div>

            <h2 className="text-2xl font-bold mt-2">
                Binary Search Trees
            </h2>

            <p className="text-slate-400 mt-2">
                Strong accuracy but low confidence.
                This topic offers the highest expected mastery gain.
            </p>

            <div className="flex flex-wrap gap-6 mt-6">
                <div>
                <div className="text-emerald-300 font-semibold">
                    +6%
                </div>
                <div className="text-slate-500 text-sm">
                    Mastery Gain
                </div>
                </div>

                <div>
                <div className="text-cyan-300 font-semibold">
                    22 mins
                </div>
                <div className="text-slate-500 text-sm">
                    Study Time
                </div>
                </div>

                <div>
                <div className="text-amber-300 font-semibold">
                    Medium
                </div>
                <div className="text-slate-500 text-sm">
                    Difficulty
                </div>
                </div>
            </div>

            <button
                className="
                mt-6
                px-5
                py-3
                rounded-xl
                bg-cyan-400
                text-slate-900
                font-semibold
                hover:bg-cyan-300
                transition
            "
            >
                Continue Learning →
            </button>
            </div>
        
    )
}