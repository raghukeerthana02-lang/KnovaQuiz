import {
  TrendingUp,
  GitBranch,
  Gauge,
} from "lucide-react"

const recommendation = {
  topic: "Binary Search Trees",

  description:
    "Strengthen a core prerequisite for upcoming Tree and Graph concepts while achieving the highest projected mastery gain available in your curriculum.",

  expectedGain: "+6%",
  unlockedConcepts: 3,
  difficulty: "Medium",

  reasons: [
    "Builds on concepts you've already mastered",
    "Unlocks Graph Traversal and AVL Trees",
    "Highest learning return available right now",
  ],
}

export default function RecommendationCard() {
  return (
    <div className="dashboard-card p-8">

      <div className="grid lg:grid-cols-3 gap-8 items-center">

        {/* LEFT — topic & description */}
        <div className="flex flex-col gap-2">

          <p className="text-blue-500 text-base font-medium tracking-wide">
            RECOMMENDED NEXT
          </p>

          <h2 className="text-2xl font-bold leading-snug">
            {recommendation.topic}
          </h2>

          <p className="text-slate-300 leading-relaxed text-sm">
            {recommendation.description}
          </p>

        </div>

        {/* MIDDLE — metric cards, equal widths */}
        <div className="grid grid-cols-3 gap-3 -ml-6">

          <div className="border border-white/10 rounded-xl px-4 py-5 bg-white/2 flex flex-col items-center justify-center gap-1.5 text-center">
            <TrendingUp size={18} className="text-cyan-400" />
            <p className="text-sm font-bold text-cyan-400">{recommendation.expectedGain}</p>
            <p className="text-xs text-slate-400">Expected Gain</p>
          </div>

          <div className="border border-white/10 rounded-xl px-4 py-5 bg-white/2 flex flex-col items-center justify-center gap-1.5 text-center">
            <GitBranch size={18} className="text-emerald-400" />
            <p className="text-sm font-bold text-emerald-400">{recommendation.unlockedConcepts}</p>
            <p className="text-xs text-slate-400">Concepts Unlocked</p>
          </div>

          <div className="border border-white/10 rounded-xl px-4 py-5 bg-white/2 flex flex-col items-center justify-center gap-1.5 text-center">
            <Gauge size={18} className="text-yellow-400" />
            <p className="text-sm font-bold text-yellow-400">{recommendation.difficulty}</p>
            <p className="text-xs text-slate-400">Difficulty</p>
          </div>

        </div>

        {/* RIGHT — why this topic & button */}
        <div className="flex flex-col gap-3">

          <h3 className="text-sm font-semibold">
            Why this topic?
          </h3>

          <div className="space-y-2">
            {recommendation.reasons.map((reason) => (
              <div key={reason} className="flex items-start gap-2">
                <span className="text-emerald-400 text-xs mt-0.5">✓</span>
                <span className="text-slate-300 text-xs">{reason}</span>
              </div>
            ))}
          </div>

          <button
            className="
              px-4 py-2 rounded-xl bg-linear-to-r from-oceanBlue to-oceanGreen text-sm font-semibold transition hover:scale-[1.05]            "
          >
            Continue Learning →
          </button>

        </div>

      </div>

    </div>
  )
}