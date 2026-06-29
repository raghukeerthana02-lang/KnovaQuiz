import {X, ArrowUpRight, ArrowRight ,CheckCircle2 } from "lucide-react"
import { useNavigate } from "react-router-dom";

type Props={
    selectedTopics:string[],
    toggleTopic:(topic:string)=>void;
};
export default function LearningPlan({
    
    selectedTopics,
    toggleTopic
}:Props){
    const navigate=useNavigate()
    return(
        
        <div className="dashboard-card p-5 h-fit sticky top-24 -mt-25">
            <div className="mb-5">

                <h3 className="font-semibold">
                    Journey Builder
                </h3>

                <p className="text-sm text-slate-400 mt-1">
                    Select the concepts you want to master.
                </p>

            </div>
            <div className="h-px bg-white/15 mb-5"/>
            <p className="text-xs uppercase tracking-wider text-slate-400 mb-3">
                {selectedTopics.length} Concepts Selected
            </p>
            <div className="space-y-3">
                {selectedTopics.map((topic)=>(
                    <div key={topic} className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3">
                        <div className="flex items-center gap-3">
                            <CheckCircle2 size={16} className="text-emerald-400"/>
                            <span className="font-medium">
                                {topic}
                            </span>
                        </div>
                        <button onClick={()=>toggleTopic(topic)}>
                            <X className="text-slate-400 hover:text-red-400"/>
                        </button>
                    </div>
                ))}
            </div>
            
            <button disabled={selectedTopics.length===0} onClick={()=>navigate("/guide/plan")} className="
                mt-6
                w-full
                rounded-xl
                py-3
                bg-gradient-to-r
                from-oceanBlue
                to-oceanGreen
                flex
                items-center
                justify-center
                gap-2
                disabled:opacity-40
                disabled:cursor-not-allowed
            ">
                    Topic Picker
                    <ArrowRight size={18}/>
            </button>
            

            
        </div>
    )
}