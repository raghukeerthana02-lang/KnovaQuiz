import { useState } from "react"
import KnowledgeGapsModal from "./KnowledgeGapsModal"

const allGaps = [
  {
    topic: "Conditional Probability",
    reason: "Weak prerequisite for probabilistic modeling.",
    priority: "High",
    blockedTopics: [
      "Markov Chains",
      "Bayesian Networks",
      "Hidden Markov Models",
    ],
  },

  {
    topic: "NLP Embeddings",
    reason: "Confidence exceeds actual mastery.",
    priority: "Medium",
    blockedTopics: [
      "Vector Search",
      "Semantic Retrieval",
    ],
  },

  {
    topic: "Attention Mechanisms",
    reason: "Misconception risk detected.",
    priority: "High",
    blockedTopics: [
      "Transformers",
      "LLMs",
      "BERT",
    ],
  },

  {
    topic: "Eigenvalues",
    reason: "Foundation not fully mastered.",
    priority: "Medium",
    blockedTopics: [
      "PCA",
      "SVD",
    ],
  },

  {
    topic: "Gradient Descent",
    reason: "Low confidence despite high accuracy.",
    priority: "Low",
    blockedTopics: [
      "Neural Network Optimization",
    ],
  },
]

export default function KnowledgeGapsCard(){
    const [showGapModal, setShowGapModal]=useState(false)
    return(
        <>
        <div className="dashboard-card p-6 h-full">
            <div className="flex justify-between items-start">
            <div>
                <h3 className="text-lg font-semibold">
                Knowledge Gaps
                </h3>

                <p className="text-sm text-slate-400 mt-1 mb-3">
                5 active gaps detected
                </p>
            </div>

            <button
                onClick={()=>setShowGapModal(true)}
                className="
                text-cyan-400
                text-sm
                hover:text-cyan-300
                "
            >
                View All →
            </button>
            </div>
            <div className="space-y-4">
                {allGaps.slice(0, 3).map((gap)=>(
                    <div key={gap.topic}
                    className="border
                    border-white/10
                    rounded-xl
                    p-4
                    bg-white/2">
                        <div className="flex items-start justify-between">
                            <div>
                                <h4 className="font-medium">
                                    {gap.topic}
                                </h4>
                                <p className="text-sm text-slate-400 mt-1">
                                    {gap.reason}
                                </p>
                                <p className="text-xs text-cyan-300 mt-3">
                                    Recommended review required
                                </p>
                            </div>
                            <span className={`text-xs px-2 py-0.5 rounded-full border ${
                                gap.priority==="High"?"text-red-400 border-red-400/20 bg-red-400/5":"text-yellow-400 border-yellow-400/20 bg-yellow-400/5"
                            }`}>
                                {gap.priority}
                            </span>
                        </div>
                        </div>
                ))}
            </div>

        </div>

        <KnowledgeGapsModal
            show={showGapModal}
            onClose={()=>setShowGapModal(false)}
            gaps={allGaps}
        />
        </>
    )
}