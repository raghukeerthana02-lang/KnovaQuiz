import {Flame, Target, Zap} from "lucide-react"
export default function DashboardHero(){
    return(
        <div className="dashboard-card p-8">
            <div className="flex flex-col md:flex-row md:justify-between justify-center items-center gap-6">
                <div className="text-center w-full">
                    <h1 className="text-3xl font-bold mb-2">
                        Welcome back, Keerthana!!
                    </h1>
                    <p className="text-slate-400">
                        Adaptive learning is identifying your strongest and weakest concepts.
                    </p>                            
                </div>
                
            </div>  
        </div>
    )
}