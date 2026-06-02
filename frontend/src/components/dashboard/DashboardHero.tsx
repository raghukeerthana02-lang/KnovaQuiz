import {Flame, Target, Zap} from "lucide-react"
export default function DashboardHero(){
    return(
        <div className="p-8 bg-gradient-to-r from-cyan-500/10 via-transparent to-emerald-500/10 rounded-2xl">
            <div className="flex flex-col md:flex-row md:justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold mb-2">
                        Welcome back, Keerthana!!
                    </h1>
                    <p className="text-slate-400">
                        Adaptive learning is identifying your strongest and weakest concepts.
                    </p>                            
                </div>
                <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 text-sm flex items-center gap-1">
                        <Flame size={14}/>
                        7 Day streak
                    </span>
                    <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-sm flex items-center gap-1">
                        <Target size={14}/>
                        ML track
                    </span>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 text-sm flex items-center gap-1">
                        <Zap size={14}/>
                        Active Learner
                    </span>
                </div>
            </div>  
        </div>
    )
}