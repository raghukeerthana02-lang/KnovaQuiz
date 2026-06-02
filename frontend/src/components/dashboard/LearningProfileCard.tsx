import {Search} from "lucide-react"
type ProfileBarProps={
    label: string,
    value: number,
    color: string
}
function ProfileBar({
    label,
    value,
    color,
}:ProfileBarProps){
    return(
        <div className="space-y-1">
            <div className="flex justify-between text-xs">
                <span className="text-slate-400">{label}</span>
                <span style={{color}}>{value}%</span>
            </div>
            <div>
                <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full rounded-full"
                        style={{
                            width: `${value}%`,
                            backgroundColor:color,
                        }}
                        />
                 
                </div>
            </div>
        </div>
    )
}
export default function LearningProfileCard(){
    return(
        <div className="dashboard-card p-5">
            <div className="text-xs uppercase tracking-wider text-slate-400">
                Learning Profile
            </div>
            <h3 className="text-xl font-bold mt-3 text-cyan-300 flex items-center gap-2">
                <Search size={18}/>
                Diagnose Explorer
            </h3>
            <p className="text-sm text-slate-500 mt-1 mb-5">
                Learns best through identifying weaknesses first
            </p>
            <div className="space-y-4">
                <ProfileBar
                    label="Diagnose"
                    value={68}
                    color="#38BDF8"
                />
                <ProfileBar
                    label="Guide"
                    value={22}
                    color="#14B8A6"
                />
                <ProfileBar
                    label="Teach"
                    value={10}
                    color="#10B981"
                />
            </div>
        </div>
    )
}