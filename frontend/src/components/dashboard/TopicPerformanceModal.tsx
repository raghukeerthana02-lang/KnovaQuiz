import {X} from "lucide-react"

type Topic = {
  topic: string
  accuracy: number
  confidence: number
  lastReviewed: string
  questionsSolved: number
  priority: string
  unlocks: string[]
}

type Props = {
  show: Boolean
  onClose: () => void
  topicData: Topic[]
}

export default function TopicPerformanceModal({
  show,
  onClose,
  topicData,
}: Props) {
  if (!show) return null

  const getStatus = (accuracy: number, confidence: number) => {
    if (confidence - accuracy > 20) {
      return { label: "Overconfidence risk", color: "text-red-400 border-red-400/20" }
    }
    if (accuracy - confidence > 20) {
      return { label: "Needs Reinforcement", color: "text-sky-400 border-sky-400/20" }
    }
    return { label: "Stable understanding", color: "text-emerald-400 border-emerald-400/20" }
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="dashboard-card w-full max-w-2xl max-h-[70vh] overflow-y-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Topic Performance</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-6 max-h-[55vh] overflow-y-auto scrollbar-thin pr-2">
          {topicData.map((topic) => {
            const status = getStatus(topic.accuracy, topic.confidence)
            return (
              <div key={topic.topic} className="border border-white/10 rounded-xl p-4">

                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold tracking-tight text-white pl-3 border-l-2 border-cyan-400">
                  {topic.topic}
                  </h3>
                  <span className={`text-xs px-2 py-1 rounded-full border ${status.color}`}>
                    {status.label}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-8 text-sm">

                <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-slate-200">Accuracy :</span>
                        <span className="text-slate-200">{topic.accuracy}%</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-cyan-400" style={{ width: `${topic.accuracy}%` }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-slate-200">Confidence :</span>
                        <span className="text-slate-200">{topic.confidence}%</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-400" style={{ width: `${topic.confidence}%` }} />
                      </div>
                    </div>

                    <div className="flex justify-between mt-1">
                    <span className="text-slate-200">
                        Questions Solved{" "}:
                    </span>
                    <span>{topic.questionsSolved}</span>
                    </div>
                </div>

                <div className="space-y-3">
                    <div className="flex justify-between">
                    <span className="text-slate-200">
                        Last Reviewed{" "}:
                    </span>
                    <span>{topic.lastReviewed}</span>
                    </div>

                    <div className="flex justify-between">
                    <span className="text-slate-200">
                        Priority{" "}:
                    </span>

                    <span
                    className={`
                        text-xs
                        px-2 py-1
                        rounded-full
                        border
                        ${
                        topic.priority === "High"
                            ? "text-red-400 border-red-400/20 bg-red-400/5"
                            : topic.priority === "Medium"
                            ? "text-yellow-400 border-yellow-400/20 bg-yellow-400/5"
                            : "text-emerald-400 border-emerald-400/20 bg-emerald-400/5"
                        }
                    `}
                    >
                    {topic.priority} Priority
                    </span>
                    </div>
                </div>

                </div>

                <div className="border-t border-white/10 mt-5 pt-4">

                <p className="text-cyan-300 text-sm font-medium mb-3">
                    Unlocks Next →
                </p>

                <div className="flex flex-wrap gap-2">
                    {topic.unlocks.map((item) => (
                        <span key={item} className="
                        text-xs text-cyan-300
                        bg-cyan-400/10 border border-cyan-400/20
                        rounded-full px-3 py-1
                        ">
                        {item}
                        </span>
                    ))}
                    </div>

                </div>
                
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
