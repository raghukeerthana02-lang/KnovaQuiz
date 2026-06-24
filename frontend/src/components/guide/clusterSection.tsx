import TopicCard from "./TopicCard";
type Topic={
    name:string,
    description:string,
}
type Props={
    title:string,
    topics:Topic[],
    selectedTopics:string[],
    toggleTopic:(topic:string)=>void

}

export default function ClusterSection({
    title,
    topics,
    selectedTopics,
    toggleTopic
}:Props){
    return(
        <div className="mb-12">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold">
                    {title}
                </h2>
                <button className="text-cyan-400">
                    See all →
                </button>
            </div>
            <div className="grid grid-cols-3 gap-4">
                {topics.slice(0,3).map((topic)=>(
                    <TopicCard
                    key={topic.name}
                    name={topic.name}
                    description={topic.description}
                    selected={
                        selectedTopics.includes(topic.name)
                    }
                    onClick={()=>toggleTopic(topic.name)}                        
                    />
                ))}
            </div>
        </div>
    )
}