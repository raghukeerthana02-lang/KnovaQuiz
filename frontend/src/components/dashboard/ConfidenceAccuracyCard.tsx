import {useState} from "react"
import TopicPerformanceModal from "./TopicPerformanceModal"
const topicData = [
  {
    topic: "Linear Algebra",
    accuracy: 82,
    confidence: 76,
    questionsSolved: 34,
    lastReviewed: "3 days ago",
    priority: "Low",
    unlocks: ["Matrix Decomposition", "SVD"],
  },
  {
    topic: "Probability",
    accuracy: 74,
    confidence: 71,
    questionsSolved: 28,
    lastReviewed: "2 days ago",
    priority: "Medium",
    unlocks: ["Bayesian Inference", "Hypothesis Testing"],
  },
  {
    topic: "Regression",
    accuracy: 63,
    confidence: 68,
    questionsSolved: 21,
    lastReviewed: "Today",
    priority: "Medium",
    unlocks: ["Regularization", "Polynomial Regression"],
  },
  {
    topic: "Neural Networks",
    accuracy: 55,
    confidence: 52,
    questionsSolved: 17,
    lastReviewed: "Yesterday",
    priority: "High",
    unlocks: ["CNNs", "Backpropagation", "Transformers"],
  },
  {
    topic: "NLP",
    accuracy: 42,
    confidence: 61,
    questionsSolved: 12,
    lastReviewed: "5 days ago",
    priority: "High",
    unlocks: ["Tokenization", "Embeddings", "Attention"],
  },
  {
    topic: "Markov Chains",
    accuracy: 38,
    confidence: 70,
    questionsSolved: 9,
    lastReviewed: "1 week ago",
    priority: "High",
    unlocks: ["Hidden Markov Models", "Reinforcement Learning"],
  },
]
export default function ConfidenceAccuracyCard(){
    const [hoveredTopic, setHoveredTopic]=
        useState<{topic:(typeof topicData)[number]
        x:number
        y:number}|null>(null)
    const [showModal, setShowModal]=
        useState(false)
     return (
    <>
      <div className="dashboard-card p-6 h-full">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold">
            Confidence vs Accuracy
          </h3>

          <button
            onClick={() => setShowModal(true)}
            className="
              text-sm
              text-cyan-300
              hover:text-cyan-200
              transition
            "
          >
            View Details →
          </button>
        </div>

        <div className="relative h-80 border border-white/10 rounded-xl overflow-hidden">
          <div className="absolute left-0 right-0 top-1/2 border-t border-white/10" />

          <div className="absolute top-0 bottom-0 left-1/2 border-l border-white/10" />

          {topicData.map((topic) => {
            const left = `${topic.accuracy}%`
            const bottom = `${topic.confidence}%`

            let color = "bg-emerald-400"

            if (
              topic.confidence -
                topic.accuracy >
              25
            ) {
              color = "bg-red-400"
            } else if (
              topic.confidence -
                topic.accuracy >
              15
            ) {
              color = "bg-yellow-400"
            } else if (
              topic.accuracy -
                topic.confidence >
              15
            ) {
              color = "bg-sky-400"
            }

            return (
              <div
                key={topic.topic}
                className={`
                  absolute
                  w-4
                  h-4
                  rounded-full
                  ${color}
                  cursor-pointer
                  shadow-lg
                `}
                style={{
                  left,
                  bottom,
                  transform:
                    "translate(-50%, 50%)",
                }}
                onMouseEnter={(e) =>
                  setHoveredTopic({topic,
                    x:e.clientX,
                    y:e.clientY,
                })
                }
                onMouseLeave={() =>
                  setHoveredTopic(null)
                }
              />
            )
          })}

          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs ">
            Accuracy →
          </div>

          <div
            className="
              absolute
              left-[-24px]
              top-1/2
              -translate-y-1/2
              -rotate-90
              text-xs
             
            "
          >
            Confidence →
          </div>

          <div className="absolute bottom-2 left-2 text-xs ">0%</div>
          <div className="absolute bottom-2 right-2 text-xs ">100%</div>

          <div className="absolute top-2 left-2 text-xs ">100%</div>


          <div className="absolute top-7 left-[10%] text-sm leading-relaxed">
            High accuracy<br/>low confidence
          </div>
          <div className="absolute top-7 right-[10%] text-sm text-emerald-400 leading-relaxed text-right">
            High accuracy<br/>high confidence
          </div>
          <div className="absolute bottom-7 left-[10%] text-sm text-red-400 leading-relaxed">
            Low accuracy<br/>low confidence
          </div>
          <div className="absolute bottom-7 right-[10%] text-sm leading-relaxed text-right">
            Low accuracy<br/>high confidence
          </div>
        </div>
      </div>

      {hoveredTopic && (
        <div
          className="
            bg-slate-900
            border
            border-white/10
            rounded-xl
            px-2.5
            py-2
            text-xs
            z-50
            pointer-events-none
          "
          style={{
            position: "fixed",
            left: hoveredTopic.x + 16,
            top: hoveredTopic.y - 20,
          }}
        >
          <p className="font-medium text-sm">
            {hoveredTopic.topic.topic}
          </p>
          <p className="font-light text-slate-300">
            Accuracy:{" "}
            {hoveredTopic.topic.accuracy}%
          </p>
          <p className="font-light text-slate-300">
            Confidence:{" "}
            {hoveredTopic.topic.confidence}%
          </p>
          <p className="text-slate-300 mt-0.5 text-xs">
            Last Reviewed:{" "}
            {hoveredTopic.topic.lastReviewed}
          </p>
        </div>
      )}

      <TopicPerformanceModal
        show={showModal}
        onClose={() =>
          setShowModal(false)
        }
        topicData={topicData}
      />
    </>
  )

}