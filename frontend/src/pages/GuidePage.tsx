import { Search } from "lucide-react";
import { useState } from "react";
import ClusterSection from "../components/guide/ClusterSection";
import LearningPlan from "../components/guide/LearningPlan";

const clusters = [
    {
        title: "Arithmetic",
        topics: [
            { name: "Addition", description: "Combining numbers together." },
            { name: "Subtraction", description: "Finding the difference between numbers." },
            { name: "Multiplication", description: "Repeated addition of a number." },
            { name: "Division", description: "Splitting into equal parts." },
            
        ],
    },
    {
        title: "Algebra",
        topics: [
            { name: "Variables", description: "Symbols representing unknown values." },
            { name: "Equations", description: "Statements of equality between expressions." },
            { name: "Inequalities", description: "Comparing expressions with <, >, ≤, ≥." },
        ],
    },
]

export default function GuidePage() {
    const [selectedTopics, setSelectedTopics] =
        useState<string[]>([])
    const [selectedCluster, setSelectedCluster]=useState(clusters[0].title)

    const toggleTopic = (topic: string) => {
        if (selectedTopics.includes(topic)) {
            setSelectedTopics(
                selectedTopics.filter((t) => t !== topic)
            )
        } else {
            setSelectedTopics(
                [...selectedTopics, topic]
            )
        }
    }
    const activeCluster=clusters.find((cluster)=>cluster.title===selectedCluster)
    return (
        <div className="max-w-7xl mx-auto px-6 py-10">
            <p className="text-sm text-slate-400 mb-2">
                Math Basics &gt; ML
            </p>
            <h1 className="text-5xl font-bold mb-3">
                Guide Mode
            </h1>

            <p className="text-xl text-slate-400 mb-10 ">
                Choose concepts and build your journey.
            </p>

            <div className="relative mb-12">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400 pointer-events-none z-10" />
                <input
                    placeholder="Search topics..."
                    className="w-full dashboard-card pl-11 pr-5 py-4 outline-none"
                />
            </div>

            <div className="grid lg:grid-cols-[220px_1fr_280px] gap-8 items-start">

                    {/* LEFT SIDEBAR */}

                    <aside
                    className="
                    dashboard-card
                    p-4
                    h-fit
                    sticky
                    self-start
                    top-24
                    -mt-25
                    
                    "
                >

                        <h3 className="font-semibold mb-4">
                            Clusters
                        </h3>

                        <div className="h-px bg-white/15 mb-4" />

                        <div className="space-y-2">

                            {clusters.map((cluster) => (

                                <button
                                    key={cluster.title}
                                    onClick={() =>
                                        setSelectedCluster(cluster.title)
                                    }
                                    className={`
                                        w-full
                                        text-left
                                        px-4
                                        py-3
                                        rounded-xl
                                        transition
                                        ${
                                            selectedCluster === cluster.title
                                                ? "section-active"
                                                : "hover:bg-white/5"
                                        }
                                    `}
                                >

                                    {cluster.title}

                                </button>

                            ))}

                        </div>

                    </aside>

                    {/* MIDDLE - CLUSTER CONTENT */}

                    <div>

                        {activeCluster && (

                            <ClusterSection
                                title={activeCluster.title}
                                topics={activeCluster.topics}
                                selectedTopics={selectedTopics}
                                toggleTopic={toggleTopic}
                            />

                        )}

                    </div>

                    {/* RIGHT - LEARNING PLAN */}

                    <LearningPlan
                        selectedTopics={selectedTopics}
                        toggleTopic={toggleTopic}
                    />

                </div>

        </div>
    )
}
