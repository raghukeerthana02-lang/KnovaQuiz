import {useState} from "react"
import TopicPerformanceModal from "./TopicPerformanceModal"
const topicData = [
  {
    topic: "Linear Algebra",
    accuracy: 82,
    confidence: 76,
    lastReviewed: "3 days ago",
  },
  {
    topic: "Probability",
    accuracy: 74,
    confidence: 71,
    lastReviewed: "2 days ago",
  },
  {
    topic: "Regression",
    accuracy: 63,
    confidence: 68,
    lastReviewed: "Today",
  },
  {
    topic: "Neural Networks",
    accuracy: 55,
    confidence: 52,
    lastReviewed: "Yesterday",
  },
  {
    topic: "NLP",
    accuracy: 42,
    confidence: 61,
    lastReviewed: "5 days ago",
  },
  {
    topic: "Markov Chains",
    accuracy: 38,
    confidence: 70,
    lastReviewed: "1 week ago",
  },
]
export default function ConfidenceAccuracyCard(){
    const [hoveredTopic, setHoveredTopic]=
        useState<(typeof topicData)[number]|null>(null)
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
                onMouseEnter={() =>
                  setHoveredTopic(topic)
                }
                onMouseLeave={() =>
                  setHoveredTopic(null)
                }
              />
            )
          })}

          {hoveredTopic && (
            <div
              className="
                absolute
                top-4
                left-4
                bg-slate-900
                border
                border-white/10
                rounded-xl
                p-3
                text-sm
                z-20
              "
            >
              <p className="font-medium">
                {hoveredTopic.topic}
              </p>

              <p>
                Accuracy:
                {" "}
                {hoveredTopic.accuracy}%
              </p>

              <p>
                Confidence:
                {" "}
                {hoveredTopic.confidence}%
              </p>

              <p className="text-xs text-slate-500 mt-1">
                Last Reviewed:
                {" "}
                {hoveredTopic.lastReviewed}
              </p>
            </div>
          )}

          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs text-slate-500">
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
              text-slate-500
            "
          >
            Confidence →
          </div>
        </div>
      </div>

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