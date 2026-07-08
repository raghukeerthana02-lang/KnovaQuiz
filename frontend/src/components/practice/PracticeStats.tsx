import{Flame, ArrowUp, TriangleAlert, Calendar} from 'lucide-react'

export default function PracticeStats(){
    return(
        <div className="dashboard-card mb-16 overflow-hidden">

            <div className="grid grid-cols-2 lg:grid-cols-4">

                <div className="p-6 border-r border-slate-800">

                <div className="flex items-center gap-2">
                    <Flame className="w-7 h-7 text-rose-400" />
                    <p className="text-lg text-slate-300">Current Streak</p>
                </div>

                <p className="text-3xl font-bold text-rose-400 mt-2">
                    6 days
                </p>

                </div>

                <div className="p-6 border-r border-slate-800">

                <div className="flex items-center gap-2">
                    <ArrowUp className="w-7 h-7 text-cyan-400" />
                    <p className="text-lg text-slate-300">Average Mastery</p>
                </div>

                <p className="text-3xl text-cyan-400 font-bold mt-2">
                    64%
                </p>

                </div>

                <div className="p-6 border-r border-slate-800">

                <div className="flex items-center gap-2">
                    <TriangleAlert className="w-7 h-7 text-amber-400" />
                    <p className="text-lg text-slate-300">Weak Topics</p>
                </div>

                <p className="text-3xl font-bold text-amber-400 mt-2">
                    7
                </p>

                </div>

                <div className="p-6">

                <div className="flex items-center gap-2">
                    <Calendar className="w-7 h-7 text-green-400" />
                    <p className="text-lg text-slate-300">Last Practiced</p>
                </div>

                <p className="text-2xl text-emerald-400 font-semibold mt-2">
                    Today
                </p>

                </div>

            </div>

            </div>
    )
}

