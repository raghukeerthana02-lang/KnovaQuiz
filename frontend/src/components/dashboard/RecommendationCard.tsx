import {MoveRight} from "lucide-react"
export default function RecommendationCard(){
    return(
        <div className="dashboard-card p-6 sm:p-8 border-emerald-500/20 bg-linear-to-r from-emerald-500/10 to-cyan-500/5 w-full flex flex-col gap-6 justify-center">
            <div className="space-y-2">
                <div className="text-emerald-300 text-sm font-medium tracking-wide uppercase">
                    Recommended Next
                </div>
                <h2 className="text-xl sm:text-2xl font-bold">
                    Binary Search Trees
                </h2>
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                    Strong accuracy but low confidence.
                    This topic offers the highest expected mastery gain.
                </p>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-3">
                <div>
                    <div className="text-emerald-300 font-semibold leading-tight">+6%</div>
                    <div className="text-slate-500 text-xs mt-0.5">Mastery Gain</div>
                </div>
                <div>
                    <div className="text-cyan-300 font-semibold leading-tight">22 mins</div>
                    <div className="text-slate-500 text-xs mt-0.5">Study Time</div>
                </div>
                <div>
                    <div className="text-amber-300 font-semibold leading-tight">Medium</div>
                    <div className="text-slate-500 text-xs mt-0.5">Difficulty</div>
                </div>
            </div>

            <div>
                <button className="px-5 py-2.5 rounded-xl bg-linear-to-r from-oceanBlue to-oceanGreen text-sm font-semibold transition hover:scale-[1.05]">
                    Continue Learning →
                </button>
            </div>
        </div>
    )
}
