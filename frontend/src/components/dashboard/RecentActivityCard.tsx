import {Brain, ChartSpline, Zap, type LucideIcon} from "lucide-react"
type ActivityItemProps={
    icon:LucideIcon
    topic:string
    time:string
    score:string
    color:string
}
function ActivityItems({
    icon:Icon,
    topic,
    time,
    score,
    color
}:ActivityItemProps){
    return(
        <div className="flex items-center gap-4 py-4 border-b border-white/5 last:border-b-0">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{
                    backgroundColor:`${color}25`,
                    boxShadow:`0 0 12px ${color}40`
                }}
                >
                <Icon size={22} style={{color}} />
            </div>
            <div className="flex-1">
                <p className="font-medium text-white">
                    {topic}
                </p>
                <p className="text-xs text-slate-500">
                    {time}
                </p>
            </div>
            <div className="text-right">
                <p className="font-semibold"
                style={{color}}
                >
                {score}
                </p>
            </div>
        </div>
    )
}
export default function RecentActivityCard(){
    return(
        <div className="dashboard-card p-6 h-full">
            <h3 className="text-lg font-semibold mb-4">
                Recent Activity
            </h3>
            <ActivityItems
                icon={Brain}
                topic="CNN fundamentals"
                time="Today • 22 mins"
                score="78%"
                color="#10B981"
            />
            <ActivityItems
                icon={ChartSpline}
                topic="Logistic Regression"
                time="Yesterday • 22 mins"
                score="73%"
                color="#38BDF8"            
            />
            <ActivityItems
                icon={Zap}
                topic="Attention Mechanisms"
                time="2 days ago • 31 mins"
                score="53%"
                color="#F59E0B"         
            />

        </div>
    )
}