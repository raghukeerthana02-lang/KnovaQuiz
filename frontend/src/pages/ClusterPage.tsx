import { ArrowLeft, CircleCheck, Search } from "lucide-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const clusterTopics = [
  {
    name: "Addition",
    description: "Combining quantities together",
  },
  {
    name: "Subtraction",
    description: "Finding differences",
  },
  {
    name: "Multiplication",
    description: "Repeated addition",
  },
  {
    name: "Division",
    description: "Splitting into equal groups",
  },
  {
    name: "Fractions",
    description: "Parts of a whole",
  },
  {
    name: "Decimals",
    description: "Base-10 representation",
  },
]
export default function ClusterPage(){
    const navigate=useNavigate()
    const {cluster}=useParams()
    const formattedtitle=cluster?.split("-").map(word=>word.charAt(0).toUpperCase()+word.slice(1)).join(" ")
    const [selectedTopics, setSelectedTopics]=useState<string[]>([])
    const toggleTopic=(name:string)=>{
        setSelectedTopics(prev=>
            prev.includes(name) ? prev.filter(t=>t!==name) : [...prev, name]
        )
    }
    return(
        <div className="max-w-7xl mx-auto px-6 py-10">
            <button onClick={()=>navigate("/guide")} className="flex
            items-center
            gap-2
            text-slate-400
            hover:text-white
            ">
                <ArrowLeft size={18}/>
                Back to Guide
            </button>
            <h1 className="text-5xl font-bold mb-3 mt-10">
                {formattedtitle}
            </h1>
            <p className="text-slate-400 mb-10 text-xl">
                Explore concepts in this cluster.
            </p>
            <div className="relative mb-15">
                <input
                    placeholder={`Search ${cluster}`}
                    className="w-full dashboard-card px-5 py-4 pr-14 outline-none"
                />
                <button className="absolute right-4 top-1/2 -translate-y-1/2 text-cyan-400 hover:text-cyan-300 transition">
                    <Search size={20} />
                </button>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10">
                {clusterTopics.map((topic)=>(
                    <div
                        key={topic.name}
                        onClick={()=>toggleTopic(topic.name)}
                        className={`relative dashboard-card p-5 cursor-pointer transition ${selectedTopics.includes(topic.name) ? "card-selected" : ""}`}
                    >
                        {selectedTopics.includes(topic.name) && (
                            <div className="absolute top-3 right-3 text-cyan-200">
                                <CircleCheck size={18} color="green" />
                            </div>
                        )}
                        <h3 className="font-semibold text-lg mb-2">
                            {topic.name}
                        </h3>
                        <p className="text-slate-400 text-sm">
                            {topic.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    )


}
