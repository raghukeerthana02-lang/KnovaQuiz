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
            <div className="mb-6">

            <h2 className="text-3xl font-bold">
                {title}
            </h2>

            <p className="text-slate-400 mt-2">
                Explore concepts in this cluster.
            </p>

        </div>
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
                {topics.map((topic)=>(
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