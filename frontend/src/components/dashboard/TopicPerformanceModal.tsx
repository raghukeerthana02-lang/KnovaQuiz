
import {X} from "lucide-react"
type Topic={
    topic:string,
    accuracy: number,
    confidence: number,
    lastReviewed: string
}
type Props={
    show:Boolean,
    onClose:()=> void,
    topicData:Topic[]
}
export default function TopicPerformanceModal({
    show,
    onClose,
    topicData,
}:Props){
    if (!show) return null
    const getStatus=(
        accuracy: number,
        confidence: number
    )=>{
        if(confidence-accuracy>20){
            return{
                label: "Overconfidence risk",
                color:"text-red-400 border-red-400/20"
            }
        }
        if(
            accuracy-confidence>20
        ){
            return{
                Label:"Needs Reinforcement",
                color:"text-sky-400 border-sky-400/20"
            }
        }
        return{
            label:"Stable understanding",
            color:"Text-emerald-400 border-emerald-400/20"
        }
    }
    return(
        <div className="fixed
        inset-0
        bg-black/60
        backdrop-blur-sm
        z-50
        flex
        items-center
        justify-center
        p-4
      ">
        <div className="dashboard-card w-full max-w-full max-h-[80vh] overflow-y-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">
                    Topic Performance
                </h2>
                <button onClick={onClose} className="text-slate-400 hover:text-white">
                    <X size={20}/>
                </button>
            </div>
            <div className="space-y-6">
                {topicData.map((topic)=>{
                    const status=
                    getStatus(
                        topic.accuracy,
                        topic.confidence
                    )
                    return(
                        <div key={topic.topic} className="border border-white/10 rounded-xl p-4">
                            <div className="flex justify-between items-center">
                                <h3 className="font-medium">
                                    {topic.topic}
                                </h3>
                                <span className={`text-xs px-3 py-1 rounded-full border ${status.color}`}>
                                    {status.label}
                                </span>
                        </div>
                        <div className="mt-4">
                            <div className="flex justify-between text-sm mb-1">
                                <span>
                                    Accuracy
                                </span>
                                <span>
                                    {topic.accuracy}%
                                </span>
                            </div>
                            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full bg-cyan-400"
                                    style={{width:`${topic.accuracy}%`}}
                                />
                                </div>
                            </div>
                            <div className="mt-3">
                                <div className="flex justify-between text-sm mb-1">
                                    <span>
                                        Confidence
                                    </span>
                                    <span>
                                        {topic.confidence}%
                                    </span>
                                </div>
                                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                    <div className="h-full bg-emerald-400"
                                        style={{width:`${topic.confidence}%`}}
                                    />

                                </div>
                            </div>
                            <p className="text-xs text-slate-500 mt-3">
                                Last reviewed: {" "}{topic.lastReviewed}
                            </p>
                        </div>
                    )
                })}
            </div>
        </div>
      </div>
    )
}