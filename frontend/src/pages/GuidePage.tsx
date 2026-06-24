import { useState } from "react";
import ClusterSection from "../components/guide/clusterSection";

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

    return (
        <div className="max-w-7xl mx-auto px-6 py-10">

            <h1 className="text-5xl font-bold mb-3">
                Guide Mode
            </h1>

            <p className="text-xl text-slate-400 mb-10 ">
                Choose concepts and build your journey.
            </p>

            <input
                placeholder="Search topics..."
                className="
                    w-full
                    dashboard-card
                    px-5
                    py-4
                    mb-12
                    outline-none
                "
            />

            {clusters.map((cluster) => (
                <ClusterSection
                    key={cluster.title}
                    title={cluster.title}
                    topics={cluster.topics}
                    selectedTopics={selectedTopics}
                    toggleTopic={toggleTopic}
                />
            ))}

        </div>
    )
}
