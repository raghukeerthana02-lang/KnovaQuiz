import { X } from "lucide-react"

type Gap = {
  topic: string
  reason: string
  priority: string
  blockedTopics: string[]
}

type Props = {
  show: boolean
  onClose: () => void
  gaps: Gap[]
}

export default function KnowledgeGapsModal({ show, onClose, gaps }: Props) {
  if (!show) return null

  const priorityStyle = (priority: string) => {
    if (priority === "High") return "text-red-400 border-red-400/20 bg-red-400/5"
    if (priority === "Medium") return "text-yellow-400 border-yellow-400/20 bg-yellow-400/5"
    return "text-emerald-400 border-emerald-400/20 bg-emerald-400/5"
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="dashboard-card w-full max-w-2xl max-h-[70vh] overflow-y-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Knowledge Gaps</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4 max-h-[55vh] overflow-y-auto scrollbar-thin pr-2">
          {gaps.map((gap) => (
            <div key={gap.topic} className="border border-white/10 rounded-xl p-4 bg-white/[0.02]">
              <div className="flex items-start justify-between mb-3">
                <h4 className="font-medium text-lg pl-3 border-l-2 border-cyan-400">{gap.topic}</h4>
                <span className={`text-xs px-2 py-0.5 rounded-full border ${priorityStyle(gap.priority)}`}>
                  {gap.priority} Priority
                </span>
              </div>

              <p className="text-sm text-slate-400 mb-4">{gap.reason}</p>

              <div>
                <p className="text-xs text-cyan-300 font-medium mb-2">Blocks →</p>
                <div className="flex flex-wrap gap-2">
                  {gap.blockedTopics.map((t) => (
                    <span key={t} className="text-xs text-slate-300 bg-white/5 border border-white/10 rounded-full px-3 py-1">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
